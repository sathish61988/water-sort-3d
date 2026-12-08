(() => {
  'use strict';

  // =========================================================================
  // CONSTANTS & PALETTE (Royal Emerald & Burnished Gold Crystal Sanctuary)
  // =========================================================================
  const TUBE_CAP = 4;
  const MAX_EXTRA_TUBES = 2;
  const MAX_SELECT_LEVELS = 50;
  const BLITZ_DURATION_SEC = 60;
  const BLITZ_EXTRA_SEC = 30;
  const LEVEL_STORAGE_KEY = 'waterSort3D_level';
  const STARS_STORAGE_KEY = 'waterSort3D_stars';
  const SKIN_STORAGE_KEY = 'waterSort3D_vesselSkin';
  const UNLOCKED_SKINS_KEY = 'waterSort3D_unlockedSkins';
  const BLITZ_BEST_KEY = 'waterSort3D_blitzBest';
  const MUSIC_MUTE_KEY = 'waterSort3D_musicMuted';
  const SFX_MUTE_KEY = 'waterSort3D_sfxMuted';
  const SHARE_FALLBACK_URL = 'https://t.me/TapZoneArcadeBot';
  const WINNERS_RTDB_URL = 'https://tapzone-arcade-default-rtdb.asia-southeast1.firebasedatabase.app/winners.json';
  const _reportedWinKeys = new Set();
  function getPlayerDisplayName() {
    try {
      const q = new URLSearchParams(window.location.search).get('uname');
      if (q && q.trim()) {
        const clean = q.trim().slice(0, 24);
        try { localStorage.setItem('tz_verified_name', clean); } catch (_) {}
        return clean;
      }
    } catch (_) {}
    try {
      const tgFirst = window.Telegram?.WebApp?.initDataUnsafe?.user?.first_name;
      if (tgFirst && String(tgFirst).trim()) return String(tgFirst).trim().slice(0, 24);
    } catch (_) {}
    try {
      const lsName = localStorage.getItem('tz_verified_name');
      if (lsName && lsName.trim() && lsName.trim() !== 'Explorer') return lsName.trim().slice(0, 24);
    } catch (_) {}
    return 'Player';
  }
  function getPlayerUid() {
    try {
      const tgId = window.Telegram?.WebApp?.initDataUnsafe?.user?.id;
      if (tgId) return String(tgId);
      const q = new URLSearchParams(window.location.search).get('uid');
      if (q && q.trim() && q.trim() !== 'guest_browser') {
        try { localStorage.setItem('tz_uid', q.trim()); } catch (_) {}
        return q.trim();
      }
      const ls = localStorage.getItem('tz_verified_uid') || localStorage.getItem('tz_uid');
      if (ls && ls.trim() && ls.trim() !== 'guest_browser') return ls.trim();
      const generated = 'web_' + Math.random().toString(36).slice(2, 10);
      localStorage.setItem('tz_uid', generated);
      return generated;
    } catch (_) {}
    return 'web_' + Math.random().toString(36).slice(2, 10);
  }
  function reportLiveWinner(gameTitle, rewardText, eventKey) {
    try {
      if (!rewardText) return;
      if (eventKey) {
        if (_reportedWinKeys.has(eventKey)) return;
        _reportedWinKeys.add(eventKey);
      }
      fetch(WINNERS_RTDB_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: getPlayerDisplayName(),
          game: gameTitle,
          reward: String(rewardText).trim(),
          uid: getPlayerUid(),
          ts: Date.now(),
        }),
        keepalive: true,
      }).catch(() => {});
    } catch (_) {}
  }
  const CALLOUT_PHRASES = ['CRYSTAL CLEAR!', 'BRILLIANT!', 'MASTERFUL!'];

  const VESSEL_SKINS = {
    classic: { id: 'classic', label: 'Classic Crystal' },
    diamond: { id: 'diamond', label: 'Diamond Flask' },
    heart: { id: 'heart', label: 'Heart Elixir' }
  };

  // 9 high-contrast gem-toned conservatory elixirs
  const LIQUID_PALETTE = [
    {
      id: 'ruby',
      name: 'Ruby',
      top: '#ff6b86',
      mid: '#e11d48',
      deep: '#9f1239',
      rim: '#ffd9e0',
      glow: 'rgba(244, 63, 94, 0.55)'
    },
    {
      id: 'sapphire',
      name: 'Sapphire',
      top: '#60a5fa',
      mid: '#2563eb',
      deep: '#1e3a8a',
      rim: '#dbeafe',
      glow: 'rgba(59, 130, 246, 0.52)'
    },
    {
      id: 'emerald',
      name: 'Emerald',
      top: '#4ade80',
      mid: '#10b981',
      deep: '#065f46',
      rim: '#d1fae5',
      glow: 'rgba(16, 185, 129, 0.52)'
    },
    {
      id: 'amber',
      name: 'Amber',
      top: '#fb923c',
      mid: '#ea580c',
      deep: '#9a3412',
      rim: '#ffedd5',
      glow: 'rgba(249, 115, 22, 0.55)'
    },
    {
      id: 'amethyst',
      name: 'Amethyst',
      top: '#c084fc',
      mid: '#9333ea',
      deep: '#4c1d95',
      rim: '#f3e8ff',
      glow: 'rgba(168, 85, 247, 0.52)'
    },
    {
      id: 'turquoise',
      name: 'Turquoise',
      top: '#67e8f9',
      mid: '#06b6d4',
      deep: '#155e75',
      rim: '#cffafe',
      glow: 'rgba(34, 211, 238, 0.52)'
    },
    {
      id: 'coral',
      name: 'Coral',
      top: '#f472b6',
      mid: '#ec4899',
      deep: '#9d174d',
      rim: '#fce7f3',
      glow: 'rgba(236, 72, 153, 0.52)'
    },
    {
      id: 'mint',
      name: 'Mint',
      top: '#bef264',
      mid: '#65a30d',
      deep: '#3f6212',
      rim: '#ecfccb',
      glow: 'rgba(132, 204, 22, 0.50)'
    },
    {
      id: 'gold',
      name: 'Gold',
      top: '#fef08a',
      mid: '#eab308',
      deep: '#a16207',
      rim: '#fefce8',
      glow: 'rgba(250, 204, 21, 0.56)'
    },
    {
      id: 'indigo',
      name: 'Indigo',
      top: '#a5b4fc',
      mid: '#4f46e5',
      deep: '#1e1b4b',
      rim: '#e0e7ff',
      glow: 'rgba(99, 102, 241, 0.54)'
    },
    {
      id: 'platinum',
      name: 'Platinum',
      top: '#f8fafc',
      mid: '#94a3b8',
      deep: '#334155',
      rim: '#ffffff',
      glow: 'rgba(203, 213, 225, 0.52)'
    }
  ];

  // =========================================================================
  // DOM REFERENCES (Matched 1:1 with index.html)
  // =========================================================================
  const dom = {
    btnHome: document.getElementById('btnHome'),
    hudClassicPills: document.getElementById('hudClassicPills'),
    hudBlitzPills: document.getElementById('hudBlitzPills'),
    btnLevelSelect: document.getElementById('btnLevelSelect'),
    levelLabel: document.getElementById('levelLabel'),
    movesLabel: document.getElementById('movesLabel'),
    movesPill: document.querySelector('.hud-moves-pill'),
    classicTimerPill: document.getElementById('classicTimerPill'),
    classicTimerLabel: document.getElementById('classicTimerLabel'),
    blitzTimerPill: document.getElementById('blitzTimerPill'),
    blitzTimerLabel: document.getElementById('blitzTimerLabel'),
    blitzScoreLabel: document.getElementById('blitzScoreLabel'),
    blitzBanner: document.getElementById('blitzBanner'),
    blitzWaveText: document.getElementById('blitzWaveText'),
    blitzMultBadge: document.getElementById('blitzMultBadge'),
    blitzHudBest: document.getElementById('blitzHudBest'),
    btnRestart: document.getElementById('btnRestart'),
    btnPauseGame: document.getElementById('btnPauseGame'),
    pauseModal: document.getElementById('pauseModal'),
    btnPauseResume: document.getElementById('btnPauseResume'),
    btnPauseRestart: document.getElementById('btnPauseRestart'),
    btnPauseSound: document.getElementById('btnPauseSound'),
    pauseSoundLabel: document.getElementById('pauseSoundLabel'),
    btnPauseLobby: document.getElementById('btnPauseLobby'),
    btnMusic: document.getElementById('btnMusic'),
    btnSfx: document.getElementById('btnSfx'),
    gameCanvas: document.getElementById('gameCanvas'),
    btnUndo: document.getElementById('btnUndo'),
    undoCountBadge: document.getElementById('undoCountBadge'),
    btnAddTube: document.getElementById('btnAddTube'),
    btnRevealMystery: document.getElementById('btnRevealMystery'),
    btnShuffle: document.getElementById('btnShuffle'),
    startModal: document.getElementById('startModal'),
    homeStarsCount: document.getElementById('homeStarsCount'),
    homeLevelBadge: document.getElementById('homeLevelBadge'),
    homeBlitzBestLabel: document.getElementById('homeBlitzBestLabel'),
    heroTubeCanvas: document.getElementById('heroTubeCanvas'),
    btnPlay: document.getElementById('btnPlay'),
    startPlayLevel: document.getElementById('startPlayLevel'),
    btnTimedMode: document.getElementById('btnTimedMode'),
    btnOpenLevels: document.getElementById('btnOpenLevels'),
    vesselSelector: document.getElementById('vesselSelector'),
    skinCardClassic: document.getElementById('skinCardClassic'),
    skinCardDiamond: document.getElementById('skinCardDiamond'),
    skinCardHeart: document.getElementById('skinCardHeart'),
    btnShareTg: document.getElementById('btnShareTg'),
    levelSelectModal: document.getElementById('levelSelectModal'),
    levelSelectGrid: document.getElementById('levelSelectGrid'),
    levelSelectStars: document.getElementById('levelSelectStars'),
    btnCloseLevelSelect: document.getElementById('btnCloseLevelSelect'),
    levelWinModal: document.getElementById('levelWinModal'),
    winStars: document.getElementById('winStars'),
    winStar1: document.getElementById('winStar1'),
    winStar2: document.getElementById('winStar2'),
    winStar3: document.getElementById('winStar3'),
    winLevelValue: document.getElementById('winLevelValue'),
    winMovesValue: document.getElementById('winMovesValue'),
    winScoreValue: document.getElementById('winScoreValue'),
    btnNextLevel: document.getElementById('btnNextLevel'),
    btnShareScoreTg: document.getElementById('btnShareScoreTg'),
    blitzOverModal: document.getElementById('blitzOverModal'),
    blitzFinalScore: document.getElementById('blitzFinalScore'),
    blitzBestScore: document.getElementById('blitzBestScore'),
    blitzNewBestBadge: document.getElementById('blitzNewBestBadge'),
    blitzWavesCleared: document.getElementById('blitzWavesCleared'),
    btnBlitzExtraTime: document.getElementById('btnBlitzExtraTime'),
    btnBlitzRetry: document.getElementById('btnBlitzRetry'),
    btnBlitzHome: document.getElementById('btnBlitzHome'),
    btnBlitzShareTg: document.getElementById('btnBlitzShareTg'),
    classicTimeUpModal: document.getElementById('classicTimeUpModal'),
    classicTimeUpDesc: document.getElementById('classicTimeUpDesc'),
    btnClassicExtraTime: document.getElementById('btnClassicExtraTime'),
    btnClassicTimeRetry: document.getElementById('btnClassicTimeRetry'),
    outOfMovesModal: document.getElementById('outOfMovesModal'),
    outOfMovesHeading: document.getElementById('outOfMovesHeading'),
    outOfMovesDesc: document.getElementById('outOfMovesDesc'),
    btnAdExtraMoves: document.getElementById('btnAdExtraMoves'),
    btnAdExtraTubeModal: document.getElementById('btnAdExtraTubeModal'),
    btnOutOfMovesUndo: document.getElementById('btnOutOfMovesUndo'),
    btnOutOfMovesRetry: document.getElementById('btnOutOfMovesRetry'),
    adModal: document.getElementById('adModal'),
    adCountdown: document.getElementById('adCountdown'),
    adTitle: document.getElementById('adTitle'),
    adDesc: document.getElementById('adDesc'),
    adProgressFill: document.getElementById('adProgressFill'),
    btnAdClaim: document.getElementById('btnAdClaim'),
    toast: document.getElementById('toast')
  };

  const gameCtx = dom.gameCanvas.getContext('2d');
  const heroCtx = dom.heroTubeCanvas.getContext('2d');

  // =========================================================================
  // TELEGRAM WEBAPP & HAPTIC FEEDBACK
  // =========================================================================
  const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

  function initTelegram() {
    if (!tg) return;
    try {
      if (typeof tg.ready === 'function') tg.ready();
      if (typeof tg.expand === 'function') tg.expand();
      if (typeof tg.disableVerticalSwipes === 'function') tg.disableVerticalSwipes();
      if (typeof tg.setHeaderColor === 'function') tg.setHeaderColor('#052424');
      if (typeof tg.setBackgroundColor === 'function') tg.setBackgroundColor('#073230');
    } catch (_) {}
  }

  function haptic(kind, style) {
    try {
      if (!tg || !tg.HapticFeedback) return;
      if (kind === 'impact' && typeof tg.HapticFeedback.impactOccurred === 'function') {
        tg.HapticFeedback.impactOccurred(style || 'light');
      } else if (kind === 'notify' && typeof tg.HapticFeedback.notificationOccurred === 'function') {
        tg.HapticFeedback.notificationOccurred(style || 'success');
      } else if (kind === 'select' && typeof tg.HapticFeedback.selectionChanged === 'function') {
        tg.HapticFeedback.selectionChanged();
      }
    } catch (_) {}
  }

  function shareOnTelegram(messageText) {
    const shareTarget =
      location.protocol === 'http:' || location.protocol === 'https:'
        ? location.href
        : SHARE_FALLBACK_URL;

    const tgShareUrl =
      'https://t.me/share/url?url=' +
      encodeURIComponent(shareTarget) +
      '&text=' +
      encodeURIComponent(messageText);

    const isInTelegram = Boolean(tg && (tg.initData || (tg.platform && tg.platform !== 'unknown')));
    try {
      if (isInTelegram && typeof tg.openTelegramLink === 'function') {
        tg.openTelegramLink(tgShareUrl);
        return;
      }
    } catch (_) {}

    if (navigator.share) {
      navigator.share({
        title: 'Water Sort 3D',
        text: messageText,
        url: shareTarget
      }).catch(() => {
        window.open(tgShareUrl, '_blank', 'noopener,noreferrer');
      });
      return;
    }

    const opened = window.open(tgShareUrl, '_blank', 'noopener,noreferrer');
    if (!opened && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(`${messageText} ${shareTarget}`)
        .then(() => showToast('Challenge link copied!'))
        .catch(() => showToast('Ready to share on Telegram!'));
    }
  }

  // =========================================================================
  // SYNTHESIZED WEB AUDIO (Liquid Pour, Glass Clinks, Cork Pop, Mystery, Spa)
  // =========================================================================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.musicGain = null;
      this.sfxGain = null;
      this.noiseBuffer = null;
      this.musicTimer = null;
      this.musicStep = 0;
      this.musicMuted = safeGetStorage(MUSIC_MUTE_KEY) === '1';
      this.sfxMuted = safeGetStorage(SFX_MUTE_KEY) === '1';
      this.musicRunning = false;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = this.musicMuted ? 0 : 0.24;
        this.musicGain.connect(this.ctx.destination);

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = this.sfxMuted ? 0 : 0.72;
        this.sfxGain.connect(this.ctx.destination);

        this.noiseBuffer = this.createSoftNoiseBuffer(1.5);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    createSoftNoiseBuffer(seconds) {
      const rate = this.ctx.sampleRate;
      const len = Math.floor(rate * seconds);
      const buf = this.ctx.createBuffer(1, len, rate);
      const data = buf.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.963 * b1 + white * 0.2965164;
        b2 = 0.57 * b2 + white * 1.0526913;
        data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.12;
      }
      return buf;
    }

    unlock() {
      this.ensureContext();
    }

    setMusicMuted(muted) {
      this.musicMuted = Boolean(muted);
      safeSetStorage(MUSIC_MUTE_KEY, this.musicMuted ? '1' : '0');
      if (this.musicGain && this.ctx) {
        this.musicGain.gain.setTargetAtTime(this.musicMuted ? 0 : 0.24, this.ctx.currentTime, 0.06);
      }
      if (this.musicMuted) {
        this.stopMusic();
      } else if (state.started && !document.hidden) {
        this.startMusic();
      }
    }

    setSfxMuted(muted) {
      this.sfxMuted = Boolean(muted);
      safeSetStorage(SFX_MUTE_KEY, this.sfxMuted ? '1' : '0');
      if (this.sfxGain && this.ctx) {
        this.sfxGain.gain.setTargetAtTime(this.sfxMuted ? 0 : 0.72, this.ctx.currentTime, 0.04);
      }
    }

    playClick() {
      if (this.sfxMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1180, now);
      osc.frequency.exponentialRampToValueAtTime(1520, now + 0.04);
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.065);
    }

    playCrystalSelect(lifted) {
      if (this.sfxMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const base = lifted ? 1320 : 980;
      [1, 2.02].forEach((mult, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(base * mult, now);
        osc.frequency.exponentialRampToValueAtTime(base * mult * (lifted ? 1.07 : 0.94), now + 0.09);
        g.gain.setValueAtTime(idx === 0 ? 0.11 : 0.04, now);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 0.12);
        osc.connect(g);
        g.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.13);
      });
    }

    playInvalidClink() {
      if (this.sfxMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [0, 0.075].forEach((offset, i) => {
        const t = now + offset;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(i === 0 ? 640 : 480, t);
        osc.frequency.exponentialRampToValueAtTime(i === 0 ? 520 : 390, t + 0.07);
        g.gain.setValueAtTime(0.14, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
        osc.connect(g);
        g.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.09);
      });
    }

    playMysteryReveal() {
      if (this.sfxMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [880, 1174.66, 1567.98].forEach((freq, idx) => {
        const t = now + idx * 0.045;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.095, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0008, t + 0.28);
        osc.connect(g);
        g.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.3);
      });
    }

    playTimerTick() {
      if (this.sfxMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.045);
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.065);
    }

    playLiquidPour(durationSec, fillRatioStart, unitsPoured) {
      if (this.sfxMuted) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;
      const dur = Math.max(0.28, durationSec || 0.44);

      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      const startFreq = 460 + fillRatioStart * 340;
      const endFreq = startFreq + 280 + unitsPoured * 65;
      filter.frequency.setValueAtTime(startFreq, now);
      filter.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
      filter.Q.value = 3.2;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = 11.5;
      lfoGain.gain.value = 160;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const streamGain = ctx.createGain();
      streamGain.gain.setValueAtTime(0.001, now);
      streamGain.gain.linearRampToValueAtTime(0.26, now + 0.06);
      streamGain.gain.setValueAtTime(0.22, now + Math.max(0.08, dur - 0.09));
      streamGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      src.connect(filter);
      filter.connect(streamGain);
      streamGain.connect(this.sfxGain);

      src.start(now);
      lfo.start(now);
      src.stop(now + dur + 0.02);
      lfo.stop(now + dur + 0.02);

      const drops = Math.min(7, 3 + unitsPoured);
      for (let i = 0; i < drops; i++) {
        const dt = now + 0.04 + (i / drops) * (dur * 0.82);
        const fBase = 480 + fillRatioStart * 240 + (i / drops) * 340 + (Math.random() - 0.5) * 45;
        const dropOsc = ctx.createOscillator();
        const dropGain = ctx.createGain();
        dropOsc.type = 'sine';
        dropOsc.frequency.setValueAtTime(fBase * 0.85, dt);
        dropOsc.frequency.exponentialRampToValueAtTime(fBase * 1.48, dt + 0.055);
        dropGain.gain.setValueAtTime(0.001, dt);
        dropGain.gain.linearRampToValueAtTime(0.075, dt + 0.012);
        dropGain.gain.exponentialRampToValueAtTime(0.0008, dt + 0.068);
        dropOsc.connect(dropGain);
        dropGain.connect(this.sfxGain);
        dropOsc.start(dt);
        dropOsc.stop(dt + 0.075);
      }
    }

    playCorkPop() {
      if (this.sfxMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      const pop = ctx.createOscillator();
      const popGain = ctx.createGain();
      pop.type = 'sine';
      pop.frequency.setValueAtTime(195, now);
      pop.frequency.exponentialRampToValueAtTime(620, now + 0.032);
      pop.frequency.exponentialRampToValueAtTime(150, now + 0.085);
      popGain.gain.setValueAtTime(0.28, now);
      popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      pop.connect(popGain);
      popGain.connect(this.sfxGain);
      pop.start(now);
      pop.stop(now + 0.1);

      const notes = [1046.5, 1318.5, 1567.98];
      notes.forEach((freq, idx) => {
        const t = now + 0.045 + idx * 0.055;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.11, t + 0.014);
        g.gain.exponentialRampToValueAtTime(0.0008, t + 0.42);
        osc.connect(g);
        g.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.45);
      });
    }

    playWinFanfare() {
      if (this.sfxMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const arpeggio = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
      arpeggio.forEach((freq, i) => {
        const t = now + i * 0.085;
        const osc = ctx.createOscillator();
        const over = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        over.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        over.frequency.setValueAtTime(freq * 2, t);
        const og = ctx.createGain();
        og.gain.value = 0.16;
        over.connect(og);
        og.connect(g);
        osc.connect(g);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(i === arpeggio.length - 1 ? 0.18 : 0.12, t + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0008, t + (i === arpeggio.length - 1 ? 0.85 : 0.48));
        g.connect(this.sfxGain);
        osc.start(t);
        over.start(t);
        osc.stop(t + 0.9);
        over.stop(t + 0.9);
      });
    }

    playTimeUp() {
      if (this.sfxMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [659.25, 523.25, 392.0].forEach((freq, i) => {
        const t = now + i * 0.11;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.14, t);
        g.gain.exponentialRampToValueAtTime(0.0008, t + 0.28);
        osc.connect(g);
        g.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.3);
      });
    }

    playTimerTick() {
      if (this.sfxMuted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.045);
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.065);
    }

    playMarimbaNote(freq, duration, amp) {
      if (this.musicMuted || !this.ctx || !this.musicGain) return;
      const now = this.ctx.currentTime;
      const fund = this.ctx.createOscillator();
      const harm = this.ctx.createOscillator();
      const harmGain = this.ctx.createGain();
      const env = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      fund.type = 'sine';
      fund.frequency.setValueAtTime(freq, now);

      harm.type = 'sine';
      harm.frequency.setValueAtTime(freq * 4, now);
      harmGain.gain.setValueAtTime(0.14, now);
      harmGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

      filter.type = 'lowpass';
      filter.frequency.value = 2100;

      env.gain.setValueAtTime(0.0008, now);
      env.gain.linearRampToValueAtTime(amp, now + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      fund.connect(filter);
      harm.connect(harmGain);
      harmGain.connect(filter);
      filter.connect(env);
      env.connect(this.musicGain);

      fund.start(now);
      harm.start(now);
      fund.stop(now + duration + 0.03);
      harm.stop(now + duration + 0.03);
    }

    startMusic() {
      if (this.musicMuted || this.musicRunning) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.musicRunning = true;

      const melody = [
        523.25, 0, 659.25, 783.99,
        659.25, 0, 880.0, 783.99,
        587.33, 0, 659.25, 523.25,
        440.0, 523.25, 659.25, 0,
        523.25, 783.99, 880.0, 0,
        1046.5, 880.0, 783.99, 659.25,
        587.33, 659.25, 783.99, 0,
        659.25, 523.25, 440.0, 0
      ];
      const bass = [
        174.61, 0, 0, 0,
        196.0, 0, 0, 0,
        220.0, 0, 0, 0,
        196.0, 0, 0, 0,
        174.61, 0, 0, 0,
        196.0, 0, 0, 0,
        164.81, 0, 0, 0,
        196.0, 0, 0, 0
      ];

      const tick = () => {
        if (!this.musicRunning || this.musicMuted || document.hidden) return;
        const idx = this.musicStep % melody.length;
        const mFreq = melody[idx];
        const bFreq = bass[idx];
        if (mFreq > 0) this.playMarimbaNote(mFreq, 0.92, 0.16);
        if (bFreq > 0) this.playMarimbaNote(bFreq, 1.45, 0.11);
        this.musicStep++;
      };

      tick();
      this.musicTimer = window.setInterval(tick, 470);
    }

    stopMusic() {
      this.musicRunning = false;
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    }
  }

  const sound = new SoundEngine();

  // =========================================================================
  // STORAGE & SEEDED RNG HELPERS
  // =========================================================================
  function safeGetStorage(key) {
    try {
      return window.localStorage ? window.localStorage.getItem(key) : null;
    } catch (_) {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      if (window.localStorage) window.localStorage.setItem(key, value);
    } catch (_) {}
  }

  function loadStarsMap() {
    try {
      const raw = safeGetStorage(STARS_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveStarsMap(map) {
    try {
      safeSetStorage(STARS_STORAGE_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function loadUnlockedSkins() {
    const base = new Set(['classic']);
    try {
      const raw = safeGetStorage(UNLOCKED_SKINS_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          arr.forEach((s) => {
            if (VESSEL_SKINS[s]) base.add(s);
          });
        }
      }
    } catch (_) {}
    return base;
  }

  function saveUnlockedSkins(setObj) {
    try {
      safeSetStorage(UNLOCKED_SKINS_KEY, JSON.stringify(Array.from(setObj)));
    } catch (_) {}
  }

  function getTotalEarnedStars(starsMap) {
    let total = 0;
    for (let lvl = 1; lvl <= MAX_SELECT_LEVELS; lvl++) {
      total += Math.min(3, Math.max(0, Number(starsMap[String(lvl)] || 0)));
    }
    return total;
  }

  function createSeededRng(seed) {
    let s = (seed * 2654435761) >>> 0;
    if (s === 0) s = 0x6d2b79f5;
    return () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleInPlace(arr, rng) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  // =========================================================================
  // PUZZLE LOGIC, SOLVER, LEVEL GENERATOR & MYSTERY (?) MASKING
  // =========================================================================
  function getNumColorsForLevel(level) {
    if (level <= 1) return 4;
    if (level === 2) return 5;
    if (level <= 4) return 6;
    if (level === 5) return 7;
    if (level <= 7) return 8;
    if (level <= 10) return 9;
    if (level <= 13) return 10;
    return 11;
  }

  function getLevelTimeLimitSec(level, numColors) {
    return Math.min(180, 35 + level * 10 + (numColors - 4) * 5);
  }

  function getMaxMovesForLevel(numColors) {
    return numColors * 3 + 6;
  }

  function getNumColorsForBlitzWave(wave) {
    if (wave <= 2) return 6;
    if (wave <= 5) return 7;
    return 8;
  }

  function isTubeComplete(layers) {
    if (!layers || layers.length !== TUBE_CAP) return false;
    const c = layers[0];
    return layers[1] === c && layers[2] === c && layers[3] === c;
  }

  function isTubeMonochrome(layers) {
    if (!layers || layers.length === 0) return false;
    const c = layers[0];
    for (let i = 1; i < layers.length; i++) {
      if (layers[i] !== c) return false;
    }
    return true;
  }

  function getTopRunLength(layers) {
    if (!layers || layers.length === 0) return 0;
    const top = layers[layers.length - 1];
    let run = 1;
    for (let i = layers.length - 2; i >= 0; i--) {
      if (layers[i] === top) run++;
      else break;
    }
    return run;
  }

  function canPour(srcLayers, dstLayers) {
    if (!srcLayers || srcLayers.length === 0) return 0;
    if (isTubeComplete(srcLayers)) return 0;
    const free = TUBE_CAP - dstLayers.length;
    if (free <= 0) return 0;
    const topColor = srcLayers[srcLayers.length - 1];
    if (dstLayers.length > 0 && dstLayers[dstLayers.length - 1] !== topColor) return 0;
    return Math.min(getTopRunLength(srcLayers), free);
  }

  function isBoardSolved(tubeArrays) {
    for (let i = 0; i < tubeArrays.length; i++) {
      const t = tubeArrays[i];
      if (t.length === 0) continue;
      if (!isTubeComplete(t)) return false;
    }
    return true;
  }

  function hasAnyValidMove(tubeArrays) {
    for (let i = 0; i < tubeArrays.length; i++) {
      for (let j = 0; j < tubeArrays.length; j++) {
        if (i !== j && canPour(tubeArrays[i], tubeArrays[j]) > 0) return true;
      }
    }
    return false;
  }

  function solvePuzzle(tubeArrays, maxNodes = 6500) {
    const start = tubeArrays.map((t) => t.slice());
    if (isBoardSolved(start)) return 0;

    const visited = new Set();
    let nodes = 0;

    function canonicalKey(stateArr) {
      return stateArr
        .map((t) => t.join(','))
        .sort()
        .join('|');
    }

    function dfs(board, depth, maxDepth) {
      if (nodes > maxNodes || depth > maxDepth) return -1;
      if (isBoardSolved(board)) return depth;

      const key = canonicalKey(board);
      if (visited.has(key)) return -1;
      visited.add(key);
      nodes++;

      const moves = [];
      let usedEmptyTarget = false;

      for (let i = 0; i < board.length; i++) {
        const src = board[i];
        if (src.length === 0 || isTubeComplete(src)) continue;
        const srcMono = isTubeMonochrome(src);
        const topColor = src[src.length - 1];
        const run = getTopRunLength(src);

        for (let j = 0; j < board.length; j++) {
          if (i === j) continue;
          const dst = board[j];
          const free = TUBE_CAP - dst.length;
          if (free <= 0) continue;

          if (dst.length === 0) {
            if (srcMono || usedEmptyTarget) continue;
            usedEmptyTarget = true;
            moves.push({ i, j, amt: Math.min(run, free), priority: 1 });
          } else if (dst[dst.length - 1] === topColor) {
            const amt = Math.min(run, free);
            let priority = 5;
            if (isTubeMonochrome(dst) && dst.length + amt === TUBE_CAP) priority = 10;
            else if (amt === run) priority = 8;
            else if (isTubeMonochrome(dst)) priority = 6;
            moves.push({ i, j, amt, priority });
          }
        }
      }

      moves.sort((a, b) => b.priority - a.priority);

      for (let m = 0; m < moves.length; m++) {
        const mv = moves[m];
        const next = board.map((t) => t.slice());
        for (let k = 0; k < mv.amt; k++) {
          next[mv.j].push(next[mv.i].pop());
        }
        const res = dfs(next, depth + 1, maxDepth);
        if (res >= 0) return res;
      }
      return -1;
    }

    const totalUnits = start.reduce((acc, t) => acc + t.length, 0);
    const maxDepth = Math.max(18, Math.floor(totalUnits * 1.45));
    return dfs(start, 0, maxDepth);
  }

  function generateByReversePours(numColors, rng) {
    const emptyTubes = 2;
    const totalTubes = numColors + emptyTubes;
    const tubes = [];
    for (let c = 0; c < numColors; c++) {
      tubes.push([c, c, c, c]);
    }
    for (let e = 0; e < emptyTubes; e++) {
      tubes.push([]);
    }

    const steps = 45 + Math.floor(rng() * 31);
    let lastTo = -1;
    for (let s = 0; s < steps; s++) {
      const candidates = [];
      for (let from = 0; from < totalTubes; from++) {
        const src = tubes[from];
        if (src.length === 0 || from === lastTo) continue;
        const color = src[src.length - 1];
        const run = getTopRunLength(src);
        for (let to = 0; to < totalTubes; to++) {
          if (to === from) continue;
          const dst = tubes[to];
          const free = TUBE_CAP - dst.length;
          if (free <= 0) continue;
          const maxMove = Math.min(run, free);
          for (let amt = 1; amt <= maxMove; amt++) {
            const exposesDiff = src.length - amt === 0 || src[src.length - 1 - amt] !== color;
            const fillsDst = dst.length + amt === TUBE_CAP;
            if (!exposesDiff && !fillsDst) continue;
            const wouldSolveDst =
              dst.length + amt === TUBE_CAP &&
              (dst.length === 0 || (isTubeMonochrome(dst) && dst[0] === color));
            if (wouldSolveDst && s > 6) continue;
            candidates.push({ from, to, amt });
          }
        }
      }
      if (candidates.length === 0) break;
      const pick = candidates[Math.floor(rng() * candidates.length)];
      for (let k = 0; k < pick.amt; k++) {
        tubes[pick.to].push(tubes[pick.from].pop());
      }
      lastTo = pick.to;
    }

    let guard = 0;
    while ((tubes[numColors].length > 0 || tubes[numColors + 1].length > 0) && guard < 120) {
      guard++;
      let moved = false;
      for (let from = numColors; from < totalTubes && !moved; from++) {
        const src = tubes[from];
        if (src.length === 0) continue;
        const color = src[src.length - 1];
        const run = getTopRunLength(src);
        for (let to = 0; to < numColors && !moved; to++) {
          const dst = tubes[to];
          const free = TUBE_CAP - dst.length;
          if (free <= 0) continue;
          const amt = Math.min(run, free);
          const exposesDiff = src.length - amt === 0 || src[src.length - 1 - amt] !== color;
          const fillsDst = dst.length + amt === TUBE_CAP;
          if (exposesDiff || fillsDst) {
            for (let k = 0; k < amt; k++) dst.push(src.pop());
            moved = true;
          }
        }
      }
      if (!moved) {
        const nonFull = [];
        for (let i = 0; i < totalTubes; i++) {
          if (tubes[i].length > 0 && tubes[i].length < TUBE_CAP) nonFull.push(i);
        }
        if (nonFull.length < 2) break;
        const f = nonFull[Math.floor(rng() * nonFull.length)];
        const t = nonFull.find((x) => x !== f && tubes[x].length < TUBE_CAP);
        if (t === undefined) break;
        tubes[t].push(tubes[f].pop());
      }
    }

    for (let i = 0; i < numColors; i++) {
      if (isTubeComplete(tubes[i])) {
        const partner = (i + 1) % numColors;
        if (tubes[partner].length > 0) {
          const tmp = tubes[i][TUBE_CAP - 1];
          tubes[i][TUBE_CAP - 1] = tubes[partner][TUBE_CAP - 1];
          tubes[partner][TUBE_CAP - 1] = tmp;
        }
      }
    }
    return tubes;
  }

  function getMaxConsecutiveRun(layers) {
    if (!layers || layers.length === 0) return 0;
    let best = 1;
    let cur = 1;
    for (let i = 1; i < layers.length; i++) {
      if (layers[i] === layers[i - 1]) {
        cur++;
        if (cur > best) best = cur;
      } else {
        cur = 1;
      }
    }
    return best;
  }

  function passesDifficultyConstraints(tubeArrays, numColors) {
    let mixedThreePlus = 0;
    let nonEmptyCount = 0;
    for (let i = 0; i < tubeArrays.length; i++) {
      const t = tubeArrays[i];
      if (!t || t.length === 0) continue;
      nonEmptyCount++;
      if (getMaxConsecutiveRun(t) >= 3) return false;
      if (new Set(t).size >= 3) mixedThreePlus++;
    }
    const minMixed = Math.ceil(Math.max(1, nonEmptyCount || numColors) * 0.75);
    return mixedThreePlus >= minMixed;
  }

  function generateMysteryMasks(tubeArrays, level, rng, allowMystery = true) {
    if (!allowMystery || level < 4) {
      return tubeArrays.map((t) => t.map(() => false));
    }

    const hideRatio = level <= 5 ? 0.38 : level <= 9 ? 0.52 : 0.66;
    const eligibleSlots = [];
    const masks = tubeArrays.map((t) => t.map(() => false));

    for (let i = 0; i < tubeArrays.length; i++) {
      const t = tubeArrays[i];
      if (t.length <= 1 || isTubeComplete(t)) continue;
      const topRun = getTopRunLength(t);
      const maxHideIdx = t.length - topRun - 1;
      for (let idx = 0; idx <= maxHideIdx; idx++) {
        eligibleSlots.push({ tubeIdx: i, layerIdx: idx });
      }
    }

    shuffleInPlace(eligibleSlots, rng);
    const targetCount = Math.max(
      level >= 4 ? Math.min(3, eligibleSlots.length) : 0,
      Math.round(eligibleSlots.length * hideRatio)
    );
    for (let k = 0; k < targetCount && k < eligibleSlots.length; k++) {
      const slot = eligibleSlots[k];
      masks[slot.tubeIdx][slot.layerIdx] = true;
    }
    return masks;
  }

  function generateBoardWithColors(numColors, seedBase, allowMystery, levelForMask) {
    const rng = createSeededRng(seedBase);
    const colorPool = LIQUID_PALETTE.map((_, idx) => idx);
    shuffleInPlace(colorPool, createSeededRng(seedBase + 71));
    const chosenPalette = colorPool.slice(0, numColors);

    for (let attempt = 0; attempt < 48; attempt++) {
      const localRng = createSeededRng(seedBase * 31 + attempt * 7919 + 42);
      const candidate = generateByReversePours(numColors, localRng);

      let hasComplete = false;
      for (let i = 0; i < candidate.length; i++) {
        if (isTubeComplete(candidate[i])) {
          hasComplete = true;
          break;
        }
      }
      if (hasComplete || !hasAnyValidMove(candidate)) continue;
      if (!passesDifficultyConstraints(candidate, numColors)) continue;

      const solvedMoves = solvePuzzle(candidate, 7500);
      if (solvedMoves > 0) {
        const mapped = candidate.map((t) => t.map((cIdx) => chosenPalette[cIdx]));
        const hiddenMasks = generateMysteryMasks(
          mapped,
          levelForMask,
          createSeededRng(seedBase + 999),
          allowMystery
        );
        return { tubes: mapped, hiddenMasks, parMoves: solvedMoves };
      }
    }

    const fallback = generateByReversePours(numColors, rng);
    for (let i = 0; i < numColors; i++) {
      if (getMaxConsecutiveRun(fallback[i]) >= 3 && fallback[i].length >= 2) {
        const partner = (i + 1) % numColors;
        if (fallback[partner].length >= 2) {
          const idxA = Math.floor(fallback[i].length / 2);
          const idxB = Math.floor(fallback[partner].length / 2);
          const tmp = fallback[i][idxA];
          fallback[i][idxA] = fallback[partner][idxB];
          fallback[partner][idxB] = tmp;
        }
      }
    }
    const parEst = Math.max(numColors * 2, solvePuzzle(fallback, 9000));
    const mappedFallback = fallback.map((t) => t.map((cIdx) => chosenPalette[cIdx]));
    const hiddenMasks = generateMysteryMasks(
      mappedFallback,
      levelForMask,
      createSeededRng(seedBase + 999),
      allowMystery
    );
    return {
      tubes: mappedFallback,
      hiddenMasks,
      parMoves: parEst > 0 ? parEst : numColors * 3
    };
  }

  function generateLevelBoard(level) {
    const numColors = getNumColorsForLevel(level);
    return generateBoardWithColors(numColors, level * 9173 + 1337, true, level);
  }

  function generateBlitzBoard(wave) {
    const numColors = getNumColorsForBlitzWave(wave);
    const seed = Date.now() ^ (wave * 2654435);
    return generateBoardWithColors(numColors, seed, false, 1);
  }

  function shuffleUnsolvedBoard(currentTubes) {
    const fixedFlags = currentTubes.map((t) => isTubeComplete(t));
    const activeIndices = [];
    const targetSizes = [];
    const units = [];

    for (let i = 0; i < currentTubes.length; i++) {
      if (fixedFlags[i]) continue;
      activeIndices.push(i);
      targetSizes.push(currentTubes[i].length);
      for (let k = 0; k < currentTubes[i].length; k++) {
        units.push(currentTubes[i][k]);
      }
    }

    if (units.length === 0) return null;

    const distinct = Array.from(new Set(units));
    const mapToDense = new Map();
    distinct.forEach((col, idx) => mapToDense.set(col, idx));

    const rng = createSeededRng(Date.now() ^ (state.level * 65537));

    for (let attempt = 0; attempt < 30; attempt++) {
      const pool = units.slice();
      shuffleInPlace(pool, rng);

      const candidateActive = [];
      let cursor = 0;
      let bad = false;
      for (let idx = 0; idx < activeIndices.length; idx++) {
        const len = targetSizes[idx];
        const slice = pool.slice(cursor, cursor + len);
        cursor += len;
        if (isTubeComplete(slice)) {
          bad = true;
          break;
        }
        candidateActive.push(slice);
      }
      if (bad || !hasAnyValidMove(candidateActive)) continue;

      const sameAsBefore = activeIndices.every((origIdx, k) => {
        const a = currentTubes[origIdx];
        const b = candidateActive[k];
        return a.length === b.length && a.every((v, p) => v === b[p]);
      });
      if (sameAsBefore && attempt < 20) continue;

      const denseCheck = candidateActive.map((t) => t.map((c) => mapToDense.get(c)));
      if (solvePuzzle(denseCheck, 7000) >= 0) {
        const merged = currentTubes.map((t) => t.slice());
        activeIndices.forEach((origIdx, k) => {
          merged[origIdx] = candidateActive[k];
        });
        return merged;
      }
    }

    const fallbackPool = units.slice();
    shuffleInPlace(fallbackPool, rng);
    const merged = currentTubes.map((t) => t.slice());
    let cursor = 0;
    activeIndices.forEach((origIdx, idx) => {
      const len = targetSizes[idx];
      merged[origIdx] = fallbackPool.slice(cursor, cursor + len);
      cursor += len;
    });
    return merged;
  }

  // =========================================================================
  // GAME STATE
  // =========================================================================
  const parsedUnlocked = parseInt(safeGetStorage(LEVEL_STORAGE_KEY) || '1', 10);
  const initialUnlocked = Number.isFinite(parsedUnlocked) && parsedUnlocked >= 1 ? parsedUnlocked : 1;
  const parsedBlitzBest = parseInt(safeGetStorage(BLITZ_BEST_KEY) || '0', 10);
  const unlockedSkinsSet = loadUnlockedSkins();
  const savedSkin = safeGetStorage(SKIN_STORAGE_KEY) || 'classic';
  const activeSkin = unlockedSkinsSet.has(savedSkin) ? savedSkin : 'classic';

  const state = {
    started: false,
    mode: 'classic', // 'classic' | 'blitz'
    level: initialUnlocked,
    unlockedLevel: initialUnlocked,
    starsByLevel: loadStarsMap(),
    vesselSkin: activeSkin,
    unlockedSkins: unlockedSkinsSet,
    blitzBest: Number.isFinite(parsedBlitzBest) && parsedBlitzBest >= 0 ? parsedBlitzBest : 0,
    blitzTimeLeft: BLITZ_DURATION_SEC,
    blitzScore: 0,
    blitzWave: 1,
    blitzWavesCleared: 0,
    blitzMultiplier: 1.0,
    blitzRevivesUsed: 0,
    blitzOver: false,
    blitzTransitioning: false,
    parMoves: 8,
    maxMoves: 18,
    moves: 0,
    classicTimeLimit: 45,
    classicTimeLeft: 45,
    classicTimedOut: false,
    outOfMoves: false,
    isGamePaused: false,
    hasMadeFirstMove: false,
    extraTubesAdded: 0,
    initialTubes: [],
    initialHiddenMasks: [],
    tubes: [],
    selectedIdx: -1,
    history: [],
    pourAnim: null,
    particles: [],
    shockwaves: [],
    callouts: [],
    calloutIdx: 0,
    ambientMotes: Array.from({ length: 24 }, (_, i) => ({
      x: (i + 0.3 + Math.random() * 0.4) / 24,
      y: Math.random(),
      r: 1.0 + Math.random() * 2.1,
      speed: 0.018 + Math.random() * 0.026,
      phase: Math.random() * Math.PI * 2
    })),
    winTriggered: false,
    winDelayTimer: null,
    adBusy: false,
    toastTimer: null,
    layout: {
      w: 0,
      h: 0,
      tubeW: 48,
      tubeH: 150,
      rects: [],
      shelves: []
    }
  };

  function makeTubeObj(layers, hiddenMask) {
    const bubbles = [];
    for (let i = 0; i < 8; i++) {
      bubbles.push({
        rx: (Math.random() - 0.5) * 0.64,
        ry: Math.random(),
        r: 1.0 + Math.random() * 2.0,
        speed: 0.12 + Math.random() * 0.18,
        phase: Math.random() * Math.PI * 2
      });
    }
    const complete = isTubeComplete(layers);
    const mask = hiddenMask ? hiddenMask.slice() : layers.map(() => false);
    if (complete) {
      for (let i = 0; i < mask.length; i++) mask[i] = false;
    }
    return {
      layers: layers.slice(),
      hiddenMask: mask,
      selectAnim: 0,
      waveAngle: 0,
      waveVel: 0,
      rippleAmp: 0,
      shakeTime: 0,
      corkAnim: complete ? 1 : 0,
      beamAnim: complete ? 1 : 0,
      bubbles
    };
  }

  function injectTubeWave(tube, velImpulse, rippleAmp) {
    if (!tube) return;
    tube.waveVel += velImpulse;
    tube.rippleAmp = Math.max(tube.rippleAmp, rippleAmp);
  }

  function revealTopMysteryLayers(tubeIdx) {
    const tube = state.tubes[tubeIdx];
    if (!tube || tube.layers.length === 0) return;
    const topIdx = tube.layers.length - 1;
    if (!tube.hiddenMask[topIdx]) return;

    const topColor = tube.layers[topIdx];
    let revealedCount = 0;
    for (let idx = topIdx; idx >= 0 && tube.layers[idx] === topColor; idx--) {
      if (tube.hiddenMask[idx]) {
        tube.hiddenMask[idx] = false;
        revealedCount++;
      }
    }

    if (revealedCount > 0) {
      const r = state.layout.rects[tubeIdx];
      if (r) {
        const vm = getVesselMetrics(state.vesselSkin, state.layout.tubeW, state.layout.tubeH);
        const unitH = vm.usableH / TUBE_CAP;
        const revealY = r.topY + vm.liquidBottomOffset - (tube.layers.length - 0.5) * unitH;
        const pal = LIQUID_PALETTE[topColor] || LIQUID_PALETTE[0];
        state.shockwaves.push({
          x: r.cx,
          y: revealY,
          r: 6,
          maxR: state.layout.tubeW * 1.1,
          life: 0,
          maxLife: 0.42,
          color: pal.rim
        });
        for (let i = 0; i < 16; i++) {
          const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
          const spd = 48 + Math.random() * 88;
          state.particles.push({
            x: r.cx + (Math.random() - 0.5) * 14,
            y: revealY,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 16,
            size: 2.0 + Math.random() * 2.4,
            life: 0,
            maxLife: 0.45 + Math.random() * 0.25,
            color: i % 2 === 0 ? '#fde68a' : pal.top,
            star: i % 2 === 0,
            gravity: 160
          });
        }
      }
      injectTubeWave(tube, 1.4, 0.9);
      sound.playMysteryReveal();
    }
  }

  // =========================================================================
  // UI HELPERS, HOME PROGRESS, SKIN CARDS, BLITZ HUD & LEVEL SELECT
  // =========================================================================
  function showToast(msg) {
    if (!dom.toast) return;
    dom.toast.textContent = msg;
    dom.toast.classList.remove('hidden');
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      dom.toast.classList.add('hidden');
    }, 2200);
  }

  function formatSecondsClock(secFloat) {
    const secs = Math.max(0, Math.ceil(secFloat));
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function syncStartModalUI() {
    const totalStars = getTotalEarnedStars(state.starsByLevel);
    if (dom.homeStarsCount) {
      dom.homeStarsCount.textContent = `★ ${totalStars}/${MAX_SELECT_LEVELS * 3}`;
    }
    if (dom.homeLevelBadge) {
      dom.homeLevelBadge.textContent = `LEVEL ${state.unlockedLevel}`;
    }
    if (dom.startPlayLevel) {
      dom.startPlayLevel.textContent = String(state.unlockedLevel);
    }
    if (dom.homeBlitzBestLabel) {
      dom.homeBlitzBestLabel.textContent = `Best: ${state.blitzBest}`;
    }

    const skinCards = [
      { id: 'classic', el: dom.skinCardClassic },
      { id: 'diamond', el: dom.skinCardDiamond },
      { id: 'heart', el: dom.skinCardHeart }
    ];

    skinCards.forEach(({ id, el }) => {
      if (!el) return;
      const unlocked = state.unlockedSkins.has(id);
      const selected = state.vesselSkin === id;
      el.classList.toggle('is-selected', selected);
      el.classList.toggle('is-locked', !unlocked);
      el.setAttribute('aria-checked', selected ? 'true' : 'false');

      const badge = el.querySelector('.vessel-badge');
      if (badge) {
        if (unlocked) {
          badge.className = 'vessel-badge vessel-badge-check';
          badge.textContent = '✓';
        } else {
          badge.className = 'vessel-badge vessel-badge-ad';
          badge.textContent = 'AD';
        }
      }
    });
  }

  function syncBlitzHudTimer() {
    if (state.mode !== 'blitz') return;
    if (dom.blitzTimerLabel) {
      dom.blitzTimerLabel.textContent = formatSecondsClock(state.blitzTimeLeft);
    }
    if (dom.blitzTimerPill) {
      const secs = Math.ceil(Math.max(0, state.blitzTimeLeft));
      dom.blitzTimerPill.classList.toggle('is-warning', secs <= 15 && secs > 9);
      dom.blitzTimerPill.classList.toggle('is-urgent', secs <= 9);
    }
  }

  function syncClassicHudTimer() {
    if (state.mode !== 'classic') return;
    if (dom.classicTimerLabel) {
      dom.classicTimerLabel.textContent = formatSecondsClock(state.classicTimeLeft);
    }
    if (dom.classicTimerPill) {
      const secs = Math.ceil(Math.max(0, state.classicTimeLeft));
      dom.classicTimerPill.classList.toggle('is-warning', secs <= 15 && secs > 10);
      dom.classicTimerPill.classList.toggle('is-urgent', secs <= 10);
    }
  }

  function hasAnyHiddenMysteryLayers() {
    for (let i = 0; i < state.tubes.length; i++) {
      const mask = state.tubes[i].hiddenMask;
      if (mask && mask.some(Boolean)) return true;
    }
    return false;
  }

  function syncHud() {
    const isBlitz = state.mode === 'blitz';
    dom.hudClassicPills.classList.toggle('hidden', isBlitz);
    dom.hudBlitzPills.classList.toggle('hidden', !isBlitz);
    dom.blitzBanner.classList.toggle('hidden', !isBlitz);

    if (isBlitz) {
      syncBlitzHudTimer();
      dom.blitzScoreLabel.textContent = String(state.blitzScore);
      dom.blitzWaveText.textContent = `WAVE ${state.blitzWave}`;
      dom.blitzMultBadge.textContent = `${state.blitzMultiplier.toFixed(1)}× BONUS`;
      dom.blitzHudBest.textContent = `BEST ${state.blitzBest}`;
    } else {
      syncClassicHudTimer();
      dom.levelLabel.textContent = `Lv ${state.level}`;
      dom.movesLabel.textContent = `${state.moves}/${state.maxMoves}`;
      if (dom.movesPill) {
        const remMoves = Math.max(0, state.maxMoves - state.moves);
        dom.movesPill.classList.toggle('is-warning', remMoves <= 5 && remMoves > 2);
        dom.movesPill.classList.toggle('is-urgent', remMoves <= 2);
      }
    }

    syncStartModalUI();

    dom.btnRestart.disabled = !state.started;
    if (dom.btnPauseGame) {
      const showPause =
        state.started &&
        dom.startModal.classList.contains('hidden') &&
        dom.levelSelectModal.classList.contains('hidden');
      dom.btnPauseGame.classList.toggle('hidden', !showPause);
    }
    if (dom.pauseSoundLabel) {
      dom.pauseSoundLabel.textContent = sound.sfxMuted && sound.musicMuted ? '🔇 Sound: OFF' : '🔊 Sound: ON';
    }

    const blocked =
      state.isGamePaused ||
      (isBlitz && (state.blitzOver || state.blitzTransitioning)) ||
      (!isBlitz && (state.winTriggered || state.classicTimedOut || state.outOfMoves));
    const canUndo = state.history.length > 0 && !state.pourAnim && !blocked;
    dom.btnUndo.disabled = !canUndo;
    dom.btnUndo.classList.toggle('is-disabled', !canUndo);
    if (dom.undoCountBadge) {
      dom.undoCountBadge.textContent = String(state.history.length);
    }

    const canAddTube = state.extraTubesAdded < MAX_EXTRA_TUBES && !blocked;
    dom.btnAddTube.disabled = !canAddTube;
    dom.btnAddTube.classList.toggle('is-disabled', !canAddTube);

    if (dom.btnRevealMystery) {
      const canReveal = !isBlitz && hasAnyHiddenMysteryLayers() && !blocked && !state.pourAnim;
      dom.btnRevealMystery.disabled = !canReveal;
      dom.btnRevealMystery.classList.toggle('is-disabled', !canReveal);
    }

    const canShuffle = !blocked && !state.pourAnim;
    dom.btnShuffle.disabled = !canShuffle;
    dom.btnShuffle.classList.toggle('is-disabled', !canShuffle);
  }

  function syncAudioButtons() {
    dom.btnMusic.classList.toggle('is-muted', sound.musicMuted);
    dom.btnMusic.setAttribute('aria-pressed', sound.musicMuted ? 'true' : 'false');

    dom.btnSfx.classList.toggle('is-muted', sound.sfxMuted);
    dom.btnSfx.setAttribute('aria-pressed', sound.sfxMuted ? 'true' : 'false');
  }

  function openHomeModal() {
    if (state.adBusy) return;
    if (state.winDelayTimer) {
      clearTimeout(state.winDelayTimer);
      state.winDelayTimer = null;
    }
    dom.levelSelectModal.classList.add('hidden');
    dom.levelWinModal.classList.add('hidden');
    dom.blitzOverModal.classList.add('hidden');
    syncStartModalUI();
    dom.startModal.classList.remove('hidden');
  }

  function renderLevelSelectGrid() {
    if (!dom.levelSelectGrid) return;
    const grid = dom.levelSelectGrid;
    grid.innerHTML = '';

    let totalStars = 0;
    const totalSelectLevels = Math.max(MAX_SELECT_LEVELS, Math.ceil((state.unlockedLevel + 10) / 10) * 10);
    for (let lvl = 1; lvl <= totalSelectLevels; lvl++) {
      const earned = Math.min(3, Math.max(0, Number(state.starsByLevel[String(lvl)] || 0)));
      totalStars += earned;

      const isLocked = lvl > state.unlockedLevel;
      const isCurrent = lvl === state.level && state.mode === 'classic';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'level-tile';
      if (isLocked) btn.classList.add('is-locked');
      if (isCurrent) btn.classList.add('is-current');
      btn.setAttribute('role', 'listitem');
      btn.setAttribute(
        'aria-label',
        isLocked ? `Level ${lvl} Locked` : `Level ${lvl}, ${earned} of 3 stars`
      );
      if (isLocked) btn.setAttribute('aria-disabled', 'true');

      const numSpan = document.createElement('span');
      numSpan.className = 'level-tile-num';
      numSpan.textContent = String(lvl);
      btn.appendChild(numSpan);

      if (isLocked) {
        const lockSpan = document.createElement('span');
        lockSpan.className = 'level-tile-lock';
        lockSpan.setAttribute('aria-hidden', 'true');
        lockSpan.innerHTML =
          '<svg viewBox="0 0 16 16" fill="none"><rect x="3.5" y="7" width="9" height="6.5" rx="1.6" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
        btn.appendChild(lockSpan);
      } else {
        const starsWrap = document.createElement('span');
        starsWrap.className = 'level-tile-stars';
        starsWrap.setAttribute('aria-hidden', 'true');
        for (let s = 1; s <= 3; s++) {
          const st = document.createElement('span');
          st.className = 'level-tile-star' + (s <= earned ? ' earned' : '');
          st.textContent = '★';
          starsWrap.appendChild(st);
        }
        btn.appendChild(starsWrap);
      }

      btn.addEventListener('click', () => {
        sound.unlock();
        if (isLocked) {
          sound.playInvalidClink();
          haptic('notify', 'warning');
          showToast(`Clear Level ${state.unlockedLevel} to unlock!`);
          return;
        }
        sound.playClick();
        haptic('impact', 'medium');
        dom.levelSelectModal.classList.add('hidden');
        dom.startModal.classList.add('hidden');
        state.mode = 'classic';
        state.started = true;
        if (!sound.musicMuted) sound.startMusic();
        loadLevel(lvl);
      });

      grid.appendChild(btn);
    }

    if (dom.levelSelectStars) {
      dom.levelSelectStars.textContent = `★ ${totalStars} / ${MAX_SELECT_LEVELS * 3}`;
    }
  }

  function openLevelSelectModal() {
    if (state.pourAnim || state.adBusy) return;
    renderLevelSelectGrid();
    dom.levelSelectModal.classList.remove('hidden');
    const activeTile = dom.levelSelectGrid.querySelector('.level-tile.is-current');
    if (activeTile && typeof activeTile.scrollIntoView === 'function') {
      activeTile.scrollIntoView({ block: 'center', behavior: 'auto' });
    }
  }

  function handleSelectVesselSkin(skinId) {
    if (!VESSEL_SKINS[skinId] || state.adBusy) return;
    sound.unlock();

    if (state.unlockedSkins.has(skinId)) {
      if (state.vesselSkin !== skinId) {
        state.vesselSkin = skinId;
        safeSetStorage(SKIN_STORAGE_KEY, skinId);
        sound.playCrystalSelect(true);
        haptic('select');
        syncStartModalUI();
        showToast(`${VESSEL_SKINS[skinId].label} equipped!`);
      } else {
        sound.playClick();
      }
      return;
    }

    sound.playClick();
    haptic('impact', 'light');
    runRewardedAd(`Unlock ${VESSEL_SKINS[skinId].label}`, () => {
      state.unlockedSkins.add(skinId);
      saveUnlockedSkins(state.unlockedSkins);
      state.vesselSkin = skinId;
      safeSetStorage(SKIN_STORAGE_KEY, skinId);
      sound.playCorkPop();
      haptic('notify', 'success');
      syncStartModalUI();
      showToast(`${VESSEL_SKINS[skinId].label} unlocked!`);
    });
  }

  // =========================================================================
  // VESSEL SILHOUETTE GEOMETRY (Classic Crystal, Diamond Flask, Heart Elixir)
  // =========================================================================
  function getVesselMetrics(skin, w, h) {
    if (skin === 'diamond') {
      const neckW = w * 0.56;
      return {
        skin: 'diamond',
        neckW,
        lipW: neckW * 1.24,
        corkTopW: neckW * 0.86,
        corkBotW: neckW * 0.68,
        liquidBottomOffset: h * 0.96,
        usableH: h * 0.72
      };
    }
    if (skin === 'heart') {
      const neckW = w * 0.48;
      return {
        skin: 'heart',
        neckW,
        lipW: neckW * 1.28,
        corkTopW: neckW * 0.88,
        corkBotW: neckW * 0.70,
        liquidBottomOffset: h * 0.955,
        usableH: h * 0.71
      };
    }
    return {
      skin: 'classic',
      neckW: w,
      lipW: w * 1.12,
      corkTopW: w * 0.82,
      corkBotW: w * 0.66,
      liquidBottomOffset: h * 0.975,
      usableH: h * 0.81
    };
  }

  function traceVesselPath(ctx, skin, cx, topY, w, h, insetPx = 0) {
    const iw = Math.max(8, w - insetPx * 2);
    const ih = Math.max(16, h - insetPx * 1.4);
    const it = topY + insetPx * 0.4;

    if (skin === 'diamond') {
      const neckHalf = (iw * 0.56) * 0.5;
      const shoulderHalf = iw * 0.56;
      const footHalf = iw * 0.25;
      const tipHalf = iw * 0.18;
      const yNeckEnd = it + ih * 0.19;
      const yShoulder = it + ih * 0.42;
      const yFoot = it + ih * 0.93;
      const yBot = it + ih;

      ctx.beginPath();
      ctx.moveTo(cx - neckHalf, it);
      ctx.lineTo(cx - neckHalf, yNeckEnd);
      ctx.lineTo(cx - shoulderHalf, yShoulder);
      ctx.lineTo(cx - footHalf, yFoot);
      ctx.lineTo(cx - tipHalf, yBot);
      ctx.lineTo(cx + tipHalf, yBot);
      ctx.lineTo(cx + footHalf, yFoot);
      ctx.lineTo(cx + shoulderHalf, yShoulder);
      ctx.lineTo(cx + neckHalf, yNeckEnd);
      ctx.lineTo(cx + neckHalf, it);
      ctx.closePath();
      return;
    }

    if (skin === 'heart') {
      const neckHalf = (iw * 0.48) * 0.5;
      const yNeckEnd = it + ih * 0.18;
      const yTip = it + ih * 0.985;

      ctx.beginPath();
      ctx.moveTo(cx - neckHalf, it);
      ctx.lineTo(cx - neckHalf, yNeckEnd);
      ctx.bezierCurveTo(
        cx - iw * 0.48,
        it + ih * 0.12,
        cx - iw * 0.68,
        it + ih * 0.26,
        cx - iw * 0.57,
        it + ih * 0.48
      );
      ctx.bezierCurveTo(
        cx - iw * 0.49,
        it + ih * 0.72,
        cx - iw * 0.17,
        it + ih * 0.89,
        cx,
        yTip
      );
      ctx.bezierCurveTo(
        cx + iw * 0.17,
        it + ih * 0.89,
        cx + iw * 0.49,
        it + ih * 0.72,
        cx + iw * 0.57,
        it + ih * 0.48
      );
      ctx.bezierCurveTo(
        cx + iw * 0.68,
        it + ih * 0.26,
        cx + iw * 0.48,
        it + ih * 0.12,
        cx + neckHalf,
        yNeckEnd
      );
      ctx.lineTo(cx + neckHalf, it);
      ctx.closePath();
      return;
    }

    // Classic cylindrical test tube
    const r = iw * 0.5;
    const left = cx - r;
    const right = cx + r;
    const bodyBottom = it + ih - r;
    ctx.beginPath();
    ctx.moveTo(left, it);
    ctx.lineTo(left, bodyBottom);
    ctx.arc(cx, bodyBottom, r, Math.PI, 0, true);
    ctx.lineTo(right, it);
    ctx.closePath();
  }

  // =========================================================================
  // HERO CANVAS ANIMATION (#heroTubeCanvas inside #startModal)
  // =========================================================================
  const heroTubes = [
    {
      layers: [0, 0, 3, 3],
      hiddenMask: [false, false, false, false],
      phase: 0.2,
      cork: false,
      bubbles: makeHeroBubbles(7)
    },
    {
      layers: [2, 2, 2, 2],
      hiddenMask: [false, false, false, false],
      phase: 1.5,
      cork: true,
      bubbles: makeHeroBubbles(8)
    },
    {
      layers: [1, 1, 0, 3],
      hiddenMask: [false, false, false, false],
      phase: 2.8,
      cork: false,
      bubbles: makeHeroBubbles(7)
    }
  ];

  const heroMotes = Array.from({ length: 16 }, (_, i) => ({
    x: (i + 0.5) / 16,
    y: Math.random(),
    r: 1.2 + Math.random() * 1.9,
    speed: 0.04 + Math.random() * 0.05,
    phase: Math.random() * Math.PI * 2
  }));

  function makeHeroBubbles(count) {
    return Array.from({ length: count }, () => ({
      rx: (Math.random() - 0.5) * 0.64,
      ry: Math.random(),
      r: 1.1 + Math.random() * 1.8,
      speed: 0.14 + Math.random() * 0.18,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function resizeCanvasToDisplaySize(canvas, ctx) {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function renderHeroCanvas(nowSec, dt) {
    if (dom.startModal.classList.contains('hidden')) return;
    const { w, h } = resizeCanvasToDisplaySize(dom.heroTubeCanvas, heroCtx);
    heroCtx.clearRect(0, 0, w, h);

    for (let i = 0; i < heroMotes.length; i++) {
      const m = heroMotes[i];
      m.y -= m.speed * dt;
      if (m.y < -0.05) m.y = 1.05;
      const mx = m.x * w + Math.sin(nowSec * 1.4 + m.phase) * 8;
      const my = m.y * h;
      const alpha = 0.28 + 0.4 * Math.sin(nowSec * 2.1 + m.phase);
      heroCtx.fillStyle = `rgba(252, 218, 118, ${Math.max(0.1, alpha).toFixed(2)})`;
      heroCtx.beginPath();
      heroCtx.arc(mx, my, m.r, 0, Math.PI * 2);
      heroCtx.fill();
    }

    const tubeW = Math.min(40, Math.max(30, w * 0.125));
    const tubeH = Math.min(h * 0.72, tubeW * 2.55);
    const spacing = Math.min(84, w * 0.27);
    const centerX = w * 0.5;
    const baseBottomY = h - 7;

    for (let i = 0; i < heroTubes.length; i++) {
      const ht = heroTubes[i];
      const bob = Math.sin(nowSec * 1.85 + ht.phase) * 2.6;
      const cx = centerX + (i - 1) * spacing;
      const liftOffset = i === 1 ? 6 : 0;
      const bottomY = baseBottomY - liftOffset + bob;
      const topY = bottomY - tubeH;
      const tilt = i === 0 ? -0.04 : i === 2 ? 0.04 : 0;

      const baseColor = LIQUID_PALETTE[ht.layers[0]] || LIQUID_PALETTE[0];
      heroCtx.save();
      const cGrad = heroCtx.createRadialGradient(cx, baseBottomY + 2, 2, cx, baseBottomY + 2, tubeW * 0.85);
      cGrad.addColorStop(0, baseColor.glow);
      cGrad.addColorStop(1, 'rgba(0,0,0,0)');
      heroCtx.fillStyle = cGrad;
      heroCtx.beginPath();
      heroCtx.ellipse(cx, baseBottomY + 2, tubeW * 0.85, tubeW * 0.18, 0, 0, Math.PI * 2);
      heroCtx.fill();
      heroCtx.restore();

      for (let b = 0; b < ht.bubbles.length; b++) {
        const bub = ht.bubbles[b];
        bub.ry += bub.speed * dt;
        if (bub.ry > 0.98) bub.ry = 0.02;
      }

      drawCrystalTube(heroCtx, {
        skin: state.vesselSkin,
        cx,
        topY,
        tubeW,
        tubeH,
        layers: ht.layers,
        hiddenMask: ht.hiddenMask,
        fillUnits: ht.layers.length,
        tiltAngle: tilt,
        waveAngle: Math.sin(nowSec * 2.4 + ht.phase) * 0.04,
        rippleAmp: 0.25,
        selectRatio: i === 1 ? 0.5 : 0,
        corkProgress: ht.cork ? 1 : 0,
        beamProgress: ht.cork ? 0.55 : 0,
        bubbles: ht.bubbles,
        nowSec,
        shadowBaseY: baseBottomY + 2
      });
    }
  }

  // =========================================================================
  // 3D MARBLE & BRUSHED-GOLD PEDESTAL SHELVES + CRYSTAL VESSELS
  // =========================================================================
  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawPedestalShelf(ctx, shelf, rowIndices, nowSec, anim) {
    const { leftX, rightX, surfaceY, deckH, trimH } = shelf;
    const shelfW = rightX - leftX;
    const inset = Math.min(18, shelfW * 0.05);
    const totalY = surfaceY + deckH + trimH;

    ctx.save();

    const dropGrad = ctx.createLinearGradient(0, totalY - 2, 0, totalY + 18);
    dropGrad.addColorStop(0, 'rgba(2, 14, 14, 0.56)');
    dropGrad.addColorStop(1, 'rgba(2, 14, 14, 0)');
    ctx.fillStyle = dropGrad;
    drawRoundedRectPath(ctx, leftX + 6, totalY - 2, shelfW - 12, 16, 8);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(leftX + inset, surfaceY);
    ctx.lineTo(rightX - inset, surfaceY);
    ctx.lineTo(rightX, surfaceY + deckH);
    ctx.lineTo(leftX, surfaceY + deckH);
    ctx.closePath();

    const marbleGrad = ctx.createLinearGradient(0, surfaceY, 0, surfaceY + deckH);
    marbleGrad.addColorStop(0, '#dbd5c7');
    marbleGrad.addColorStop(0.35, '#f6f2e8');
    marbleGrad.addColorStop(0.85, '#ece5d6');
    marbleGrad.addColorStop(1, '#cfc5b2');
    ctx.fillStyle = marbleGrad;
    ctx.fill();

    ctx.save();
    ctx.clip();
    ctx.strokeStyle = 'rgba(138, 132, 118, 0.20)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(leftX + shelfW * 0.14, surfaceY + deckH);
    ctx.quadraticCurveTo(leftX + shelfW * 0.24, surfaceY + deckH * 0.4, leftX + shelfW * 0.34, surfaceY);
    ctx.moveTo(leftX + shelfW * 0.62, surfaceY + deckH);
    ctx.quadraticCurveTo(leftX + shelfW * 0.72, surfaceY + deckH * 0.5, leftX + shelfW * 0.84, surfaceY);
    ctx.stroke();

    const { tubeW, rects } = state.layout;
    for (let k = 0; k < rowIndices.length; k++) {
      const idx = rowIndices[k];
      const tube = state.tubes[idx];
      const r = rects[idx];
      if (!tube || !r) continue;
      if (anim && anim.srcIdx === idx) continue;

      const liftRatio = tube.selectAnim;
      const shadowScale = 1 + liftRatio * 0.32;
      const shadowAlpha = Math.max(0.08, 0.34 - liftRatio * 0.16);
      const cy = surfaceY + deckH * 0.58;

      const shGrad = ctx.createRadialGradient(r.cx, cy, 2, r.cx, cy, tubeW * 0.66 * shadowScale);
      shGrad.addColorStop(0, `rgba(18, 22, 20, ${shadowAlpha.toFixed(3)})`);
      shGrad.addColorStop(1, 'rgba(18, 22, 20, 0)');
      ctx.fillStyle = shGrad;
      ctx.beginPath();
      ctx.ellipse(r.cx, cy, tubeW * 0.66 * shadowScale, deckH * 0.38 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      const bottomHidden = tube.hiddenMask[0];
      const bottomColorIdx = tube.layers.length > 0 && !bottomHidden ? tube.layers[0] : null;
      const causticColor =
        bottomColorIdx !== null
          ? LIQUID_PALETTE[bottomColorIdx].glow
          : bottomHidden
            ? 'rgba(45, 212, 191, 0.32)'
            : 'rgba(205, 244, 240, 0.25)';

      const pulse = 0.92 + 0.08 * Math.sin(nowSec * 2.4 + idx);
      const cGrad = ctx.createRadialGradient(r.cx, cy + 1, 2, r.cx, cy + 1, tubeW * 0.94 * pulse);
      cGrad.addColorStop(0, causticColor);
      cGrad.addColorStop(0.65, causticColor.replace(/[\d.]+\)$/, '0.16)'));
      cGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = cGrad;
      ctx.beginPath();
      ctx.ellipse(r.cx, cy + 1, tubeW * 0.94 * pulse, deckH * 0.44, 0, 0, Math.PI * 2);
      ctx.fill();

      if (tube.layers.length > 0 && !bottomHidden) {
        ctx.fillStyle = LIQUID_PALETTE[bottomColorIdx].rim;
        ctx.globalAlpha = Math.max(0.15, 0.46 - liftRatio * 0.22);
        ctx.beginPath();
        ctx.ellipse(r.cx, cy + 1.5, tubeW * 0.26, deckH * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    ctx.restore();

    drawRoundedRectPath(ctx, leftX, surfaceY + deckH - 0.5, shelfW, trimH + 1, 3.5);
    const goldGrad = ctx.createLinearGradient(leftX, surfaceY + deckH, rightX, surfaceY + deckH);
    goldGrad.addColorStop(0, '#8d5f14');
    goldGrad.addColorStop(0.18, '#dfaa3e');
    goldGrad.addColorStop(0.38, '#fff0b2');
    goldGrad.addColorStop(0.56, '#d39b2e');
    goldGrad.addColorStop(0.80, '#f7dd8b');
    goldGrad.addColorStop(1, '#845812');
    ctx.fillStyle = goldGrad;
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 250, 224, 0.85)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(leftX + 3, surfaceY + deckH);
    ctx.lineTo(rightX - 3, surfaceY + deckH);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(72, 46, 8, 0.62)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(leftX + 3, surfaceY + deckH + trimH);
    ctx.lineTo(rightX - 3, surfaceY + deckH + trimH);
    ctx.stroke();

    ctx.restore();
  }

  function drawCrystalTube(ctx, opts) {
    const {
      skin = 'classic',
      cx,
      topY,
      tubeW,
      tubeH,
      layers,
      hiddenMask,
      fillUnits,
      tiltAngle,
      waveAngle,
      rippleAmp,
      selectRatio,
      corkProgress,
      beamProgress,
      bubbles,
      nowSec,
      shadowBaseY,
      pivotX,
      pivotY
    } = opts;

    const vm = getVesselMetrics(skin, tubeW, tubeH);
    const glassWall = Math.max(2.2, tubeW * 0.068);
    const innerSpanW = skin === 'classic' ? tubeW - glassWall * 2 : tubeW * 1.06;
    const innerBottom = topY + vm.liquidBottomOffset;
    const bottomCenterY = topY + tubeH;

    // 0. Soft Feathered Golden Sanctuary Light Aura behind completed vessel
    if (beamProgress > 0.02) {
      ctx.save();
      const bCenterY = topY + tubeH * 0.42;
      const bAlpha = 0.36 * beamProgress;
      const beamGrad = ctx.createRadialGradient(cx, bCenterY, tubeW * 0.1, cx, bCenterY, tubeW * 1.45);
      beamGrad.addColorStop(0, `rgba(255, 246, 200, ${bAlpha.toFixed(3)})`);
      beamGrad.addColorStop(0.5, `rgba(250, 212, 108, ${(bAlpha * 0.48).toFixed(3)})`);
      beamGrad.addColorStop(1, 'rgba(250, 212, 108, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.ellipse(cx, bCenterY, tubeW * 1.45, tubeH * 0.92, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 1. Optional shadow when floating above pedestal
    if (shadowBaseY !== undefined && shadowBaseY !== null && selectRatio > 0.05) {
      const heightRatio = Math.max(0, (shadowBaseY - bottomCenterY) / (tubeH * 0.5));
      const shadowScale = 1 + heightRatio * 0.24;
      const shadowAlpha = Math.max(0.05, 0.20 * selectRatio);
      ctx.save();
      const sGrad = ctx.createRadialGradient(cx, shadowBaseY, 2, cx, shadowBaseY, tubeW * 0.7 * shadowScale);
      sGrad.addColorStop(0, `rgba(3, 18, 18, ${shadowAlpha.toFixed(3)})`);
      sGrad.addColorStop(1, 'rgba(3, 18, 18, 0)');
      ctx.fillStyle = sGrad;
      ctx.beginPath();
      ctx.ellipse(cx, shadowBaseY, tubeW * 0.66 * shadowScale, tubeW * 0.16 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();

    const px = pivotX !== undefined ? pivotX : cx;
    const py = pivotY !== undefined ? pivotY : topY + tubeH * 0.5;
    ctx.translate(px, py);
    ctx.rotate(tiltAngle || 0);
    ctx.translate(-px, -py);

    // 2. Selection Golden Aura or Completion Glow
    if (selectRatio > 0.02 || corkProgress > 0.85) {
      ctx.save();
      const topColorIdx = layers.length > 0 ? layers[layers.length - 1] : null;
      const auraColor =
        corkProgress > 0.85 && topColorIdx !== null
          ? LIQUID_PALETTE[topColorIdx].glow
          : `rgba(252, 212, 102, ${(0.52 * selectRatio).toFixed(3)})`;
      ctx.shadowColor = auraColor;
      ctx.shadowBlur = 22;
      traceVesselPath(ctx, skin, cx, topY, tubeW, tubeH, 0);
      ctx.fillStyle = 'rgba(255, 252, 240, 0.06)';
      ctx.fill();
      ctx.restore();
    }

    // 3. Back Glass Vessel Fill
    traceVesselPath(ctx, skin, cx, topY, tubeW, tubeH, 0);
    const backGrad = ctx.createLinearGradient(cx - tubeW * 0.5, topY, cx + tubeW * 0.5, topY);
    backGrad.addColorStop(0, 'rgba(180, 238, 232, 0.24)');
    backGrad.addColorStop(0.28, 'rgba(255, 255, 255, 0.34)');
    backGrad.addColorStop(0.75, 'rgba(160, 224, 218, 0.12)');
    backGrad.addColorStop(1, 'rgba(180, 238, 232, 0.28)');
    ctx.fillStyle = backGrad;
    ctx.fill();

    // 4. Liquid Layers Clipped Inside Inner Bore
    if (fillUnits > 0.005 && layers.length > 0) {
      ctx.save();
      traceVesselPath(ctx, skin, cx, topY, tubeW, tubeH, glassWall);
      ctx.clip();

      const unitH = vm.usableH / TUBE_CAP;
      const totalLiquidH = fillUnits * unitH;

      const countLayers = layers.length;
      const slant = Math.max(-0.92, Math.min(0.92, -(tiltAngle || 0) * 0.86 + (waveAngle || 0)));
      const tiltSlopePx = Math.tan(slant) * (innerSpanW * 0.5);
      const rip = rippleAmp || 0;

      let cursorFromBottom = 0;
      for (let idx = 0; idx < countLayers; idx++) {
        const colIdx = layers[idx];
        const isMystery = Boolean(hiddenMask && hiddenMask[idx]);
        const pal = LIQUID_PALETTE[colIdx] || LIQUID_PALETTE[0];
        const isTopLayer = idx === countLayers - 1;
        const unitSpan = isTopLayer ? Math.max(0, fillUnits - idx) : 1;
        if (unitSpan <= 0.001) continue;

        const segH = unitSpan * unitH;
        const yBot = innerBottom - cursorFromBottom;
        const yTop = yBot - segH;
        const isTopSurface = cursorFromBottom + segH >= totalLiquidH - 0.5;
        cursorFromBottom += segH;

        const halfFillW = innerSpanW * 0.62;
        const liqGrad = ctx.createLinearGradient(cx - halfFillW, yTop, cx + halfFillW, yTop);
        if (isMystery) {
          liqGrad.addColorStop(0, '#072221');
          liqGrad.addColorStop(0.28, '#134e4a');
          liqGrad.addColorStop(0.50, '#1e6e68');
          liqGrad.addColorStop(0.75, '#0f3f3c');
          liqGrad.addColorStop(1, '#061d1c');
        } else {
          liqGrad.addColorStop(0, pal.deep);
          liqGrad.addColorStop(0.22, pal.mid);
          liqGrad.addColorStop(0.45, pal.top);
          liqGrad.addColorStop(0.78, pal.mid);
          liqGrad.addColorStop(1, pal.deep);
        }

        ctx.fillStyle = liqGrad;
        ctx.beginPath();
        const extraBottom = idx === 0 ? 18 : 1;

        if (isTopSurface) {
          const leftY = yTop - tiltSlopePx * 0.78;
          const rightY = yTop + tiltSlopePx * 0.78;
          const wave1 = Math.sin(nowSec * 9.5 + idx) * (1.2 + rip * 4.2);
          const wave2 = Math.cos(nowSec * 14.0 + idx) * (0.6 + rip * 2.4);
          ctx.moveTo(cx - halfFillW, yBot + extraBottom);
          ctx.lineTo(cx - halfFillW, leftY);
          ctx.bezierCurveTo(
            cx - halfFillW * 0.35,
            yTop + wave1,
            cx + halfFillW * 0.35,
            yTop + wave2,
            cx + halfFillW,
            rightY
          );
          ctx.lineTo(cx + halfFillW, yBot + extraBottom);
        } else {
          const innerSlant = tiltSlopePx * 0.28;
          ctx.moveTo(cx - halfFillW, yBot + extraBottom);
          ctx.lineTo(cx - halfFillW, yTop - innerSlant);
          ctx.lineTo(cx + halfFillW, yTop + innerSlant);
          ctx.lineTo(cx + halfFillW, yBot + extraBottom);
        }
        ctx.closePath();
        ctx.fill();

        if (isMystery) {
          const shimmerOffset = ((nowSec * 0.45 + idx * 0.31) % 1.4) - 0.2;
          const shGrad = ctx.createLinearGradient(
            cx - halfFillW + shimmerOffset * halfFillW * 2,
            yTop,
            cx - halfFillW * 0.2 + shimmerOffset * halfFillW * 2,
            yBot
          );
          shGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          shGrad.addColorStop(0.5, 'rgba(167, 243, 208, 0.22)');
          shGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = shGrad;
          ctx.fillRect(cx - halfFillW, yTop, halfFillW * 2, segH);

          const centerY = yTop + segH * 0.5;
          ctx.save();
          ctx.fillStyle = '#fde68a';
          ctx.shadowColor = 'rgba(251, 191, 36, 0.65)';
          ctx.shadowBlur = 6;
          ctx.font = `900 ${Math.round(Math.max(11, unitH * 0.52))}px "Avenir Next", "Segoe UI", sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', cx, centerY + 0.5);
          ctx.restore();
        }

        if (!isTopSurface) {
          const nextHidden = Boolean(hiddenMask && hiddenMask[idx + 1]);
          if (isMystery !== nextHidden || layers[idx + 1] !== colIdx) {
            const innerSlant = tiltSlopePx * 0.28;
            ctx.strokeStyle = isMystery ? 'rgba(250, 214, 118, 0.42)' : 'rgba(255, 255, 255, 0.36)';
            ctx.lineWidth = 1.15;
            ctx.beginPath();
            ctx.moveTo(cx - halfFillW, yTop - innerSlant);
            ctx.lineTo(cx + halfFillW, yTop + innerSlant);
            ctx.stroke();
          }
        }

        if (isTopSurface && !isMystery) {
          const leftY = yTop - tiltSlopePx * 0.78;
          const rightY = yTop + tiltSlopePx * 0.78;
          const meniscusGrad = ctx.createLinearGradient(cx - halfFillW, leftY, cx + halfFillW, rightY);
          meniscusGrad.addColorStop(0, pal.top);
          meniscusGrad.addColorStop(0.45, pal.rim);
          meniscusGrad.addColorStop(1, pal.top);

          ctx.save();
          ctx.translate(cx, yTop);
          ctx.rotate(Math.atan2(rightY - leftY, halfFillW * 2));
          ctx.fillStyle = meniscusGrad;
          ctx.beginPath();
          ctx.ellipse(0, 0, halfFillW, Math.max(2.6, tubeW * 0.085), 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.ellipse(0, 0, halfFillW * 0.94, Math.max(2.2, tubeW * 0.072), 0, 0, Math.PI);
          ctx.stroke();
          ctx.restore();
        }
      }

      if (bubbles && totalLiquidH > 8) {
        const liquidTopY = innerBottom - totalLiquidH + 5;
        for (let b = 0; b < bubbles.length; b++) {
          const bub = bubbles[b];
          const bx = cx + bub.rx * (tubeW * 0.72) + Math.sin(nowSec * 3.1 + bub.phase) * 1.8;
          const by = innerBottom - bub.ry * (totalLiquidH - 8);
          if (by < liquidTopY) continue;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
          ctx.beginPath();
          ctx.arc(bx, by, bub.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(255, 252, 224, 0.82)';
          ctx.beginPath();
          ctx.arc(bx - bub.r * 0.28, by - bub.r * 0.28, bub.r * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    }

    // 5. Front Specular Highlights, Skin-Specific Facets & Glass Rim
    ctx.save();
    traceVesselPath(ctx, skin, cx, topY, tubeW, tubeH, 0);
    ctx.clip();

    const specLeft = ctx.createLinearGradient(cx - tubeW * 0.46, topY, cx - tubeW * 0.10, topY);
    specLeft.addColorStop(0, 'rgba(255, 255, 255, 0)');
    specLeft.addColorStop(0.45, 'rgba(255, 255, 255, 0.52)');
    specLeft.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = specLeft;
    ctx.fillRect(cx - tubeW * 0.46, topY, tubeW * 0.36, tubeH * 0.94);

    const specRight = ctx.createLinearGradient(cx + tubeW * 0.24, topY, cx + tubeW * 0.50, topY);
    specRight.addColorStop(0, 'rgba(255, 255, 255, 0)');
    specRight.addColorStop(0.55, 'rgba(255, 255, 255, 0.30)');
    specRight.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = specRight;
    ctx.fillRect(cx + tubeW * 0.24, topY, tubeW * 0.26, tubeH * 0.92);

    // Extra faceted prism cuts for Diamond Flask
    if (skin === 'diamond') {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(cx - tubeW * 0.28, topY + tubeH * 0.19);
      ctx.lineTo(cx, topY + tubeH * 0.42);
      ctx.lineTo(cx + tubeW * 0.28, topY + tubeH * 0.19);
      ctx.moveTo(cx - tubeW * 0.54, topY + tubeH * 0.42);
      ctx.lineTo(cx + tubeW * 0.54, topY + tubeH * 0.42);
      ctx.moveTo(cx, topY + tubeH * 0.42);
      ctx.lineTo(cx, topY + tubeH * 0.94);
      ctx.stroke();
    } else if (skin === 'heart') {
      // Soft glossy lobe specular crescent for Heart Elixir
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.48)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx - tubeW * 0.28, topY + tubeH * 0.33, tubeW * 0.16, Math.PI * 1.1, Math.PI * 1.72);
      ctx.stroke();
    }

    const baseArc = ctx.createRadialGradient(
      cx,
      topY + tubeH - tubeW * 0.32,
      2,
      cx,
      topY + tubeH - tubeW * 0.08,
      tubeW * 0.56
    );
    baseArc.addColorStop(0, 'rgba(255, 255, 255, 0)');
    baseArc.addColorStop(0.76, 'rgba(255, 255, 255, 0.42)');
    baseArc.addColorStop(1, 'rgba(247, 214, 116, 0.34)');
    ctx.fillStyle = baseArc;
    ctx.fillRect(cx - tubeW * 0.6, topY + tubeH * 0.72, tubeW * 1.2, tubeH * 0.3);
    ctx.restore();

    traceVesselPath(ctx, skin, cx, topY, tubeW, tubeH, 0);
    ctx.strokeStyle =
      selectRatio > 0.2
        ? `rgba(250, 216, 118, ${(0.68 + selectRatio * 0.3).toFixed(2)})`
        : 'rgba(220, 240, 236, 0.56)';
    ctx.lineWidth = selectRatio > 0.2 ? 2.15 : 1.5;
    ctx.stroke();

    // Rounded Glass Lip Collar matched to vessel's neck width
    const lipW = vm.lipW;
    const lipH = Math.max(7.2, tubeW * 0.165);
    const lipX = cx - lipW * 0.5;
    const lipY = topY - lipH * 0.45;
    const lipRadius = lipH * 0.5;

    const lipGrad = ctx.createLinearGradient(lipX, lipY, lipX + lipW, lipY + lipH);
    lipGrad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
    lipGrad.addColorStop(0.35, 'rgba(205, 244, 240, 0.72)');
    lipGrad.addColorStop(0.7, 'rgba(255, 248, 226, 0.88)');
    lipGrad.addColorStop(1, 'rgba(218, 178, 86, 0.76)');

    drawRoundedRectPath(ctx, lipX, lipY, lipW, lipH, lipRadius);
    ctx.fillStyle = lipGrad;
    ctx.fill();
    ctx.strokeStyle = selectRatio > 0.2 ? 'rgba(250, 216, 118, 0.95)' : 'rgba(232, 194, 98, 0.68)';
    ctx.lineWidth = 1.35;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(lipX + lipRadius, lipY + 1.8);
    ctx.lineTo(lipX + lipW - lipRadius, lipY + 1.8);
    ctx.stroke();

    // 6. 3D Gold-Rimmed Cork Stopper scaled cleanly to vessel neck
    if (corkProgress > 0.01) {
      const ease = easeOutBack(Math.min(1, corkProgress));
      const dropOffset = (1 - ease) * -32;
      const corkTopW = vm.corkTopW;
      const corkBotW = vm.corkBotW;
      const corkH = Math.max(12, tubeW * 0.28);
      const corkBottomY = topY + 2 + dropOffset;
      const corkTopY = corkBottomY - corkH;

      ctx.save();
      ctx.globalAlpha = Math.min(1, corkProgress * 1.4);

      const corkGrad = ctx.createLinearGradient(cx - corkTopW * 0.5, corkTopY, cx + corkTopW * 0.5, corkTopY);
      corkGrad.addColorStop(0, '#966534');
      corkGrad.addColorStop(0.35, '#deb078');
      corkGrad.addColorStop(0.7, '#c08e54');
      corkGrad.addColorStop(1, '#7c4e22');

      ctx.beginPath();
      ctx.moveTo(cx - corkTopW * 0.5, corkTopY + 3);
      ctx.lineTo(cx + corkTopW * 0.5, corkTopY + 3);
      ctx.lineTo(cx + corkBotW * 0.5, corkBottomY);
      ctx.lineTo(cx - corkBotW * 0.5, corkBottomY);
      ctx.closePath();
      ctx.fillStyle = corkGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(84, 52, 22, 0.72)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const capW = corkTopW * 1.1;
      const capH = Math.max(6, corkH * 0.38);
      const capGrad = ctx.createLinearGradient(cx - capW * 0.5, corkTopY, cx + capW * 0.5, corkTopY);
      capGrad.addColorStop(0, '#a67418');
      capGrad.addColorStop(0.32, '#fff0b2');
      capGrad.addColorStop(0.68, '#dfa838');
      capGrad.addColorStop(1, '#875b10');

      drawRoundedRectPath(ctx, cx - capW * 0.5, corkTopY - capH * 0.45, capW, capH, capH * 0.45);
      ctx.fillStyle = capGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 251, 232, 0.94)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    }

    ctx.restore();
  }

  function easeOutBack(t) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  // =========================================================================
  // LEVEL LAYOUT & BOARD MANAGEMENT (with Pedestal Shelves)
  // =========================================================================
  function computeBoardLayout() {
    const { w, h } = resizeCanvasToDisplaySize(dom.gameCanvas, gameCtx);
    state.layout.w = w;
    state.layout.h = h;

    const total = state.tubes.length;
    if (total === 0 || w < 10 || h < 10) {
      state.layout.rects = [];
      state.layout.shelves = [];
      return;
    }

    const twoRows = total > 5;
    const row1Count = twoRows ? Math.ceil(total / 2) : total;
    const row2Count = twoRows ? total - row1Count : 0;
    const maxCols = Math.max(row1Count, row2Count);

    const sidePad = Math.max(14, w * 0.04);
    const availW = w - sidePad * 2;
    const gapRatio = maxCols >= 6 ? 0.20 : 0.28;

    const maxWByWidth = availW / (maxCols + (maxCols - 1) * gapRatio);

    const topHeadroomRatio = state.mode === 'blitz' ? 0.50 : 0.42;
    const rowGapRatio = 0.32;
    const bottomPad = 20;
    const heightUnits = twoRows
      ? 2 + topHeadroomRatio + rowGapRatio
      : 1 + topHeadroomRatio;
    const maxTubeHByHeight = (h - bottomPad - 10) / heightUnits;
    const maxWByHeight = maxTubeHByHeight / 3.12;

    const tubeW = Math.max(28, Math.min(54, maxWByWidth, maxWByHeight));
    const tubeH = tubeW * 3.10;
    const gapX = Math.max(7, Math.min(22, tubeW * gapRatio));

    state.layout.tubeW = tubeW;
    state.layout.tubeH = tubeH;

    const deckH = Math.max(8, Math.min(11, tubeW * 0.21));
    const trimH = Math.max(7, Math.min(9.5, tubeW * 0.17));

    const rects = [];
    const shelves = [];

    if (!twoRows) {
      const rowW = row1Count * tubeW + (row1Count - 1) * gapX;
      const startX = (w - rowW) * 0.5 + tubeW * 0.5;
      const topY = Math.max(tubeH * topHeadroomRatio, (h - tubeH - 18) * 0.57);
      const rowIndices = [];
      for (let i = 0; i < row1Count; i++) {
        rects.push({ cx: startX + i * (tubeW + gapX), topY, row: 0 });
        rowIndices.push(i);
      }
      shelves.push({
        leftX: Math.max(12, startX - tubeW * 0.85),
        rightX: Math.min(w - 12, startX + (row1Count - 1) * (tubeW + gapX) + tubeW * 0.85),
        surfaceY: topY + tubeH - deckH * 0.45,
        deckH,
        trimH,
        rowIndices
      });
    } else {
      const rowGap = Math.max(36, Math.min(54, tubeH * 0.34));
      const totalBlockH = tubeH * 2 + rowGap;
      const startTopY = Math.max(tubeH * topHeadroomRatio, (h - totalBlockH - 18) * 0.57);

      const row1W = row1Count * tubeW + (row1Count - 1) * gapX;
      const start1X = (w - row1W) * 0.5 + tubeW * 0.5;
      const row1Indices = [];
      for (let i = 0; i < row1Count; i++) {
        rects.push({ cx: start1X + i * (tubeW + gapX), topY: startTopY, row: 0 });
        row1Indices.push(i);
      }
      shelves.push({
        leftX: Math.max(10, start1X - tubeW * 0.82),
        rightX: Math.min(w - 10, start1X + (row1Count - 1) * (tubeW + gapX) + tubeW * 0.82),
        surfaceY: startTopY + tubeH - deckH * 0.45,
        deckH,
        trimH,
        rowIndices: row1Indices
      });

      const row2W = row2Count * tubeW + (row2Count - 1) * gapX;
      const start2X = (w - row2W) * 0.5 + tubeW * 0.5;
      const row2Y = startTopY + tubeH + rowGap;
      const row2Indices = [];
      for (let i = 0; i < row2Count; i++) {
        rects.push({ cx: start2X + i * (tubeW + gapX), topY: row2Y, row: 1 });
        row2Indices.push(row1Count + i);
      }
      shelves.push({
        leftX: Math.max(10, start2X - tubeW * 0.82),
        rightX: Math.min(w - 10, start2X + (row2Count - 1) * (tubeW + gapX) + tubeW * 0.82),
        surfaceY: row2Y + tubeH - deckH * 0.45,
        deckH,
        trimH,
        rowIndices: row2Indices
      });
    }

    state.layout.rects = rects;
    state.layout.shelves = shelves;
  }

  function applyBoardSetup(generated) {
    state.parMoves = generated.parMoves;
    state.initialTubes = generated.tubes.map((t) => t.slice());
    state.initialHiddenMasks = generated.hiddenMasks.map((m) => m.slice());
    state.tubes = generated.tubes.map((t, i) => makeTubeObj(t, generated.hiddenMasks[i]));
    state.moves = 0;
    state.extraTubesAdded = 0;
    state.selectedIdx = -1;
    state.history = [];
    state.pourAnim = null;
    state.particles = [];
    state.shockwaves = [];
    state.callouts = [];
    state.winTriggered = false;
  }

  function loadLevel(levelNum) {
    if (state.winDelayTimer) {
      clearTimeout(state.winDelayTimer);
      state.winDelayTimer = null;
    }

    state.mode = 'classic';
    state.level = Math.max(1, levelNum);
    if (state.level > state.unlockedLevel) {
      state.unlockedLevel = state.level;
    }
    safeSetStorage(LEVEL_STORAGE_KEY, String(state.unlockedLevel));

    const numColors = getNumColorsForLevel(state.level);
    state.maxMoves = getMaxMovesForLevel(numColors);
    state.classicTimeLimit = getLevelTimeLimitSec(state.level, numColors);
    state.classicTimeLeft = state.classicTimeLimit;
    state.classicTimedOut = false;
    state.outOfMoves = false;
    state.hasMadeFirstMove = false;

    const generated = generateLevelBoard(state.level);
    applyBoardSetup(generated);

    dom.levelWinModal.classList.add('hidden');
    dom.blitzOverModal.classList.add('hidden');
    dom.classicTimeUpModal?.classList.add('hidden');
    dom.outOfMovesModal?.classList.add('hidden');
    computeBoardLayout();
    syncHud();
    if (state.started) {
      showToast(`Level ${state.level} • ${state.classicTimeLimit}s Time Limit`);
    }
  }

  function loadBlitzWave(waveNum) {
    if (state.winDelayTimer) {
      clearTimeout(state.winDelayTimer);
      state.winDelayTimer = null;
    }
    state.blitzWave = waveNum;
    state.blitzTransitioning = false;
    state.hasMadeFirstMove = false;
    const generated = generateBlitzBoard(waveNum);
    applyBoardSetup(generated);
    computeBoardLayout();
    syncHud();
  }

  function startBlitzMode() {
    if (state.winDelayTimer) {
      clearTimeout(state.winDelayTimer);
      state.winDelayTimer = null;
    }

    state.mode = 'blitz';
    state.started = true;
    state.blitzTimeLeft = BLITZ_DURATION_SEC;
    state.blitzScore = 0;
    state.blitzWave = 1;
    state.blitzWavesCleared = 0;
    state.blitzMultiplier = 1.0;
    state.blitzRevivesUsed = 0;
    state.blitzOver = false;
    state.blitzTransitioning = false;

    dom.startModal.classList.add('hidden');
    dom.levelSelectModal.classList.add('hidden');
    dom.levelWinModal.classList.add('hidden');
    dom.blitzOverModal.classList.add('hidden');

    loadBlitzWave(1);
    if (!sound.musicMuted) sound.startMusic();
  }

  function restartCurrentLevel() {
    if (state.pourAnim || state.adBusy) return;
    if (state.winDelayTimer) {
      clearTimeout(state.winDelayTimer);
      state.winDelayTimer = null;
    }

    sound.playClick();
    haptic('impact', 'light');

    state.tubes = state.initialTubes.map((t, i) => makeTubeObj(t, state.initialHiddenMasks[i]));
    state.moves = 0;
    state.extraTubesAdded = 0;
    state.selectedIdx = -1;
    state.history = [];
    state.pourAnim = null;
    state.particles = [];
    state.shockwaves = [];
    state.callouts = [];
    state.winTriggered = false;
    state.blitzTransitioning = false;
    state.classicTimedOut = false;
    state.outOfMoves = false;
    state.hasMadeFirstMove = false;
    if (state.mode === 'classic') {
      state.classicTimeLeft = state.classicTimeLimit;
    }
    dom.classicTimeUpModal?.classList.add('hidden');
    dom.outOfMovesModal?.classList.add('hidden');

    computeBoardLayout();
    syncHud();
    showToast(state.mode === 'blitz' ? 'Wave reset' : 'Level reset');
  }

  // =========================================================================
  // CG CELEBRATIONS, PARTICLES, SHOCKWAVES & POUR ENGINE
  // =========================================================================
  function spawnTubeCompletionBurst(cx, topY, colorIdx, customPhrase) {
    const pal = LIQUID_PALETTE[colorIdx] || LIQUID_PALETTE[8];

    state.shockwaves.push({
      x: cx,
      y: topY + 2,
      r: 8,
      maxR: state.layout.tubeW * 1.45,
      life: 0,
      maxLife: 0.55,
      color: '#fde68a'
    });

    for (let i = 0; i < 28; i++) {
      const ang = -Math.PI * 0.95 + Math.random() * Math.PI * 0.9;
      const spd = 85 + Math.random() * 165;
      state.particles.push({
        x: cx + (Math.random() - 0.5) * 24,
        y: topY + 2,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        size: 2.4 + Math.random() * 3.4,
        life: 0,
        maxLife: 0.72 + Math.random() * 0.42,
        color: i % 3 === 0 ? '#fff3c4' : i % 3 === 1 ? '#fde68a' : pal.top,
        star: i % 2 === 0,
        swirlPhase: Math.random() * Math.PI * 2,
        swirlAmp: i < 10 ? 48 : 0,
        gravity: 210
      });
    }

    const phrase = customPhrase || CALLOUT_PHRASES[state.calloutIdx % CALLOUT_PHRASES.length];
    if (!customPhrase) state.calloutIdx += 1;
    const clampedX = Math.max(82, Math.min(state.layout.w - 82, cx));
    state.callouts.push({
      text: phrase,
      x: clampedX,
      y: Math.max(42, topY - 18),
      life: 0,
      maxLife: 1.15
    });
  }

  function spawnStreamDroplet(x, y, colorIdx) {
    const pal = LIQUID_PALETTE[colorIdx] || LIQUID_PALETTE[0];
    state.particles.push({
      x: x + (Math.random() - 0.5) * 8,
      y,
      vx: (Math.random() - 0.5) * 58,
      vy: -36 - Math.random() * 52,
      size: 1.6 + Math.random() * 2.1,
      life: 0,
      maxLife: 0.30 + Math.random() * 0.18,
      color: Math.random() < 0.35 ? '#ffffff' : pal.rim,
      star: false,
      swirlAmp: 0,
      gravity: 270
    });
  }

  function triggerPour(srcIdx, dstIdx) {
    const srcTube = state.tubes[srcIdx];
    const dstTube = state.tubes[dstIdx];
    const amount = canPour(srcTube.layers, dstTube.layers);
    if (amount <= 0) return false;

    state.history.push({
      tubes: state.tubes.map((t) => t.layers.slice()),
      hiddenMasks: state.tubes.map((t) => t.hiddenMask.slice()),
      moves: state.moves
    });

    const colorIdx = srcTube.layers[srcTube.layers.length - 1];
    const srcStartUnits = srcTube.layers.length;
    const dstStartUnits = dstTube.layers.length;

    const srcRect = state.layout.rects[srcIdx];
    const dstRect = state.layout.rects[dstIdx];
    const tubeW = state.layout.tubeW;
    const tubeH = state.layout.tubeH;
    const vm = getVesselMetrics(state.vesselSkin, tubeW, tubeH);

    let pourFromLeft = srcRect.cx <= dstRect.cx;
    const hoverDX = tubeH * 0.39 + tubeW * 0.14;
    if (pourFromLeft && dstRect.cx - hoverDX - tubeW * 0.5 < 8) pourFromLeft = false;
    if (!pourFromLeft && dstRect.cx + hoverDX + tubeW * 0.5 > state.layout.w - 8) pourFromLeft = true;

    const tiltSign = pourFromLeft ? 1 : -1;
    const tiltRad = tiltSign * ((55 * Math.PI) / 180);

    const mouthOffsetX = tiltSign * (vm.neckW * 0.42);
    const mouthOffsetY = -tubeH * 0.5;
    const sinA = Math.sin(tiltRad);
    const cosA = Math.cos(tiltRad);
    const rotatedMouthDX = mouthOffsetX * cosA - mouthOffsetY * sinA;
    const rotatedMouthDY = mouthOffsetX * sinA + mouthOffsetY * cosA;

    const targetSpoutX = dstRect.cx - tiltSign * 3;
    const targetSpoutY = dstRect.topY - Math.max(12, tubeW * 0.28);
    const hoverCenterX = targetSpoutX - rotatedMouthDX;
    const hoverCenterY = targetSpoutY - rotatedMouthDY;

    const totalDuration = state.mode === 'blitz' ? 0.36 + amount * 0.08 : 0.50 + amount * 0.10;
    const prePourHidden = srcTube.hiddenMask.slice();

    for (let k = 0; k < amount; k++) {
      dstTube.layers.push(srcTube.layers.pop());
      srcTube.hiddenMask.pop();
      dstTube.hiddenMask.push(false);
    }

    state.moves += 1;
    state.selectedIdx = -1;

    injectTubeWave(srcTube, tiltSign * 1.8, 0.85);

    state.pourAnim = {
      srcIdx,
      dstIdx,
      colorIdx,
      amount,
      prePourHidden,
      srcStartUnits,
      srcEndUnits: srcStartUnits - amount,
      dstStartUnits,
      dstEndUnits: dstStartUnits + amount,
      srcOrigCenterX: srcRect.cx,
      srcOrigCenterY: srcRect.topY + tubeH * 0.5,
      hoverCenterX,
      hoverCenterY,
      targetSpoutX,
      targetSpoutY,
      tiltRad,
      elapsed: 0,
      duration: totalDuration,
      soundStarted: false,
      dropAccum: 0,
      dstCompletedAfter: isTubeComplete(dstTube.layers)
    };

    haptic('impact', 'light');
    syncHud();
    return true;
  }

  function handleCanvasTap(clientX, clientY) {
    const blocked =
      !state.started ||
      state.isGamePaused ||
      state.pourAnim ||
      state.adBusy ||
      (state.mode === 'classic' && (state.winTriggered || state.classicTimedOut || state.outOfMoves)) ||
      (state.mode === 'blitz' && (state.blitzOver || state.blitzTransitioning));
    if (blocked) return;
    if (!dom.startModal.classList.contains('hidden')) return;
    if (!dom.levelSelectModal.classList.contains('hidden')) return;
    if (!dom.levelWinModal.classList.contains('hidden')) return;
    if (!dom.blitzOverModal.classList.contains('hidden')) return;
    if (dom.classicTimeUpModal && !dom.classicTimeUpModal.classList.contains('hidden')) return;
    if (dom.outOfMovesModal && !dom.outOfMovesModal.classList.contains('hidden')) return;

    const rect = dom.gameCanvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const { tubeW, tubeH, rects } = state.layout;
    const hitPadX = 10;
    const hitPadY = 16;

    let hitIdx = -1;
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      const liftY = state.tubes[i].selectAnim * Math.min(20, tubeH * 0.14);
      const left = r.cx - tubeW * 0.5 - hitPadX;
      const right = r.cx + tubeW * 0.5 + hitPadX;
      const top = r.topY - liftY - hitPadY;
      const bottom = r.topY - liftY + tubeH + hitPadY;
      if (x >= left && x <= right && y >= top && y <= bottom) {
        hitIdx = i;
        break;
      }
    }

    if (hitIdx === -1) {
      if (state.selectedIdx !== -1) {
        injectTubeWave(state.tubes[state.selectedIdx], -1.2, 0.55);
        state.selectedIdx = -1;
        sound.playCrystalSelect(false);
      }
      return;
    }

    const tapped = state.tubes[hitIdx];
    if (!state.hasMadeFirstMove && (tapped.layers.length > 0 || state.selectedIdx !== -1)) {
      state.hasMadeFirstMove = true;
    }

    if (state.selectedIdx === -1) {
      if (tapped.layers.length === 0 || isTubeComplete(tapped.layers)) {
        if (isTubeComplete(tapped.layers)) {
          tapped.shakeTime = 0.25;
          sound.playInvalidClink();
          haptic('select');
        }
        return;
      }
      state.selectedIdx = hitIdx;
      injectTubeWave(tapped, 2.1, 0.95);
      sound.playCrystalSelect(true);
      haptic('select');
      return;
    }

    if (state.selectedIdx === hitIdx) {
      state.selectedIdx = -1;
      injectTubeWave(tapped, -1.4, 0.65);
      sound.playCrystalSelect(false);
      return;
    }

    const srcTube = state.tubes[state.selectedIdx];
    const pourAmt = canPour(srcTube.layers, tapped.layers);

    if (pourAmt > 0) {
      triggerPour(state.selectedIdx, hitIdx);
    } else {
      tapped.shakeTime = 0.34;
      injectTubeWave(tapped, 2.8, 0.9);
      injectTubeWave(srcTube, -1.6, 0.6);
      state.selectedIdx = -1;
      sound.playInvalidClink();
      haptic('notify', 'warning');
    }
  }

  function handleUndo(allowFromOutOfMoves = false) {
    const blocked =
      state.pourAnim ||
      state.adBusy ||
      (state.mode === 'classic' && (state.winTriggered || state.classicTimedOut || (state.outOfMoves && !allowFromOutOfMoves))) ||
      (state.mode === 'blitz' && (state.blitzOver || state.blitzTransitioning));
    if (blocked || state.history.length === 0) return;

    state.outOfMoves = false;
    dom.outOfMovesModal?.classList.add('hidden');

    const prev = state.history.pop();
    const prevExtra = Math.max(0, state.tubes.length - state.initialTubes.length);

    state.tubes = prev.tubes.map((layers, idx) =>
      makeTubeObj(layers, prev.hiddenMasks ? prev.hiddenMasks[idx] : null)
    );
    state.extraTubesAdded = Math.max(0, prev.tubes.length - state.initialTubes.length);
    if (prevExtra > state.extraTubesAdded) {
      while (state.tubes.length < state.initialTubes.length + prevExtra) {
        state.tubes.push(makeTubeObj([]));
      }
      state.extraTubesAdded = prevExtra;
    }
    state.moves = prev.moves;
    state.selectedIdx = -1;
    state.tubes.forEach((t, i) => {
      if (t.layers.length > 0 && !isTubeComplete(t.layers)) {
        injectTubeWave(t, i % 2 === 0 ? 1.1 : -1.1, 0.45);
      }
    });

    sound.playCrystalSelect(false);
    haptic('impact', 'light');
    computeBoardLayout();
    syncHud();
  }

  // =========================================================================
  // ADSGRAM REWARDED AD RUNNER + BOOSTERS
  // =========================================================================
  const ADSGRAM_BLOCK_ID = '64076';

  function getAdsgramBlockId() {
    if (window.__tzAdsgram && typeof window.__tzAdsgram.getBlockId === "function") {
      return window.__tzAdsgram.getBlockId(ADSGRAM_BLOCK_ID);
    }
    try {
      const qBlock = new URLSearchParams(window.location.search).get("blockId");
      if (qBlock && /^\d+$/.test(qBlock.trim())) return String(qBlock.trim());
    } catch (_) {}
    return String(ADSGRAM_BLOCK_ID);
  }

  async function showRewardedAd(onReward, onError) {
    if (window.__tzAdsgram) window.__tzAdsgram.hydrateHash();
    if (window.__tzAdsgram && !window.__tzAdsgram.isInsideTelegram()) {
      showToast("Open inside Telegram to watch rewarded ads.");
      if (typeof onError === "function") onError(new Error("outside_telegram"));
      return false;
    }
    const sdk = window.__tzAdsgram
      ? await window.__tzAdsgram.waitForSdk(3000)
      : (window.Adsgram && typeof window.Adsgram.init === "function" ? window.Adsgram : null);
    if (!sdk) {
      showToast("Ad SDK still loading. Try again.");
      if (typeof onError === "function") onError(new Error("adsgram_unavailable"));
      return false;
    }
    const blockId = getAdsgramBlockId();
    try {
      const controller = sdk.init({ blockId: blockId });
      if (!controller || typeof controller.show !== "function") {
        throw new Error("adsgram_controller_invalid");
      }
      const result = await controller.show();
      if (result && result.done === false) {
        if (typeof onError === "function") onError(new Error("ad_skipped"));
        return false;
      }
      if (typeof onReward === "function") onReward(result);
      return true;
    } catch (err) {
      console.error("[AdsGram Error]", blockId, err);
      const msg = (err && (err.description || err.message)) || "Ad not filled right now, try again.";
      showToast(msg);
      if (typeof onError === "function") onError(err);
      return false;
    }
  }

  function runRewardedAd(rewardLabel, onReward) {
    if (state.adBusy) return;
    state.adBusy = true;

    showRewardedAd(
      () => {
        state.adBusy = false;
        dom.adModal?.classList.add('hidden');
        onReward();
        syncHud();
      },
      () => {
        state.adBusy = false;
      }
    );
  }

  function handleAddExtraTube() {
    const blocked =
      state.pourAnim ||
      state.adBusy ||
      (state.mode === 'classic' && state.winTriggered) ||
      (state.mode === 'blitz' && (state.blitzOver || state.blitzTransitioning));
    if (blocked) return;

    if (state.extraTubesAdded >= MAX_EXTRA_TUBES) {
      showToast('Maximum 2 extra tubes added!');
      return;
    }

    sound.playClick();
    haptic('impact', 'light');
    runRewardedAd('+1 Extra Crystal Tube', () => {
      state.extraTubesAdded += 1;
      state.tubes.push(makeTubeObj([]));
      state.selectedIdx = -1;
      computeBoardLayout();
      const newRect = state.layout.rects[state.tubes.length - 1];
      if (newRect) {
        state.shockwaves.push({
          x: newRect.cx,
          y: newRect.topY + 12,
          r: 8,
          maxR: state.layout.tubeW * 1.2,
          life: 0,
          maxLife: 0.45,
          color: '#fde68a'
        });
      }
      sound.playCorkPop();
      haptic('notify', 'success');
      showToast('+1 Extra Tube added!');
      syncHud();
    });
  }

  function handleRevealMysteryBooster() {
    const blocked =
      state.mode !== 'classic' ||
      state.pourAnim ||
      state.adBusy ||
      state.winTriggered ||
      state.classicTimedOut ||
      state.outOfMoves;
    if (blocked || !hasAnyHiddenMysteryLayers()) return;

    sound.playClick();
    haptic('impact', 'light');
    runRewardedAd('Reveal Mystery ? Layers', () => {
      let revealed = 0;
      state.tubes.forEach((tube, idx) => {
        if (!tube.hiddenMask) return;
        let tubeHadHidden = false;
        for (let k = 0; k < tube.hiddenMask.length; k++) {
          if (tube.hiddenMask[k]) {
            tube.hiddenMask[k] = false;
            revealed++;
            tubeHadHidden = true;
          }
        }
        if (tubeHadHidden) {
          const r = state.layout.rects[idx];
          if (r) {
            state.shockwaves.push({
              x: r.cx,
              y: r.topY + state.layout.tubeH * 0.5,
              r: 8,
              maxR: state.layout.tubeW * 1.15,
              life: 0,
              maxLife: 0.48,
              color: '#fde68a'
            });
          }
        }
      });
      if (revealed > 0) {
        sound.playMysteryReveal();
        haptic('notify', 'success');
        showToast('👁️ All mystery layers revealed!');
      }
      syncHud();
    });
  }

  function triggerClassicTimeUp() {
    if (state.mode !== 'classic' || state.classicTimedOut || state.winTriggered) return;
    state.classicTimedOut = true;
    state.classicTimeLeft = 0;
    state.pourAnim = null;
    state.selectedIdx = -1;
    syncHud();
    if (dom.classicTimeUpDesc) {
      dom.classicTimeUpDesc.textContent = `Time limit (${state.classicTimeLimit}s) expired on Level ${state.level}.`;
    }
    dom.classicTimeUpModal?.classList.remove('hidden');
    sound.playTimeUp();
    haptic('notify', 'warning');
  }

  function handleClassicExtraTimeAd() {
    if (!state.classicTimedOut || state.adBusy) return;
    sound.playClick();
    haptic('impact', 'light');
    runRewardedAd('+30s Extra Time', () => {
      state.classicTimeLeft = 30;
      state.classicTimedOut = false;
      dom.classicTimeUpModal?.classList.add('hidden');
      sound.playCorkPop();
      haptic('notify', 'success');
      showToast('⏱️ +30s Extra Time added!');
      syncHud();
    });
  }

  function triggerOutOfMovesModal(reason) {
    if (state.mode !== 'classic' || state.outOfMoves || state.winTriggered || state.classicTimedOut) return;
    state.outOfMoves = true;
    state.selectedIdx = -1;
    syncHud();

    if (dom.outOfMovesHeading) {
      dom.outOfMovesHeading.textContent = reason === 'deadlock' ? 'NO VALID POURS!' : 'OUT OF MOVES!';
    }
    if (dom.outOfMovesDesc) {
      dom.outOfMovesDesc.textContent =
        reason === 'deadlock'
          ? 'No valid liquid pours remain on the board.'
          : `You reached the ${state.maxMoves}-move limit for Level ${state.level}.`;
    }
    if (dom.btnOutOfMovesUndo) {
      dom.btnOutOfMovesUndo.disabled = state.history.length === 0;
    }
    if (dom.btnAdExtraTubeModal) {
      dom.btnAdExtraTubeModal.disabled = state.extraTubesAdded >= MAX_EXTRA_TUBES;
    }
    dom.outOfMovesModal?.classList.remove('hidden');
    sound.playTimeUp();
    haptic('notify', 'warning');
  }

  function checkDeadlockOrOutOfMoves() {
    if (state.mode !== 'classic' || state.winTriggered || state.classicTimedOut || state.outOfMoves) return;
    const raw = state.tubes.map((t) => t.layers);
    if (isBoardSolved(raw)) return;
    if (!hasAnyValidMove(raw)) {
      triggerOutOfMovesModal('deadlock');
    } else if (state.moves >= state.maxMoves) {
      triggerOutOfMovesModal('moves');
    }
  }

  function handleAdExtraMoves() {
    if (!state.outOfMoves || state.adBusy) return;
    sound.playClick();
    haptic('impact', 'light');
    runRewardedAd('+5 Extra Moves', () => {
      state.maxMoves += 5;
      state.outOfMoves = false;
      dom.outOfMovesModal?.classList.add('hidden');
      sound.playCorkPop();
      haptic('notify', 'success');
      showToast('✨ +5 Extra Moves added!');
      syncHud();
    });
  }

  function handleAdExtraTubeFromModal() {
    if (!state.outOfMoves || state.adBusy || state.extraTubesAdded >= MAX_EXTRA_TUBES) return;
    sound.playClick();
    haptic('impact', 'light');
    runRewardedAd('+1 Extra Crystal Tube', () => {
      state.extraTubesAdded += 1;
      state.tubes.push(makeTubeObj([]));
      if (state.moves >= state.maxMoves) {
        state.maxMoves += 3;
      }
      state.outOfMoves = false;
      dom.outOfMovesModal?.classList.add('hidden');
      computeBoardLayout();
      sound.playCorkPop();
      haptic('notify', 'success');
      showToast('+1 Extra Tube added!');
      syncHud();
    });
  }

  function handleShuffleBooster() {
    const blocked =
      state.pourAnim ||
      state.adBusy ||
      (state.mode === 'classic' && state.winTriggered) ||
      (state.mode === 'blitz' && (state.blitzOver || state.blitzTransitioning));
    if (blocked) return;

    sound.playClick();
    haptic('impact', 'light');

    runRewardedAd('Shuffle Colors', () => {
      const currentRaw = state.tubes.map((t) => t.layers.slice());
      const currentMasks = state.tubes.map((t) => t.hiddenMask.slice());
      const shuffled = shuffleUnsolvedBoard(currentRaw);
      if (!shuffled) {
        showToast('No unsolved tubes to shuffle!');
        return;
      }

      state.history.push({
        tubes: currentRaw,
        hiddenMasks: currentMasks,
        moves: state.moves
      });

      const allowMystery = state.mode === 'classic';
      const newMasks = generateMysteryMasks(
        shuffled,
        state.level,
        createSeededRng(Date.now() ^ (state.level * 1337)),
        allowMystery
      );

      state.tubes = shuffled.map((layers, idx) => {
        const mask = isTubeComplete(layers) ? layers.map(() => false) : newMasks[idx];
        const t = makeTubeObj(layers, mask);
        if (!isTubeComplete(layers)) {
          injectTubeWave(t, idx % 2 === 0 ? 2.4 : -2.4, 1.0);
          const r = state.layout.rects[idx];
          if (r && layers.length > 0) {
            spawnStreamDroplet(r.cx, r.topY + 24, layers[layers.length - 1]);
          }
        }
        return t;
      });
      state.selectedIdx = -1;
      sound.playCrystalSelect(true);
      haptic('notify', 'success');
      showToast('Colors reshuffled!');
      syncHud();
    });
  }

  // =========================================================================
  // CLASSIC WIN & 60s SPEED BLITZ WAVE / TIMEOUT FLOWS
  // =========================================================================
  function triggerBlitzGameOver() {
    if (state.blitzOver || state.mode !== 'blitz') return;
    state.blitzOver = true;
    state.blitzTimeLeft = 0;
    state.pourAnim = null;
    state.selectedIdx = -1;
    syncHud();

    const isNewBest = state.blitzScore > 0 && state.blitzScore > state.blitzBest;
    if (isNewBest) {
      state.blitzBest = state.blitzScore;
      safeSetStorage(BLITZ_BEST_KEY, String(state.blitzBest));
    }

    dom.blitzFinalScore.textContent = String(state.blitzScore);
    dom.blitzBestScore.textContent = String(state.blitzBest);
    dom.blitzNewBestBadge.classList.toggle('hidden', !isNewBest);
    dom.blitzWavesCleared.textContent = String(state.blitzWavesCleared);
    dom.blitzOverModal.classList.remove('hidden');

    sound.playTimeUp();
    haptic('notify', 'warning');
  }

  function handleBlitzExtraTimeAd() {
    if (!state.blitzOver || state.adBusy) return;
    sound.playClick();
    haptic('impact', 'light');

    runRewardedAd('+30s Extra Time', () => {
      state.blitzTimeLeft = BLITZ_EXTRA_SEC;
      state.blitzOver = false;
      state.blitzRevivesUsed += 1;
      dom.blitzOverModal.classList.add('hidden');
      sound.playCorkPop();
      haptic('notify', 'success');
      showToast('+30s Extra Time!');
      syncHud();
    });
  }

  function checkAndTriggerWin() {
    const raw = state.tubes.map((t) => t.layers);
    if (!isBoardSolved(raw)) return;

    if (state.mode === 'blitz') {
      if (state.blitzTransitioning || state.blitzOver) return;
      state.blitzTransitioning = true;
      state.blitzWavesCleared += 1;
      state.blitzTimeLeft += 3;
      const waveBonus = Math.round(250 * state.blitzMultiplier);
      state.blitzScore += waveBonus;
      state.blitzMultiplier = Math.min(5.0, +(state.blitzMultiplier + 0.5).toFixed(1));

      if (state.blitzScore > state.blitzBest) {
        state.blitzBest = state.blitzScore;
        safeSetStorage(BLITZ_BEST_KEY, String(state.blitzBest));
      }

      const midX = state.layout.w * 0.5;
      const midY = Math.max(64, state.layout.h * 0.25);
      state.callouts.push({
        text: `WAVE ${state.blitzWave} CLEAR! +3s`,
        x: midX,
        y: midY,
        life: 0,
        maxLife: 1.0
      });

      sound.playWinFanfare();
      haptic('notify', 'success');
      syncHud();

      state.winDelayTimer = window.setTimeout(() => {
        if (state.mode !== 'blitz' || state.blitzOver) return;
        loadBlitzWave(state.blitzWave + 1);
      }, 540);
      return;
    }

    if (state.winTriggered) return;
    state.winTriggered = true;
    reportLiveWinner('Water Sort 3D', `Stage ${state.level} Clear`, `ws3d_stage_${state.level}_${state.moves}`);
    syncHud();

    const stars =
      state.moves <= state.parMoves + 2
        ? 3
        : state.moves <= Math.ceil(state.parMoves * 1.45) + 4
          ? 2
          : 1;

    const key = String(state.level);
    const prevStars = Number(state.starsByLevel[key] || 0);
    if (stars > prevStars) {
      state.starsByLevel[key] = stars;
      saveStarsMap(state.starsByLevel);
    }
    if (state.level >= state.unlockedLevel) {
      state.unlockedLevel = state.level + 1;
      safeSetStorage(LEVEL_STORAGE_KEY, String(state.unlockedLevel));
    }

    state.winDelayTimer = window.setTimeout(() => {
      const bonus = Math.max(0, (state.parMoves + 4 - state.moves) * 25);
      const score = state.level * 120 + stars * 150 + bonus;

      dom.winLevelValue.textContent = String(state.level);
      dom.winMovesValue.textContent = String(state.moves);
      dom.winScoreValue.textContent = String(score);

      const starEls = [dom.winStar1, dom.winStar2, dom.winStar3];
      starEls.forEach((el, idx) => {
        el.classList.toggle('earned', idx < stars);
      });

      dom.levelWinModal.classList.remove('hidden');
      sound.playWinFanfare();
      haptic('notify', 'success');
      syncStartModalUI();
    }, 640);
  }

  // =========================================================================
  // MAIN GAME STAGE RENDER & ANIMATION LOOP
  // =========================================================================
  function updateClassicClock(dt) {
    if (state.mode !== 'classic' || !state.started || !state.hasMadeFirstMove || state.isGamePaused) return;
    if (state.winTriggered || state.classicTimedOut || state.outOfMoves || state.adBusy) return;
    if (!dom.startModal.classList.contains('hidden')) return;
    if (!dom.levelSelectModal.classList.contains('hidden')) return;
    if (!dom.levelWinModal.classList.contains('hidden')) return;
    if (dom.classicTimeUpModal && !dom.classicTimeUpModal.classList.contains('hidden')) return;
    if (dom.outOfMovesModal && !dom.outOfMovesModal.classList.contains('hidden')) return;
    if (!dom.adModal.classList.contains('hidden')) return;

    const prevSec = Math.ceil(state.classicTimeLeft);
    state.classicTimeLeft = Math.max(0, state.classicTimeLeft - dt);
    const curSec = Math.ceil(state.classicTimeLeft);
    if (curSec !== prevSec) {
      syncClassicHudTimer();
      if (curSec <= 10 && curSec > 0) {
        sound.playTimerTick();
      }
    }
    if (state.classicTimeLeft <= 0) {
      triggerClassicTimeUp();
    }
  }

  function updateBlitzClock(dt) {
    if (state.mode !== 'blitz' || !state.started || !state.hasMadeFirstMove || state.isGamePaused) return;
    if (state.blitzOver || state.blitzTransitioning || state.adBusy) return;
    if (!dom.startModal.classList.contains('hidden')) return;
    if (!dom.levelSelectModal.classList.contains('hidden')) return;
    if (!dom.blitzOverModal.classList.contains('hidden')) return;
    if (!dom.adModal.classList.contains('hidden')) return;

    const prevSec = Math.ceil(state.blitzTimeLeft);
    state.blitzTimeLeft = Math.max(0, state.blitzTimeLeft - dt);
    const curSec = Math.ceil(state.blitzTimeLeft);
    if (curSec !== prevSec) {
      syncBlitzHudTimer();
    }
    if (state.blitzTimeLeft <= 0) {
      triggerBlitzGameOver();
    }
  }

  function renderGameCanvas(nowSec, dt) {
    const canvasBox = dom.gameCanvas.getBoundingClientRect();
    const boxW = Math.round(canvasBox.width);
    const boxH = Math.round(canvasBox.height);
    if (
      state.layout.w <= 0 ||
      state.layout.h <= 0 ||
      state.layout.rects.length !== state.tubes.length ||
      (!state.pourAnim && (Math.abs(boxW - state.layout.w) > 1 || Math.abs(boxH - state.layout.h) > 1))
    ) {
      computeBoardLayout();
    }

    const { w, h, tubeW, tubeH, shelves } = state.layout;
    const ctx = gameCtx;
    ctx.clearRect(0, 0, w, h);

    // 1. Drifting Golden Sanctuary Light Motes
    for (let i = 0; i < state.ambientMotes.length; i++) {
      const m = state.ambientMotes[i];
      m.y -= m.speed * dt;
      if (m.y < -0.04) m.y = 1.04;
      const mx = m.x * w + Math.sin(nowSec * 0.95 + m.phase) * 12;
      const my = m.y * h;
      const alpha = 0.16 + 0.24 * Math.sin(nowSec * 1.8 + m.phase);
      ctx.fillStyle = `rgba(253, 224, 130, ${Math.max(0.05, alpha).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const anim = state.pourAnim;
    let activePourState = null;

    if (anim) {
      anim.elapsed += dt;
      const t = Math.min(1, anim.elapsed / anim.duration);
      const moveEnd = 0.28;
      const pourEnd = 0.78;

      if (t < moveEnd) {
        const p = easeInOutCubic(t / moveEnd);
        const cx = anim.srcOrigCenterX + (anim.hoverCenterX - anim.srcOrigCenterX) * p;
        const cy =
          anim.srcOrigCenterY +
          (anim.hoverCenterY - anim.srcOrigCenterY) * p -
          Math.sin(p * Math.PI) * 20;
        const angle = anim.tiltRad * p;
        activePourState = {
          phase: 'approach',
          srcCenterX: cx,
          srcCenterY: cy,
          srcTilt: angle,
          srcFill: anim.srcStartUnits,
          dstFill: anim.dstStartUnits,
          streamRatio: 0
        };
      } else if (t < pourEnd) {
        const p = (t - moveEnd) / (pourEnd - moveEnd);
        const eased = easeInOutCubic(p);

        if (!anim.soundStarted) {
          anim.soundStarted = true;
          sound.playLiquidPour(
            anim.duration * (pourEnd - moveEnd),
            anim.dstStartUnits / TUBE_CAP,
            anim.amount
          );
        }

        const dstTube = state.tubes[anim.dstIdx];
        dstTube.rippleAmp = Math.max(dstTube.rippleAmp, 0.75);

        anim.dropAccum += dt;
        if (anim.dropAccum > 0.048) {
          anim.dropAccum = 0;
          const dstRect = state.layout.rects[anim.dstIdx];
          const vm = getVesselMetrics(state.vesselSkin, tubeW, tubeH);
          const fillH =
            ((anim.dstStartUnits + (anim.dstEndUnits - anim.dstStartUnits) * eased) / TUBE_CAP) * vm.usableH;
          const surfaceY = dstRect.topY + vm.liquidBottomOffset - fillH;
          spawnStreamDroplet(anim.targetSpoutX, surfaceY, anim.colorIdx);
        }

        activePourState = {
          phase: 'pouring',
          srcCenterX: anim.hoverCenterX,
          srcCenterY: anim.hoverCenterY,
          srcTilt: anim.tiltRad,
          srcFill: anim.srcStartUnits + (anim.srcEndUnits - anim.srcStartUnits) * eased,
          dstFill: anim.dstStartUnits + (anim.dstEndUnits - anim.dstStartUnits) * eased,
          streamRatio: p < 0.12 ? p / 0.12 : p > 0.88 ? (1 - p) / 0.12 : 1
        };
      } else {
        const p = easeOutCubic((t - pourEnd) / (1 - pourEnd));
        const cx = anim.hoverCenterX + (anim.srcOrigCenterX - anim.hoverCenterX) * p;
        const cy = anim.hoverCenterY + (anim.srcOrigCenterY - anim.hoverCenterY) * p;
        const angle = anim.tiltRad * (1 - p);
        activePourState = {
          phase: 'return',
          srcCenterX: cx,
          srcCenterY: cy,
          srcTilt: angle,
          srcFill: anim.srcEndUnits,
          dstFill: anim.dstEndUnits,
          streamRatio: 0
        };
      }

      if (t >= 1) {
        const srcTube = state.tubes[anim.srcIdx];
        const dstTube = state.tubes[anim.dstIdx];
        injectTubeWave(srcTube, 2.0, 0.7);
        injectTubeWave(dstTube, 2.8, 1.0);

        revealTopMysteryLayers(anim.srcIdx);

        if (anim.dstCompletedAfter) {
          dstTube.corkAnim = 0.02;
          dstTube.beamAnim = 0.02;
          const dstRect = state.layout.rects[anim.dstIdx];
          let customPhrase = null;
          if (state.mode === 'blitz') {
            const pts = Math.round(50 * state.blitzMultiplier);
            state.blitzScore += pts;
            customPhrase = `+${pts}`;
          }
          spawnTubeCompletionBurst(dstRect.cx, dstRect.topY, anim.colorIdx, customPhrase);
          sound.playCorkPop();
          haptic('impact', 'medium');
        }

        state.pourAnim = null;
        activePourState = null;
        syncHud();
        checkAndTriggerWin();
        checkDeadlockOrOutOfMoves();
      }
    }

    // 2. Spring-damped waves, lift, shake, bubbles, cork & light beams
    for (let i = 0; i < state.tubes.length; i++) {
      const tube = state.tubes[i];
      const targetSelect = state.selectedIdx === i ? 1 : 0;
      tube.selectAnim += (targetSelect - tube.selectAnim) * Math.min(1, dt * 14);

      const stiffness = 138;
      const damping = 6.4;
      const accel = -stiffness * tube.waveAngle - damping * tube.waveVel;
      tube.waveVel += accel * dt;
      tube.waveAngle += tube.waveVel * dt;
      if (Math.abs(tube.waveAngle) < 0.0005 && Math.abs(tube.waveVel) < 0.002) {
        tube.waveAngle = 0;
        tube.waveVel = 0;
      }

      tube.rippleAmp *= Math.pow(0.18, dt);
      if (tube.rippleAmp < 0.01) tube.rippleAmp = 0;

      if (tube.shakeTime > 0) {
        tube.shakeTime = Math.max(0, tube.shakeTime - dt);
      }

      if (isTubeComplete(tube.layers) && (!anim || anim.dstIdx !== i)) {
        if (tube.corkAnim < 1) tube.corkAnim = Math.min(1, tube.corkAnim + dt * 4.0);
        if (tube.beamAnim < 1) tube.beamAnim = Math.min(1, tube.beamAnim + dt * 2.5);
      } else {
        tube.corkAnim = 0;
        tube.beamAnim = 0;
      }

      for (let b = 0; b < tube.bubbles.length; b++) {
        const bub = tube.bubbles[b];
        bub.ry += bub.speed * dt;
        if (bub.ry > 0.98) bub.ry = 0.02;
      }
    }

    // 3. Row-by-Row: Pedestal Shelf + Resting Vessels
    for (let s = 0; s < shelves.length; s++) {
      const shelf = shelves[s];
      drawPedestalShelf(ctx, shelf, shelf.rowIndices, nowSec, anim);

      for (let k = 0; k < shelf.rowIndices.length; k++) {
        const i = shelf.rowIndices[k];
        if (anim && anim.srcIdx === i) continue;
        const tube = state.tubes[i];
        const r = state.layout.rects[i];
        if (!tube || !r) continue;

        const shakeX =
          tube.shakeTime > 0 ? Math.sin(tube.shakeTime * 52) * 5.5 * (tube.shakeTime / 0.34) : 0;
        const liftY = tube.selectAnim * Math.min(20, tubeH * 0.14);

        let displayLayers = tube.layers;
        let displayHidden = tube.hiddenMask;
        let displayFill = tube.layers.length;
        if (anim && anim.dstIdx === i && activePourState) {
          displayFill = activePourState.dstFill;
          if (displayFill <= anim.dstStartUnits + 0.001) {
            displayLayers = tube.layers.slice(0, anim.dstStartUnits);
            displayHidden = tube.hiddenMask.slice(0, anim.dstStartUnits);
          }
        }

        drawCrystalTube(ctx, {
          skin: state.vesselSkin,
          cx: r.cx + shakeX,
          topY: r.topY - liftY,
          tubeW,
          tubeH,
          layers: displayLayers,
          hiddenMask: displayHidden,
          fillUnits: displayFill,
          tiltAngle: 0,
          waveAngle: tube.waveAngle,
          rippleAmp: tube.rippleAmp,
          selectRatio: tube.selectAnim,
          corkProgress: tube.corkAnim,
          beamProgress: tube.beamAnim,
          bubbles: tube.bubbles,
          nowSec,
          shadowBaseY: null
        });
      }
    }

    // 4. Curved Multi-Layered Pour Stream + Tilted Pouring Vessel
    if (anim && activePourState) {
      const dstRect = state.layout.rects[anim.dstIdx];
      const pal = LIQUID_PALETTE[anim.colorIdx] || LIQUID_PALETTE[0];

      if (activePourState.streamRatio > 0.02 && dstRect) {
        const vm = getVesselMetrics(state.vesselSkin, tubeW, tubeH);
        const fillH = (activePourState.dstFill / TUBE_CAP) * vm.usableH;
        const dstSurfaceY = Math.max(dstRect.topY + 6, dstRect.topY + vm.liquidBottomOffset - fillH);

        const streamW = Math.max(4.5, tubeW * 0.14) * activePourState.streamRatio;
        const startX = anim.targetSpoutX;
        const startY = anim.targetSpoutY + 2;
        const endX = dstRect.cx;
        const endY = dstSurfaceY + 1;
        const ctrlX = (startX + endX) * 0.5 + (anim.tiltRad > 0 ? 4.5 : -4.5);
        const ctrlY = startY + (endY - startY) * 0.34;

        ctx.save();
        ctx.lineCap = 'round';

        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = streamW + 6.5;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
        ctx.stroke();

        const streamGrad = ctx.createLinearGradient(startX, startY, endX, endY);
        streamGrad.addColorStop(0, pal.top);
        streamGrad.addColorStop(0.52, pal.mid);
        streamGrad.addColorStop(1, pal.deep);
        ctx.strokeStyle = streamGrad;
        ctx.lineWidth = streamW;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.82)';
        ctx.lineWidth = Math.max(1.4, streamW * 0.28);
        ctx.setLineDash([7, 7]);
        ctx.lineDashOffset = -nowSec * 90;
        ctx.beginPath();
        ctx.moveTo(startX - streamW * 0.16, startY);
        ctx.quadraticCurveTo(ctrlX - streamW * 0.16, ctrlY, endX - streamW * 0.14, endY);
        ctx.stroke();
        ctx.setLineDash([]);

        const pulseA = (nowSec * 3.8) % 1;
        const pulseB = (nowSec * 3.8 + 0.5) % 1;
        [pulseA, pulseB].forEach((ph) => {
          const rad = tubeW * (0.12 + ph * 0.28);
          ctx.strokeStyle = ph < 0.5 ? 'rgba(255, 255, 255, 0.78)' : pal.rim;
          ctx.globalAlpha = Math.max(0, 1 - ph);
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(endX, endY, rad, rad * 0.34, 0, 0, Math.PI * 2);
          ctx.stroke();
        });
        ctx.restore();
      }

      const srcTube = state.tubes[anim.srcIdx];
      const visualSrcLayers = srcTube.layers.slice();
      const visualSrcHidden = srcTube.hiddenMask.slice();
      if (activePourState.phase !== 'return') {
        while (visualSrcLayers.length < anim.srcStartUnits) {
          const idx = visualSrcLayers.length;
          visualSrcLayers.push(anim.colorIdx);
          visualSrcHidden.push(Boolean(anim.prePourHidden[idx]));
        }
      }

      drawCrystalTube(ctx, {
        skin: state.vesselSkin,
        cx: activePourState.srcCenterX,
        topY: activePourState.srcCenterY - tubeH * 0.5,
        tubeW,
        tubeH,
        layers: visualSrcLayers,
        hiddenMask: visualSrcHidden,
        fillUnits: activePourState.srcFill,
        tiltAngle: activePourState.srcTilt,
        waveAngle: srcTube.waveAngle,
        rippleAmp: activePourState.phase === 'pouring' ? 0.65 : srcTube.rippleAmp,
        selectRatio: 0.9,
        corkProgress: 0,
        beamProgress: 0,
        bubbles: srcTube.bubbles,
        nowSec,
        shadowBaseY: null,
        pivotX: activePourState.srcCenterX,
        pivotY: activePourState.srcCenterY
      });
    }

    // 5. Shockwave Rings
    for (let i = state.shockwaves.length - 1; i >= 0; i--) {
      const sw = state.shockwaves[i];
      sw.life += dt;
      if (sw.life >= sw.maxLife) {
        state.shockwaves.splice(i, 1);
        continue;
      }
      const p = easeOutCubic(sw.life / sw.maxLife);
      const rad = sw.r + (sw.maxR - sw.r) * p;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - p);
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = 3 * (1 - p * 0.65);
      ctx.beginPath();
      ctx.ellipse(sw.x, sw.y, rad, rad * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 6. Swirling Star Particles & Micro-Droplets
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        state.particles.splice(i, 1);
        continue;
      }
      p.vy += (p.gravity || 240) * dt;
      p.x += p.vx * dt + (p.swirlAmp ? Math.cos(p.life * 9 + p.swirlPhase) * p.swirlAmp * dt : 0);
      p.y += p.vy * dt;
      const alpha = Math.max(0, 1 - p.life / p.maxLife);

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      if (p.star) {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.life * 6.5);
        const s = p.size;
        ctx.beginPath();
        ctx.moveTo(0, -s * 1.45);
        ctx.lineTo(s * 0.42, -s * 0.42);
        ctx.lineTo(s * 1.45, 0);
        ctx.lineTo(s * 0.42, s * 0.42);
        ctx.lineTo(0, s * 1.45);
        ctx.lineTo(-s * 0.42, s * 0.42);
        ctx.lineTo(-s * 1.45, 0);
        ctx.lineTo(-s * 0.42, -s * 0.42);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 7. Floating Callouts
    for (let i = state.callouts.length - 1; i >= 0; i--) {
      const c = state.callouts[i];
      c.life += dt;
      if (c.life >= c.maxLife) {
        state.callouts.splice(i, 1);
        continue;
      }
      const p = c.life / c.maxLife;
      const pop = p < 0.16 ? easeOutBack(p / 0.16) : 1;
      const alpha = p > 0.72 ? Math.max(0, 1 - (p - 0.72) / 0.28) : 1;
      const y = c.y - p * 34;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(c.x, y);
      ctx.scale(pop, pop);
      ctx.font = '900 15px "Avenir Next", "SF Pro Display", "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(4, 28, 28, 0.88)';
      ctx.strokeText(c.text, 0, 0);

      const txtGrad = ctx.createLinearGradient(0, -10, 0, 10);
      txtGrad.addColorStop(0, '#fff9d6');
      txtGrad.addColorStop(0.55, '#f7cf62');
      txtGrad.addColorStop(1, '#d99a26');
      ctx.fillStyle = txtGrad;
      ctx.fillText(c.text, 0, 0);
      ctx.restore();
    }
  }

  // =========================================================================
  // EVENT WIRING & ANIMATION LOOP
  // =========================================================================
  function bindEvents() {
    dom.btnPlay.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      haptic('impact', 'medium');
      const needsLoad =
        !state.started ||
        state.mode !== 'classic' ||
        state.level !== state.unlockedLevel ||
        state.winTriggered;
      state.started = true;
      dom.startModal.classList.add('hidden');
      if (needsLoad) {
        loadLevel(state.unlockedLevel);
      } else {
        computeBoardLayout();
        syncHud();
      }
      if (!sound.musicMuted) {
        sound.startMusic();
      }
    });

    dom.btnTimedMode.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      haptic('impact', 'medium');
      startBlitzMode();
    });

    dom.btnOpenLevels.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      haptic('select');
      openLevelSelectModal();
    });

    [dom.skinCardClassic, dom.skinCardDiamond, dom.skinCardHeart].forEach((card) => {
      if (!card) return;
      card.addEventListener('click', () => {
        const skinId = card.dataset && card.dataset.skin ? card.dataset.skin : 'classic';
        handleSelectVesselSkin(skinId);
      });
    });

    dom.btnHome.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      haptic('select');
      openHomeModal();
    });

    dom.btnLevelSelect.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      haptic('select');
      openLevelSelectModal();
    });

    dom.btnCloseLevelSelect.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      dom.levelSelectModal.classList.add('hidden');
    });

    dom.levelSelectModal.addEventListener('click', (e) => {
      if (e.target === dom.levelSelectModal) {
        dom.levelSelectModal.classList.add('hidden');
      }
    });

    dom.btnShareTg.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      haptic('impact', 'light');
      shareOnTelegram(
        `Come play Water Sort 3D in the Royal Emerald Sanctuary! I'm on Level ${state.unlockedLevel} — can you beat it?`
      );
    });

    dom.btnShareScoreTg.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      haptic('impact', 'light');
      const score = dom.winScoreValue.textContent || '100';
      const moves = dom.winMovesValue.textContent || '0';
      shareOnTelegram(
        `I just cleared Level ${state.level} of Water Sort 3D in ${moves} moves (Score: ${score})! Try to beat my score!`
      );
    });

    dom.btnBlitzExtraTime.addEventListener('click', () => {
      sound.unlock();
      handleBlitzExtraTimeAd();
    });

    dom.btnBlitzRetry.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      haptic('impact', 'medium');
      startBlitzMode();
    });

    dom.btnBlitzHome.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      haptic('select');
      openHomeModal();
    });

    dom.btnBlitzShareTg.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      haptic('impact', 'light');
      shareOnTelegram(
        `I scored ${state.blitzScore} across ${state.blitzWavesCleared} waves in Water Sort 3D 60s Speed Blitz! Can you beat me?`
      );
    });

    function showLevelTransitionAd(onComplete) {
      if (state.adBusy) return;
      state.adBusy = true;
      let finished = false;
      let fallbackTimer = null;
      const finishOnce = () => {
        if (finished) return;
        finished = true;
        if (fallbackTimer) clearTimeout(fallbackTimer);
        state.adBusy = false;
        onComplete();
      };

      if (window.__tzAdsgram) window.__tzAdsgram.hydrateHash();
      if ((window.__tzAdsgram && !window.__tzAdsgram.isInsideTelegram()) || !window.Adsgram || typeof window.Adsgram.init !== "function") {
        finishOnce();
        return;
      }
      fallbackTimer = window.setTimeout(finishOnce, 5000);
      try {
        const adController = window.Adsgram.init({ blockId: getAdsgramBlockId() });
        if (adController && typeof adController.show === 'function') {
          adController.show()
            .then(finishOnce)
            .catch(finishOnce);
          return;
        }
      } catch (_) {}
      finishOnce();
    }

    dom.btnNextLevel.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      haptic('impact', 'medium');
      showLevelTransitionAd(() => loadLevel(state.level + 1));
    });

    function pauseGame() {
      if (!state.started || state.isGamePaused || state.adBusy) return;
      if (state.mode === 'classic' && (state.winTriggered || state.classicTimedOut || state.outOfMoves)) return;
      if (state.mode === 'blitz' && (state.blitzOver || state.blitzTransitioning)) return;
      if (!dom.startModal.classList.contains('hidden') || !dom.levelSelectModal.classList.contains('hidden')) return;
      state.isGamePaused = true;
      dom.gameCanvas.classList.add('is-board-blurred');
      dom.pauseModal?.classList.remove('hidden');
      syncHud();
    }

    function resumeGame() {
      if (!state.isGamePaused) return;
      state.isGamePaused = false;
      dom.gameCanvas.classList.remove('is-board-blurred');
      dom.pauseModal?.classList.add('hidden');
      syncHud();
    }

    dom.btnPauseGame?.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      pauseGame();
    });

    dom.btnPauseResume?.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      resumeGame();
    });

    dom.btnPauseRestart?.addEventListener('click', () => {
      sound.unlock();
      resumeGame();
      restartCurrentLevel();
    });

    dom.btnPauseSound?.addEventListener('click', () => {
      sound.unlock();
      const nextMute = !(sound.sfxMuted && sound.musicMuted);
      sound.setMusicMuted(nextMute);
      sound.setSfxMuted(nextMute);
      syncAudioButtons();
      syncHud();
      if (!nextMute) sound.playClick();
    });

    dom.btnPauseLobby?.addEventListener('click', () => {
      sound.playClick();
      const lobbyUrl = 'https://tapzone-arcade-lobby.vercel.app';
      if (tg && typeof tg.openLink === 'function') {
        try {
          tg.openLink(lobbyUrl);
          return;
        } catch (_) {}
      }
      window.location.href = lobbyUrl;
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.isGamePaused) resumeGame();
        else pauseGame();
      }
    });

    dom.btnRestart.addEventListener('click', () => {
      sound.unlock();
      restartCurrentLevel();
    });

    dom.btnMusic.addEventListener('click', () => {
      sound.unlock();
      sound.setMusicMuted(!sound.musicMuted);
      syncAudioButtons();
      sound.playClick();
      haptic('select');
      showToast(sound.musicMuted ? 'Music muted' : 'Music on');
    });

    dom.btnSfx.addEventListener('click', () => {
      sound.unlock();
      sound.setSfxMuted(!sound.sfxMuted);
      syncAudioButtons();
      if (!sound.sfxMuted) sound.playClick();
      haptic('select');
      showToast(sound.sfxMuted ? 'SFX muted' : 'SFX on');
    });

    dom.btnUndo.addEventListener('click', () => {
      sound.unlock();
      handleUndo();
    });

    dom.btnAddTube.addEventListener('click', () => {
      sound.unlock();
      handleAddExtraTube();
    });

    dom.btnRevealMystery?.addEventListener('click', () => {
      sound.unlock();
      handleRevealMysteryBooster();
    });

    dom.btnClassicExtraTime?.addEventListener('click', () => {
      sound.unlock();
      handleClassicExtraTimeAd();
    });

    dom.btnClassicTimeRetry?.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      loadLevel(state.level);
    });

    dom.btnAdExtraMoves?.addEventListener('click', () => {
      sound.unlock();
      handleAdExtraMoves();
    });

    dom.btnAdExtraTubeModal?.addEventListener('click', () => {
      sound.unlock();
      handleAdExtraTubeFromModal();
    });

    dom.btnOutOfMovesUndo?.addEventListener('click', () => {
      sound.unlock();
      handleUndo(true);
    });

    dom.btnOutOfMovesRetry?.addEventListener('click', () => {
      sound.unlock();
      sound.playClick();
      loadLevel(state.level);
    });

    dom.btnShuffle.addEventListener('click', () => {
      sound.unlock();
      handleShuffleBooster();
    });

    dom.gameCanvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      sound.unlock();
      handleCanvasTap(e.clientX, e.clientY);
    });

    window.addEventListener('resize', () => {
      computeBoardLayout();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        sound.stopMusic();
        pauseGame();
      } else if (state.started && !sound.musicMuted) {
        sound.startMusic();
      }
    });
  }

  let lastFrameMs = 0;
  function frame(nowMs) {
    if (!lastFrameMs) lastFrameMs = nowMs;
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;
    const nowSec = nowMs / 1000;

    updateClassicClock(dt);
    updateBlitzClock(dt);
    renderHeroCanvas(nowSec, dt);
    renderGameCanvas(nowSec, dt);

    window.requestAnimationFrame(frame);
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  initTelegram();
  syncAudioButtons();
  loadLevel(state.unlockedLevel);
  bindEvents();
  window.requestAnimationFrame(frame);
})();
