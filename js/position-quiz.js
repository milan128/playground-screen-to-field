/* ==========================================================================
   Playground: From Screen to Field — Football Position Finder
   Interactive 4-round questionnaire, 6-position scoring engine,
   mini SVG pitch visualizer, and 6 world-famous players per position.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'playground_football_scout_v1';
  const PHOTO_CACHE_KEY = 'playground_player_photos_v1';
  const ACADEMY_PLAYER_KEY = 'playground_academy_player_v1';

  /* ------------------------------------------------------------------------
     Position Database (6 Distinct Roles + 6 World-Famous Players Each)
     ------------------------------------------------------------------------ */
  const POSITIONS = {
    striker: {
      id: 'striker',
      code: 'ST',
      name: 'Striker / Center Forward',
      shortName: 'Striker',
      tagline: 'Clinical Finisher & Box Predator',
      accent: '#FF595E',
      pitchCoords: { x: 245, y: 80 },
      summary:
        'You thrive under pressure near goal, love putting the ball in the back of the net, and bring sharp attacking instincts inside the penalty box.',
      trainingTip:
        'Practice first-touch finishing with both feet, quick runs behind defenders, and composed 1v1 finishes.',
      players: [
        { name: 'Kylian Mbappé', country: 'France', badge: 'FR', wikiTitle: 'Kylian_Mbappé', style: 'Explosive pace & lethal 1v1 finishing' },
        { name: 'Erling Haaland', country: 'Norway', badge: 'NO', wikiTitle: 'Erling_Haaland', style: 'Power, movement & pure box instincts' },
        { name: 'Robert Lewandowski', country: 'Poland', badge: 'PL', wikiTitle: 'Robert_Lewandowski', style: 'Clinical positioning & two-footed strikes' },
        { name: 'Harry Kane', country: 'England', badge: 'EN', wikiTitle: 'Harry_Kane', style: 'Complete #9 finisher & smart link-up play' },
        { name: 'Lautaro Martínez', country: 'Argentina', badge: 'AR', wikiTitle: 'Lautaro_Martínez', style: 'Relentless pressing & sharp penalty-box runs' },
        { name: 'Cristiano Ronaldo', country: 'Portugal', badge: 'PT', wikiTitle: 'Cristiano_Ronaldo', style: 'Aerial leap, power shots & clutch goals' },
      ],
    },
    winger: {
      id: 'winger',
      code: 'LW / RW',
      name: 'Winger / Wide Forward',
      shortName: 'Winger',
      tagline: 'Electric Dribbler & Touchline Spark',
      accent: '#FF8C42',
      pitchCoords: { x: 222, y: 30 },
      summary:
        'You love taking defenders on 1v1, stretching the pitch with speed and flair, and either cutting inside to score or whipping in dangerous assists.',
      trainingTip:
        'Sharpen your change of pace, close-control dribbling at speed, and weak-foot crosses or cut-ins.',
      players: [
        { name: 'Vinícius Júnior', country: 'Brazil', badge: 'BR', pos: 'LW', wikiTitle: 'Vinícius_Júnior', style: 'Fearless 1v1 flair & blistering wing runs' },
        { name: 'Bukayo Saka', country: 'England', badge: 'EN', pos: 'RW', wikiTitle: 'Bukayo_Saka', style: 'Smart cut-ins, balance & clutch end product' },
        { name: 'Lamine Yamal', country: 'Spain', badge: 'ES', pos: 'RW', wikiTitle: 'Lamine_Yamal', style: 'Creative dribbling, vision & curled finishes' },
        { name: 'Mohamed Salah', country: 'Egypt', badge: 'EG', pos: 'RW', wikiTitle: 'Mohamed_Salah', style: 'Direct speed, sharp diagonals & goal instinct' },
        { name: 'Lionel Messi', country: 'Argentina', badge: 'AR', pos: 'RW', wikiTitle: 'Lionel_Messi', style: 'Unmatched close control, vision & magic left foot' },
        { name: 'Rafael Leão', country: 'Portugal', badge: 'PT', pos: 'LW', wikiTitle: 'Rafael_Leão', style: 'Long-stride acceleration & effortless 1v1 bursts' },
      ],
    },
    playmaker: {
      id: 'playmaker',
      code: 'CAM / CM',
      name: 'Attacking / Playmaker Midfielder',
      shortName: 'Playmaker Midfielder',
      tagline: 'Creative Architect & Assist Maestro',
      accent: '#7209B7',
      pitchCoords: { x: 185, y: 80 },
      summary:
        'You see passes before anyone else, light up when a teammate finishes your through ball, and love dictating the rhythm of every attack.',
      trainingTip:
        'Keep scanning the pitch before receiving the ball, work on quick turns under pressure, and master weighted through passes.',
      players: [
        { name: 'Jude Bellingham', country: 'England', badge: 'EN', wikiTitle: 'Jude_Bellingham', style: 'Dynamic driving runs & late box arrivals' },
        { name: 'Kevin De Bruyne', country: 'Belgium', badge: 'BE', wikiTitle: 'Kevin_De_Bruyne', style: 'Pinpoint crossing & laser through balls' },
        { name: 'Pedri', country: 'Spain', badge: 'ES', wikiTitle: 'Pedri', style: 'Silky press resistance & effortless tempo control' },
        { name: 'Martin Ødegaard', country: 'Norway', badge: 'NO', wikiTitle: 'Martin_Ødegaard', style: 'Clever pockets of space & creative leadership' },
        { name: 'Luka Modrić', country: 'Croatia', badge: 'HR', wikiTitle: 'Luka_Modrić', style: 'Outside-foot magic, poise & 360° vision' },
        { name: 'Jamal Musiala', country: 'Germany', badge: 'DE', wikiTitle: 'Jamal_Musiala', style: 'Tight-space gliding dribbles & quick combinations' },
      ],
    },
    dm: {
      id: 'dm',
      code: 'CDM / CM',
      name: 'Box-to-Box / Defensive Midfielder',
      shortName: 'Central / Defensive Midfielder',
      tagline: 'Engine Room & Pitch General',
      accent: '#00A896',
      pitchCoords: { x: 138, y: 80 },
      summary:
        'You bring unstoppable energy, break up dangerous attacks in the middle of the field, and immediately spark your team forward with smart passing.',
      trainingTip:
        'Train your first-time passing angles, interception timing, and endurance so you own the center circle for 90 minutes.',
      players: [
        { name: 'Rodri', country: 'Spain', badge: 'ES', wikiTitle: 'Rodri_(footballer,_born_1996)', style: 'Calm game control, interceptions & clutch strikes' },
        { name: 'Declan Rice', country: 'England', badge: 'EN', wikiTitle: 'Declan_Rice', style: 'Powerful ball-winning & surging box-to-box runs' },
        { name: 'Federico Valverde', country: 'Uruguay', badge: 'UY', wikiTitle: 'Federico_Valverde', style: 'Relentless engine, speed & thunderous shots' },
        { name: "N'Golo Kanté", country: 'France', badge: 'FR', wikiTitle: "N'Golo_Kanté", style: 'Everywhere on the pitch with clean ball recoveries' },
        { name: 'Aurélien Tchouaméni', country: 'France', badge: 'FR', wikiTitle: 'Aurélien_Tchouaméni', style: 'Physical shield, aerial strength & crisp distribution' },
        { name: 'Eduardo Camavinga', country: 'France', badge: 'FR', wikiTitle: 'Eduardo_Camavinga', style: 'Press-breaking turns & fearless slide tackles' },
      ],
    },
    defender: {
      id: 'defender',
      code: 'CB / FB',
      name: 'Defender (Center-Back / Full-Back)',
      shortName: 'Defender',
      tagline: 'Fearless Wall & Counter-Attack Starter',
      accent: '#2EB85C',
      pitchCoords: { x: 84, y: 80 },
      summary:
        'You take pride in shutting opponents down, reading danger early, winning clean tackles, and launching attacks smoothly from the back.',
      trainingTip:
        'Focus on body positioning when jockeying attackers, communicating loudly with teammates, and calm passing out from the back.',
      players: [
        { name: 'Virgil van Dijk', country: 'Netherlands', badge: 'NL', pos: 'CB', wikiTitle: 'Virgil_van_Dijk', style: 'Commanding presence, aerial dominance & poise' },
        { name: 'William Saliba', country: 'France', badge: 'FR', pos: 'CB', wikiTitle: 'William_Saliba', style: 'Recovery pace, timing & icy composure' },
        { name: 'Achraf Hakimi', country: 'Morocco', badge: 'MA', pos: 'RB', wikiTitle: 'Achraf_Hakimi', style: 'Jet-speed overlapping runs & relentless wing play' },
        { name: 'Rúben Dias', country: 'Portugal', badge: 'PT', pos: 'CB', wikiTitle: 'Rúben_Dias', style: 'Vocal organizer, brave blocks & rock-solid duels' },
        { name: 'Joško Gvardiol', country: 'Croatia', badge: 'HR', pos: 'LB', wikiTitle: 'Joško_Gvardiol', style: 'Two-way versatility, strength & ball-carrying' },
        { name: 'Trent Alexander-Arnold', country: 'England', badge: 'EN', pos: 'RB', wikiTitle: 'Trent_Alexander-Arnold', style: 'Quarterback passing range from the back line' },
      ],
    },
    goalkeeper: {
      id: 'goalkeeper',
      code: 'GK',
      name: 'Goalkeeper',
      shortName: 'Goalkeeper',
      tagline: 'Last Line Hero & Box Commander',
      accent: '#1982C4',
      pitchCoords: { x: 28, y: 80 },
      summary:
        'You stay cool when it matters most, love pulling off heroic saves, and enjoy seeing the entire pitch to organize your defense and launch counter-attacks.',
      trainingTip:
        'Drill quick footwork, reaction saves, confident catching under high balls, and accurate throws or passes to start counters.',
      players: [
        { name: 'Thibaut Courtois', country: 'Belgium', badge: 'BE', wikiTitle: 'Thibaut_Courtois', style: 'Towering reach & clutch 1v1 shot-stopping' },
        { name: 'Alisson Becker', country: 'Brazil', badge: 'BR', wikiTitle: 'Alisson_Becker', style: 'Sweeper-keeper calm, reflexes & crisp distribution' },
        { name: 'Emiliano Martínez', country: 'Argentina', badge: 'AR', wikiTitle: 'Emiliano_Martínez', style: 'Big-moment penalty hero & commanding box presence' },
        { name: 'Gianluigi Donnarumma', country: 'Italy', badge: 'IT', wikiTitle: 'Gianluigi_Donnarumma', style: 'Cat-like reflexes & massive frame across goal' },
        { name: 'Manuel Neuer', country: 'Germany', badge: 'DE', wikiTitle: 'Manuel_Neuer', style: 'Revolutionary sweeper-keeper & fearless positioning' },
        { name: 'Marc-André ter Stegen', country: 'Germany', badge: 'DE', wikiTitle: 'Marc-André_ter_Stegen', style: 'Razor-sharp footwork & pinpoint passing from goal' },
      ],
    },
  };

  /* ------------------------------------------------------------------------
     Pro-Player & Custom Skill Keyword Dictionaries
     ------------------------------------------------------------------------ */
  const PRO_PLAYER_MAP = {
    striker: [
      'mbappe', 'mbappé', 'haaland', 'lewandowski', 'kane', 'ronaldo', 'cr7',
      'lautaro', 'benzema', 'suarez', 'suárez', 'drogba', 'henry', 'zlatan',
      'ibrahimovic', 'osimhen', 'alvarez', 'álvarez', 'gyokeres', 'isak', 'nunez', 'r9',
      'aguero', 'agust', 'rooney', 'van persie', 'torres', 'cavani', 'lukaku', 'vlahovic',
    ],
    winger: [
      'messi', 'vinicius', 'vinícius', 'vini', 'saka', 'yamal', 'salah', 'leao', 'leão',
      'neymar', 'foden', 'raphinha', 'rodrygo', 'son', 'dembele', 'dembélé', 'rashford',
      'diaz', 'díaz', 'kvara', 'hazard', 'ronaldinho', 'bale', 'robben', 'mahrez',
      'palmer', 'grealish', 'martinelli', 'mane', 'mané', 'ribery', 'sane', 'sané', 'garnacho', 'nico williams',
    ],
    playmaker: [
      'bellingham', 'de bruyne', 'kdb', 'pedri', 'odegaard', 'ødegaard', 'modric', 'modrić',
      'musiala', 'wirtz', 'bruno', 'fernandes', 'iniesta', 'xavi', 'zidane', 'ozil', 'özil',
      'kaka', 'kaká', 'kroos', 'bernardo', 'silva', 'gavi', 'mac allister', 'olmo', 'maddison', 'guler', 'güler',
    ],
    dm: [
      'rodri', 'rice', 'valverde', 'kante', 'kanté', 'tchouameni', 'tchouaméni', 'camavinga',
      'casemiro', 'busquets', 'caicedo', 'barella', 'kimmich', 'gerrard', 'lampard', 'vieira',
      'pirlo', 'tonali', 'gravenberch', 'enzo', 'guimaraes', 'ugarte', 'zubimendi', 'reijnders',
    ],
    defender: [
      'van dijk', 'vvd', 'saliba', 'hakimi', 'dias', 'gvardiol', 'trent', 'alexander-arnold',
      'ramos', 'maldini', 'roberto carlos', 'carvajal', 'davies', 'theo', 'hernandez',
      'bastoni', 'rudiger', 'rüdiger', 'araujo', 'walker', 'marcelo', 'puyol', 'gabriel',
      'cubarsi', 'cubarsí', 'kounde', 'koundé', 'stones', 'robertson', 'frimpong', 'konate', 'konaté',
    ],
    goalkeeper: [
      'courtois', 'alisson', 'martinez', 'martínez', 'dibu', 'donnarumma', 'neuer',
      'ter stegen', 'oblak', 'ederson', 'buffon', 'casillas', 'raya', 'vicario',
      'sommer', 'de gea', 'cech', 'čech', 'van der sar', 'pickford', 'onana', 'maignan', 'costa',
    ],
  };

  const CUSTOM_SKILL_KEYWORDS = {
    striker: ['goal', 'finish', 'volley', 'bicycle', 'shoot', 'shot', 'knuckleball', 'penalty', 'chip', 'lob', 'strike'],
    winger: ['dribble', 'stepover', 'step-over', 'elastico', 'rainbow', 'nutmeg', 'trick', 'skill', 'sprint', 'cross', 'cut in', 'curve', 'finesse', 'rabona', 'feint'],
    playmaker: ['pass', 'through', 'vision', 'assist', 'free kick', 'freekick', 'playmak', 'turn', 'roulette', 'first touch', 'control', 'outside foot', 'trivela'],
    dm: ['stamina', 'press', 'intercept', 'recover', 'shield', 'switch play', 'box to box', 'endurance', 'work rate', 'midfield'],
    defender: ['tackle', 'slide', 'block', 'header', 'head', 'clear', 'mark', 'jockey', 'defend', 'long throw', 'physical', 'wall'],
    goalkeeper: ['dive', 'save', 'reflex', 'catch', 'punch', 'goalie', 'keeper', 'gk', 'goalkeep', 'parry', 'sweep'],
  };

  const SKILL_LABELS = {
    dribbling: 'Dribbling & Tricks',
    shooting: 'Powerful Shooting',
    passing: 'Through Passes & Vision',
    tackling: 'Tackling & Interceptions',
    reflexes: 'Diving & Shot-Stopping',
    crossing: 'Speed & Crossing',
    aerial: 'Heading & Aerial Duels',
    stamina: 'Non-Stop Stamina',
  };

  const FOOT_LABELS = {
    right: 'Right Foot',
    left: 'Left Foot',
    both: 'Both Feet',
  };

  const FREQ_LABELS = {
    daily: 'Plays Every Day',
    several: 'Plays 3–5× / Week',
    weekly: 'Plays 1–2× / Week',
    starting: 'Just Getting Started',
  };

  const EXP_LABELS = {
    tournaments: 'Tournament Veteran',
    school: 'Match Experienced',
    friendly: 'Friendly Kickabouts',
    not_yet: 'Ready for First Match',
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const quizRoot = document.getElementById('position-quiz');
  if (!quizRoot) return;

  const formEl = document.getElementById('quiz-form');
  const stepPanels = Array.from(quizRoot.querySelectorAll('[data-quiz-step]'));
  const stepIndicators = Array.from(quizRoot.querySelectorAll('[data-step-dot]'));
  const progressFill = document.getElementById('quiz-progress-fill');
  const stepCounterText = document.getElementById('quiz-step-label');
  const prevBtn = document.getElementById('quiz-prev-btn');
  const nextBtn = document.getElementById('quiz-next-btn');
  const submitBtn = document.getElementById('quiz-submit-btn');
  const errorBanner = document.getElementById('quiz-error');
  const resultContainer = document.getElementById('quiz-result');
  const formWrapper = document.getElementById('quiz-form-wrapper');

  let currentStep = 1;
  const totalSteps = stepPanels.length;

  /* ------------------------------------------------------------------------
     Quick-Pick Helper Chips (Club & World Cup Country)
     ------------------------------------------------------------------------ */
  quizRoot.querySelectorAll('[data-quick-fill]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const targetId = chip.dataset.quickFill;
      const value = chip.dataset.value || chip.textContent.trim();
      const input = document.getElementById(targetId);
      if (input) {
        input.value = value;
        input.focus();
      }
      // Highlight active quick chip within its group
      const group = chip.closest('.quick-chips');
      if (group) {
        group.querySelectorAll('[data-quick-fill]').forEach((c) => c.classList.remove('is-selected'));
      }
      chip.classList.add('is-selected');
    });
  });

  // Toggle skill chip styling cleanly on checkbox change
  quizRoot.querySelectorAll('.skill-chip input[type="checkbox"]').forEach((checkbox) => {
    const sync = () => {
      checkbox.closest('.skill-chip')?.classList.toggle('is-selected', checkbox.checked);
    };
    checkbox.addEventListener('change', sync);
    sync();
  });

  // Toggle option card styling on radio change
  quizRoot.querySelectorAll('.option-card input[type="radio"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const group = radio.closest('.option-grid');
      if (!group) return;
      group.querySelectorAll('.option-card').forEach((card) => {
        const input = card.querySelector('input[type="radio"]');
        card.classList.toggle('is-selected', Boolean(input && input.checked));
      });
      hideError();
    });
  });

  /* ------------------------------------------------------------------------
     Stepper Navigation & Validation
     ------------------------------------------------------------------------ */
  function showError(msg) {
    if (!errorBanner) return;
    errorBanner.textContent = msg;
    errorBanner.classList.add('is-visible');
  }

  function hideError() {
    if (!errorBanner) return;
    errorBanner.textContent = '';
    errorBanner.classList.remove('is-visible');
  }

  function validateStep(step) {
    hideError();

    if (step === 1) {
      const nameInput = document.getElementById('quiz-name');
      if (!nameInput || !nameInput.value.trim()) {
        showError('Please enter your name so we can personalize your Football Scout Card!');
        nameInput?.focus();
        return false;
      }
      return true;
    }

    if (step === 2) {
      const pos = formEl.querySelector('input[name="preferredPosition"]:checked');
      const foot = formEl.querySelector('input[name="preferredFoot"]:checked');
      const freq = formEl.querySelector('input[name="playFrequency"]:checked');
      const exp = formEl.querySelector('input[name="matchExperience"]:checked');
      if (!pos || !foot || !freq || !exp) {
        showError('Please answer all 4 quick questions in Round 2 before continuing.');
        return false;
      }
      return true;
    }

    if (step === 3) {
      const speed = formEl.querySelector('input[name="speed"]:checked');
      if (!speed) {
        showError('Please pick your speed rating in Round 3!');
        return false;
      }
      return true;
    }

    if (step === 4) {
      const goalOrStop = formEl.querySelector('input[name="goalOrStop"]:checked');
      const assistJoy = formEl.querySelector('input[name="assistJoy"]:checked');
      const pitchZone = formEl.querySelector('input[name="pitchZone"]:checked');
      if (!goalOrStop || !assistJoy || !pitchZone) {
        showError('Almost done! Please answer all 3 match-day instinct questions.');
        return false;
      }
      return true;
    }

    return true;
  }

  function goToStep(step) {
    currentStep = Math.max(1, Math.min(totalSteps, step));
    hideError();

    stepPanels.forEach((panel) => {
      const panelNum = Number(panel.dataset.quizStep);
      panel.classList.toggle('is-active', panelNum === currentStep);
    });

    stepIndicators.forEach((dot) => {
      const dotNum = Number(dot.dataset.stepDot);
      dot.classList.toggle('is-active', dotNum === currentStep);
      dot.classList.toggle('is-complete', dotNum < currentStep);
    });

    if (progressFill) {
      progressFill.style.width = `${(currentStep / totalSteps) * 100}%`;
    }

    if (stepCounterText) {
      const titles = [
        'Round 1 of 4 — Your Football Identity',
        'Round 2 of 4 — Your Game & Strong Foot',
        'Round 3 of 4 — Speed & Skills Arsenal',
        'Round 4 of 4 — Match-Day Instincts',
      ];
      stepCounterText.textContent = titles[currentStep - 1] || `Round ${currentStep} of ${totalSteps}`;
    }

    if (prevBtn) prevBtn.style.visibility = currentStep === 1 ? 'hidden' : 'visible';
    if (nextBtn) nextBtn.style.display = currentStep < totalSteps ? 'inline-flex' : 'none';
    if (submitBtn) submitBtn.style.display = currentStep === totalSteps ? 'inline-flex' : 'none';
  }

  prevBtn?.addEventListener('click', () => goToStep(currentStep - 1));
  nextBtn?.addEventListener('click', () => {
    if (validateStep(currentStep)) {
      goToStep(currentStep + 1);
    }
  });

  /* ------------------------------------------------------------------------
     Scoring Engine
     ------------------------------------------------------------------------ */
  function matchPlayersInText(text, scores, weight) {
    const clean = (text || '').toLowerCase().trim();
    if (!clean) return;
    Object.entries(PRO_PLAYER_MAP).forEach(([posId, names]) => {
      if (names.some((n) => clean.includes(n))) {
        scores[posId] += weight;
      }
    });
  }

  function matchCustomSkills(text, scores) {
    const clean = (text || '').toLowerCase().trim();
    if (!clean) return;
    Object.entries(CUSTOM_SKILL_KEYWORDS).forEach(([posId, keywords]) => {
      let hits = 0;
      keywords.forEach((kw) => {
        if (clean.includes(kw)) hits += 1;
      });
      if (hits > 0) {
        scores[posId] += Math.min(3, hits * 1.25);
      }
    });
  }

  function computeRecommendation(data) {
    const scores = {
      striker: 0,
      winger: 0,
      playmaker: 0,
      dm: 0,
      defender: 0,
      goalkeeper: 0,
    };

    // 1. Preferred position liked (Q5)
    switch (data.preferredPosition) {
      case 'striker':
        scores.striker += 4;
        scores.winger += 1.5;
        break;
      case 'winger':
        scores.winger += 4;
        scores.striker += 1;
        scores.playmaker += 1;
        break;
      case 'midfielder':
        scores.playmaker += 3.5;
        scores.dm += 3;
        break;
      case 'defender':
        scores.defender += 4.5;
        scores.dm += 1.5;
        break;
      case 'goalkeeper':
        scores.goalkeeper += 5.5;
        break;
      default:
        // "unsure" — let traits decide cleanly
        break;
    }

    // 2. Strongest foot subtle nuance (Q6)
    if (data.preferredFoot === 'both') {
      scores.playmaker += 1.2;
      scores.striker += 0.8;
      scores.winger += 0.8;
    } else if (data.preferredFoot === 'left') {
      scores.winger += 0.8;
      scores.defender += 0.5;
    }

    // 3. Speed (Q9)
    switch (data.speed) {
      case 'lightning':
        scores.winger += 4;
        scores.striker += 2.5;
        scores.defender += 0.8;
        break;
      case 'quick':
        scores.winger += 2.5;
        scores.striker += 1.8;
        scores.playmaker += 1.5;
        scores.dm += 1;
        break;
      case 'steady':
        scores.dm += 2.8;
        scores.defender += 2.8;
        scores.striker += 1;
        break;
      case 'tactical':
        scores.playmaker += 3;
        scores.goalkeeper += 2.5;
        scores.defender += 2;
        scores.dm += 1.5;
        break;
    }

    // 4. Multi-select football skills (Q10)
    const skillWeights = {
      dribbling: { winger: 3.5, playmaker: 2.2, striker: 1.2 },
      shooting: { striker: 3.8, winger: 2, playmaker: 1.2 },
      passing: { playmaker: 4, dm: 2.5, defender: 1 },
      tackling: { defender: 4, dm: 3.5 },
      reflexes: { goalkeeper: 6.5 },
      crossing: { winger: 3.5, defender: 1.8, playmaker: 1.2 },
      aerial: { defender: 3.2, striker: 2.5, goalkeeper: 1.5, dm: 1 },
      stamina: { dm: 3.5, winger: 1.8, defender: 1.5, playmaker: 1.2 },
    };

    data.skills.forEach((skill) => {
      const weights = skillWeights[skill];
      if (!weights) return;
      Object.entries(weights).forEach(([pos, pts]) => {
        scores[pos] += pts;
      });
    });

    // Custom skills free text (Q10b)
    matchCustomSkills(data.customSkills, scores);

    // 5. Pro player inspirations (Q4 & Q11)
    matchPlayersInText(data.favPlayer, scores, 1.2);
    matchPlayersInText(data.playLike, scores, 2.5);

    // 6. Score a goal vs Stop opponents (Q12)
    switch (data.goalOrStop) {
      case 'score':
        scores.striker += 4.5;
        scores.winger += 3;
        scores.playmaker += 1.2;
        break;
      case 'assist':
        scores.playmaker += 4.8;
        scores.winger += 2.4;
        scores.dm += 1.2;
        break;
      case 'stop':
        scores.defender += 4.8;
        scores.dm += 3.2;
        scores.goalkeeper += 2;
        break;
      case 'save':
        scores.goalkeeper += 6.5;
        scores.defender += 1.5;
        break;
    }

    // 7. Joy when teammate scores from your pass (Q13)
    switch (data.assistJoy) {
      case 'love_assists':
        scores.playmaker += 4;
        scores.winger += 2.2;
        scores.dm += 1.5;
        break;
      case 'team_first':
        scores.dm += 2.2;
        scores.defender += 2;
        scores.goalkeeper += 1.8;
        scores.playmaker += 1.2;
        break;
      case 'prefer_scoring':
        scores.striker += 3.8;
        scores.winger += 1.5;
        break;
    }

    // 8. Natural pitch zone instinct (Q14)
    switch (data.pitchZone) {
      case 'box':
        scores.striker += 4.2;
        break;
      case 'wings':
        scores.winger += 4.2;
        break;
      case 'center':
        scores.playmaker += 3.2;
        scores.dm += 2.8;
        break;
      case 'backline':
        scores.defender += 4.5;
        scores.dm += 1.2;
        break;
      case 'goalposts':
        scores.goalkeeper += 6;
        break;
    }

    // Rank positions
    const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const primaryId = ranked[0][0];
    const secondaryId = ranked[1][0];
    const primaryScore = ranked[0][1];
    const totalTop = Math.max(1, ranked[0][1] + ranked[1][1] + ranked[2][1]);
    const matchPct = Math.min(98, Math.max(76, Math.round((primaryScore / totalTop) * 100 + 38)));

    // Foot / speed role specialty flavor
    let roleFlavor = POSITIONS[primaryId].name;
    let pitchCoords = { ...POSITIONS[primaryId].pitchCoords };
    let pitchBadge = POSITIONS[primaryId].code.split(' ')[0];

    if (primaryId === 'winger') {
      if (data.preferredFoot === 'left') {
        roleFlavor = 'Right Winger (Cut-Inside Left Foot)';
        pitchCoords = { x: 220, y: 132 };
        pitchBadge = 'RW';
      } else if (data.preferredFoot === 'right') {
        roleFlavor = 'Left Winger (Inverted Right Foot)';
        pitchCoords = { x: 220, y: 28 };
        pitchBadge = 'LW';
      } else {
        roleFlavor = 'Two-Footed Winger (LW / RW)';
        pitchCoords = { x: 224, y: 28 };
        pitchBadge = 'W';
      }
    } else if (primaryId === 'defender') {
      if (data.speed === 'lightning' || data.speed === 'quick' || data.skills.includes('crossing')) {
        if (data.preferredFoot === 'left') {
          roleFlavor = 'Attacking Left-Back (LB)';
          pitchCoords = { x: 96, y: 28 };
          pitchBadge = 'LB';
        } else {
          roleFlavor = 'Attacking Right-Back / Wing-Back (RB)';
          pitchCoords = { x: 96, y: 132 };
          pitchBadge = 'RB';
        }
      } else {
        roleFlavor = 'Commanding Center-Back (CB)';
        pitchCoords = { x: 82, y: 80 };
        pitchBadge = 'CB';
      }
    }

    return {
      primary: POSITIONS[primaryId],
      secondary: POSITIONS[secondaryId],
      roleFlavor,
      pitchCoords,
      pitchBadge,
      matchPct,
    };
  }

  /* ------------------------------------------------------------------------
     Dynamic Personalized Scout Explanation
     ------------------------------------------------------------------------ */
  function buildPersonalizedReasons(data, rec) {
    const reasons = [];

    if (data.goalOrStop === 'score') {
      reasons.push('you love the thrill of scoring decisive goals');
    } else if (data.goalOrStop === 'assist') {
      reasons.push('you love unlocking defenses with clever passes');
    } else if (data.goalOrStop === 'stop') {
      reasons.push('you take pride in stopping opponents from scoring');
    } else if (data.goalOrStop === 'save') {
      reasons.push('you love stepping up for match-winning saves');
    }

    if (data.assistJoy === 'love_assists') {
      reasons.push('setting up teammates gives you huge joy');
    } else if (data.assistJoy === 'prefer_scoring') {
      reasons.push('you bring a natural goal-scorer mentality');
    } else {
      reasons.push('you play with a team-first mindset');
    }

    if (data.speed === 'lightning' || data.speed === 'quick') {
      reasons.push('your speed lets you win key races across the field');
    } else if (data.speed === 'tactical') {
      reasons.push('your sharp reading of the game puts you in the right spot early');
    } else {
      reasons.push('your steady strength makes you dependable in duels');
    }

    const pickedSkills = data.skills.map((s) => SKILL_LABELS[s]).filter(Boolean);
    if (pickedSkills.length > 0) {
      reasons.push(`your strengths in ${pickedSkills.slice(0, 2).join(' and ')} fit ${rec.primary.shortName} naturally`);
    }

    const introName = escapeHtml(data.name);
    const lowerSummary =
      rec.primary.summary.charAt(0).toLowerCase() + rec.primary.summary.slice(1);
    const playLikeNote = data.playLike
      ? ` Channeling a bit of <strong>${escapeHtml(data.playLike)}</strong> fits this role nicely too.`
      : '';

    return `<strong>${introName}</strong>, ${lowerSummary} Based on your answers, ${reasons.join(', ')}.${playLikeNote}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     Mini SVG Football Pitch Renderer
     ------------------------------------------------------------------------ */
  function renderPitchSvg(rec) {
    const p = rec.pitchCoords;
    const s = rec.secondary.pitchCoords;
    const accent = rec.primary.accent;

    return `
      <svg class="scout-pitch-svg" viewBox="0 0 300 160" role="img" aria-label="Football pitch highlighting ${escapeHtml(rec.roleFlavor)}">
        <defs>
          <linearGradient id="pitch-grass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#229954" />
            <stop offset="50%" stop-color="#27AE60" />
            <stop offset="100%" stop-color="#229954" />
          </linearGradient>
        </defs>
        <!-- Grass stripes -->
        <rect x="0" y="0" width="300" height="160" rx="14" fill="url(#pitch-grass)" />
        <rect x="30" y="0" width="30" height="160" fill="#FFFFFF" opacity="0.06" />
        <rect x="90" y="0" width="30" height="160" fill="#FFFFFF" opacity="0.06" />
        <rect x="150" y="0" width="30" height="160" fill="#FFFFFF" opacity="0.06" />
        <rect x="210" y="0" width="30" height="160" fill="#FFFFFF" opacity="0.06" />
        <rect x="270" y="0" width="30" height="160" fill="#FFFFFF" opacity="0.06" />

        <!-- Pitch markings -->
        <rect x="12" y="10" width="276" height="140" rx="4" fill="none" stroke="rgba(255,255,255,0.82)" stroke-width="2" />
        <line x1="150" y1="10" x2="150" y2="150" stroke="rgba(255,255,255,0.82)" stroke-width="2" />
        <circle cx="150" cy="80" r="24" fill="none" stroke="rgba(255,255,255,0.82)" stroke-width="2" />
        <circle cx="150" cy="80" r="2.5" fill="#FFFFFF" />

        <!-- Left Penalty Box (Our Goal) -->
        <rect x="12" y="42" width="42" height="76" fill="none" stroke="rgba(255,255,255,0.82)" stroke-width="2" />
        <rect x="12" y="60" width="16" height="40" fill="none" stroke="rgba(255,255,255,0.82)" stroke-width="2" />
        <!-- Right Penalty Box (Attacking Goal) -->
        <rect x="246" y="42" width="42" height="76" fill="none" stroke="rgba(255,255,255,0.82)" stroke-width="2" />
        <rect x="272" y="60" width="16" height="40" fill="none" stroke="rgba(255,255,255,0.82)" stroke-width="2" />

        <!-- Attack direction subtle label -->
        <text x="150" y="144" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="8.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif" letter-spacing="1.2">
          DEFEND &larr;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;ATTACK &rarr;
        </text>

        <!-- Secondary position soft marker -->
        <circle cx="${s.x}" cy="${s.y}" r="8" fill="#FFFFFF" opacity="0.28" />
        <circle cx="${s.x}" cy="${s.y}" r="4.5" fill="#FFFFFF" opacity="0.85" />

        <!-- Primary position glowing marker -->
        <circle cx="${p.x}" cy="${p.y}" r="22" fill="${accent}" opacity="0.28" class="pitch-pulse" />
        <circle cx="${p.x}" cy="${p.y}" r="13" fill="${accent}" stroke="#FFFFFF" stroke-width="3" />
        <text x="${p.x}" y="${p.y + 3.5}" text-anchor="middle" fill="#FFFFFF" font-size="8.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">
          ${escapeHtml(rec.pitchBadge || rec.primary.code.split(' ')[0])}
        </text>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     Player Portrait Fetching & Caching (Wikipedia REST Summary API)
     ------------------------------------------------------------------------ */
  function getPlayerInitials(name) {
    const parts = String(name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return 'FP';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function readPhotoCache() {
    try {
      const raw = localStorage.getItem(PHOTO_CACHE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function writePhotoCache(cache) {
    try {
      localStorage.setItem(PHOTO_CACHE_KEY, JSON.stringify(cache));
    } catch (_) {
      // Ignore storage quota or private-mode errors
    }
  }

  function applyPhotoToCard(imgEl, url) {
    if (!imgEl || !url) return;
    const mediaEl = imgEl.closest('.pro-player-media');

    imgEl.onload = () => {
      imgEl.classList.add('is-loaded');
      mediaEl?.classList.add('has-photo');
      mediaEl?.classList.remove('is-loading');
    };

    imgEl.onerror = () => {
      imgEl.classList.remove('is-loaded');
      mediaEl?.classList.remove('has-photo', 'is-loading');
    };

    imgEl.src = url;
  }

  function hydratePlayerPhotos(players) {
    const cache = readPhotoCache();

    players.forEach((player, idx) => {
      const imgEl = resultContainer.querySelector(`[data-player-photo="${idx}"]`);
      const mediaEl = imgEl?.closest('.pro-player-media');
      if (!imgEl || !player.wikiTitle) return;

      const cachedUrl = cache[player.wikiTitle];
      if (cachedUrl) {
        applyPhotoToCard(imgEl, cachedUrl);
        return;
      }

      mediaEl?.classList.add('is-loading');
      const endpoint = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(player.wikiTitle)}`;

      fetch(endpoint, { headers: { Accept: 'application/json' } })
        .then((res) => (res.ok ? res.json() : null))
        .then((payload) => {
          const thumbUrl = payload?.thumbnail?.source || payload?.originalimage?.source || '';
          if (thumbUrl) {
            const latestCache = readPhotoCache();
            latestCache[player.wikiTitle] = thumbUrl;
            writePhotoCache(latestCache);
            applyPhotoToCard(imgEl, thumbUrl);
          } else {
            mediaEl?.classList.remove('is-loading');
          }
        })
        .catch(() => {
          mediaEl?.classList.remove('is-loading');
        });
    });
  }

  /* ------------------------------------------------------------------------
     Render Final Personalized Scout Card
     ------------------------------------------------------------------------ */
  function renderResult(data, rec) {
    if (!resultContainer || !formWrapper) return;

    const profileChips = [];
    if (data.club) profileChips.push(`Club: ${data.club}`);
    if (data.country) profileChips.push(`World Cup: ${data.country}`);
    if (data.preferredFoot) profileChips.push(FOOT_LABELS[data.preferredFoot] || data.preferredFoot);
    if (data.playFrequency) profileChips.push(FREQ_LABELS[data.playFrequency] || data.playFrequency);
    if (data.matchExperience) profileChips.push(EXP_LABELS[data.matchExperience] || data.matchExperience);

    const allSkillsList = [
      ...data.skills.map((s) => SKILL_LABELS[s]).filter(Boolean),
      ...(data.customSkills
        ? data.customSkills
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : []),
    ];

    const posCodeShort = rec.primary.code.split(' ')[0];

    const playersHtml = rec.primary.players
      .map(
        (player, idx) => `
          <article class="pro-player-card">
            <div class="pro-player-media">
              <div class="pro-player-avatar" aria-hidden="true">${escapeHtml(getPlayerInitials(player.name))}</div>
              <img
                class="pro-player-photo"
                data-player-photo="${idx}"
                alt="Portrait of ${escapeHtml(player.name)}"
                loading="lazy"
                decoding="async"
                referrerpolicy="no-referrer"
              />
              <span class="pro-media-badge pro-media-badge--country">${escapeHtml(player.badge)}</span>
              <span class="pro-media-badge pro-media-badge--pos">${escapeHtml(player.pos || posCodeShort)}</span>
            </div>
            <div class="pro-player-body">
              <div class="pro-player-top">
                <span class="pro-country-name">${escapeHtml(player.country)}</span>
              </div>
              <h4>${escapeHtml(player.name)}</h4>
              <p>${escapeHtml(player.style)}</p>
            </div>
          </article>
        `
      )
      .join('');

    const featuredPlayer = rec.primary.players[0]?.name || 'a pro star';
    let isRegistered = false;
    try {
      const regRaw = localStorage.getItem(ACADEMY_PLAYER_KEY);
      if (regRaw) {
        const regObj = JSON.parse(regRaw);
        isRegistered = Boolean(regObj && regObj.registered);
      }
    } catch (_) {}

    const journeyHref = isRegistered ? './academy.html' : './academy.html?register=1';
    const journeyBtnText = isRegistered ? 'Open My Academy Dashboard →' : "Let's Get Started →";

    resultContainer.innerHTML = `
      <div class="scout-card" style="--scout-accent: ${rec.primary.accent};">
        <div class="scout-card-header">
          <div>
            <span class="scout-badge">${escapeHtml(data.name)}'s Football Scout Report</span>
            <h3>${escapeHtml(rec.roleFlavor)}</h3>
            <p class="scout-tagline">${escapeHtml(rec.primary.tagline)} &bull; <strong>${rec.matchPct}% Match</strong></p>
          </div>
          <div class="scout-secondary-pill">
            <span>Backup Fit:</span>
            <strong>${escapeHtml(rec.secondary.shortName)}</strong>
          </div>
        </div>

        <div class="scout-top-grid">
          <div class="scout-pitch-wrap">
            ${renderPitchSvg(rec)}
            <div class="pitch-legend">
              <span><i style="background:${rec.primary.accent}"></i> Primary: ${escapeHtml(rec.primary.shortName)}</span>
              <span><i style="background:#94A3B8"></i> Secondary: ${escapeHtml(rec.secondary.shortName)}</span>
            </div>
          </div>

          <div class="scout-summary-col">
            <div class="scout-chips">
              ${profileChips.map((chip) => `<span class="scout-chip">${escapeHtml(chip)}</span>`).join('')}
            </div>

            <p class="scout-explanation">${buildPersonalizedReasons(data, rec)}</p>

            ${
              allSkillsList.length
                ? `<div class="scout-skills-row">
                    <span class="scout-skills-label">Your Skills:</span>
                    ${allSkillsList
                      .slice(0, 6)
                      .map((sk) => `<span class="scout-skill-tag">${escapeHtml(sk)}</span>`)
                      .join('')}
                  </div>`
                : ''
            }

            <div class="scout-tip-box">
              <strong>Next Field Drill:</strong> ${escapeHtml(rec.primary.trainingTip)}
            </div>
          </div>
        </div>

        <div class="pro-players-section">
          <div class="pro-players-heading">
            <h4>6 World-Famous ${escapeHtml(rec.primary.shortName)}s to Watch &amp; Learn From</h4>
            ${
              data.favPlayer
                ? `<span class="fav-player-note">Your favorite player: <strong>${escapeHtml(data.favPlayer)}</strong></span>`
                : ''
            }
          </div>
          <div class="pro-players-grid">
            ${playersHtml}
          </div>
        </div>

        <div class="journey-cta-box">
          <div class="journey-cta-copy">
            <span class="journey-kicker">Academy Registered Player</span>
            <h4>&ldquo;Continue Your Football Journey to Become Like This Player!&rdquo;</h4>
            <p>Ready to train like <strong>${escapeHtml(featuredPlayer)}</strong>? Register for Playground Academy to access local pitches, youth coaches, training schedules, and your player profile.</p>
          </div>
          <a href="${journeyHref}" class="btn btn-journey-start" id="scout-lets-get-started">${journeyBtnText}</a>
        </div>

        <div class="scout-actions">
          <button type="button" class="btn btn-outline" id="quiz-retake-btn">Retake Questionnaire</button>
          <a href="./techniques.html" class="btn btn-scout-cta">Master World-Class Techniques &rarr;</a>
        </div>
      </div>
    `;

    formWrapper.style.display = 'none';
    resultContainer.style.display = 'block';

    hydratePlayerPhotos(rec.primary.players);

    const retakeBtn = document.getElementById('quiz-retake-btn');
    retakeBtn?.addEventListener('click', () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_) {}
      formEl?.reset();
      quizRoot.querySelectorAll('.option-card.is-selected, .skill-chip.is-selected, .quick-chip.is-selected').forEach((el) => {
        el.classList.remove('is-selected');
      });
      resultContainer.style.display = 'none';
      formWrapper.style.display = 'block';
      goToStep(1);
      quizRoot.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ------------------------------------------------------------------------
     Form Submission & Saved State Restore
     ------------------------------------------------------------------------ */
  function collectFormData() {
    const getVal = (id) => (document.getElementById(id)?.value || '').trim();
    const getRadio = (name) => formEl.querySelector(`input[name="${name}"]:checked`)?.value || '';
    const skills = Array.from(formEl.querySelectorAll('input[name="skills"]:checked')).map((el) => el.value);

    return {
      name: getVal('quiz-name') || 'Player',
      club: getVal('quiz-club'),
      country: getVal('quiz-country'),
      favPlayer: getVal('quiz-fav-player'),
      preferredPosition: getRadio('preferredPosition'),
      preferredFoot: getRadio('preferredFoot'),
      playFrequency: getRadio('playFrequency'),
      matchExperience: getRadio('matchExperience'),
      speed: getRadio('speed'),
      skills,
      customSkills: getVal('quiz-custom-skills'),
      playLike: getVal('quiz-play-like'),
      goalOrStop: getRadio('goalOrStop'),
      assistJoy: getRadio('assistJoy'),
      pitchZone: getRadio('pitchZone'),
    };
  }

  formEl?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateStep(totalSteps)) return;

    const data = collectFormData();
    const rec = computeRecommendation(data);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...data,
          matchedPosition: rec.roleFlavor,
          matchedShortPosition: rec.primary.shortName,
          matchedCode: rec.pitchBadge || rec.primary.code.split(' ')[0],
          featuredPlayer: rec.primary.players[0]?.name || '',
        })
      );
    } catch (_) {}

    renderResult(data, rec);
    quizRoot.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Initialize stepper (or restore saved Scout Card if previously completed)
  goToStep(1);

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.name && parsed.goalOrStop) {
        const rec = computeRecommendation(parsed);
        renderResult(parsed, rec);
      }
    }
  } catch (_) {
    // Ignore storage issues in restricted browsers
  }
})();
