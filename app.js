(() => {
  'use strict';

  // =========================================================================
  // 1. PROCEDURAL RETRO ANALOG ART PRESETS
  // =========================================================================

  function svgUri(svg) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());
  }

  const ART_PRESETS = [
    {
      id: 'box',
      label: 'коробка',
      url: svgUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
          <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4e6c80"/><stop offset="100%" stop-color="#2c4456"/></linearGradient></defs>
          <rect width="320" height="320" fill="url(#bg)"/>
          <circle cx="255" cy="64" r="34" fill="#f38328" opacity="0.88"/>
          <ellipse cx="160" cy="252" rx="95" ry="18" fill="#162836" opacity="0.5"/>
          <polygon points="75,130 160,92 245,130 160,168" fill="#d9b382" stroke="#182f59" stroke-width="5"/>
          <polygon points="75,130 160,168 160,248 75,212" fill="#c79b65" stroke="#182f59" stroke-width="5"/>
          <polygon points="245,130 160,168 160,248 245,212" fill="#b48550" stroke="#182f59" stroke-width="5"/>
          <polygon points="75,130 52,102 135,70 160,92" fill="#e5c69a" stroke="#182f59" stroke-width="4"/>
          <polygon points="245,130 272,104 188,72 160,92" fill="#d1a774" stroke="#182f59" stroke-width="4"/>
          <rect x="96" y="168" width="44" height="22" rx="3" fill="#93d6ac" stroke="#182f59" stroke-width="3" transform="skewY(22)"/>
          <circle cx="195" cy="186" r="5" fill="#182f59"/><circle cx="222" cy="174" r="5" fill="#182f59"/>
          <path d="M202 194 Q210 198 217 188" fill="none" stroke="#182f59" stroke-width="3.5" stroke-linecap="round"/>
          <text x="20" y="302" font-family="monospace" font-size="14" fill="#b4e9c8">FRAGILE // HANDLE WITH CARE</text>
        </svg>
      `),
    },
    {
      id: 'tram',
      label: 'трамвай',
      url: svgUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
          <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#142952"/><stop offset="65%" stop-color="#3d5e75"/><stop offset="100%" stop-color="#7695a8"/></linearGradient></defs>
          <rect width="320" height="320" fill="url(#sky)"/>
          <circle cx="72" cy="70" r="24" fill="#f7f2dc" opacity="0.9"/>
          <rect x="0" y="236" width="320" height="84" fill="#1f3142"/>
          <line x1="0" y1="62" x2="320" y2="62" stroke="#93d6ac" stroke-width="2" opacity="0.6"/>
          <polyline points="160,62 140,104 180,104 160,62" fill="none" stroke="#b4e9c8" stroke-width="3"/>
          <rect x="78" y="106" width="164" height="128" rx="18" fill="#1c3f8a" stroke="#0f214a" stroke-width="5"/>
          <rect x="92" y="122" width="136" height="58" rx="8" fill="#93d6ac" stroke="#0f214a" stroke-width="4"/>
          <rect x="106" y="130" width="44" height="42" fill="#f9d89c" opacity="0.85"/>
          <rect x="164" y="130" width="52" height="42" fill="#f9d89c" opacity="0.72"/>
          <rect x="132" y="108" width="56" height="12" rx="3" fill="#f38328"/>
          <circle cx="106" cy="206" r="11" fill="#fff2b8" stroke="#0f214a" stroke-width="3"/>
          <circle cx="214" cy="206" r="11" fill="#fff2b8" stroke="#0f214a" stroke-width="3"/>
          <line x1="115" y1="234" x2="72" y2="320" stroke="#93d6ac" stroke-width="3" opacity="0.6"/>
          <line x1="205" y1="234" x2="248" y2="320" stroke="#93d6ac" stroke-width="3" opacity="0.6"/>
        </svg>
      `),
    },
    {
      id: 'cassette',
      label: 'кассета',
      url: svgUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
          <rect width="320" height="320" fill="#46657a"/>
          <rect x="28" y="72" width="264" height="176" rx="14" fill="#1a3469" stroke="#0f1f42" stroke-width="6"/>
          <rect x="46" y="90" width="228" height="104" rx="6" fill="#f6f3eb" stroke="#0f1f42" stroke-width="4"/>
          <rect x="46" y="90" width="228" height="28" fill="#f38328"/>
          <text x="60" y="110" font-family="monospace" font-weight="bold" font-size="16" fill="#ffffff">SIDE A // 90 MIN</text>
          <rect x="78" y="134" width="164" height="44" rx="22" fill="#2c4354" stroke="#0f1f42" stroke-width="4"/>
          <circle cx="114" cy="156" r="16" fill="#93d6ac" stroke="#0f1f42" stroke-width="4"/>
          <circle cx="206" cy="156" r="16" fill="#93d6ac" stroke="#0f1f42" stroke-width="4"/>
          <circle cx="114" cy="156" r="6" fill="#1a3469"/><circle cx="206" cy="156" r="6" fill="#1a3469"/>
          <polygon points="74,248 94,210 226,210 246,248" fill="#122650" stroke="#0f1f42" stroke-width="4"/>
          <circle cx="116" cy="230" r="6" fill="#93d6ac"/><circle cx="204" cy="230" r="6" fill="#93d6ac"/>
        </svg>
      `),
    },
    {
      id: 'moth',
      label: 'мотылёк',
      url: svgUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
          <defs><radialGradient id="lamp" cx="50%" cy="22%" r="60%"><stop offset="0%" stop-color="#fff4c4"/><stop offset="35%" stop-color="#f38328" stop-opacity="0.55"/><stop offset="100%" stop-color="#19335c"/></radialGradient></defs>
          <rect width="320" height="320" fill="url(#lamp)"/>
          <circle cx="160" cy="64" r="22" fill="#fff9df"/>
          <path d="M160 156 C105 110, 48 134, 62 184 C74 220, 128 214, 154 192 Z" fill="#93d6ac" stroke="#142d5e" stroke-width="5"/>
          <path d="M160 156 C215 110, 272 134, 258 184 C246 220, 192 214, 166 192 Z" fill="#93d6ac" stroke="#142d5e" stroke-width="5"/>
          <path d="M156 188 C122 204, 102 248, 134 256 C150 260, 158 232, 160 210 Z" fill="#f38328" stroke="#142d5e" stroke-width="4"/>
          <path d="M164 188 C198 204, 218 248, 186 256 C170 260, 162 232, 160 210 Z" fill="#f38328" stroke="#142d5e" stroke-width="4"/>
          <ellipse cx="160" cy="186" rx="10" ry="34" fill="#183264"/>
          <circle cx="102" cy="172" r="10" fill="#183264"/><circle cx="218" cy="172" r="10" fill="#183264"/>
        </svg>
      `),
    },
    {
      id: 'panelka',
      label: 'панелька',
      url: svgUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
          <rect width="320" height="320" fill="#233b5c"/>
          <circle cx="250" cy="64" r="20" fill="#e8f6ec"/>
          <rect x="44" y="88" width="232" height="232" fill="#4f6c80" stroke="#13274a" stroke-width="5"/>
          <rect x="64" y="112" width="38" height="34" fill="#1b345c"/><rect x="116" y="112" width="38" height="34" fill="#f38328"/>
          <rect x="168" y="112" width="38" height="34" fill="#1b345c"/><rect x="220" y="112" width="38" height="34" fill="#93d6ac"/>
          <rect x="64" y="164" width="38" height="34" fill="#93d6ac"/><rect x="116" y="164" width="38" height="34" fill="#1b345c"/>
          <rect x="168" y="164" width="38" height="34" fill="#ffe19e"/><rect x="220" y="164" width="38" height="34" fill="#1b345c"/>
          <rect x="64" y="216" width="38" height="34" fill="#1b345c"/><rect x="116" y="216" width="38" height="34" fill="#1b345c"/>
          <rect x="168" y="216" width="38" height="34" fill="#93d6ac"/><rect x="220" y="216" width="38" height="34" fill="#f38328"/>
          <text x="64" y="294" font-family="monospace" font-size="14" fill="#f6f3eb">03:17 AM // ЭТАЖ 5</text>
        </svg>
      `),
    },
    { id: 'prism', label: 'грань', url: 'assets/logo.jpg' },
  ];

  const ENERGY_META = {
    chaos: { badge: '⚡ ХАОС', label: 'Хаотично-искренний' },
    night: { badge: '🌙 03:00', label: 'Ночной наблюдатель' },
    cozy: { badge: '🌿 УЮТ', label: 'Уютный интроверт' },
    debate: { badge: '🔥 СПОР', label: 'Дебатёр в 2 ночи' },
  };

  function computeArchetype(energy, irony, weirdness) {
    const ir = Number(irony || 50);
    const wd = Number(weirdness || 50);
    if (energy === 'chaos') return ir > 65 ? 'Ироничный Генератор Хаоса' : 'Искренний Ураганчик';
    if (energy === 'night') return wd > 65 ? 'Полуночный Призрак ЛЭП' : 'Тихий Созерцатель 03:17';
    if (energy === 'cozy') return ir > 60 ? 'Ехидный Плед и Чай' : 'Хранитель Тёплого Света';
    if (energy === 'debate') return ir > 55 ? 'Философ с Горячим Тейком' : 'Адвокат Странных Идей';
    return 'Аналоговый Скиталец';
  }

  // =========================================================================
  // 2. APPLICATION STATE (Backed by SQLite gran.db via GranAPI)
  // =========================================================================

  const SESSION_KEY = 'gran_session_user_id_v3';

  const dbState = {
    profiles: [],
    follows: {},
    messages: {},
    duets: [],
    threads: [],
    capsules: [],
    rooms: [],
    portals: [],
  };

  let currentUserId = localStorage.getItem(SESSION_KEY) || null;
  let formMode = 'default';
  let selectedPhotoUrl = ART_PRESETS[0].url;
  let selectedEnergy = 'chaos';
  let soundEnabled = true;
  let activeFilter = 'all';
  let searchQuery = '';
  let activeModalProfileId = null;
  let activeChatPeerId = null;
  let rouletteProfileId = null;
  let currentView = 'register';

  // Client-local vote/spark toggles to prevent double-clicking in one session
  const localVotes = {};
  const localSparks = {};

  let devTimer = null;
  let devProgress = 0;

  function setSessionUser(id) {
    currentUserId = id || null;
    if (currentUserId) localStorage.setItem(SESSION_KEY, currentUserId);
    else localStorage.removeItem(SESSION_KEY);
  }

  function getCurrentUser() {
    return currentUserId ? dbState.profiles.find((p) => p.id === currentUserId) || null : null;
  }

  function getFollowingIds(userId) {
    return Array.isArray(dbState.follows[userId]) ? dbState.follows[userId] : [];
  }

  function isFollowing(followerId, targetId) {
    return Boolean(followerId && targetId && getFollowingIds(followerId).includes(targetId));
  }

  function countFollowers(targetId) {
    let cnt = 0;
    for (const k of Object.keys(dbState.follows)) {
      if (Array.isArray(dbState.follows[k]) && dbState.follows[k].includes(targetId)) cnt++;
    }
    return cnt;
  }

  function dmKey(a, b) {
    return [a, b].sort().join('__');
  }

  function getThreadMessages(a, b) {
    return dbState.messages[dmKey(a, b)] || [];
  }

  // =========================================================================
  // 3. WEB AUDIO ENGINE (Polaroid Shutter + Blips + Lo-Fi Ambient Radio)
  // =========================================================================

  let audioCtx = null;
  let radioOn = false;
  let radioInterval = null;
  let radioNoiseNode = null;
  let radioMasterGain = null;

  function ensureAudioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playBlipSound(freq = 580) {
    if (!soundEnabled) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.28, now + 0.08);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  function playPolaroidSound() {
    if (!soundEnabled) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const clickLen = Math.floor(ctx.sampleRate * 0.055);
    const clickBuf = ctx.createBuffer(1, clickLen, ctx.sampleRate);
    const clickData = clickBuf.getChannelData(0);
    for (let i = 0; i < clickLen; i++) {
      const t = i / clickLen;
      const env = Math.exp(-t * 36) + (t > 0.35 && t < 0.55 ? 0.55 * Math.exp(-(t - 0.35) * 45) : 0);
      clickData[i] = (Math.random() * 2 - 1) * env;
    }
    const clickSrc = ctx.createBufferSource();
    clickSrc.buffer = clickBuf;
    const cf = ctx.createBiquadFilter();
    cf.type = 'bandpass';
    cf.frequency.setValueAtTime(2200, now);
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.65, now);
    clickSrc.connect(cf).connect(cg).connect(ctx.destination);
    clickSrc.start(now);

    const motorStart = now + 0.085;
    const motorDur = 0.72;
    const motor = ctx.createOscillator();
    motor.type = 'sawtooth';
    motor.frequency.setValueAtTime(118, motorStart);
    motor.frequency.linearRampToValueAtTime(142, motorStart + 0.14);
    motor.frequency.exponentialRampToValueAtTime(74, motorStart + motorDur);

    const mf = ctx.createBiquadFilter();
    mf.type = 'bandpass';
    mf.frequency.setValueAtTime(540, motorStart);
    mf.Q.setValueAtTime(2.6, motorStart);

    const mg = ctx.createGain();
    mg.gain.setValueAtTime(0.001, motorStart);
    mg.gain.linearRampToValueAtTime(0.18, motorStart + 0.05);
    mg.gain.exponentialRampToValueAtTime(0.001, motorStart + motorDur);

    motor.connect(mf).connect(mg).connect(ctx.destination);
    motor.start(motorStart);
    motor.stop(motorStart + motorDur + 0.02);
  }

  function toggleLoFiRadio() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    if (radioOn) {
      radioOn = false;
      if (radioInterval) clearInterval(radioInterval);
      radioInterval = null;
      if (radioNoiseNode) { try { radioNoiseNode.stop(); } catch (_) {} radioNoiseNode = null; }
      if (radioMasterGain) radioMasterGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
      els.btnRadioToggle.textContent = '📻 Lo-Fi';
      els.btnRadioToggle.classList.remove('playing');
      return;
    }
    radioOn = true;
    els.btnRadioToggle.textContent = '📻 98.4 ●';
    els.btnRadioToggle.classList.add('playing');

    radioMasterGain = ctx.createGain();
    radioMasterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    radioMasterGain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.5);
    radioMasterGain.connect(ctx.destination);

    const bufLen = ctx.sampleRate * 2;
    const vBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const d = vBuf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      d[i] = (Math.random() * 2 - 1) * 0.014 + (Math.random() < 0.0007 ? (Math.random() * 2 - 1) * 0.45 : 0);
    }
    radioNoiseNode = ctx.createBufferSource();
    radioNoiseNode.buffer = vBuf;
    radioNoiseNode.loop = true;
    const vf = ctx.createBiquadFilter();
    vf.type = 'lowpass';
    vf.frequency.value = 1800;
    radioNoiseNode.connect(vf).connect(radioMasterGain);
    radioNoiseNode.start();

    const chords = [
      [293.66, 349.23, 440.0, 523.25],
      [246.94, 329.63, 392.0, 493.88],
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 277.18, 329.63, 392.0],
    ];
    let idx = 0;
    function playChord() {
      if (!radioOn || !audioCtx) return;
      const now = ctx.currentTime;
      const notes = chords[idx++ % chords.length];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = i === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq * 0.5, now);
        const filt = ctx.createBiquadFilter();
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(920, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.14 / notes.length, now + 0.22 + i * 0.04);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 3.4);
        osc.connect(filt).connect(g).connect(radioMasterGain);
        osc.start(now + i * 0.03);
        osc.stop(now + 3.5);
      });
    }
    playChord();
    radioInterval = setInterval(playChord, 3400);
    showToast('📻 Включено Lo-Fi радио 98.4 FM');
  }

  // =========================================================================
  // 4. MATCHING & COMPATIBILITY ENGINE
  // =========================================================================

  function parseTerms(str) {
    if (Array.isArray(str)) return str.map((s) => String(s).trim()).filter(Boolean);
    return String(str || '').split(/[,;\/]+/).map((s) => s.trim()).filter(Boolean);
  }

  function normalizeRu(word) {
    return String(word || '').toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9\s-]/gi, '').trim();
  }

  function termsMatch(feelingTerm, identityText) {
    const f = normalizeRu(feelingTerm);
    const id = normalizeRu(identityText);
    if (!f || !id || f.length < 2) return false;
    if (id.includes(f) || f.includes(id)) return true;

    const fWords = f.split(/\s+/).filter((w) => w.length >= 3);
    const idWords = id.split(/\s+/).filter((w) => w.length >= 3);
    for (const fw of fWords) {
      const fStem = fw.length >= 6 ? fw.slice(0, -2) : (fw.length >= 5 ? fw.slice(0, -1) : fw);
      for (const iw of idWords) {
        if (iw.startsWith(fStem) || fw.startsWith(iw.slice(0, Math.max(3, iw.length - 2)))) return true;
      }
    }
    return false;
  }

  function computeMatch(viewer, candidate) {
    if (!viewer || !candidate || viewer.id === candidate.id) {
      return { matched: false, score: 0, reasons: [], type: null, mutual: false };
    }
    const vPlat = parseTerms(viewer.platonic);
    const vRom = parseTerms(viewer.romantic);
    const cId = candidate.identity || 'человек';
    const romHits = vRom.filter((t) => termsMatch(t, cId));
    const platHits = vPlat.filter((t) => termsMatch(t, cId));

    const vId = viewer.identity || 'человек';
    const revRom = parseTerms(candidate.romantic).filter((t) => termsMatch(t, vId));
    const revPlat = parseTerms(candidate.platonic).filter((t) => termsMatch(t, vId));

    if (!romHits.length && !platHits.length) return { matched: false, score: 0, reasons: [], type: null, mutual: false };

    const reasons = [];
    let type = 'platonic';
    let score = 0;
    if (romHits.length) { type = 'romantic'; score += 3 * romHits.length; reasons.push(`♥ романтическая симпатия → «${romHits[0]}»`); }
    if (platHits.length) { score += 2 * platHits.length; reasons.push(`✦ платоническая симпатия → «${platHits[0]}»`); }
    const mutual = revRom.length > 0 || revPlat.length > 0;
    if (mutual) { score += 4; reasons.push(`⚡ взаимно: им тоже нравятся «${revRom[0] || revPlat[0]}»`); }

    return { matched: true, score, reasons, type: mutual ? 'mutual' : type, primaryTag: romHits[0] || platHits[0], mutual };
  }

  function computeCompatibility(a, b) {
    if (!a || !b) return 76;
    if (a.id === b.id) return 100;
    let pct = 54;
    const m = computeMatch(a, b);
    if (m.matched) pct += m.mutual ? 28 : 18;
    pct += Math.round((100 - Math.abs((a.irony ?? 55) - (b.irony ?? 55))) * 0.14);
    pct += Math.round((100 - Math.abs((a.weirdness ?? 50) - (b.weirdness ?? 50))) * 0.1);
    if (a.energy && b.energy) {
      if (a.energy === b.energy) pct += 7;
      else if (['night|cozy', 'cozy|night', 'chaos|debate', 'debate|chaos'].includes(`${a.energy}|${b.energy}`)) pct += 9;
    }
    return Math.max(38, Math.min(99, pct));
  }

  function generateDialogForecast(a, b, compat) {
    const idB = b.identity || 'человек';
    if (compat >= 90) return `Молниеносный коннект! Вы с «${idB}» проговорите до 03:17 о любимых треках, сделаете дуэт-стрип и решите, что знакомы лет пять.`;
    if (b.energy === 'debate' || a?.energy === 'debate') return `Жаркий спор о hot take «${b.hotTake || 'кино и музыке'}» на 40 минут — в конце оба признаете, что это база.`;
    if (b.energy === 'cozy') return `Максимальный уют: спокойная переписка, обмен плейлистами и ноль неловкого давления.`;
    return `Странновато-тёплая химия: сначала обменяетесь > greentext шутками, а потом запечатаете совместную капсулу времени.`;
  }

  function getMatchesForUser(viewer) {
    if (!viewer) return [];
    return dbState.profiles
      .map((p) => ({ profile: p, match: computeMatch(viewer, p) }))
      .filter((i) => i.match.matched)
      .sort((a, b) => b.match.score - a.match.score);
  }

  // =========================================================================
  // 5. DOM REFERENCES
  // =========================================================================

  const els = {
    toastContainer: document.getElementById('toast-container'),
    cameraFlash: document.getElementById('camera-flash'),
    dbEngineBadge: document.getElementById('db-engine-badge'),

    viewRegister: document.getElementById('view-register'),
    viewBoard: document.getElementById('view-board'),
    viewRooms: document.getElementById('view-rooms'),
    viewThreads: document.getElementById('view-threads'),
    viewMap: document.getElementById('view-map'),
    viewChats: document.getElementById('view-chats'),

    navButtons: Array.from(document.querySelectorAll('[data-nav]')),
    navCount: document.getElementById('nav-count'),
    navThreadCount: document.getElementById('nav-thread-count'),
    navChatCount: document.getElementById('nav-chat-count'),
    mNavCount: document.getElementById('m-nav-count'),
    mNavChatCount: document.getElementById('m-nav-chat-count'),
    btnPwaInstall: document.getElementById('btn-pwa-install'),
    btnChatMobileBack: document.getElementById('btn-chat-mobile-back'),
    chatsShell: document.querySelector('.chats-shell'),
    btnBrandHome: document.getElementById('btn-brand-home'),
    btnRadioToggle: document.getElementById('btn-radio-toggle'),
    btnSoundToggle: document.getElementById('btn-sound-toggle'),

    authLoggedOut: document.getElementById('auth-logged-out-controls'),
    authLoggedIn: document.getElementById('auth-logged-in-controls'),
    btnOpenLogin: document.getElementById('btn-open-login'),
    btnInlineLogin: document.getElementById('btn-inline-login'),
    btnGoRegister: document.getElementById('btn-go-register'),
    btnSkipToBoard: document.getElementById('btn-skip-to-board'),
    currentUserPill: document.getElementById('current-user-pill'),
    pillNick: document.getElementById('pill-nick'),
    pillIdTag: document.getElementById('pill-id-tag'),
    btnLogout: document.getElementById('btn-logout'),

    loginModal: document.getElementById('login-modal'),
    btnCloseLogin: document.getElementById('btn-close-login'),
    loginForm: document.getElementById('login-form'),
    loginHandle: document.getElementById('login-handle'),
    loginPassword: document.getElementById('login-password'),
    loginError: document.getElementById('login-error'),

    form: document.getElementById('questionnaire-form'),
    formFillPct: document.getElementById('form-fill-pct'),
    formFillBar: document.getElementById('form-fill-bar'),
    pSteps: Array.from(document.querySelectorAll('.p-step')),
    modeButtons: Array.from(document.querySelectorAll('.mode-btn')),
    advancedFieldset: document.getElementById('advanced-fieldset'),
    presetAvatars: document.getElementById('preset-avatars'),
    energyCards: Array.from(document.querySelectorAll('.energy-card')),
    btnOpenPhotobooth: document.getElementById('btn-open-photobooth'),
    fNick: document.getElementById('f-nick'),
    fLogin: document.getElementById('f-login'),
    fPassword: document.getElementById('f-password'),
    fAge: document.getElementById('f-age'),
    fCity: document.getElementById('f-city'),
    fFilter: document.getElementById('f-filter'),
    fPhotoFile: document.getElementById('f-photo-file'),
    fMusic: document.getElementById('f-music'),
    fMovie: document.getElementById('f-movie'),
    fHobby: document.getElementById('f-hobby'),
    fComfort: document.getElementById('f-comfort'),
    fQuote: document.getElementById('f-quote'),
    fRedFlag: document.getElementById('f-redflag'),
    fHotTake: document.getElementById('f-hottake'),
    fIrony: document.getElementById('f-irony'),
    valIrony: document.getElementById('val-irony'),
    liveArchetype: document.getElementById('live-archetype'),
    fIdentity: document.getElementById('f-identity'),
    f3am: document.getElementById('f-3am'),
    fSound: document.getElementById('f-sound'),
    fWinxp: document.getElementById('f-winxp'),
    fPower: document.getElementById('f-power'),
    fApocalypse: document.getElementById('f-apocalypse'),
    fWeirdness: document.getElementById('f-weirdness'),
    valWeirdness: document.getElementById('val-weirdness'),
    fPlatonic: document.getElementById('f-platonic'),
    fRomantic: document.getElementById('f-romantic'),
    liveMatchPreview: document.getElementById('live-match-preview'),
    formError: document.getElementById('form-error'),

    livePolaroid: document.getElementById('live-polaroid'),
    previewModeBadge: document.getElementById('preview-mode-badge'),
    previewEnergyBadge: document.getElementById('preview-energy-badge'),
    previewPhotoWell: document.getElementById('preview-photo-well'),
    previewImg: document.getElementById('preview-img'),
    previewNick: document.getElementById('preview-nick'),
    previewLoginTag: document.getElementById('preview-login-tag'),
    previewId: document.getElementById('preview-id'),
    previewQuote: document.getElementById('preview-quote'),
    previewRedflag: document.getElementById('preview-redflag'),
    previewDate: document.getElementById('preview-date'),

    statTotal: document.getElementById('stat-total'),
    statFollowing: document.getElementById('stat-following'),
    statMatches: document.getElementById('stat-matches'),
    btnRoulette: document.getElementById('btn-roulette'),
    btnOpenCapsuleCreate: document.getElementById('btn-open-capsule-create'),
    btnShelfNewCapsule: document.getElementById('btn-shelf-new-capsule'),
    boardSearch: document.getElementById('board-search'),
    filterPills: Array.from(document.querySelectorAll('.filter-pill')),
    matchesBanner: document.getElementById('matches-banner'),
    matchesHeading: document.getElementById('matches-heading'),
    matchesStrip: document.getElementById('matches-strip'),
    btnEditFeelings: document.getElementById('btn-edit-feelings'),
    noProfileHint: document.getElementById('no-profile-hint'),
    btnHintLogin: document.getElementById('btn-hint-login'),
    btnHintRegister: document.getElementById('btn-hint-register'),
    polaroidGrid: document.getElementById('polaroid-grid'),
    emptyBoardState: document.getElementById('empty-board-state'),
    btnClearFilters: document.getElementById('btn-clear-filters'),

    chatsFollowingBadge: document.getElementById('chats-following-badge'),
    chatsAuthGate: document.getElementById('chats-auth-gate'),
    btnChatLogin: document.getElementById('btn-chat-login'),
    btnChatReg: document.getElementById('btn-chat-reg'),
    chatsNoSubs: document.getElementById('chats-no-subs'),
    btnChatGoBoard: document.getElementById('btn-chat-go-board'),
    chatThreadsList: document.getElementById('chat-threads-list'),
    chatPlaceholder: document.getElementById('chat-placeholder'),
    chatActiveWindow: document.getElementById('chat-active-window'),
    chatPeerAvatar: document.getElementById('chat-peer-avatar'),
    chatPeerNick: document.getElementById('chat-peer-nick'),
    chatPeerHandle: document.getElementById('chat-peer-handle'),
    chatPeerBadge: document.getElementById('chat-peer-badge'),
    chatPeerMeta: document.getElementById('chat-peer-meta'),
    btnChatOpenDossier: document.getElementById('btn-chat-open-dossier'),
    chatMessagesBox: document.getElementById('chat-messages-box'),
    chatTypingRow: document.getElementById('chat-typing-row'),
    chatTypingLabel: document.getElementById('chat-typing-label'),
    chatComposer: document.getElementById('chat-composer'),
    btnSendPolaroidCard: document.getElementById('btn-send-polaroid-card'),
    btnSendDmCapsule: document.getElementById('btn-send-dm-capsule'),
    btnSendGreentext: document.getElementById('btn-send-greentext'),
    chatInput: document.getElementById('chat-input'),

    developModal: document.getElementById('develop-modal'),
    developTitle: document.getElementById('develop-title'),
    developPercent: document.getElementById('develop-percent'),
    devPolaroid: document.getElementById('dev-polaroid'),
    devPhotoWell: document.getElementById('dev-photo-well'),
    devImg: document.getElementById('dev-img'),
    devFog: document.getElementById('dev-fog'),
    devDate: document.getElementById('dev-date'),
    devChin: document.getElementById('dev-chin'),
    devNick: document.getElementById('dev-nick'),
    devNo: document.getElementById('dev-no'),
    devId: document.getElementById('dev-id'),
    devQuote: document.getElementById('dev-quote'),
    devStatusText: document.getElementById('dev-status-text'),
    devProgressFill: document.getElementById('dev-progress-fill'),
    devSummaryFields: document.getElementById('dev-summary-fields'),
    devMatchAlert: document.getElementById('dev-match-alert'),
    btnShakePolaroid: document.getElementById('btn-shake-polaroid'),
    btnReplaySound: document.getElementById('btn-replay-sound'),
    btnPinToBoard: document.getElementById('btn-pin-to-board'),

    dossierModal: document.getElementById('dossier-modal'),
    dossierThreadMeta: document.getElementById('dossier-thread-meta'),
    btnFlipPolaroid: document.getElementById('btn-flip-polaroid'),
    btnRedevelop: document.getElementById('btn-redevelop'),
    btnCloseDossier: document.getElementById('btn-close-dossier'),
    modalPolaroidFlip: document.getElementById('modal-polaroid-flip'),
    modalPolaroid: document.getElementById('modal-polaroid'),
    modalPhotoWell: document.getElementById('modal-photo-well'),
    modalImg: document.getElementById('modal-img'),
    modalDate: document.getElementById('modal-date'),
    dossierNickTitle: document.getElementById('dossier-nick-title'),
    modalNo: document.getElementById('modal-no'),
    modalId: document.getElementById('modal-id'),
    modalQuote: document.getElementById('modal-quote'),
    backArchetype: document.getElementById('back-archetype'),
    backRedflag: document.getElementById('back-redflag'),
    backHottakeText: document.getElementById('back-hottake-text'),
    btnVoteBased: document.getElementById('btn-vote-based'),
    htBasedCnt: document.getElementById('ht-based-cnt'),
    btnVoteHot: document.getElementById('btn-vote-hot'),
    htSpicyCnt: document.getElementById('ht-spicy-cnt'),
    backNotesList: document.getElementById('back-notes-list'),
    backNoteForm: document.getElementById('back-note-form'),
    backNoteInput: document.getElementById('back-note-input'),
    modalFollowersCnt: document.getElementById('modal-followers-cnt'),
    modalCompatBadge: document.getElementById('modal-compat-badge'),
    btnSubscribe: document.getElementById('btn-subscribe'),
    btnOpenDm: document.getElementById('btn-open-dm'),
    btnMakeDuet: document.getElementById('btn-make-duet'),
    btnSpark: document.getElementById('btn-spark'),
    modalSparks: document.getElementById('modal-sparks'),
    dossierFieldsContainer: document.getElementById('dossier-fields-container'),

    rouletteModal: document.getElementById('roulette-modal'),
    btnCloseRoulette: document.getElementById('btn-close-roulette'),
    rouletteCardSlot: document.getElementById('roulette-card-slot'),
    rouletteCompatPct: document.getElementById('roulette-compat-pct'),
    rouletteCompatBar: document.getElementById('roulette-compat-bar'),
    rouletteForecast: document.getElementById('roulette-forecast'),
    btnRouletteAgain: document.getElementById('btn-roulette-again'),
    btnRouletteOpen: document.getElementById('btn-roulette-open'),
  };

  // =========================================================================
  // 6. HELPERS & BOOTSTRAP SYNC
  // =========================================================================

  function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showToast(text) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    els.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function todayStamp() {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getFullYear()).slice(-2)}`;
  }

  function applyBootstrap(boot) {
    if (!boot) return;
    dbState.profiles = boot.profiles || [];
    dbState.follows = boot.follows || {};
    dbState.messages = boot.messages || {};
    dbState.duets = boot.duets || [];
    dbState.threads = boot.threads || [];
    dbState.capsules = boot.capsules || [];
    dbState.rooms = boot.rooms || [];
    dbState.portals = boot.portals || [];
    if (boot.mySparks) {
      Object.keys(localSparks).forEach((k) => delete localSparks[k]);
      Object.assign(localSparks, boot.mySparks);
    }
    if (boot.myVotes) {
      Object.keys(localVotes).forEach((k) => delete localVotes[k]);
      Object.assign(localVotes, boot.myVotes);
    }
    // If legacy session existed without a signed token, prompt clean re-login
    if (currentUserId && boot.hasSession === false) {
      setSessionUser(null);
    }
    if (roomsController) roomsController.sync();
    if (boot.dbEngine && els.dbEngineBadge) {
      els.dbEngineBadge.textContent = boot.dbEngine;
    }
    if (currentUserId && !dbState.profiles.some((p) => p.id === currentUserId)) {
      setSessionUser(null);
    }

    updateHeaderStats();
    if (currentView === 'board') renderBoard();
    else if (currentView === 'threads') window.GranFeatures.renderThreads(appBridge);
    else if (currentView === 'map') window.GranFeatures.renderConstellation(appBridge);
    else if (currentView === 'chats') renderChatsView();
    else updateLiveMatchHint();

    if (activeModalProfileId) {
      const p = dbState.profiles.find((x) => x.id === activeModalProfileId);
      if (p) {
        refreshDossierFollowButtons(p.id);
        renderBackSide(p);
        els.modalSparks.textContent = String(p.sparks || 0);
      }
    }
  }

  // =========================================================================
  // 7. NAVIGATION & AUTH
  // =========================================================================

  function switchView(target) {
    if (currentView === 'rooms' && target !== 'rooms' && roomsController) {
      roomsController.leave();
    }
    currentView = target;
    els.viewRegister.classList.toggle('hidden', target !== 'register');
    els.viewBoard.classList.toggle('hidden', target !== 'board');
    els.viewRooms.classList.toggle('hidden', target !== 'rooms');
    els.viewThreads.classList.toggle('hidden', target !== 'threads');
    els.viewMap.classList.toggle('hidden', target !== 'map');
    els.viewChats.classList.toggle('hidden', target !== 'chats');

    els.navButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === target);
    });

    if (target === 'board') renderBoard();
    else if (target === 'rooms' && roomsController) roomsController.enter();
    else if (target === 'threads') window.GranFeatures.renderThreads(appBridge);
    else if (target === 'map') setTimeout(() => window.GranFeatures.renderConstellation(appBridge), 30);
    else if (target === 'chats') renderChatsView();
    else {
      updateLivePreview();
      updateLiveMatchHint();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHeaderStats() {
    const me = getCurrentUser();
    const myFollowing = me ? getFollowingIds(me.id) : [];

    els.navCount.textContent = String(dbState.profiles.length);
    els.navThreadCount.textContent = String(dbState.threads.length);
    els.navChatCount.textContent = String(myFollowing.length);
    if (els.mNavCount) els.mNavCount.textContent = String(dbState.profiles.length);
    if (els.mNavChatCount) els.mNavChatCount.textContent = String(myFollowing.length);

    if (me) {
      els.authLoggedOut.classList.add('hidden');
      els.authLoggedIn.classList.remove('hidden');
      els.pillNick.textContent = `@${me.login || me.nick}`;
      els.pillIdTag.textContent = me.identity || 'человек';
    } else {
      els.authLoggedOut.classList.remove('hidden');
      els.authLoggedIn.classList.add('hidden');
    }
  }

  function openLoginModal() {
    els.loginError.classList.add('hidden');
    els.loginHandle.value = '';
    els.loginPassword.value = '';
    els.loginModal.classList.remove('hidden');
    setTimeout(() => els.loginHandle.focus(), 50);
  }

  function closeLoginModal() {
    els.loginModal.classList.add('hidden');
  }

  async function doLogin(rawLogin, rawPass) {
    try {
      const res = await window.GranAPI.login(rawLogin, rawPass);
      setSessionUser(res.profile.id);
      activeChatPeerId = null;
      applyBootstrap(res.bootstrap);
      closeLoginModal();
      playBlipSound(720);
      showToast(`✓ Добро пожаловать, ${res.profile.nick} (@${res.profile.login})!`);
      switchView('board');
    } catch (err) {
      els.loginError.textContent = `> ${err.message}`;
      els.loginError.classList.remove('hidden');
    }
  }

  els.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    doLogin(els.loginHandle.value, els.loginPassword.value);
  });

  document.querySelectorAll('.demo-login-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      els.loginHandle.value = btn.dataset.login;
      els.loginPassword.value = btn.dataset.pass;
      doLogin(btn.dataset.login, btn.dataset.pass);
    });
  });

  [els.btnOpenLogin, els.btnInlineLogin, els.btnHintLogin, els.btnChatLogin].forEach((b) =>
    b.addEventListener('click', openLoginModal)
  );
  els.btnCloseLogin.addEventListener('click', closeLoginModal);
  els.loginModal.addEventListener('click', (e) => { if (e.target === els.loginModal) closeLoginModal(); });

  els.btnLogout.addEventListener('click', async () => {
    const prev = getCurrentUser();
    await window.GranAPI.logout();
    setSessionUser(null);
    activeChatPeerId = null;
    updateHeaderStats();
    playBlipSound(380);
    showToast(prev ? `Сессия @${prev.login} завершена и отозвана` : 'Вы вышли из аккаунта');
    try { applyBootstrap(await window.GranAPI.getBootstrap()); } catch (_) {}
    switchView('register');
  });

  els.currentUserPill.addEventListener('click', () => {
    const me = getCurrentUser();
    if (me) openDossierModal(me.id);
  });

  // =========================================================================
  // 8. QUESTIONNAIRE + LIVE PREVIEW + PHOTOBOOTH HOOK
  // =========================================================================

  function renderPresetAvatars() {
    els.presetAvatars.innerHTML = '';
    ART_PRESETS.forEach((preset) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-option' + (preset.url === selectedPhotoUrl ? ' selected' : '');
      btn.innerHTML = `<img src="${preset.url}" alt="${escapeHtml(preset.label)}" /><span class="av-label">${escapeHtml(preset.label)}</span>`;
      btn.addEventListener('click', () => {
        selectedPhotoUrl = preset.url;
        els.presetAvatars.querySelectorAll('.avatar-option').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        updateLivePreview();
      });
      els.presetAvatars.appendChild(btn);
    });
  }

  function setFormMode(mode) {
    formMode = mode;
    els.modeButtons.forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    els.advancedFieldset.classList.toggle('hidden', mode !== 'advanced');
    els.previewModeBadge.textContent = mode === 'advanced' ? '[ADVANCED]' : '[DEFAULT]';
    updateLivePreview();
    updateLiveMatchHint();
  }

  function updateFormProgress() {
    const checks = [
      els.fNick.value.trim().length > 0 && els.fLogin.value.trim().length > 0 && els.fPassword.value.trim().length >= 4,
      els.fMusic.value.trim().length > 0 || els.fMovie.value.trim().length > 0 || els.fQuote.value.trim().length > 0,
      els.fRedFlag.value.trim().length > 0 || els.fHotTake.value.trim().length > 0,
      els.fPlatonic.value.trim().length > 0 || els.fRomantic.value.trim().length > 0,
    ];
    const pct = Math.max(15, Math.round((checks.filter(Boolean).length / checks.length) * 100));
    els.formFillPct.textContent = `${pct}%`;
    els.formFillBar.style.width = `${pct}%`;
    els.pSteps.forEach((st, i) => st.classList.toggle('active', checks[i] || i === 0));
  }

  function updateLivePreview() {
    const nick = els.fNick.value.trim() || 'аноним';
    const login = els.fLogin.value.trim().replace(/^@/, '') || 'login';
    const identity = (formMode === 'advanced' ? els.fIdentity.value.trim() : '') || 'человек';
    const quote = els.fQuote.value.trim() || 'жду проявки на доске...';
    const redFlag = els.fRedFlag.value.trim();

    els.previewImg.src = selectedPhotoUrl;
    els.previewPhotoWell.className = `polaroid-photo-well filter-${els.fFilter.value || 'vintage'}`;
    els.livePolaroid.className = `polaroid-card preview-polaroid energy-${selectedEnergy}`;
    els.previewEnergyBadge.textContent = (ENERGY_META[selectedEnergy] || ENERGY_META.chaos).badge;
    els.previewNick.textContent = nick;
    els.previewLoginTag.textContent = `@${login}`;
    els.previewId.textContent = `id: ${identity}`;
    els.previewQuote.textContent = `> ${quote}`;
    els.previewDate.textContent = todayStamp();

    if (redFlag) {
      els.previewRedflag.textContent = `⚑ ${redFlag}`;
      els.previewRedflag.classList.remove('hidden');
    } else {
      els.previewRedflag.classList.add('hidden');
    }

    els.liveArchetype.textContent = computeArchetype(selectedEnergy, els.fIrony.value, els.fWeirdness.value);
    updateFormProgress();
  }

  function updateLiveMatchHint() {
    const draft = {
      id: '__draft__',
      identity: (formMode === 'advanced' ? els.fIdentity.value.trim() : '') || 'человек',
      platonic: parseTerms(els.fPlatonic.value),
      romantic: parseTerms(els.fRomantic.value),
    };
    const matches = getMatchesForUser(draft);
    if (!matches.length) {
      els.liveMatchPreview.classList.add('hidden');
      return;
    }
    const names = matches.slice(0, 4).map((m) => `${m.profile.nick} (${m.profile.identity})`).join(', ');
    els.liveMatchPreview.innerHTML = `★ Прямо сейчас в БД найдено совпадений: <strong>${matches.length}</strong> — ${escapeHtml(names)}`;
    els.liveMatchPreview.classList.remove('hidden');
  }

  els.energyCards.forEach((card) => {
    card.addEventListener('click', () => {
      selectedEnergy = card.dataset.energy;
      els.energyCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      playBlipSound(520);
      updateLivePreview();
    });
  });

  els.fPhotoFile.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        selectedPhotoUrl = reader.result;
        els.presetAvatars.querySelectorAll('.avatar-option').forEach((b) => b.classList.remove('selected'));
        updateLivePreview();
      }
    };
    reader.readAsDataURL(file);
  });

  document.querySelectorAll('.quick-chips').forEach((group) => {
    const input = document.getElementById(group.dataset.target);
    const append = group.dataset.append === 'true';
    if (!input) return;
    group.querySelectorAll('.chip-btn').forEach((chip) => {
      chip.addEventListener('click', () => {
        const val = chip.textContent.trim();
        if (append && input.value.trim()) {
          const ex = parseTerms(input.value);
          if (!ex.some((t) => normalizeRu(t) === normalizeRu(val))) input.value = ex.concat(val).join(', ');
        } else {
          input.value = val;
        }
        updateLivePreview();
        updateLiveMatchHint();
      });
    });
  });

  els.fIrony.addEventListener('input', () => { els.valIrony.textContent = `${els.fIrony.value}%`; updateLivePreview(); });
  els.fWeirdness.addEventListener('input', () => { els.valWeirdness.textContent = `${els.fWeirdness.value}%`; updateLivePreview(); });

  [els.fNick, els.fLogin, els.fPassword, els.fIdentity, els.fQuote, els.fFilter, els.fMusic, els.fMovie, els.fRedFlag, els.fHotTake, els.fPlatonic, els.fRomantic].forEach((el) => {
    el.addEventListener('input', () => { updateLivePreview(); updateLiveMatchHint(); });
    el.addEventListener('change', updateLivePreview);
  });

  els.modeButtons.forEach((btn) => btn.addEventListener('click', () => setFormMode(btn.dataset.mode)));

  els.form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nick = els.fNick.value.trim();
    const login = els.fLogin.value.trim().replace(/^@/, '').toLowerCase();
    const password = els.fPassword.value.trim();

    if (!nick || !login || password.length < 4) {
      els.formError.textContent = '> Заполни ник, @логин и пароль (минимум 4 символа) в блоке 01.';
      els.formError.classList.remove('hidden');
      return;
    }
    els.formError.classList.add('hidden');

    const isAdv = formMode === 'advanced';
    try {
      const res = await window.GranAPI.register({
        nick,
        login,
        password,
        mode: formMode,
        age: els.fAge.value.trim() || 'не указан',
        city: els.fCity.value.trim() || 'где-то в сети',
        photo: selectedPhotoUrl,
        filter: els.fFilter.value || 'vintage',
        energy: selectedEnergy,
        redFlag: els.fRedFlag.value.trim() || 'скрываю ред-флаги под слоем иронии',
        hotTake: els.fHotTake.value.trim() || 'у каждого должна быть своя уютная коробка',
        irony: Number(els.fIrony.value),
        weirdness: isAdv ? Number(els.fWeirdness.value) : 40,
        music: els.fMusic.value.trim() || 'секретный плейлист',
        movie: els.fMovie.value.trim() || 'ещё не выбран',
        hobby: els.fHobby.value.trim() || 'наблюдать за миром',
        comfort: els.fComfort.value.trim() || 'чай и тишина',
        quote: els.fQuote.value.trim() || 'только что проявился на ГРАНИ',
        identity: (isAdv ? els.fIdentity.value.trim() : '') || 'человек',
        soul3am: isAdv ? els.f3am.value.trim() : '',
        soundChar: isAdv ? els.fSound.value.trim() : '',
        winxpFile: isAdv ? els.fWinxp.value.trim() : '',
        superpower: isAdv ? els.fPower.value.trim() : '',
        apocalypse: isAdv ? els.fApocalypse.value.trim() : '',
        platonic: parseTerms(els.fPlatonic.value),
        romantic: parseTerms(els.fRomantic.value),
      });

      setSessionUser(res.profile.id);
      applyBootstrap(res.bootstrap);
      openDevelopingModal(res.profile, true);
    } catch (err) {
      els.formError.textContent = `> ${err.message}`;
      els.formError.classList.remove('hidden');
    }
  });

  // =========================================================================
  // 9. POLAROID DEVELOPING WINDOW (Used for New Profiles AND Time Capsules!)
  // =========================================================================

  function triggerCameraFlash() {
    els.cameraFlash.classList.add('flash-on');
    setTimeout(() => els.cameraFlash.classList.remove('flash-on'), 90);
  }

  function applyDevelopVisual(p) {
    const clamped = Math.max(0, Math.min(1, p));
    const pct = Math.round(clamped * 100);
    els.developPercent.textContent = `${pct}%`;
    els.devProgressFill.style.width = `${pct}%`;
    els.devFog.style.opacity = String(Math.pow(1 - clamped, 1.45).toFixed(3));
    els.devImg.style.filter = `blur(${((1 - clamped) * 9).toFixed(2)}px) brightness(${(0.18 + 0.84 * Math.pow(clamped, 0.85)).toFixed(3)}) contrast(${(0.45 + 0.6 * clamped).toFixed(3)}) saturate(${(0.15 + 0.85 * clamped).toFixed(3)}) sepia(${((1 - clamped) * 0.65).toFixed(3)})`;
    const op = String(Math.max(0.08, Math.min(1, (clamped - 0.12) / 0.72)).toFixed(3));
    els.devChin.style.opacity = op;
    els.devSummaryFields.style.opacity = op;

    if (clamped < 0.35) els.devStatusText.textContent = 'Кадр вышел — проявляется силуэт...';
    else if (clamped < 0.85) els.devStatusText.textContent = 'Химическая проявка фото и текста...';
    else if (clamped < 1) els.devStatusText.textContent = 'Почти готово...';
    else els.devStatusText.textContent = 'Снимок полностью проявился!';
  }

  function startDevelopAnimation() {
    if (devTimer) clearInterval(devTimer);
    devProgress = 0;
    els.devPolaroid.classList.remove('ejecting', 'shaking');
    void els.devPolaroid.offsetWidth;
    els.devPolaroid.classList.add('ejecting');
    applyDevelopVisual(0);
    els.developModal.classList.remove('hidden');
    triggerCameraFlash();
    playPolaroidSound();

    devTimer = setInterval(() => {
      devProgress = Math.min(1, devProgress + 60 / 3800);
      applyDevelopVisual(devProgress);
      if (devProgress >= 1) {
        clearInterval(devTimer);
        devTimer = null;
      }
    }, 60);
  }

  function openDevelopingModal(profile, isNew) {
    els.developTitle.textContent = 'POLAROID SX-70 // ПРОЯВКА КАДРА';
    els.devImg.src = profile.photo;
    els.devPolaroid.className = `polaroid-card developing-card energy-${profile.energy || 'chaos'}`;
    els.devPhotoWell.className = `polaroid-photo-well filter-${profile.filter || 'vintage'}`;
    els.devDate.textContent = profile.dateStamp;
    els.devNick.textContent = profile.nick;
    els.devNo.textContent = `No.${String(profile.postNo).padStart(4, '0')}`;
    els.devId.textContent = `id: ${profile.identity || 'человек'}`;
    els.devQuote.textContent = `> ${profile.quote}`;

    const arch = computeArchetype(profile.energy, profile.irony, profile.weirdness);
    const rows = [
      { k: 'Сохранено в Supabase Cloud ⚡', v: `@${profile.login} • ${arch}` },
      { k: 'Самоидентификация', v: profile.identity || 'человек' },
      { k: 'Ред-флаг', v: `⚑ ${profile.redFlag}` },
    ];
    els.devSummaryFields.innerHTML = rows
      .map((r) => `<div class="dev-field-row"><span class="k">${escapeHtml(r.k)}</span><span class="v">${escapeHtml(r.v)}</span></div>`)
      .join('');

    const matches = isNew ? getMatchesForUser(profile) : [];
    if (matches.length) {
      const top = matches.slice(0, 3).map((m) => `<strong>${escapeHtml(m.profile.nick)}</strong> (${escapeHtml(m.profile.identity)})`).join(', ');
      els.devMatchAlert.innerHTML = `★ Найдено совпадений: <strong>${matches.length}</strong> — ${top}.`;
      els.devMatchAlert.classList.remove('hidden');
    } else {
      els.devMatchAlert.classList.add('hidden');
    }
    els.btnPinToBoard.textContent = isNew ? 'Прикрепить на доску →' : 'Закрыть →';
    startDevelopAnimation();
  }

  function openCapsulePolaroid(capsule) {
    els.developTitle.textContent = '⏳ КАПСУЛА ВРЕМЕНИ // ВСКРЫТИЕ ПЕЧАТИ';
    els.devImg.src = capsule.photo || 'assets/logo.jpg';
    els.devPolaroid.className = 'polaroid-card developing-card energy-cozy';
    els.devPhotoWell.className = `polaroid-photo-well filter-${capsule.filter || 'vintage'}`;
    els.devDate.textContent = todayStamp();
    els.devNick.textContent = capsule.title;
    els.devNo.textContent = 'CAPSULE';
    els.devId.textContent = `от: ${capsule.authorNick} → ${capsule.targetNick}`;
    els.devQuote.textContent = capsule.message;

    els.devSummaryFields.innerHTML = `
      <div class="dev-field-row"><span class="k">Запечатано</span><span class="v">${escapeHtml(capsule.createdLabel)}</span></div>
      <div class="dev-field-row"><span class="k">Тайное послание</span><span class="v">${escapeHtml(capsule.message)}</span></div>
    `;
    els.devMatchAlert.classList.add('hidden');
    els.btnPinToBoard.textContent = 'Вернуться на доску →';
    startDevelopAnimation();
  }

  els.btnShakePolaroid.addEventListener('click', () => {
    els.devPolaroid.classList.remove('shaking');
    void els.devPolaroid.offsetWidth;
    els.devPolaroid.classList.add('shaking');
    devProgress = Math.min(1, devProgress + 0.25);
    applyDevelopVisual(devProgress);
  });

  els.btnReplaySound.addEventListener('click', () => { triggerCameraFlash(); playPolaroidSound(); });

  els.btnPinToBoard.addEventListener('click', () => {
    if (devTimer) { clearInterval(devTimer); devTimer = null; }
    els.developModal.classList.add('hidden');
    switchView('board');
  });

  // =========================================================================
  // 10. BOARD, FOLLOWS, DOSSIER + 3D FLIP, DMs & ROULETTE
  // =========================================================================

  async function toggleFollow(targetId) {
    const me = getCurrentUser();
    if (!me) {
      showToast('Сначала войди или создай анкету, чтобы подписываться!');
      openLoginModal();
      return;
    }
    if (me.id === targetId) return;
    try {
      const res = await window.GranAPI.toggleFollow(me.id, targetId);
      applyBootstrap(res.bootstrap);
      playBlipSound(res.following ? 640 : 410);
      const t = dbState.profiles.find((p) => p.id === targetId);
      showToast(res.following ? `✓ Вы подписались на ${t?.nick || ''} — открыт чат в [ /чаты/ ]` : `Вы отписались от ${t?.nick || ''}`);
    } catch (err) {
      showToast('Ошибка подписки: ' + err.message);
    }
  }

  function createPolaroidElement(profile, matchInfo, isSelf) {
    const me = getCurrentUser();
    const followed = me ? isFollowing(me.id, profile.id) : false;
    const compat = me && !isSelf ? computeCompatibility(me, profile) : null;

    const card = document.createElement('article');
    card.className = `polaroid-card board-polaroid energy-${profile.energy || 'chaos'}`;
    if (matchInfo && matchInfo.matched) card.classList.add('is-match');
    if (isSelf) card.classList.add('is-self');
    card.style.setProperty('--tilt', `${profile.tilt || 0}deg`);
    card.tabIndex = 0;

    let matchBadgeHtml = '';
    if (matchInfo && matchInfo.matched) {
      const label = matchInfo.type === 'mutual'
        ? `⚡ ВЗАИМНО: ${matchInfo.primaryTag}`
        : matchInfo.type === 'romantic'
        ? `♥ РОМАНТ.: ${matchInfo.primaryTag}`
        : `✦ ПЛАТОН.: ${matchInfo.primaryTag}`;
      matchBadgeHtml = `<span class="match-sticker ${matchInfo.type}">${escapeHtml(label)}</span>`;
    } else if (isSelf) {
      matchBadgeHtml = `<span class="match-sticker platonic">★ ЭТО ТЫ</span>`;
    } else if (compat !== null) {
      matchBadgeHtml = `<span class="mode-sticker">${compat}%</span>`;
    }

    const modeBadge = profile.mode === 'advanced'
      ? '<span class="mode-sticker adv">ADV</span>'
      : '<span class="mode-sticker">DEF</span>';

    const subChip = !isSelf
      ? `<button type="button" class="quick-sub-chip ${followed ? 'subscribed' : ''}">${followed ? '✓ Подписка' : '+ Подписаться'}</button>`
      : `<span>@${escapeHtml(profile.login || 'me')}</span>`;

    card.innerHTML = `
      <div class="polaroid-tape ${profile.tape || ''}"></div>
      <div class="polaroid-photo-well filter-${escapeHtml(profile.filter || 'vintage')}">
        <div class="polaroid-stickers">${modeBadge}${matchBadgeHtml}</div>
        <img src="${profile.photo}" alt="${escapeHtml(profile.nick)}" loading="lazy" />
        <div class="polaroid-gloss"></div>
        <span class="photo-date-stamp">${escapeHtml(profile.dateStamp)}</span>
      </div>
      <div class="polaroid-chin">
        <div class="polaroid-hand-row">
          <span class="polaroid-nick">${escapeHtml(profile.nick)}</span>
          <span class="polaroid-no">No.${String(profile.postNo).padStart(4, '0')}</span>
        </div>
        <div class="polaroid-id-line">id: ${escapeHtml(profile.identity || 'человек')}</div>
        <div class="polaroid-quote-line">&gt; ${escapeHtml(profile.quote)}</div>
        <div class="polaroid-footer-tags">${subChip}<span>✦ ${profile.sparks || 0}</span></div>
      </div>
    `;

    const subBtn = card.querySelector('.quick-sub-chip');
    if (subBtn) subBtn.addEventListener('click', (ev) => { ev.stopPropagation(); toggleFollow(profile.id); });
    card.addEventListener('click', () => openDossierModal(profile.id));
    return card;
  }

  function renderBoard() {
    const me = getCurrentUser();
    const myMatches = me ? getMatchesForUser(me) : [];
    const matchMap = new Map(myMatches.map((m) => [m.profile.id, m.match]));
    const myFollowing = me ? getFollowingIds(me.id) : [];

    els.statTotal.textContent = String(dbState.profiles.length);
    els.statFollowing.textContent = String(myFollowing.length);
    els.statMatches.textContent = String(myMatches.length);
    updateHeaderStats();

    window.GranFeatures.renderDuets(appBridge);
    window.GranFeatures.renderCapsules(appBridge);

    if (me && myMatches.length > 0 && activeFilter !== 'matches') {
      const feelingsList = [...parseTerms(me.romantic), ...parseTerms(me.platonic)];
      els.matchesHeading.textContent = `Найдено ${myMatches.length} по твоим симпатиям (${feelingsList.slice(0, 4).join(', ')})`;
      els.matchesStrip.innerHTML = '';
      myMatches.forEach(({ profile, match }) => els.matchesStrip.appendChild(createPolaroidElement(profile, match, false)));
      els.matchesBanner.classList.remove('hidden');
      els.noProfileHint.classList.add('hidden');
    } else {
      els.matchesBanner.classList.add('hidden');
      els.noProfileHint.classList.toggle('hidden', Boolean(me));
    }

    const q = normalizeRu(searchQuery);
    const filtered = dbState.profiles.filter((p) => {
      if (activeFilter === 'advanced' && p.mode !== 'advanced') return false;
      if (activeFilter === 'default' && p.mode !== 'default') return false;
      if (activeFilter === 'matches' && !matchMap.has(p.id)) return false;
      if (activeFilter === 'following' && !myFollowing.includes(p.id)) return false;
      if (q) {
        const hay = normalizeRu([p.nick, p.login, p.identity, p.music, p.movie, p.quote, p.redFlag, p.hotTake].join(' '));
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    els.polaroidGrid.innerHTML = '';
    els.emptyBoardState.classList.toggle('hidden', filtered.length > 0);
    filtered.forEach((p) => {
      els.polaroidGrid.appendChild(createPolaroidElement(p, matchMap.get(p.id), Boolean(me && p.id === me.id)));
    });
  }

  function refreshDossierFollowButtons(profileId) {
    const me = getCurrentUser();
    const isSelf = Boolean(me && me.id === profileId);
    const followed = me ? isFollowing(me.id, profileId) : false;

    els.modalFollowersCnt.textContent = String(countFollowers(profileId));
    els.btnSubscribe.classList.toggle('hidden', isSelf);
    els.btnOpenDm.classList.toggle('hidden', isSelf || !followed);
    els.btnMakeDuet.classList.toggle('hidden', isSelf);

    if (!isSelf) {
      els.btnSubscribe.textContent = followed ? '✓ Вы подписаны' : '+ Подписаться';
      els.btnSubscribe.classList.toggle('subscribed', followed);
    }
  }

  function renderBackSide(p) {
    els.backArchetype.textContent = `АРХЕТИП: ${computeArchetype(p.energy, p.irony, p.weirdness)}`;
    els.backRedflag.textContent = `⚑ RED FLAG: ${p.redFlag || 'не указан'}`;
    els.backHottakeText.textContent = `«${p.hotTake || 'тишина — лучшая музыка'}»`;

    const v = p.hotVotes || { based: 0, spicy: 0 };
    els.htBasedCnt.textContent = String(v.based || 0);
    els.htSpicyCnt.textContent = String(v.spicy || 0);
    els.btnVoteBased.classList.toggle('voted', localVotes[p.id] === 'based');
    els.btnVoteHot.classList.toggle('voted', localVotes[p.id] === 'spicy');

    const notes = p.notes || [];
    els.backNotesList.innerHTML = notes.length
      ? notes.map((n) => `<div class="back-note-item">${escapeHtml(n.text)}<small>— ${escapeHtml(n.author)}</small></div>`).join('')
      : '<div class="qa-q">Пока пусто — оставь первую заметку!</div>';
  }

  function openDossierModal(profileId) {
    const p = dbState.profiles.find((i) => i.id === profileId);
    if (!p) return;
    activeModalProfileId = p.id;
    els.modalPolaroidFlip.classList.remove('is-flipped');
    els.btnFlipPolaroid.textContent = '↻ Перевернуть (3D)';

    const me = getCurrentUser();
    const matchInfo = me ? computeMatch(me, p) : { matched: false };
    const compat = me && me.id !== p.id ? computeCompatibility(me, p) : null;
    const eMeta = ENERGY_META[p.energy] || ENERGY_META.chaos;
    const arch = computeArchetype(p.energy, p.irony, p.weirdness);

    els.dossierThreadMeta.textContent = `>>No.${String(p.postNo).padStart(4, '0')} • @${p.login} • ${p.createdAt}`;
    els.modalPolaroid.className = `polaroid-card modal-polaroid energy-${p.energy || 'chaos'}`;
    els.modalImg.src = p.photo;
    els.modalPhotoWell.className = `polaroid-photo-well filter-${p.filter || 'vintage'}`;
    els.modalDate.textContent = p.dateStamp;
    els.dossierNickTitle.textContent = p.nick;
    els.modalNo.textContent = `No.${String(p.postNo).padStart(4, '0')}`;
    els.modalId.textContent = `id: ${p.identity || 'человек'}`;
    els.modalQuote.textContent = `> ${p.quote}`;
    els.modalSparks.textContent = String(p.sparks || 0);
    els.btnSpark.classList.toggle('sparked', Boolean(localSparks[p.id]));
    els.modalCompatBadge.textContent = compat !== null ? `Совместимость: ${compat}%` : 'Твой профиль';

    refreshDossierFollowButtons(p.id);
    renderBackSide(p);

    let html = matchInfo.matched
      ? `<div class="dossier-match-callout">★ <strong>Рекомендация:</strong> ${matchInfo.reasons.map(escapeHtml).join(' • ')}</div>`
      : '';

    html += `
      <div class="dossier-section-title">01 // Основное досье &amp; Энергия</div>
      <div class="dossier-qa-grid">
        <div class="qa-box"><div class="qa-q">Энергия / Архетип</div><div class="qa-a">${eMeta.badge} ${escapeHtml(arch)}</div></div>
        <div class="qa-box"><div class="qa-q">Возраст / Локация</div><div class="qa-a">${escapeHtml(p.age)} • ${escapeHtml(p.city)}</div></div>
        <div class="qa-box"><div class="qa-q">Музыка</div><div class="qa-a">${escapeHtml(p.music)}</div></div>
        <div class="qa-box"><div class="qa-q">Фильм / сериал</div><div class="qa-a">${escapeHtml(p.movie)}</div></div>
        <div class="qa-box full redflag-box"><div class="qa-q">⚑ Ред-флаг (ирония: ${p.irony ?? 55}%)</div><div class="qa-a">${escapeHtml(p.redFlag || 'не указан')}</div></div>
        <div class="qa-box full"><div class="qa-q">🔥 Hot Take (переверни полароид для голосования!)</div><div class="qa-a">«${escapeHtml(p.hotTake || '—')}»</div></div>
      </div>
    `;

    if (p.mode === 'advanced') {
      html += `
        <div class="dossier-section-title">02 // Расширенная анкета [ADVANCED]</div>
        <div class="dossier-qa-grid">
          <div class="qa-box full"><div class="qa-q">Самоидентификация</div><div class="qa-a"><strong>${escapeHtml(p.identity)}</strong> (странность: ${p.weirdness ?? 50}%)</div></div>
          ${p.soul3am ? `<div class="qa-box"><div class="qa-q">В 03:17 ночи</div><div class="qa-a">${escapeHtml(p.soul3am)}</div></div>` : ''}
          ${p.soundChar ? `<div class="qa-box"><div class="qa-q">Звук характера</div><div class="qa-a">${escapeHtml(p.soundChar)}</div></div>` : ''}
          ${p.winxpFile ? `<div class="qa-box"><div class="qa-q">Файл на Windows XP</div><div class="qa-a" style="font-family:var(--font-mono)">${escapeHtml(p.winxpFile)}</div></div>` : ''}
          ${p.superpower ? `<div class="qa-box"><div class="qa-q">Суперсила</div><div class="qa-a">${escapeHtml(p.superpower)}</div></div>` : ''}
        </div>
      `;
    }

    const plat = parseTerms(p.platonic);
    const rom = parseTerms(p.romantic);
    html += `
      <div class="dossier-section-title">03 // Симпатии</div>
      <div class="qa-box full">
        <div class="feelings-tag-row">
          ${plat.map((t) => `<span class="feeling-chip platonic">✦ платон.: ${escapeHtml(t)}</span>`).join('')}
          ${rom.map((t) => `<span class="feeling-chip romantic">♥ романт.: ${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>
    `;

    els.dossierFieldsContainer.innerHTML = html;
    els.dossierModal.classList.remove('hidden');
  }

  function closeDossierModal() {
    els.dossierModal.classList.add('hidden');
    activeModalProfileId = null;
  }

  els.btnFlipPolaroid.addEventListener('click', () => {
    const f = els.modalPolaroidFlip.classList.toggle('is-flipped');
    els.btnFlipPolaroid.textContent = f ? '↻ К фото (лицевая)' : '↻ Перевернуть (3D)';
    playBlipSound(f ? 620 : 480);
  });

  async function voteHot(kind) {
    if (!activeModalProfileId || localVotes[activeModalProfileId] === kind) return;
    if (!getCurrentUser()) { showToast('Войди в аккаунт, чтобы голосовать!'); openLoginModal(); return; }
    try {
      const res = await window.GranAPI.voteHotTake(activeModalProfileId, kind);
      applyBootstrap(res.bootstrap);
      playBlipSound(kind === 'based' ? 680 : 500);
    } catch (err) {
      showToast(err.message || 'Ошибка голосования');
    }
  }

  els.btnVoteBased.addEventListener('click', () => voteHot('based'));
  els.btnVoteHot.addEventListener('click', () => voteHot('spicy'));

  els.backNoteForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const txt = els.backNoteInput.value.trim();
    if (!txt || !activeModalProfileId) return;
    const me = getCurrentUser();
    if (!me) { showToast('Войди в аккаунт, чтобы оставлять заметки!'); openLoginModal(); return; }
    try {
      const res = await window.GranAPI.addNote(activeModalProfileId, me.nick, txt);
      els.backNoteInput.value = '';
      applyBootstrap(res.bootstrap);
      playBlipSound(700);
      showToast('✎ Заметка сохранена в БД!');
    } catch (err) {
      showToast(err.message || 'Ошибка сохранения заметки');
    }
  });

  els.btnSubscribe.addEventListener('click', () => { if (activeModalProfileId) toggleFollow(activeModalProfileId); });
  els.btnOpenDm.addEventListener('click', () => {
    const id = activeModalProfileId;
    if (!id) return;
    closeDossierModal();
    activeChatPeerId = id;
    if (els.chatsShell) els.chatsShell.classList.add('mobile-chat-open');
    switchView('chats');
  });
  els.btnCloseDossier.addEventListener('click', closeDossierModal);
  els.dossierModal.addEventListener('click', (e) => { if (e.target === els.dossierModal) closeDossierModal(); });

  els.btnSpark.addEventListener('click', async () => {
    if (!activeModalProfileId) return;
    if (!getCurrentUser()) { showToast('Войди в аккаунт, чтобы ставить искры!'); openLoginModal(); return; }
    try {
      const res = await window.GranAPI.toggleSpark(activeModalProfileId);
      els.btnSpark.classList.toggle('sparked', res.added);
      applyBootstrap(res.bootstrap);
      playBlipSound(740);
    } catch (err) {
      showToast(err.message || 'Ошибка');
    }
  });

  els.btnRedevelop.addEventListener('click', () => {
    const p = dbState.profiles.find((i) => i.id === activeModalProfileId);
    if (!p) return;
    closeDossierModal();
    openDevelopingModal(p, false);
  });

  // =========================================================================
  // 11. DIRECT MESSAGES (With Mini-Polaroid + Time Capsule in DM!)
  // =========================================================================

  function renderChatsView() {
    const me = getCurrentUser();
    els.chatThreadsList.innerHTML = '';

    if (!me) {
      els.chatsFollowingBadge.textContent = 'гость';
      els.chatsAuthGate.classList.remove('hidden');
      els.chatsNoSubs.classList.add('hidden');
      els.chatPlaceholder.classList.remove('hidden');
      els.chatActiveWindow.classList.add('hidden');
      return;
    }

    els.chatsAuthGate.classList.add('hidden');
    const followingIds = getFollowingIds(me.id);
    const peerSet = new Set(followingIds);
    for (const key of Object.keys(dbState.messages)) {
      const parts = key.split('__');
      if (parts.includes(me.id) && (dbState.messages[key] || []).length > 0) {
        peerSet.add(parts[0] === me.id ? parts[1] : parts[0]);
      }
    }

    const peers = Array.from(peerSet).map((id) => dbState.profiles.find((p) => p.id === id)).filter(Boolean);
    els.chatsFollowingBadge.textContent = `${followingIds.length} подп.`;

    if (!peers.length) {
      els.chatsNoSubs.classList.remove('hidden');
      els.chatPlaceholder.classList.remove('hidden');
      els.chatActiveWindow.classList.add('hidden');
      return;
    }

    els.chatsNoSubs.classList.add('hidden');
    if (!activeChatPeerId || !peers.some((p) => p.id === activeChatPeerId)) activeChatPeerId = peers[0].id;

    peers.forEach((peer) => {
      const msgs = getThreadMessages(me.id, peer.id);
      const last = msgs[msgs.length - 1];
      const mutual = isFollowing(me.id, peer.id) && isFollowing(peer.id, me.id);
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'thread-item' + (peer.id === activeChatPeerId ? ' active' : '');
      const preview = !last
        ? 'Напиши первое сообщение...'
        : last.type === 'polaroid'
        ? '📷 [Полароид]'
        : last.type === 'capsule'
        ? '⏳ [Капсула времени]'
        : last.type === 'room_invite'
        ? '🔑 [Приглашение в комнату]'
        : last.text;
      item.innerHTML = `
        <img src="${peer.photo}" alt="" class="thread-avatar" />
        <div class="thread-body">
          <div class="thread-top">
            <span class="thread-nick">${escapeHtml(peer.nick)}</span>
            <span class="thread-rel ${mutual ? 'mutual' : ''}">${mutual ? 'взаимно' : 'подписка'}</span>
          </div>
          <div class="thread-preview">${escapeHtml(preview)}</div>
        </div>
      `;
      item.addEventListener('click', () => {
        activeChatPeerId = peer.id;
        if (els.chatsShell) els.chatsShell.classList.add('mobile-chat-open');
        renderChatsView();
      });
      els.chatThreadsList.appendChild(item);
    });

    const peer = peers.find((p) => p.id === activeChatPeerId);
    if (!peer) return;
    els.chatPlaceholder.classList.add('hidden');
    els.chatActiveWindow.classList.remove('hidden');

    const mutual = isFollowing(me.id, peer.id) && isFollowing(peer.id, me.id);
    els.chatPeerAvatar.src = peer.photo;
    els.chatPeerNick.textContent = peer.nick;
    els.chatPeerHandle.textContent = `@${peer.login}`;
    els.chatPeerBadge.textContent = mutual ? '⚡ взаимная подписка' : '✓ вы подписаны';
    els.chatPeerMeta.textContent = `id: ${peer.identity} • совместимость ${computeCompatibility(me, peer)}%`;

    const msgs = getThreadMessages(me.id, peer.id);
    els.chatMessagesBox.innerHTML = '';
    const nowMs = Date.now();
    msgs.forEach((m) => {
      const row = document.createElement('div');
      row.className = `msg-row ${m.from === me.id ? 'mine' : 'theirs'}`;
      if (m.type === 'polaroid') {
        row.innerHTML = `<div class="msg-polaroid-mini"><img src="${m.photo}" alt="" /><span>${escapeHtml(m.nick)}</span></div><span class="msg-time">${escapeHtml(m.time)}</span>`;
      } else if (m.type === 'capsule') {
        const locked = m.unlockAt && m.unlockAt > nowMs;
        row.innerHTML = `
          <div class="dm-capsule-card">
            <strong>${locked ? '🔒 Запечатанная капсула' : '🔓 Капсула открылась!'}</strong>
            <span>${locked ? `Откроется через ${Math.ceil((m.unlockAt - nowMs) / 1000)} сек...` : escapeHtml(m.text)}</span>
          </div>
          <span class="msg-time">${escapeHtml(m.time)}</span>
        `;
      } else if (m.type === 'room_invite') {
        row.innerHTML = `
          <div class="dm-invite-card">
            <strong>🔑 Приглашение в комнату</strong>
            <span>«${escapeHtml(m.text)}»</span>
            <button type="button" class="retro-action-btn small" data-join-room="${escapeHtml(m.nick)}">Войти в комнату →</button>
          </div>
          <span class="msg-time">${escapeHtml(m.time)}</span>
        `;
        const joinBtn = row.querySelector('[data-join-room]');
        if (joinBtn) {
          joinBtn.addEventListener('click', () => {
            const rid = joinBtn.dataset.joinRoom;
            switchView('rooms');
            if (roomsController && rid) roomsController.openRoomById(rid);
          });
        }
      } else {
        const isGt = String(m.text || '').trim().startsWith('>');
        row.innerHTML = `<div class="msg-bubble ${isGt ? 'greentext' : ''}">${escapeHtml(m.text)}</div><span class="msg-time">${escapeHtml(m.time)}</span>`;
      }
      els.chatMessagesBox.appendChild(row);
    });
    els.chatMessagesBox.scrollTop = els.chatMessagesBox.scrollHeight;
  }

  async function sendChatMessage(payload) {
    const me = getCurrentUser();
    const peer = dbState.profiles.find((p) => p.id === activeChatPeerId);
    if (!me || !peer) return;

    try {
      const res = await window.GranAPI.sendMessage({ fromId: me.id, toId: peer.id, ...payload });
      applyBootstrap(res.bootstrap);
      playBlipSound(660);

      if (payload.type === 'capsule' && payload.unlockAt) {
        const waitMs = Math.max(1000, payload.unlockAt - Date.now() + 200);
        setTimeout(() => { if (currentView === 'chats') renderChatsView(); }, waitMs);
      }

      if (peer.id.startsWith('seed-') && Array.isArray(peer.botReplies) && peer.botReplies.length > 0) {
        els.chatTypingLabel.textContent = `${peer.nick} печатает...`;
        els.chatTypingRow.classList.remove('hidden');
        const peerIdSnap = peer.id;
        setTimeout(async () => {
          els.chatTypingRow.classList.add('hidden');
          try {
            const botRes = await window.GranAPI.triggerBotReply(peerIdSnap);
            applyBootstrap(botRes.bootstrap);
            playBlipSound(820);
          } catch (_) {}
        }, 900);
      }
    } catch (err) {
      showToast('Ошибка отправки: ' + err.message);
    }
  }

  els.chatComposer.addEventListener('submit', (e) => {
    e.preventDefault();
    const txt = els.chatInput.value.trim();
    if (!txt) return;
    els.chatInput.value = '';
    sendChatMessage({ type: 'text', text: txt });
  });

  els.btnSendGreentext.addEventListener('click', () => {
    if (!els.chatInput.value.startsWith('> ')) els.chatInput.value = '> ' + els.chatInput.value;
    els.chatInput.focus();
  });

  els.btnSendPolaroidCard.addEventListener('click', () => {
    const me = getCurrentUser();
    if (me) sendChatMessage({ type: 'polaroid', photo: me.photo, nick: `${me.nick} (${me.identity})`, text: '📷 Полароид' });
  });

  els.btnSendDmCapsule.addEventListener('click', () => {
    const txt = els.chatInput.value.trim() || 'Секретное послание из капсулы времени — ты классный(ая)! ✨';
    els.chatInput.value = '';
    sendChatMessage({ type: 'capsule', text: txt, unlockAt: Date.now() + 12000 });
    showToast('⏳ Капсула отправлена в чат — раскроется через 12 сек!');
  });

  els.btnChatOpenDossier.addEventListener('click', () => { if (activeChatPeerId) openDossierModal(activeChatPeerId); });
  if (els.btnChatMobileBack) {
    els.btnChatMobileBack.addEventListener('click', () => {
      if (els.chatsShell) els.chatsShell.classList.remove('mobile-chat-open');
    });
  }

  // Roulette
  function spinRoulette() {
    const me = getCurrentUser();
    const cands = dbState.profiles.filter((p) => !me || p.id !== me.id);
    if (!cands.length) return;
    const pick = cands[Math.floor(Math.random() * cands.length)];
    rouletteProfileId = pick.id;
    const compat = computeCompatibility(me, pick);
    els.rouletteCardSlot.innerHTML = '';
    const card = createPolaroidElement(pick, me ? computeMatch(me, pick) : null, false);
    card.style.setProperty('--tilt', '-1.2deg');
    els.rouletteCardSlot.appendChild(card);
    els.rouletteCompatPct.textContent = `${compat}%`;
    els.rouletteCompatBar.style.width = `${compat}%`;
    els.rouletteForecast.textContent = generateDialogForecast(me, pick, compat);
    els.rouletteModal.classList.remove('hidden');
    playBlipSound(700);
  }

  els.btnRoulette.addEventListener('click', spinRoulette);
  els.btnRouletteAgain.addEventListener('click', spinRoulette);
  els.btnCloseRoulette.addEventListener('click', () => els.rouletteModal.classList.add('hidden'));
  els.rouletteModal.addEventListener('click', (e) => { if (e.target === els.rouletteModal) els.rouletteModal.classList.add('hidden'); });
  els.btnRouletteOpen.addEventListener('click', () => {
    const id = rouletteProfileId;
    els.rouletteModal.classList.add('hidden');
    if (id) openDossierModal(id);
  });

  // =========================================================================
  // 12. FEATURE BRIDGE & BOOTSTRAP
  // =========================================================================

  const appBridge = {
    getState: () => dbState,
    getCurrentUser,
    applyBootstrap,
    computeMatch,
    computeCompatibility,
    openDossier: openDossierModal,
    openLoginModal,
    openCapsulePolaroid,
    playBlip: playBlipSound,
    playPolaroidSound,
    showToast,
  };

  const photobooth = window.GranFeatures.initPhotobooth(appBridge);
  const duetModal = window.GranFeatures.initDuetModal(appBridge);
  const capsuleModal = window.GranFeatures.initCapsuleModal(appBridge);
  const roomsController = window.GranRooms ? window.GranRooms.initRooms(appBridge) : null;
  window.GranFeatures.initThreads(appBridge);

  els.btnOpenPhotobooth.addEventListener('click', () => {
    photobooth.open(selectedPhotoUrl, (capturedDataUrl) => {
      selectedPhotoUrl = capturedDataUrl;
      els.presetAvatars.querySelectorAll('.avatar-option').forEach((b) => b.classList.remove('selected'));
      updateLivePreview();
    });
  });

  els.btnMakeDuet.addEventListener('click', () => {
    const id = activeModalProfileId;
    if (!id) return;
    closeDossierModal();
    duetModal.open(id);
  });

  els.btnOpenCapsuleCreate.addEventListener('click', () => capsuleModal.open());
  els.btnShelfNewCapsule.addEventListener('click', () => capsuleModal.open());

  // Global bindings
  els.navButtons.forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.nav)));
  els.btnBrandHome.addEventListener('click', () => switchView('board'));
  [els.btnGoRegister, els.btnHintRegister, els.btnChatReg].forEach((b) => b.addEventListener('click', () => switchView('register')));
  [els.btnSkipToBoard, els.btnChatGoBoard].forEach((b) => b.addEventListener('click', () => switchView('board')));
  els.btnEditFeelings.addEventListener('click', () => { switchView('register'); setTimeout(() => els.fPlatonic.focus(), 150); });

  els.btnRadioToggle.addEventListener('click', toggleLoFiRadio);
  els.btnSoundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    els.btnSoundToggle.textContent = soundEnabled ? '♪ Звук' : '♪ Тихо';
    els.btnSoundToggle.classList.toggle('active', soundEnabled);
  });

  els.filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeFilter = pill.dataset.filter;
      els.filterPills.forEach((p) => p.classList.toggle('active', p.dataset.filter === activeFilter));
      renderBoard();
    });
  });

  els.boardSearch.addEventListener('input', () => { searchQuery = els.boardSearch.value; renderBoard(); });
  els.btnClearFilters.addEventListener('click', () => {
    activeFilter = 'all';
    searchQuery = '';
    els.boardSearch.value = '';
    els.filterPills.forEach((p) => p.classList.toggle('active', p.dataset.filter === 'all'));
    renderBoard();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDossierModal();
      closeLoginModal();
      els.rouletteModal.classList.add('hidden');
      document.getElementById('photobooth-modal').classList.add('hidden');
      document.getElementById('duet-modal').classList.add('hidden');
      document.getElementById('capsule-modal').classList.add('hidden');
      document.getElementById('game-modal').classList.add('hidden');
      document.getElementById('private-room-modal').classList.add('hidden');
      document.getElementById('speaker-modal').classList.add('hidden');
      document.getElementById('invite-modal').classList.add('hidden');
      document.getElementById('portal-modal').classList.add('hidden');
      document.getElementById('tv-modal').classList.add('hidden');
    }
  });

  // Initial load from Supabase Cloud + live Realtime subscription
  renderPresetAvatars();
  setFormMode('default');
  window.GranAPI.getBootstrap()
    .then((boot) => {
      applyBootstrap(boot);
      if (window.GranAPI.subscribeRealtime) {
        window.GranAPI.subscribeRealtime((freshBoot) => applyBootstrap(freshBoot));
      }
      const params = new URLSearchParams(window.location.search);
      const invitedRoom = params.get('room');
      const requestedView = params.get('view');
      if (invitedRoom && dbState.rooms.some((r) => r.id === invitedRoom)) {
        switchView('rooms');
        if (roomsController) roomsController.openRoomById(invitedRoom);
        showToast('🔑 Вы вошли в комнату по ссылке-приглашению!');
      } else if (['board', 'rooms', 'threads', 'map', 'chats', 'register'].includes(requestedView)) {
        switchView(requestedView);
      } else {
        switchView('register');
      }
    })
    .catch((err) => {
      showToast('Не удалось подключиться к Supabase: ' + err.message);
    });

  // =========================================================================
  // 13. PWA SERVICE WORKER & INSTALL PROMPT (Android / Desktop / iOS hint)
  // =========================================================================
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js').catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isIosSafari = /iPhone|iPad|iPod/i.test(navigator.userAgent) && !isStandalone;

  if (isIosSafari && els.btnPwaInstall) {
    els.btnPwaInstall.classList.remove('hidden');
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (els.btnPwaInstall && !isStandalone) {
      els.btnPwaInstall.classList.remove('hidden');
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (els.btnPwaInstall) els.btnPwaInstall.classList.add('hidden');
    showToast('📲 ГРАНЬ установлена как приложение!');
  });

  if (els.btnPwaInstall) {
    els.btnPwaInstall.addEventListener('click', async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice.catch(() => null);
        if (choice && choice.outcome === 'accepted') {
          els.btnPwaInstall.classList.add('hidden');
        }
        deferredInstallPrompt = null;
      } else {
        showToast('📲 На iPhone: нажми «Поделиться» (↑) в Safari → «На экран „Домой“»');
      }
    });
  }
})();
