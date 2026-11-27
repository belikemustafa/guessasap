(function () {
  'use strict';

  const { CLUE_LABELS, CATEGORIES, PEOPLE } = window.GUESSASAP_DATA;
  const INDIVIDUAL_CATEGORIES = CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id);

  const TOTAL_CLUES = 10;
  const SECONDS_PER_CLUE = 5;
  const TOTAL_SECONDS = TOTAL_CLUES * SECONDS_PER_CLUE; // 50s total
  const TOTAL_MS = TOTAL_SECONDS * 1000;

  // --- STATE ---
  const state = {
    phase: 'start', // 'start' | 'playing' | 'won' | 'lost'
    // Empty Set means "All" sections are active; otherwise union of selected section IDs
    selectedCategories: new Set(),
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
      // If all individual sections are selected, normalize back to "All"
      if (state.selectedCategories.size === INDIVIDUAL_CATEGORIES.length) {
        state.selectedCategories.clear();
      }
    }
    state.deck = [];
    saveSelectedSections();
    renderCategoryPills();
    updatePoolIndicator();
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
    soundBtn: document.getElementById('sound-btn'),
    soundOnIcon: document.getElementById('sound-on-icon'),
    soundOffIcon: document.getElementById('sound-off-icon'),
    themeBtn: document.getElementById('theme-btn'),
    themeSunIcon: document.getElementById('theme-sun-icon'),
    themeMoonIcon: document.getElementById('theme-moon-icon'),

    startView: document.getElementById('start-view'),
    gameView: document.getElementById('game-view'),
    categoryPills: document.getElementById('category-pills'),
    inlineCategoryPills: document.getElementById('inline-category-pills'),
    selectedSummary: document.getElementById('selected-summary'),
    startGameBtn: document.getElementById('start-game-btn'),
    startBtnLabel: document.getElementById('start-btn-label'),

    clueCounterBadge: document.getElementById('clue-counter-badge'),
    activeClueName: document.getElementById('active-clue-name'),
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
    resultFooter: document.getElementById('result-footer')
  };

  // --- BUILD 50-SECOND TIMELINE DOM ---
  const segmentFillEls = [];
  const segmentWrapEls = [];

  function buildTimelineDOM() {
    els.timelineSegments.innerHTML = '';
    els.timelineRuler.innerHTML = '';
    segmentFillEls.length = 0;
    segmentWrapEls.length = 0;

    for (let i = 0; i < TOTAL_CLUES; i++) {
      const seg = document.createElement('div');
      seg.className = 'timeline-seg';
      seg.title = `Clue ${i + 1}: ${CLUE_LABELS[i]} (${i * 5}s – ${(i + 1) * 5}s)`;

      for (let tick = 1; tick < SECONDS_PER_CLUE; tick++) {
        const tMark = document.createElement('span');
        tMark.className = 'timeline-seg-tick';
        tMark.style.left = `${(tick / SECONDS_PER_CLUE) * 100}%`;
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
      const startSec = i * SECONDS_PER_CLUE;

      const leftLabel = document.createElement('span');
      leftLabel.textContent = `${startSec}s`;
      if (startSec % 10 !== 0) leftLabel.className = 'ruler-hide-mobile';
      rCell.appendChild(leftLabel);

      if (i === TOTAL_CLUES - 1) {
        const endLabel = document.createElement('span');
        endLabel.textContent = `${TOTAL_SECONDS}s`;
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
        btn.innerHTML = compact
          ? `<span>${check}${cat.label}</span>`
          : `<span>${check}${cat.label}</span><span class="pill-count">${count}</span>`;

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
      meta.textContent = `${i * SECONDS_PER_CLUE}s`;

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

    updateSpotlight(newlyUnlockedIndex >= 0);

    for (let i = 0; i < TOTAL_CLUES; i++) {
      const slot = clueCardEls[i];
      const isUnlocked = i < state.revealedCount;
      const isLatest = i === state.revealedCount - 1 && state.phase === 'playing';
      const isNext = i === state.revealedCount && state.phase === 'playing';

      slot.card.className = 'clue-card';
      slot.meta.className = 'clue-time tabular';
      slot.val.className = 'clue-value';

      if (isPaused) {
        slot.card.classList.add('is-locked');
        slot.val.classList.add('is-paused');
        slot.val.textContent = isUnlocked ? 'Hidden while paused' : '—';
        slot.meta.textContent = `${i * SECONDS_PER_CLUE}s`;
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
          slot.meta.textContent = `${i * SECONDS_PER_CLUE}s`;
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
        slot.val.textContent = `Unlocks at ${i * SECONDS_PER_CLUE}s...`;
        slot.meta.textContent = `${i * SECONDS_PER_CLUE}s`;
      } else {
        slot.card.classList.add('is-locked');
        slot.val.textContent = '—';
        slot.meta.textContent = `${i * SECONDS_PER_CLUE}s`;
      }
    }
  }

  // --- 60FPS TIMELINE RENDERING ---
  function renderTimelineVisuals() {
    const elapsedSec = Math.min(state.elapsedMs / 1000, TOTAL_SECONDS);
    const pctTotal = (elapsedSec / TOTAL_SECONDS) * 100;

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

    const activeSegIndex = Math.min(Math.floor(elapsedSec / SECONDS_PER_CLUE), TOTAL_CLUES - 1);

    for (let i = 0; i < TOTAL_CLUES; i++) {
      const segStart = i * SECONDS_PER_CLUE;
      const segElapsed = Math.max(0, Math.min(SECONDS_PER_CLUE, elapsedSec - segStart));
      const segPct = (segElapsed / SECONDS_PER_CLUE) * 100;

      segmentFillEls[i].style.width = `${segPct}%`;
      segmentFillEls[i].style.backgroundColor = fillColor;
      segmentWrapEls[i].classList.toggle('is-active', state.phase === 'playing' && i === activeSegIndex);
    }

    const shownClueNum = Math.max(1, state.revealedCount);
    els.clueCounterBadge.textContent = `Clue ${shownClueNum} / ${TOTAL_CLUES}`;
    els.activeClueName.textContent = CLUE_LABELS[shownClueNum - 1] || '';

    const formattedTotal = elapsedSec.toFixed(1).padStart(4, '0');
    els.totalClock.textContent = `${formattedTotal}s / ${TOTAL_SECONDS}.0s`;

    if (state.phase === 'playing') {
      if (state.paused) {
        els.segmentCountdown.textContent = 'Paused';
      } else {
        const nextBoundarySec = Math.min(shownClueNum * SECONDS_PER_CLUE, TOTAL_SECONDS);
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
      const nextSec = state.revealedCount * SECONDS_PER_CLUE;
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
      const dt = Math.min(now - state.lastFrameTs, 100);
      state.elapsedMs = Math.min(TOTAL_MS, state.elapsedMs + dt);

      const targetRevealed = Math.min(
        TOTAL_CLUES,
        Math.floor(state.elapsedMs / (SECONDS_PER_CLUE * 1000)) + 1
      );

      if (targetRevealed > state.revealedCount) {
        const unlockedIdx = targetRevealed - 1;
        state.revealedCount = targetRevealed;
        renderClueStates(unlockedIdx);
        sfxUnlock();
      }

      renderTimelineVisuals();

      if (state.elapsedMs >= TOTAL_MS) {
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

    els.guessInput.value = '';
    els.clearInputBtn.classList.add('hidden');
    els.guessInput.disabled = false;
    els.guessSubmitBtn.disabled = false;
    setFeedback('Guess anytime — earlier answers earn more points.', 'muted');

    buildClueSlots();
    renderClueStates(0);
    renderTimelineVisuals();
    updatePauseButton();
    updatePoolIndicator();

    window.scrollTo({ top: 0, behavior: 'instant' });
    sfxUnlock();

    state.lastFrameTs = performance.now();
    state.rafId = requestAnimationFrame(tick);

    // Auto-focus on desktop; on phones let user see Clue 1 & timeline cleanly without forcing keyboard pop-up immediately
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

    if (!won && reason === 'timeout') {
      state.elapsedMs = TOTAL_MS;
      state.revealedCount = TOTAL_CLUES;
    }

    const person = state.currentPerson;
    const elapsedSec = state.elapsedMs / 1000;

    // Dismiss mobile keyboard smoothly on round end so reveal card is fully visible
    if (document.activeElement === els.guessInput) {
      els.guessInput.blur();
    }

    let earnedPoints = 0;
    if (won) {
      const baseCluePoints = (TOTAL_CLUES - state.revealedCount + 1) * 100;
      const speedBonus = Math.round(((TOTAL_SECONDS - elapsedSec) / TOTAL_SECONDS) * 50);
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
    els.resultTimeLabel.textContent = `${elapsedSec.toFixed(1)}s · Clue ${state.revealedCount} of ${TOTAL_CLUES}`;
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

    const nextBoundaryMs = state.revealedCount * SECONDS_PER_CLUE * 1000;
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
})();
