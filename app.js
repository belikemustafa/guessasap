(function () {
  'use strict';

  const { CLUE_LABELS, CATEGORIES, PEOPLE } = window.GUESSASAP_DATA;
  const INDIVIDUAL_CATEGORIES = CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id);

  const TOTAL_CLUES = 10;
  const DEFAULT_TOTAL_SECONDS = 50;
  const MIN_TOTAL_SECONDS = 20;
  const MAX_TOTAL_SECONDS = 150;
  const STEP_SECONDS = 10;
  const TIMER_PRESETS = [30, 50, 80, 100];

  // --- STATE ---
  const state = {
    phase: 'start', // 'start' | 'playing' | 'won' | 'lost'
    // Empty Set means "All" sections are active; otherwise union of selected section IDs
    selectedCategories: new Set(),
    // Global default time limit + per-section overrides (total seconds for all 10 clues)
    defaultSeconds: DEFAULT_TOTAL_SECONDS,
    sectionTimers: {}, // e.g. { Kannada: 80, History: 30 }
    // Active round timing
    roundTotalSeconds: DEFAULT_TOTAL_SECONDS,
    roundTimerSource: '', // section name if overridden, else ''
    wasPausedBeforeModal: false,
    deck: [],
    lastPersonName: null,
    currentPerson: null,
    elapsedMs: 0,
    revealedCount: 0,
    paused: false,
    soundEnabled: true,
    theme: 'light',
    score: 0,
    streak: 0,
    bestScore: 0,
    attempts: [],
    lastFrameTs: 0,
    rafId: null,
    endedAtTs: 0
  };

  function getRoundTotalSeconds() {
    return state.roundTotalSeconds;
  }

  function getRoundSecPerClue() {
    return state.roundTotalSeconds / TOTAL_CLUES;
  }

  function getRoundTotalMs() {
    return state.roundTotalSeconds * 1000;
  }

  function clampTotalSeconds(val) {
    const n = Math.round(Number(val) / STEP_SECONDS) * STEP_SECONDS;
    if (Number.isNaN(n)) return DEFAULT_TOTAL_SECONDS;
    return Math.max(MIN_TOTAL_SECONDS, Math.min(MAX_TOTAL_SECONDS, n));
  }

  function formatSec(sec) {
    return Number.isInteger(sec) ? String(sec) : sec.toFixed(1);
  }

  function getEffectiveSectionSeconds(sectionId) {
    if (Object.prototype.hasOwnProperty.call(state.sectionTimers, sectionId)) {
      return state.sectionTimers[sectionId];
    }
    return state.defaultSeconds;
  }

  function hasCustomTimers() {
    return (
      state.defaultSeconds !== DEFAULT_TOTAL_SECONDS ||
      Object.keys(state.sectionTimers).length > 0
    );
  }

  function resolveRoundTimer(person) {
    const personCats = person?.categories || (person?.category ? [person.category] : []);
    // Prioritize sections the player explicitly selected; if "All" is active, inspect all of the person's sections
    const relevantCats =
      state.selectedCategories.size > 0
        ? personCats.filter((c) => state.selectedCategories.has(c))
        : personCats;

    const overridden = relevantCats.filter((c) =>
      Object.prototype.hasOwnProperty.call(state.sectionTimers, c)
    );

    if (overridden.length > 0) {
      // Prefer the person's primary category if it has a custom timer; otherwise pick the matching override with the most generous limit
      let chosen = overridden[0];
      if (person?.category && overridden.includes(person.category)) {
        chosen = person.category;
      } else {
        chosen = overridden.reduce((best, cur) =>
          state.sectionTimers[cur] > state.sectionTimers[best] ? cur : best
        );
      }
      return {
        totalSeconds: state.sectionTimers[chosen],
        source: chosen
      };
    }

    return {
      totalSeconds: state.defaultSeconds,
      source: ''
    };
  }

  // --- STORAGE & THEME ---
  function loadPreferences() {
    try {
      const savedBest = parseInt(localStorage.getItem('guessasap_best') || '0', 10);
      if (!Number.isNaN(savedBest) && savedBest > 0) state.bestScore = savedBest;

      const savedSound = localStorage.getItem('guessasap_sound');
      if (savedSound === 'off') state.soundEnabled = false;

      const savedCats = JSON.parse(localStorage.getItem('guessasap_sections') || '[]');
      if (Array.isArray(savedCats)) {
        savedCats.forEach((c) => {
          if (INDIVIDUAL_CATEGORIES.includes(c)) state.selectedCategories.add(c);
        });
        if (state.selectedCategories.size === INDIVIDUAL_CATEGORIES.length) {
          state.selectedCategories.clear();
        }
      }

      const savedTimers = JSON.parse(localStorage.getItem('guessasap_timers_v1') || 'null');
      if (savedTimers && typeof savedTimers === 'object') {
        if (typeof savedTimers.defaultSeconds === 'number') {
          state.defaultSeconds = clampTotalSeconds(savedTimers.defaultSeconds);
        }
        if (savedTimers.sectionTimers && typeof savedTimers.sectionTimers === 'object') {
          Object.entries(savedTimers.sectionTimers).forEach(([catId, secs]) => {
            if (INDIVIDUAL_CATEGORIES.includes(catId) && typeof secs === 'number') {
              const clamped = clampTotalSeconds(secs);
              if (clamped !== state.defaultSeconds) {
                state.sectionTimers[catId] = clamped;
              }
            }
          });
        }
      }

      const savedTheme = localStorage.getItem('guessasap_theme');
      if (savedTheme === 'dark' || savedTheme === 'light') {
        state.theme = savedTheme;
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        state.theme = 'dark';
      }
    } catch (_) {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        state.theme = 'dark';
      }
    }
    applyTheme();
  }

  function saveSelectedSections() {
    try {
      localStorage.setItem('guessasap_sections', JSON.stringify([...state.selectedCategories]));
    } catch (_) {}
  }

  function saveTimers() {
    try {
      localStorage.setItem(
        'guessasap_timers_v1',
        JSON.stringify({
          defaultSeconds: state.defaultSeconds,
          sectionTimers: state.sectionTimers
        })
      );
    } catch (_) {}
  }

  function saveBestScore() {
    if (state.score > state.bestScore) {
      state.bestScore = state.score;
      try {
        localStorage.setItem('guessasap_best', String(state.bestScore));
      } catch (_) {}
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    els.themeSunIcon.classList.toggle('hidden', state.theme !== 'dark');
    els.themeMoonIcon.classList.toggle('hidden', state.theme === 'dark');
  }

  // --- SUBTLE WEB AUDIO ---
  let audioCtx = null;

  function getAudioContext() {
    if (!state.soundEnabled) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playTone(freq, duration, type = 'sine', gainVal = 0.04, delay = 0) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function sfxUnlock() {
    playTone(587.33, 0.12, 'sine', 0.032);
  }

  function sfxWin() {
    playTone(523.25, 0.16, 'sine', 0.045, 0);
    playTone(659.25, 0.16, 'sine', 0.045, 0.08);
    playTone(783.99, 0.28, 'sine', 0.05, 0.16);
  }

  function sfxWrong() {
    playTone(210, 0.12, 'triangle', 0.035);
  }

  function sfxTimeout() {
    playTone(330, 0.18, 'sine', 0.038, 0);
    playTone(261.63, 0.28, 'sine', 0.038, 0.14);
  }

  // --- FUZZY MATCHING ---
  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = new Array(n + 1);
    for (let j = 0; j <= n; j++) dp[j] = j;
    for (let i = 1; i <= m; i++) {
      let prev = dp[0];
      dp[0] = i;
      for (let j = 1; j <= n; j++) {
        const temp = dp[j];
        if (a[i - 1] === b[j - 1]) {
          dp[j] = prev;
        } else {
          dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
        }
        prev = temp;
      }
    }
    return dp[n];
  }

  function evaluateGuess(rawInput, person) {
    const guess = normalize(rawInput);
    if (!guess) return 'empty';

    const targets = [normalize(person.name), ...(person.aliases || []).map(normalize)];

    for (const t of targets) {
      if (guess === t) return 'correct';
    }

    let minDist = Infinity;
    for (const t of targets) {
      const dist = levenshtein(guess, t);
      if (dist < minDist) minDist = dist;
      const maxAllowed = t.length >= 9 ? 2 : t.length >= 5 ? 1 : 0;
      if (dist <= maxAllowed && Math.abs(guess.length - t.length) <= maxAllowed) {
        return 'correct';
      }
    }

    const nameParts = normalize(person.name).split(' ');
    if (nameParts.length > 1 && nameParts.some((p) => p.length >= 4 && guess === p)) {
      return 'close';
    }

    if (minDist <= 3 && guess.length >= 4) {
      return 'close';
    }

    return 'wrong';
  }

  // --- MULTI-SELECT POOL & SHUFFLE BAG ---
  function personInCategory(person, catId) {
    if (catId === 'all') return true;
    const cats = person.categories || [person.category];
    return cats.includes(catId);
  }

  function getFilteredPool() {
    if (state.selectedCategories.size === 0) return PEOPLE;
    return PEOPLE.filter((p) => {
      const cats = p.categories || [p.category];
      return cats.some((c) => state.selectedCategories.has(c));
    });
  }

  function getSelectionLabel() {
    if (state.selectedCategories.size === 0) return 'All Sections';
    const names = CATEGORIES.filter((c) => state.selectedCategories.has(c.id)).map((c) => c.label);
    if (names.length <= 2) return names.join(' + ');
    return `${names.slice(0, 2).join(', ')} +${names.length - 2}`;
  }

  function toggleCategory(catId) {
    if (catId === 'all') {
      state.selectedCategories.clear();
    } else {
      if (state.selectedCategories.has(catId)) {
        state.selectedCategories.delete(catId);
      } else {
        state.selectedCategories.add(catId);
      }
      if (state.selectedCategories.size === INDIVIDUAL_CATEGORIES.length) {
        state.selectedCategories.clear();
      }
    }
    state.deck = [];
    saveSelectedSections();
    renderCategoryPills();
    updatePoolIndicator();
    updateTimerIndicators();
  }

  function refillDeck() {
    const pool = [...getFilteredPool()];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    if (pool.length > 1 && pool[pool.length - 1].name === state.lastPersonName) {
      [pool[0], pool[pool.length - 1]] = [pool[pool.length - 1], pool[0]];
    }
    state.deck = pool;
  }

  function drawRandomPerson() {
    if (state.deck.length === 0) refillDeck();
    const next = state.deck.pop();
    state.lastPersonName = next.name;
    return next;
  }

  // --- DOM REFERENCES ---
  const els = {
    homeBtn: document.getElementById('home-btn'),
    statScore: document.getElementById('stat-score'),
    statStreak: document.getElementById('stat-streak'),
    statBest: document.getElementById('stat-best'),
    pauseBtn: document.getElementById('pause-btn'),
    pauseIcon: document.getElementById('pause-icon'),
    pauseLabel: document.getElementById('pause-label'),
    timersBtn: document.getElementById('timers-btn'),
    timersDot: document.getElementById('timers-dot'),
    soundBtn: document.getElementById('sound-btn'),
    soundOnIcon: document.getElementById('sound-on-icon'),
    soundOffIcon: document.getElementById('sound-off-icon'),
    themeBtn: document.getElementById('theme-btn'),
    themeSunIcon: document.getElementById('theme-sun-icon'),
    themeMoonIcon: document.getElementById('theme-moon-icon'),

    startView: document.getElementById('start-view'),
    gameView: document.getElementById('game-view'),
    heroEyebrow: document.getElementById('hero-eyebrow'),
    previewTitle: document.getElementById('preview-title'),
    previewIncrement: document.getElementById('preview-increment'),
    previewMid: document.getElementById('preview-mid'),
    previewEnd: document.getElementById('preview-end'),
    categoryPills: document.getElementById('category-pills'),
    inlineCategoryPills: document.getElementById('inline-category-pills'),
    selectedSummary: document.getElementById('selected-summary'),
    openTimersInlineBtn: document.getElementById('open-timers-inline-btn'),
    inlineTimersLabel: document.getElementById('inline-timers-label'),
    openTimersResultBtn: document.getElementById('open-timers-result-btn'),
    startGameBtn: document.getElementById('start-game-btn'),
    startBtnLabel: document.getElementById('start-btn-label'),

    clueCounterBadge: document.getElementById('clue-counter-badge'),
    activeClueName: document.getElementById('active-clue-name'),
    roundTimerBadge: document.getElementById('round-timer-badge'),
    segmentCountdown: document.getElementById('segment-countdown'),
    totalClock: document.getElementById('total-clock'),
    timelineSegments: document.getElementById('timeline-segments'),
    timelinePlayhead: document.getElementById('timeline-playhead'),
    timelineRuler: document.getElementById('timeline-ruler'),
    latestSpotlight: document.getElementById('latest-spotlight'),
    spotlightTag: document.getElementById('spotlight-tag'),
    spotlightValue: document.getElementById('spotlight-value'),
    pausedBanner: document.getElementById('paused-banner'),
    resumeInlineBtn: document.getElementById('resume-inline-btn'),

    resultCard: document.getElementById('result-card'),
    resultStatusLabel: document.getElementById('result-status-label'),
    resultCategoryLabel: document.getElementById('result-category-label'),
    resultTimeLabel: document.getElementById('result-time-label'),
    resultName: document.getElementById('result-name'),
    resultSummary: document.getElementById('result-summary'),
    resultPoints: document.getElementById('result-points'),
    resultPointsSub: document.getElementById('result-points-sub'),
    nextRoundBtn: document.getElementById('next-round-btn'),

    dossierHeading: document.getElementById('dossier-heading'),
    poolIndicator: document.getElementById('pool-indicator'),
    cluesGrid: document.getElementById('clues-grid'),

    guessDock: document.getElementById('guess-dock'),
    guessForm: document.getElementById('guess-form'),
    guessInput: document.getElementById('guess-input'),
    clearInputBtn: document.getElementById('clear-input-btn'),
    guessSubmitBtn: document.getElementById('guess-submit-btn'),
    feedbackMessage: document.getElementById('feedback-message'),
    skipClueBtn: document.getElementById('skip-clue-btn'),
    giveUpBtn: document.getElementById('give-up-btn'),
    attemptsRow: document.getElementById('attempts-row'),
    attemptsList: document.getElementById('attempts-list'),
    resultFooter: document.getElementById('result-footer'),

    timersModal: document.getElementById('timers-modal'),
    timersList: document.getElementById('timers-list'),
    closeTimersBtn: document.getElementById('close-timers-btn'),
    resetTimersBtn: document.getElementById('reset-timers-btn'),
    doneTimersBtn: document.getElementById('done-timers-btn')
  };

  // --- SECTION TIME LIMITS MODAL ---
  function isTimersModalOpen() {
    return !els.timersModal.classList.contains('hidden');
  }

  function openTimersModal() {
    // Pause active round gently while editing timers
    if (state.phase === 'playing' && !state.paused) {
      state.wasPausedBeforeModal = false;
      togglePause();
    } else {
      state.wasPausedBeforeModal = true;
    }
    renderTimersModal();
    els.timersModal.classList.remove('hidden');
  }

  function closeTimersModal() {
    els.timersModal.classList.add('hidden');
    if (state.phase === 'playing' && state.paused && !state.wasPausedBeforeModal) {
      togglePause();
    }
  }

  function setDefaultTimer(newSec) {
    state.defaultSeconds = clampTotalSeconds(newSec);
    // Clean up any section override that now matches the new default
    Object.keys(state.sectionTimers).forEach((catId) => {
      if (state.sectionTimers[catId] === state.defaultSeconds) {
        delete state.sectionTimers[catId];
      }
    });
    saveTimers();
    renderTimersModal();
    renderCategoryPills();
    updateTimerIndicators();
  }

  function setSectionTimer(catId, newSec) {
    const clamped = clampTotalSeconds(newSec);
    if (clamped === state.defaultSeconds) {
      delete state.sectionTimers[catId];
    } else {
      state.sectionTimers[catId] = clamped;
    }
    saveTimers();
    renderTimersModal();
    renderCategoryPills();
    updateTimerIndicators();
  }

  function resetAllTimers() {
    state.defaultSeconds = DEFAULT_TOTAL_SECONDS;
    state.sectionTimers = {};
    saveTimers();
    renderTimersModal();
    renderCategoryPills();
    updateTimerIndicators();
  }

  function renderTimersModal() {
    const rows = [];

    // 1. Default Row
    const defPerClue = state.defaultSeconds / TOTAL_CLUES;
    const defIsCustom = state.defaultSeconds !== DEFAULT_TOTAL_SECONDS;
    rows.push(`
      <div class="timer-row is-default-row ${defIsCustom ? 'is-custom' : ''}">
        <div class="timer-row-top">
          <div class="timer-row-name-wrap">
            <span class="timer-row-name">Default (All Sections)</span>
            <span class="timer-row-badge">${defIsCustom ? 'Custom Default' : 'Standard'}</span>
          </div>
          <span class="timer-row-readout">${state.defaultSeconds}s · ${formatSec(defPerClue)}s / clue</span>
        </div>
        <div class="timer-row-controls">
          <div class="timer-presets">
            ${TIMER_PRESETS.map(
              (p) => `<button type="button" class="timer-preset-btn ${state.defaultSeconds === p ? 'active' : ''}" data-timer-target="default" data-timer-set="${p}">${p}s</button>`
            ).join('')}
          </div>
          <div class="timer-stepper">
            <button type="button" class="stepper-btn" data-timer-target="default" data-timer-delta="-${STEP_SECONDS}" ${state.defaultSeconds <= MIN_TOTAL_SECONDS ? 'disabled' : ''} aria-label="Decrease default time">−</button>
            <button type="button" class="stepper-btn" data-timer-target="default" data-timer-delta="${STEP_SECONDS}" ${state.defaultSeconds >= MAX_TOTAL_SECONDS ? 'disabled' : ''} aria-label="Increase default time">+</button>
          </div>
        </div>
      </div>
    `);

    // 2. Per-Section Rows
    CATEGORIES.filter((c) => c.id !== 'all').forEach((cat) => {
      const hasOverride = Object.prototype.hasOwnProperty.call(state.sectionTimers, cat.id);
      const sec = getEffectiveSectionSeconds(cat.id);
      const perClue = sec / TOTAL_CLUES;

      rows.push(`
        <div class="timer-row ${hasOverride ? 'is-custom' : ''}">
          <div class="timer-row-top">
            <div class="timer-row-name-wrap">
              <span class="timer-row-name">${cat.label}</span>
              <span class="timer-row-badge">${hasOverride ? 'Custom' : 'Default'}</span>
            </div>
            <span class="timer-row-readout">${sec}s · ${formatSec(perClue)}s / clue</span>
          </div>
          <div class="timer-row-controls">
            <div class="timer-presets">
              ${TIMER_PRESETS.map(
                (p) => `<button type="button" class="timer-preset-btn ${hasOverride && sec === p ? 'active' : ''}" data-timer-target="${cat.id}" data-timer-set="${p}">${p}s</button>`
              ).join('')}
              ${
                hasOverride
                  ? `<button type="button" class="timer-reset-link" data-timer-reset="${cat.id}">Use default</button>`
                  : ''
              }
            </div>
            <div class="timer-stepper">
              <button type="button" class="stepper-btn" data-timer-target="${cat.id}" data-timer-delta="-${STEP_SECONDS}" ${sec <= MIN_TOTAL_SECONDS ? 'disabled' : ''} aria-label="Decrease ${cat.label} time">−</button>
              <button type="button" class="stepper-btn" data-timer-target="${cat.id}" data-timer-delta="${STEP_SECONDS}" ${sec >= MAX_TOTAL_SECONDS ? 'disabled' : ''} aria-label="Increase ${cat.label} time">+</button>
            </div>
          </div>
        </div>
      `);
    });

    els.timersList.innerHTML = rows.join('');
  }

  function updateTimerIndicators() {
    const customCount = Object.keys(state.sectionTimers).length;
    const anyCustom = hasCustomTimers();

    els.timersDot.classList.toggle('hidden', !anyCustom);
    els.openTimersInlineBtn.classList.toggle('has-custom', anyCustom);

    if (customCount > 0) {
      const summaryParts = Object.entries(state.sectionTimers)
        .slice(0, 3)
        .map(([k, v]) => `${k}: ${v}s`);
      const extra = customCount > 3 ? ` +${customCount - 3}` : '';
      els.inlineTimersLabel.textContent = `Custom timers — ${summaryParts.join(' · ')}${extra}`;
    } else if (state.defaultSeconds !== DEFAULT_TOTAL_SECONDS) {
      els.inlineTimersLabel.textContent = `Default timer: ${state.defaultSeconds}s (${formatSec(state.defaultSeconds / TOTAL_CLUES)}s / clue) — Edit per section`;
    } else {
      els.inlineTimersLabel.textContent = 'Customize time limit per section (Default: 50s)';
    }

    // Reflect selected section's timer dynamically in the Start preview card
    let previewTotal = state.defaultSeconds;
    let previewLabelSuffix = '';
    if (state.selectedCategories.size === 1) {
      const onlyCat = [...state.selectedCategories][0];
      previewTotal = getEffectiveSectionSeconds(onlyCat);
      if (Object.prototype.hasOwnProperty.call(state.sectionTimers, onlyCat)) {
        previewLabelSuffix = ` (${onlyCat})`;
      }
    }
    const previewStep = previewTotal / TOTAL_CLUES;
    els.heroEyebrow.textContent = `10 Clues · ${formatSec(previewStep)} Seconds Each · ${previewTotal} Seconds Total`;
    els.previewTitle.textContent = `${previewTotal}-second timeline${previewLabelSuffix}`;
    els.previewIncrement.textContent = `10 × ${formatSec(previewStep)}s increments`;
    els.previewMid.textContent = `${formatSec(previewStep * 3)}s · Profession`;
    els.previewEnd.textContent = `${previewTotal}s · Finish`;
  }

  // --- BUILD DYNAMIC TIMELINE DOM ---
  const segmentFillEls = [];
  const segmentWrapEls = [];

  function buildTimelineDOM() {
    const totalSec = getRoundTotalSeconds();
    const secPerClue = getRoundSecPerClue();

    els.timelineSegments.setAttribute('aria-valuemax', String(totalSec));
    els.timelineSegments.setAttribute('aria-label', `${totalSec}-second game timer`);
    els.timelineSegments.innerHTML = '';
    els.timelineRuler.innerHTML = '';
    segmentFillEls.length = 0;
    segmentWrapEls.length = 0;

    // Show clean sub-ticks inside each segment (1s ticks when secPerClue <= 8, else 4 equal sub-divisions)
    const tickDivisions = secPerClue <= 8 ? Math.round(secPerClue) : 5;

    for (let i = 0; i < TOTAL_CLUES; i++) {
      const segStart = i * secPerClue;
      const segEnd = (i + 1) * secPerClue;

      const seg = document.createElement('div');
      seg.className = 'timeline-seg';
      seg.title = `Clue ${i + 1}: ${CLUE_LABELS[i]} (${formatSec(segStart)}s – ${formatSec(segEnd)}s)`;

      for (let tick = 1; tick < tickDivisions; tick++) {
        const tMark = document.createElement('span');
        tMark.className = 'timeline-seg-tick';
        tMark.style.left = `${(tick / tickDivisions) * 100}%`;
        seg.appendChild(tMark);
      }

      const fill = document.createElement('div');
      fill.className = 'timeline-seg-fill';
      seg.appendChild(fill);

      els.timelineSegments.appendChild(seg);
      segmentWrapEls.push(seg);
      segmentFillEls.push(fill);

      const rCell = document.createElement('div');
      rCell.className = 'ruler-cell';

      const leftLabel = document.createElement('span');
      leftLabel.textContent = `${formatSec(segStart)}s`;
      // On narrow mobile screens show every 2nd tick (0, 2, 4, 6, 8) + final 10th tick so labels never crowd
      if (i % 2 !== 0) leftLabel.className = 'ruler-hide-mobile';
      rCell.appendChild(leftLabel);

      if (i === TOTAL_CLUES - 1) {
        const endLabel = document.createElement('span');
        endLabel.textContent = `${totalSec}s`;
        rCell.appendChild(endLabel);
      }
      els.timelineRuler.appendChild(rCell);
    }
  }

  // --- MULTI-SELECT CATEGORY PILLS ---
  function renderCategoryPills() {
    const isAllSelected = state.selectedCategories.size === 0;

    const renderInto = (container, compact) => {
      container.innerHTML = '';
      CATEGORIES.forEach((cat) => {
        const count =
          cat.id === 'all'
            ? PEOPLE.length
            : PEOPLE.filter((p) => personInCategory(p, cat.id)).length;

        const isSelected =
          cat.id === 'all' ? isAllSelected : state.selectedCategories.has(cat.id);

        const customSec =
          cat.id !== 'all' && Object.prototype.hasOwnProperty.call(state.sectionTimers, cat.id)
            ? state.sectionTimers[cat.id]
            : null;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-pressed', String(isSelected));
        btn.className = [
          'pill',
          compact ? 'compact' : '',
          isSelected ? 'selected' : ''
        ]
          .filter(Boolean)
          .join(' ');

        const check = isSelected && cat.id !== 'all' ? '✓ ' : '';
        const timerBadge = customSec ? `<span class="pill-timer-tag">${customSec}s</span>` : '';

        btn.innerHTML = compact
          ? `<span>${check}${cat.label}</span>${timerBadge}`
          : `<span>${check}${cat.label}</span><span class="pill-count">${count}</span>${timerBadge}`;

        btn.addEventListener('click', () => toggleCategory(cat.id));
        container.appendChild(btn);
      });
    };

    renderInto(els.categoryPills, false);
    renderInto(els.inlineCategoryPills, true);
  }

  function updatePoolIndicator() {
    const count = getFilteredPool().length;
    const label = getSelectionLabel();
    els.poolIndicator.textContent = `${label} · ${count} people`;
    els.selectedSummary.textContent = `${label} · ${count} people`;
    els.startBtnLabel.textContent = `Start Round · ${count} people`;
  }

  function updateHeaderStats() {
    els.statScore.textContent = state.score.toLocaleString();
    els.statStreak.textContent = String(state.streak);
    els.statBest.textContent = state.bestScore.toLocaleString();
  }

  function updateSoundButton() {
    els.soundOnIcon.classList.toggle('hidden', !state.soundEnabled);
    els.soundOffIcon.classList.toggle('hidden', state.soundEnabled);
  }

  function updatePauseButton() {
    const show = state.phase === 'playing';
    els.pauseBtn.classList.toggle('hidden', !show);
    els.pausedBanner.classList.toggle('hidden', !(show && state.paused));

    if (state.paused) {
      els.pauseIcon.innerHTML = '<polygon points="6 4 20 12 6 20 6 4"></polygon>';
      els.pauseLabel.textContent = 'Resume';
    } else {
      els.pauseIcon.innerHTML =
        '<rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect>';
      els.pauseLabel.textContent = 'Pause';
    }
  }

  // --- CLUE CARDS & LATEST SPOTLIGHT ---
  const clueCardEls = [];

  function buildClueSlots() {
    const secPerClue = getRoundSecPerClue();
    els.cluesGrid.innerHTML = '';
    clueCardEls.length = 0;

    for (let i = 0; i < TOTAL_CLUES; i++) {
      const card = document.createElement('div');
      card.className = 'clue-card is-locked';

      const top = document.createElement('div');
      top.className = 'clue-card-top';

      const title = document.createElement('div');
      title.className = 'clue-card-title';

      const num = document.createElement('span');
      num.className = 'clue-num tabular';
      num.textContent = String(i + 1).padStart(2, '0');

      const label = document.createElement('span');
      label.className = 'clue-label';
      label.textContent = CLUE_LABELS[i];

      title.appendChild(num);
      title.appendChild(label);

      const meta = document.createElement('span');
      meta.className = 'clue-time tabular';
      meta.textContent = `${formatSec(i * secPerClue)}s`;

      top.appendChild(title);
      top.appendChild(meta);

      const val = document.createElement('div');
      val.className = 'clue-value';
      val.textContent = '—';

      card.appendChild(top);
      card.appendChild(val);
      els.cluesGrid.appendChild(card);

      clueCardEls.push({ card, meta, val });
    }
  }

  function updateSpotlight(animate = false) {
    const person = state.currentPerson;
    const isPlaying = state.phase === 'playing';
    els.latestSpotlight.classList.toggle('hidden', !isPlaying || state.paused || !person);
    if (!isPlaying || state.paused || !person) return;

    const idx = Math.max(0, state.revealedCount - 1);
    els.spotlightTag.textContent = `${String(idx + 1).padStart(2, '0')} · ${CLUE_LABELS[idx]}`;
    els.spotlightValue.textContent = person.clues[idx];

    if (animate) {
      els.latestSpotlight.classList.remove('clue-reveal');
      void els.latestSpotlight.offsetWidth;
      els.latestSpotlight.classList.add('clue-reveal');
    }
  }

  function renderClueStates(newlyUnlockedIndex = -1) {
    const person = state.currentPerson;
    if (!person) return;
    const isFinished = state.phase === 'won' || state.phase === 'lost';
    const isPaused = state.phase === 'playing' && state.paused;
    const secPerClue = getRoundSecPerClue();

    updateSpotlight(newlyUnlockedIndex >= 0);

    for (let i = 0; i < TOTAL_CLUES; i++) {
      const slot = clueCardEls[i];
      const isUnlocked = i < state.revealedCount;
      const isLatest = i === state.revealedCount - 1 && state.phase === 'playing';
      const isNext = i === state.revealedCount && state.phase === 'playing';
      const unlockAt = `${formatSec(i * secPerClue)}s`;

      slot.card.className = 'clue-card';
      slot.meta.className = 'clue-time tabular';
      slot.val.className = 'clue-value';

      if (isPaused) {
        slot.card.classList.add('is-locked');
        slot.val.classList.add('is-paused');
        slot.val.textContent = isUnlocked ? 'Hidden while paused' : '—';
        slot.meta.textContent = unlockAt;
        continue;
      }

      if (isUnlocked) {
        slot.val.textContent = person.clues[i];
        slot.val.classList.add('is-revealed');
        if (isLatest) {
          slot.card.classList.add('is-latest');
          slot.meta.textContent = 'Active';
          slot.meta.classList.add('is-active');
        } else {
          slot.card.classList.add('is-revealed');
          slot.meta.textContent = unlockAt;
        }
        if (i === newlyUnlockedIndex) {
          void slot.card.offsetWidth;
          slot.card.classList.add('clue-reveal');
        }
      } else if (isFinished) {
        slot.card.classList.add('is-unseen');
        slot.val.textContent = person.clues[i];
        slot.meta.textContent = 'Unseen';
      } else if (isNext) {
        slot.card.classList.add('is-next');
        slot.val.textContent = `Unlocks at ${unlockAt}...`;
        slot.meta.textContent = unlockAt;
      } else {
        slot.card.classList.add('is-locked');
        slot.val.textContent = '—';
        slot.meta.textContent = unlockAt;
      }
    }
  }

  // --- 60FPS TIMELINE RENDERING ---
  function renderTimelineVisuals() {
    const totalSec = getRoundTotalSeconds();
    const secPerClue = getRoundSecPerClue();
    const elapsedSec = Math.min(state.elapsedMs / 1000, totalSec);
    const pctTotal = (elapsedSec / totalSec) * 100;

    els.timelineSegments.setAttribute('aria-valuenow', elapsedSec.toFixed(1));
    els.timelinePlayhead.style.left = `${pctTotal}%`;

    const fillColor =
      state.phase === 'won'
        ? 'var(--success)'
        : state.phase === 'lost'
        ? 'var(--error)'
        : 'var(--accent)';

    els.timelinePlayhead.style.backgroundColor =
      state.phase === 'won'
        ? 'var(--success)'
        : state.phase === 'lost'
        ? 'var(--error)'
        : 'var(--fg)';

    const activeSegIndex = Math.min(Math.floor(elapsedSec / secPerClue), TOTAL_CLUES - 1);

    for (let i = 0; i < TOTAL_CLUES; i++) {
      const segStart = i * secPerClue;
      const segElapsed = Math.max(0, Math.min(secPerClue, elapsedSec - segStart));
      const segPct = (segElapsed / secPerClue) * 100;

      segmentFillEls[i].style.width = `${segPct}%`;
      segmentFillEls[i].style.backgroundColor = fillColor;
      segmentWrapEls[i].classList.toggle('is-active', state.phase === 'playing' && i === activeSegIndex);
    }

    const shownClueNum = Math.max(1, state.revealedCount);
    els.clueCounterBadge.textContent = `Clue ${shownClueNum} / ${TOTAL_CLUES}`;
    els.activeClueName.textContent = CLUE_LABELS[shownClueNum - 1] || '';

    const padLen = totalSec >= 100 ? 5 : 4;
    const formattedTotal = elapsedSec.toFixed(1).padStart(padLen, '0');
    els.totalClock.textContent = `${formattedTotal}s / ${totalSec}.0s`;

    if (state.phase === 'playing') {
      if (state.paused) {
        els.segmentCountdown.textContent = 'Paused';
      } else {
        const nextBoundarySec = Math.min(shownClueNum * secPerClue, totalSec);
        const remainingInSeg = Math.max(0, nextBoundarySec - elapsedSec);
        els.segmentCountdown.textContent =
          shownClueNum < TOTAL_CLUES
            ? `Next in ${remainingInSeg.toFixed(1)}s`
            : `Final ${remainingInSeg.toFixed(1)}s`;
      }
    } else if (state.phase === 'won') {
      els.segmentCountdown.textContent = `Solved at Clue ${shownClueNum}`;
    } else if (state.phase === 'lost') {
      els.segmentCountdown.textContent = 'Time up';
    }

    if (state.phase === 'playing' && !state.paused && state.revealedCount < TOTAL_CLUES) {
      const nextSlot = clueCardEls[state.revealedCount];
      const nextSec = state.revealedCount * secPerClue;
      const left = Math.max(0, nextSec - elapsedSec);
      nextSlot.val.textContent = `Unlocks in ${left.toFixed(1)}s`;
    }

    els.skipClueBtn.disabled =
      state.phase !== 'playing' || state.revealedCount >= TOTAL_CLUES || state.paused;
  }

  // --- GAME LOOP ---
  function stopLoop() {
    if (state.rafId !== null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function tick(now) {
    if (state.phase !== 'playing') {
      state.rafId = null;
      return;
    }

    if (!state.paused) {
      const totalMs = getRoundTotalMs();
      const msPerClue = getRoundSecPerClue() * 1000;
      const dt = Math.min(now - state.lastFrameTs, 100);
      state.elapsedMs = Math.min(totalMs, state.elapsedMs + dt);

      const targetRevealed = Math.min(
        TOTAL_CLUES,
        Math.floor(state.elapsedMs / msPerClue) + 1
      );

      if (targetRevealed > state.revealedCount) {
        const unlockedIdx = targetRevealed - 1;
        state.revealedCount = targetRevealed;
        renderClueStates(unlockedIdx);
        sfxUnlock();
      }

      renderTimelineVisuals();

      if (state.elapsedMs >= totalMs) {
        finishRound(false, 'timeout');
        return;
      }
    }

    state.lastFrameTs = now;
    state.rafId = requestAnimationFrame(tick);
  }

  // --- ROUND LIFECYCLE ---
  function isTouchDevice() {
    return window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  }

  function startRound() {
    stopLoop();
    state.currentPerson = drawRandomPerson();
    const resolvedTimer = resolveRoundTimer(state.currentPerson);
    state.roundTotalSeconds = resolvedTimer.totalSeconds;
    state.roundTimerSource = resolvedTimer.source;

    state.phase = 'playing';
    state.elapsedMs = 0;
    state.revealedCount = 1;
    state.paused = false;
    state.attempts = [];

    els.startView.classList.add('hidden');
    els.gameView.classList.remove('hidden');
    els.resultCard.classList.add('hidden');
    els.resultFooter.classList.add('hidden');
    els.guessDock.classList.remove('hidden');
    els.attemptsRow.classList.add('hidden');
    els.attemptsList.innerHTML = '';
    els.dossierHeading.textContent = 'All 10 Clues';

    // Show custom round timer badge when a section-specific or non-50s timer is active
    if (state.roundTimerSource) {
      els.roundTimerBadge.textContent = `${state.roundTimerSource} · ${state.roundTotalSeconds}s`;
      els.roundTimerBadge.classList.remove('hidden');
    } else if (state.roundTotalSeconds !== DEFAULT_TOTAL_SECONDS) {
      els.roundTimerBadge.textContent = `${state.roundTotalSeconds}s`;
      els.roundTimerBadge.classList.remove('hidden');
    } else {
      els.roundTimerBadge.classList.add('hidden');
    }

    els.skipClueBtn.textContent = `+${formatSec(getRoundSecPerClue())}s Clue`;

    els.guessInput.value = '';
    els.clearInputBtn.classList.add('hidden');
    els.guessInput.disabled = false;
    els.guessSubmitBtn.disabled = false;
    setFeedback('Guess anytime — earlier answers earn more points.', 'muted');

    buildTimelineDOM();
    buildClueSlots();
    renderClueStates(0);
    renderTimelineVisuals();
    updatePauseButton();
    updatePoolIndicator();

    window.scrollTo({ top: 0, behavior: 'instant' });
    sfxUnlock();

    state.lastFrameTs = performance.now();
    state.rafId = requestAnimationFrame(tick);

    if (!isTouchDevice()) {
      setTimeout(() => {
        els.guessInput.focus();
      }, 40);
    }
  }

  function finishRound(won, reason) {
    stopLoop();
    state.phase = won ? 'won' : 'lost';
    state.paused = false;
    state.endedAtTs = performance.now();

    const totalSec = getRoundTotalSeconds();
    if (!won && reason === 'timeout') {
      state.elapsedMs = getRoundTotalMs();
      state.revealedCount = TOTAL_CLUES;
    }

    const person = state.currentPerson;
    const elapsedSec = state.elapsedMs / 1000;

    if (document.activeElement === els.guessInput) {
      els.guessInput.blur();
    }

    let earnedPoints = 0;
    if (won) {
      const baseCluePoints = (TOTAL_CLUES - state.revealedCount + 1) * 100;
      const speedBonus = Math.round(((totalSec - elapsedSec) / totalSec) * 50);
      earnedPoints = baseCluePoints + speedBonus;
      state.score += earnedPoints;
      state.streak += 1;
      saveBestScore();
      sfxWin();
    } else {
      state.streak = 0;
      sfxTimeout();
    }

    updateHeaderStats();
    updatePauseButton();
    renderTimelineVisuals();
    renderClueStates(-1);

    els.resultCard.classList.remove('hidden', 'is-won', 'is-lost');
    els.resultCard.classList.add(won ? 'is-won' : 'is-lost');

    els.resultStatusLabel.textContent = won
      ? 'Correct Guess'
      : reason === 'giveup'
      ? 'Revealed'
      : "Time's Up";
    els.resultStatusLabel.style.color = won ? 'var(--success)' : 'var(--error)';

    const catsLabel = (person.categories || [person.category]).join(' · ');
    els.resultCategoryLabel.textContent = catsLabel;
    els.resultTimeLabel.textContent = `${elapsedSec.toFixed(1)}s / ${totalSec}s · Clue ${state.revealedCount} of ${TOTAL_CLUES}`;
    els.resultName.textContent = person.name;
    els.resultSummary.textContent = person.summary;

    if (won) {
      els.resultPoints.textContent = `+${earnedPoints} pts`;
      els.resultPointsSub.textContent = `Streak: ${state.streak}`;
    } else {
      els.resultPoints.textContent = '0 pts';
      els.resultPointsSub.textContent = 'Streak reset';
    }

    els.dossierHeading.textContent = 'Full 10-Clue Dossier';
    els.guessDock.classList.add('hidden');
    els.resultFooter.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setFeedback(text, tone = 'muted') {
    els.feedbackMessage.textContent = text;
    els.feedbackMessage.className = 'feedback-message';
    if (tone === 'warn') els.feedbackMessage.classList.add('is-warn');
    if (tone === 'error') els.feedbackMessage.classList.add('is-error');
  }

  function addAttemptPill(guessText) {
    state.attempts.push(guessText);
    els.attemptsRow.classList.remove('hidden');
    const pill = document.createElement('span');
    pill.className = 'attempt-pill';
    pill.textContent = guessText;
    els.attemptsList.appendChild(pill);
  }

  // --- EVENTS ---
  els.startGameBtn.addEventListener('click', startRound);
  els.nextRoundBtn.addEventListener('click', startRound);

  els.homeBtn.addEventListener('click', () => {
    stopLoop();
    state.phase = 'start';
    state.paused = false;
    els.gameView.classList.add('hidden');
    els.startView.classList.remove('hidden');
    updatePauseButton();
    updateTimerIndicators();
  });

  // Timers modal triggers
  els.timersBtn.addEventListener('click', openTimersModal);
  els.openTimersInlineBtn.addEventListener('click', openTimersModal);
  els.openTimersResultBtn.addEventListener('click', openTimersModal);
  els.closeTimersBtn.addEventListener('click', closeTimersModal);
  els.doneTimersBtn.addEventListener('click', closeTimersModal);
  els.resetTimersBtn.addEventListener('click', resetAllTimers);
  els.timersModal.addEventListener('click', (e) => {
    if (e.target === els.timersModal) closeTimersModal();
  });

  els.timersList.addEventListener('click', (e) => {
    const resetBtn = e.target.closest('[data-timer-reset]');
    if (resetBtn) {
      const catId = resetBtn.dataset.timerReset;
      delete state.sectionTimers[catId];
      saveTimers();
      renderTimersModal();
      renderCategoryPills();
      updateTimerIndicators();
      return;
    }

    const setBtn = e.target.closest('[data-timer-set]');
    if (setBtn) {
      const target = setBtn.dataset.timerTarget;
      const val = Number(setBtn.dataset.timerSet);
      if (target === 'default') setDefaultTimer(val);
      else setSectionTimer(target, val);
      return;
    }

    const deltaBtn = e.target.closest('[data-timer-delta]');
    if (deltaBtn) {
      const target = deltaBtn.dataset.timerTarget;
      const delta = Number(deltaBtn.dataset.timerDelta);
      if (target === 'default') setDefaultTimer(state.defaultSeconds + delta);
      else setSectionTimer(target, getEffectiveSectionSeconds(target) + delta);
    }
  });

  els.guessInput.addEventListener('input', () => {
    els.clearInputBtn.classList.toggle('hidden', !els.guessInput.value.length);
  });

  els.clearInputBtn.addEventListener('click', () => {
    els.guessInput.value = '';
    els.clearInputBtn.classList.add('hidden');
    els.guessInput.focus();
  });

  els.guessForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.phase !== 'playing' || state.paused) return;

    const raw = els.guessInput.value.trim();
    if (!raw) return;

    const verdict = evaluateGuess(raw, state.currentPerson);
    if (verdict === 'correct') {
      finishRound(true, 'solved');
      return;
    }

    sfxWrong();
    addAttemptPill(raw);
    els.guessInput.value = '';
    els.clearInputBtn.classList.add('hidden');
    els.guessInput.focus();

    els.guessInput.classList.remove('shake');
    void els.guessInput.offsetWidth;
    els.guessInput.classList.add('shake');

    if (verdict === 'close') {
      setFeedback('Very close — try the full name or check spelling.', 'warn');
    } else {
      setFeedback(`Not "${raw}" — keep going!`, 'error');
    }
  });

  els.skipClueBtn.addEventListener('click', () => {
    if (state.phase !== 'playing' || state.paused) return;
    if (state.revealedCount >= TOTAL_CLUES) return;

    const nextBoundaryMs = state.revealedCount * getRoundSecPerClue() * 1000;
    state.elapsedMs = nextBoundaryMs;
    state.revealedCount += 1;
    state.lastFrameTs = performance.now();

    renderClueStates(state.revealedCount - 1);
    renderTimelineVisuals();
    sfxUnlock();
  });

  els.giveUpBtn.addEventListener('click', () => {
    if (state.phase !== 'playing') return;
    finishRound(false, 'giveup');
  });

  function togglePause() {
    if (state.phase !== 'playing') return;
    state.paused = !state.paused;
    state.lastFrameTs = performance.now();
    els.guessInput.disabled = state.paused;
    els.guessSubmitBtn.disabled = state.paused;
    updatePauseButton();
    renderClueStates(-1);
    renderTimelineVisuals();
    if (!state.paused && !isTouchDevice()) {
      els.guessInput.focus();
    }
  }

  els.pauseBtn.addEventListener('click', togglePause);
  els.resumeInlineBtn.addEventListener('click', togglePause);

  els.soundBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    updateSoundButton();
    try {
      localStorage.setItem('guessasap_sound', state.soundEnabled ? 'on' : 'off');
    } catch (_) {}
    if (state.soundEnabled) sfxUnlock();
  });

  els.themeBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    try {
      localStorage.setItem('guessasap_theme', state.theme);
    } catch (_) {}
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isTimersModalOpen()) {
      closeTimersModal();
      return;
    }
    if (isTimersModalOpen()) return;

    if (e.key === 'Enter') {
      if (state.phase === 'start') {
        e.preventDefault();
        startRound();
      } else if (
        (state.phase === 'won' || state.phase === 'lost') &&
        performance.now() - state.endedAtTs > 280
      ) {
        e.preventDefault();
        startRound();
      }
    } else if (
      e.key === ' ' &&
      state.phase === 'playing' &&
      document.activeElement !== els.guessInput
    ) {
      e.preventDefault();
      togglePause();
    }
  });

  // --- INIT ---
  loadPreferences();
  buildTimelineDOM();
  renderCategoryPills();
  updateHeaderStats();
  updateSoundButton();
  updatePauseButton();
  updatePoolIndicator();
  updateTimerIndicators();
})();
