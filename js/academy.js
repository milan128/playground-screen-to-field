/* ==========================================================================
   Playground Academy — Registration & 3-Section Main Dashboard
   Syncs cleanly with Position Finder & World-Class Techniques via localStorage
   ========================================================================== */

(function () {
  'use strict';

  const SCOUT_KEY = 'playground_football_scout_v1';
  const PRACTICE_KEY = 'playground_practice_plan_v1';
  const PLAYER_KEY = 'playground_academy_player_v1';

  const regView = document.getElementById('academy-register-view');
  const successView = document.getElementById('academy-success-view');
  const dashView = document.getElementById('academy-dashboard-view');

  if (!regView || !successView || !dashView) return;

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function footDisplay(val) {
    if (val === 'left' || val === 'Left Foot') return 'Left Foot';
    if (val === 'both' || val === 'Both Feet') return 'Both Feet';
    return 'Right Foot';
  }

  function generatePlayerId() {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `PG-2026-${num}`;
  }

  function getScoutData() {
    return readJson(SCOUT_KEY, null);
  }

  function getPlayerData() {
    return readJson(PLAYER_KEY, null);
  }

  function savePlayerData(data) {
    writeJson(PLAYER_KEY, data);
  }

  /* ------------------------------------------------------------------------
     View Switching
     ------------------------------------------------------------------------ */
  function showView(which) {
    regView.style.display = which === 'register' ? 'block' : 'none';
    successView.style.display = which === 'success' ? 'block' : 'none';
    dashView.style.display = which === 'dashboard' ? 'block' : 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ------------------------------------------------------------------------
     Pre-Fill Registration Form from Position Finder
     ------------------------------------------------------------------------ */
  function prefillRegistration() {
    const scout = getScoutData();
    const regName = document.getElementById('reg-name');
    const regPos = document.getElementById('reg-position');
    const regFoot = document.getElementById('reg-foot');
    const regIntro = document.getElementById('reg-intro-copy');

    if (scout) {
      if (regName && scout.name && !regName.value) regName.value = scout.name;
      if (regPos && !regPos.value) {
        regPos.value = scout.matchedPosition || scout.matchedShortPosition || scout.preferredPosition || '';
      }
      if (regFoot && scout.preferredFoot) {
        regFoot.value = footDisplay(scout.preferredFoot);
      }
      if (regIntro && scout.name && scout.matchedPosition) {
        regIntro.innerHTML = `Awesome Scout Report, <strong>${escapeHtml(scout.name)}</strong>! We pre-filled your matched position (<strong>${escapeHtml(scout.matchedPosition)}</strong>) so you can finish registering in seconds.`;
      }
    }
  }

  /* ------------------------------------------------------------------------
     Handle Registration Submit -> "You Are Now Registered!"
     ------------------------------------------------------------------------ */
  const regForm = document.getElementById('academy-reg-form');
  const passSummaryEl = document.getElementById('academy-pass-summary');

  function renderPassSummary(player) {
    if (!passSummaryEl) return;
    passSummaryEl.innerHTML = `
      <div class="pass-item"><span>Player ID</span><strong>${escapeHtml(player.playerId)}</strong></div>
      <div class="pass-item"><span>Player</span><strong>${escapeHtml(player.name)} (Age ${escapeHtml(player.age)})</strong></div>
      <div class="pass-item"><span>Position</span><strong>${escapeHtml(player.position || 'All-Rounder')}</strong></div>
      <div class="pass-item"><span>Academy Ground</span><strong>${escapeHtml(player.ground)}</strong></div>
      <div class="pass-item"><span>Training Batch</span><strong>${escapeHtml(player.batch)}</strong></div>
      <div class="pass-item"><span>Parent / Guardian</span><strong>${escapeHtml(player.parentName)}</strong></div>
    `;
  }

  regForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const scout = getScoutData();
    const todayLabel = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    const player = {
      registered: true,
      playerId: generatePlayerId(),
      name: (document.getElementById('reg-name')?.value || 'Player').trim(),
      age: document.getElementById('reg-age')?.value || '12',
      position: (document.getElementById('reg-position')?.value || scout?.matchedPosition || 'All-Round Footballer').trim(),
      foot: document.getElementById('reg-foot')?.value || 'Right Foot',
      club: scout?.club || '',
      featuredPlayer: scout?.featuredPlayer || '',
      parentName: (document.getElementById('reg-parent-name')?.value || '').trim(),
      parentContact: (document.getElementById('reg-parent-contact')?.value || '').trim(),
      ground: document.getElementById('reg-ground')?.value || 'North Valley Turf Ground',
      batch: document.getElementById('reg-batch')?.value || 'Tue & Thu — 4:30 PM to 6:00 PM',
      rsvps: [],
      attendance: [
        { date: todayLabel, note: 'Joined Playground Academy — Ready for first field session!' },
      ],
      lifeSkills: ['teamwork', 'respect'],
    };

    savePlayerData(player);
    renderPassSummary(player);
    showView('success');
  });

  document.getElementById('btn-preview-dashboard')?.addEventListener('click', () => {
    renderDashboard();
    showView('dashboard');
  });

  document.getElementById('btn-enter-dashboard')?.addEventListener('click', () => {
    renderDashboard();
    showView('dashboard');
  });

  document.getElementById('dash-quick-register-btn')?.addEventListener('click', () => {
    prefillRegistration();
    showView('register');
  });

  /* ------------------------------------------------------------------------
     Dashboard 3-Tab Switcher
     ------------------------------------------------------------------------ */
  const dashTabs = document.querySelectorAll('[data-dash-tab]');
  const dashPanels = document.querySelectorAll('[data-dash-panel]');

  function activateDashTab(tabName) {
    dashTabs.forEach((btn) => {
      const active = btn.dataset.dashTab === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    dashPanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.dashPanel === tabName);
    });
  }

  dashTabs.forEach((btn) => {
    btn.addEventListener('click', () => activateDashTab(btn.dataset.dashTab));
  });

  /* ------------------------------------------------------------------------
     Dashboard Rendering & Interactive Sync (RSVPs, Attendance, Life Skills, Settings)
     ------------------------------------------------------------------------ */
  function ensurePlayerRecord() {
    let player = getPlayerData();
    if (!player) {
      const scout = getScoutData();
      player = {
        registered: false,
        playerId: 'GUEST-PREVIEW',
        name: scout?.name || 'Guest Player',
        age: '12',
        position: scout?.matchedPosition || 'Exploring Positions',
        foot: footDisplay(scout?.preferredFoot),
        club: scout?.club || '',
        featuredPlayer: scout?.featuredPlayer || '',
        parentName: '',
        parentContact: '',
        ground: 'North Valley Turf Ground',
        batch: 'Tue & Thu — 4:30 PM to 6:00 PM',
        rsvps: [],
        attendance: [],
        lifeSkills: [],
      };
    }
    return player;
  }

  function renderDashboard() {
    const player = ensurePlayerRecord();
    const practicePlan = readJson(PRACTICE_KEY, []);
    const practiceCount = Array.isArray(practicePlan) ? practicePlan.length : 0;

    // Header & Stats
    const welcomeTitle = document.getElementById('dash-welcome-title');
    const statusBadge = document.getElementById('dash-status-badge');
    const idLabel = document.getElementById('dash-player-id-label');
    const quickRegBtn = document.getElementById('dash-quick-register-btn');

    if (player.registered) {
      if (welcomeTitle) welcomeTitle.textContent = `Welcome back, ${player.name}!`;
      if (statusBadge) statusBadge.textContent = 'Academy Registered Player';
      if (idLabel) idLabel.textContent = player.playerId;
      if (quickRegBtn) quickRegBtn.style.display = 'none';
    } else {
      if (welcomeTitle) welcomeTitle.textContent = 'Welcome to Playground Academy!';
      if (statusBadge) statusBadge.textContent = 'Academy Preview Mode';
      if (idLabel) idLabel.textContent = 'Not Registered Yet';
      if (quickRegBtn) quickRegBtn.style.display = 'inline-flex';
    }

    const sessionsEl = document.getElementById('dash-stat-sessions');
    const rsvpsEl = document.getElementById('dash-stat-rsvps');
    const techEl = document.getElementById('dash-stat-techniques');
    const valuesEl = document.getElementById('dash-stat-values');

    if (sessionsEl) sessionsEl.textContent = String((player.attendance || []).length);
    if (rsvpsEl) rsvpsEl.textContent = String((player.rsvps || []).length);
    if (techEl) techEl.textContent = String(practiceCount);
    if (valuesEl) valuesEl.textContent = `${(player.lifeSkills || []).length} / 7`;

    // Sync RSVP buttons
    document.querySelectorAll('[data-rsvp-id]').forEach((btn) => {
      const id = btn.dataset.rsvpId;
      const booked = (player.rsvps || []).includes(id);
      const card = btn.closest('.activity-card');
      card?.classList.toggle('is-joined', booked);
      btn.textContent = booked ? 'Session Booked ✓' : 'Book Session';
    });

    // Sync My Profile Summary Box
    const summaryBox = document.getElementById('profile-summary-box');
    if (summaryBox) {
      summaryBox.innerHTML = `
        <div class="profile-detail"><span>Player Name</span><strong>${escapeHtml(player.name)}</strong></div>
        <div class="profile-detail"><span>Age Group</span><strong>Age ${escapeHtml(player.age)}</strong></div>
        <div class="profile-detail"><span>Matched Position</span><strong>${escapeHtml(player.position)}</strong></div>
        <div class="profile-detail"><span>Strong Foot</span><strong>${escapeHtml(player.foot)}</strong></div>
        <div class="profile-detail"><span>Home Ground</span><strong>${escapeHtml(player.ground)}</strong></div>
        <div class="profile-detail"><span>Training Batch</span><strong>${escapeHtml(player.batch)}</strong></div>
        ${player.featuredPlayer ? `<div class="profile-detail"><span>Pro Style Inspiration</span><strong>${escapeHtml(player.featuredPlayer)}</strong></div>` : ''}
        ${player.parentName ? `<div class="profile-detail"><span>Parent / Guardian</span><strong>${escapeHtml(player.parentName)}</strong></div>` : ''}
      `;
    }

    // Sync Attendance List
    const listEl = document.getElementById('attendance-log-list');
    if (listEl) {
      const logs = player.attendance || [];
      if (!logs.length) {
        listEl.innerHTML = '<li class="attendance-empty">No outdoor sessions logged yet—tap "+ Log Field Session" after your next practice!</li>';
      } else {
        listEl.innerHTML = logs
          .slice()
          .reverse()
          .map((entry) => `<li><strong>${escapeHtml(entry.date)}</strong><span>${escapeHtml(entry.note)}</span></li>`)
          .join('');
      }
    }

    // Sync Life-Skill Badges
    document.querySelectorAll('[data-value-id]').forEach((btn) => {
      const valId = btn.dataset.valueId;
      const earned = (player.lifeSkills || []).includes(valId);
      btn.classList.toggle('is-earned', earned);
    });

    // Sync Account Settings Inputs
    const setName = document.getElementById('set-name');
    const setAge = document.getElementById('set-age');
    const setGround = document.getElementById('set-ground');
    const setContact = document.getElementById('set-parent-contact');

    if (setName) setName.value = player.name || '';
    if (setAge) setAge.value = String(player.age || '12');
    if (setGround) setGround.value = player.ground || 'North Valley Turf Ground';
    if (setContact) setContact.value = player.parentContact || '';
  }

  // Session RSVP Toggles
  document.querySelectorAll('[data-rsvp-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.rsvpId;
      const player = ensurePlayerRecord();
      const list = Array.isArray(player.rsvps) ? player.rsvps : [];
      player.rsvps = list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
      savePlayerData(player);
      renderDashboard();
    });
  });

  // Log Field Session Button
  document.getElementById('btn-log-session')?.addEventListener('click', () => {
    const player = ensurePlayerRecord();
    const todayLabel = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const count = (player.attendance || []).length + 1;
    player.attendance = [
      ...(player.attendance || []),
      { date: todayLabel, note: `Field Training Session #${count} completed at ${player.ground}` },
    ];
    savePlayerData(player);
    renderDashboard();
  });

  // Life-Skills Badge Toggles
  document.querySelectorAll('[data-value-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const valId = btn.dataset.valueId;
      const player = ensurePlayerRecord();
      const skills = Array.isArray(player.lifeSkills) ? player.lifeSkills : [];
      player.lifeSkills = skills.includes(valId)
        ? skills.filter((v) => v !== valId)
        : [...skills, valId];
      savePlayerData(player);
      renderDashboard();
    });
  });

  // Account Settings Save
  const settingsForm = document.getElementById('profile-settings-form');
  const savedMsg = document.getElementById('settings-saved-msg');

  settingsForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const player = ensurePlayerRecord();
    player.name = (document.getElementById('set-name')?.value || player.name).trim();
    player.age = document.getElementById('set-age')?.value || player.age;
    player.ground = document.getElementById('set-ground')?.value || player.ground;
    player.parentContact = (document.getElementById('set-parent-contact')?.value || '').trim();
    savePlayerData(player);
    renderDashboard();
    if (savedMsg) {
      savedMsg.textContent = 'Account settings saved!';
      setTimeout(() => {
        savedMsg.textContent = '';
      }, 2600);
    }
  });

  // Reset / Register Another Player
  document.getElementById('btn-reset-registration')?.addEventListener('click', () => {
    try {
      localStorage.removeItem(PLAYER_KEY);
    } catch (_) {}
    regForm?.reset();
    prefillRegistration();
    showView('register');
  });

  /* ------------------------------------------------------------------------
     Initial Route Resolution (Supports direct ?tab=coaches|locations|profile)
     ------------------------------------------------------------------------ */
  const params = new URLSearchParams(window.location.search);
  const existing = getPlayerData();
  const requestedTab = params.get('tab');
  const validTabs = ['locations', 'coaches', 'profile'];

  if (params.get('register') === '1' && !(existing && existing.registered)) {
    prefillRegistration();
    showView('register');
  } else {
    renderDashboard();
    if (requestedTab && validTabs.includes(requestedTab)) {
      activateDashTab(requestedTab);
    }
    showView('dashboard');
  }
})();
