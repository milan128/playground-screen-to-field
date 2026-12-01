/* ==========================================================================
   Playground: From Screen to Field — Shared Interactivity
   Zero-dependency vanilla JS for web and future mobile wrapping
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Get Started Modal (shared across portal pages)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('get-started-modal');
  const modalForm = document.getElementById('modal-form');
  const modalSuccess = document.getElementById('modal-success');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalRoleInput = document.getElementById('modal-role');

  function openModal(trigger) {
    if (!modal) return;
    const roleLabel = trigger?.dataset.modalRole || 'Playground';
    const titleText = trigger?.dataset.modalTitle || `Get Started with ${roleLabel}`;
    const descText =
      trigger?.dataset.modalDesc ||
      'Drop your info below and we will notify you as soon as your Playground portal opens in your area.';

    if (modalTitle) modalTitle.textContent = titleText;
    if (modalDesc) modalDesc.textContent = descText;
    if (modalRoleInput) modalRoleInput.value = roleLabel;

    if (modalForm) {
      modalForm.style.display = 'block';
      modalForm.reset();
    }
    if (modalSuccess) modalSuccess.classList.remove('is-visible');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');

    const firstInput = modal.querySelector('input[type="text"], input[type="email"]');
    if (firstInput) setTimeout(() => firstInput.focus(), 60);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });

  if (modal) {
    modal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      modalForm.style.display = 'none';
      if (modalSuccess) modalSuccess.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     2. Students Portal: Interactive Activity Filter & "I'm In!" Play Counter
     ------------------------------------------------------------------------ */
  const studentFilterTabs = document.querySelectorAll('[data-student-filter]');
  const studentCards = document.querySelectorAll('[data-activity-category]');
  const fieldMinsEl = document.getElementById('student-field-mins');
  const joinedCountEl = document.getElementById('student-joined-count');

  if (studentFilterTabs.length && studentCards.length) {
    studentFilterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const category = tab.dataset.studentFilter;
        studentFilterTabs.forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');

        studentCards.forEach((card) => {
          const matches = category === 'all' || card.dataset.activityCategory === category;
          card.style.display = matches ? 'flex' : 'none';
        });
      });
    });

    let baseFieldMins = 120;
    let joinedCount = 1;

    document.querySelectorAll('[data-join-activity]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.activity-card');
        if (!card) return;
        const mins = Number(card.dataset.activityMins || 30);
        const isJoined = card.classList.toggle('is-joined');

        if (isJoined) {
          btn.textContent = 'Joined!';
          baseFieldMins += mins;
          joinedCount += 1;
        } else {
          btn.textContent = "I'm In";
          baseFieldMins -= mins;
          joinedCount -= 1;
        }

        if (fieldMinsEl) fieldMinsEl.textContent = `${baseFieldMins}m`;
        if (joinedCountEl) joinedCountEl.textContent = String(joinedCount);
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Parents Portal: Interactive Screen-to-Field Balance Planner
     ------------------------------------------------------------------------ */
  const parentChecks = document.querySelectorAll('[data-parent-check]');
  const fieldBarEl = document.getElementById('parent-field-bar');
  const screenBarEl = document.getElementById('parent-screen-bar');
  const fieldPctEl = document.getElementById('parent-field-pct');
  const fieldTotalMinsEl = document.getElementById('parent-field-total');
  const goalStatusEl = document.getElementById('parent-goal-status');

  if (parentChecks.length) {
    function updateParentBalance() {
      let fieldMins = 0;
      parentChecks.forEach((row) => {
        if (row.classList.contains('is-checked')) {
          fieldMins += Number(row.dataset.mins || 0);
        }
      });

      const dailyGoal = 120;
      const pct = Math.min(100, Math.round((fieldMins / dailyGoal) * 100));
      const remaining = Math.max(0, 100 - pct);

      if (fieldBarEl) fieldBarEl.style.width = `${pct}%`;
      if (screenBarEl) screenBarEl.style.width = `${remaining}%`;
      if (fieldPctEl) fieldPctEl.textContent = `${pct}% Field Goal`;
      if (fieldTotalMinsEl) fieldTotalMinsEl.textContent = `${fieldMins} min`;

      if (goalStatusEl) {
        if (fieldMins >= 90) {
          goalStatusEl.textContent = 'Awesome balance! Daily outdoor play goal reached.';
        } else if (fieldMins >= 45) {
          goalStatusEl.textContent = 'Great progress — one more outdoor session hits the daily goal.';
        } else {
          goalStatusEl.textContent = 'Check off activities to preview a healthy screen-to-field day.';
        }
      }
    }

    parentChecks.forEach((row) => {
      const toggle = () => {
        const checked = row.classList.toggle('is-checked');
        row.setAttribute('aria-checked', String(checked));
        const box = row.querySelector('.check-box');
        if (box) box.textContent = checked ? '✓' : '';
        updateParentBalance();
      };

      row.addEventListener('click', toggle);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });

    updateParentBalance();
  }

  /* ------------------------------------------------------------------------
     4. Institutions Portal: Segment Switcher (Schools / Clubs / Community)
     ------------------------------------------------------------------------ */
  const instTabs = document.querySelectorAll('[data-inst-tab]');
  const instCards = document.querySelectorAll('[data-inst-segment]');
  const instActiveKidsEl = document.getElementById('inst-active-kids');
  const instFieldsEl = document.getElementById('inst-fields-count');

  const instMetrics = {
    all: { kids: '1,240', fields: '18' },
    schools: { kids: '680', fields: '8' },
    clubs: { kids: '340', fields: '6' },
    community: { kids: '220', fields: '4' },
  };

  if (instTabs.length && instCards.length) {
    instTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const segment = tab.dataset.instTab;
        instTabs.forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');

        instCards.forEach((card) => {
          const matches = segment === 'all' || card.dataset.instSegment === segment;
          card.style.display = matches ? 'flex' : 'none';
        });

        const metric = instMetrics[segment] || instMetrics.all;
        if (instActiveKidsEl) instActiveKidsEl.textContent = metric.kids;
        if (instFieldsEl) instFieldsEl.textContent = metric.fields;
      });
    });
  }
})();
