/**
 * ГРАНЬ // /комнаты/ — Interactive Spatial Rooms Engine v3.0
 * - 4 Handcrafted Architectural Room Layouts (loft, night, cinema, cafe)
 *   with textured floors, warm 2700K lamp glow, animated rain/steam/fairy lights & wall Polaroids
 * - In-World Pinned Wall TV (YouTube iframe glued directly onto the room wall, synced via Supabase Realtime)
 * - Real 3D Spatial Audio (HRTF PannerNode + Lowpass Wall Muffling) for:
 *   1) 3D Music Speaker (Radio Browser / Audius / SomaFM / MP3 / Synth)
 *   2) Live WebRTC Peer-to-Peer Microphone Voice Chat (signaled via Supabase Realtime!)
 *   3) Cozy Neighbor Demo Avatar
 * - Playable Chess & Checkers + Portal Bind-Doors + Room Invites + Live Webcam Avatar
 */
(() => {
  'use strict';

  const WORLD_W = 960;
  const WORLD_H = 560;

  const OUTER_WALLS = [
    { x: 0, y: 0, w: WORLD_W, h: 16 },
    { x: 0, y: WORLD_H - 16, w: WORLD_W, h: 16 },
    { x: 0, y: 0, w: 16, h: WORLD_H },
    { x: WORLD_W - 16, y: 0, w: 16, h: WORLD_H },
  ];

  // 4 Distinct Room Layouts with custom walls, TV wall placement, game tables, vinyl & ambiance
  const ROOM_LAYOUTS = {
    loft: {
      label: 'Квартира ГРАНИ',
      zones: [
        { x: 16, y: 16, w: 576, h: 528, name: '01 // ГОСТИНАЯ', floor: 'wood', bg: '#3e3229' },
        { x: 604, y: 16, w: 340, h: 270, name: '02 // ВИНИЛ-КУХНЯ', floor: 'tile', bg: '#2c3d47' },
        { x: 604, y: 298, w: 340, h: 246, name: '03 // КАБИНЕТ 2700К', floor: 'carpet', bg: '#263447' },
      ],
      innerWalls: [
        { x: 592, y: 16, w: 12, h: 104 },
        { x: 592, y: 210, w: 12, h: 172 },
        { x: 592, y: 472, w: 12, h: 72 },
        { x: 604, y: 286, w: 126, h: 12 },
        { x: 820, y: 286, w: 124, h: 12 },
      ],
      tvRect: { x: 168, y: 18, w: 274, h: 158 },
      gameTables: [{ x: 300, y: 365, w: 112, h: 76 }],
      vinyl: { x: 855, y: 108, r: 28 },
      lamps: [
        { x: 76, y: 82, r: 150, col: 'rgba(255, 184, 102, 0.22)' },
        { x: 880, y: 470, r: 160, col: 'rgba(255, 175, 90, 0.24)' },
        { x: 855, y: 108, r: 120, col: 'rgba(143, 212, 170, 0.16)' },
      ],
      spawn: { x: 280, y: 295 },
      neighborHome: { x: 470, y: 275 },
      neighborFar: { x: 775, y: 425 },
    },

    night: {
      label: 'Ночной балкон 03:17',
      zones: [
        { x: 16, y: 16, w: 594, h: 528, name: '01 // МАНСАРДА 03:17', floor: 'wood', bg: '#23283c' },
        { x: 622, y: 16, w: 322, h: 528, name: '02 // ДОЖДЛИВЫЙ БАЛКОН', floor: 'balcony', bg: '#131d32' },
      ],
      innerWalls: [
        { x: 610, y: 16, w: 12, h: 155 },
        { x: 610, y: 265, w: 12, h: 279 },
      ],
      tvRect: { x: 142, y: 20, w: 264, h: 152 },
      gameTables: [{ x: 345, y: 345, w: 112, h: 76 }],
      vinyl: { x: 720, y: 105, r: 28 },
      lamps: [
        { x: 638, y: 90, r: 135, col: 'rgba(255, 195, 105, 0.26)' },
        { x: 638, y: 270, r: 135, col: 'rgba(255, 195, 105, 0.24)' },
        { x: 638, y: 450, r: 135, col: 'rgba(255, 195, 105, 0.24)' },
        { x: 100, y: 450, r: 150, col: 'rgba(143, 212, 170, 0.16)' },
      ],
      hasRain: true,
      hasFairyLights: true,
      spawn: { x: 260, y: 280 },
      neighborHome: { x: 465, y: 245 },
      neighborFar: { x: 770, y: 360 },
    },

    cinema: {
      label: 'Кинозал / VHS-подвал',
      zones: [
        { x: 16, y: 16, w: 634, h: 528, name: '01 // КИНОЗАЛ VHS', floor: 'carpet', bg: '#1b1a2a' },
        { x: 662, y: 16, w: 282, h: 528, name: '02 // ПОПКОРН-БАР И ВИНИЛ', floor: 'tile', bg: '#2c2538' },
      ],
      innerWalls: [
        { x: 650, y: 16, w: 12, h: 185 },
        { x: 650, y: 295, w: 12, h: 249 },
      ],
      // Giant wall-mounted cinema screen!
      tvRect: { x: 130, y: 18, w: 400, h: 225 },
      gameTables: [{ x: 746, y: 365, w: 112, h: 76 }],
      vinyl: { x: 830, y: 108, r: 28 },
      lamps: [
        { x: 330, y: 140, r: 260, col: 'rgba(120, 175, 255, 0.16)' },
        { x: 810, y: 130, r: 160, col: 'rgba(243, 131, 40, 0.22)' },
      ],
      isCinema: true,
      spawn: { x: 330, y: 365 },
      neighborHome: { x: 480, y: 365 },
      neighborFar: { x: 785, y: 235 },
    },

    cafe: {
      label: 'Кофейня и клуб 24/7',
      zones: [
        { x: 16, y: 16, w: 928, h: 528, name: 'КОФЕЙНЯ ГРАНЬ 24/7', floor: 'wood', bg: '#3c2e26' },
      ],
      innerWalls: [
        // Semi-private acoustic wooden booth dividers
        { x: 300, y: 285, w: 12, h: 259 },
        { x: 615, y: 285, w: 12, h: 259 },
        { x: 615, y: 16, w: 12, h: 155 },
      ],
      tvRect: { x: 332, y: 18, w: 260, h: 150 },
      gameTables: [
        { x: 100, y: 375, w: 112, h: 76 },
        { x: 405, y: 375, w: 112, h: 76 },
      ],
      vinyl: { x: 855, y: 110, r: 28 },
      lamps: [
        { x: 155, y: 410, r: 150, col: 'rgba(255, 184, 92, 0.24)' },
        { x: 460, y: 410, r: 150, col: 'rgba(255, 184, 92, 0.24)' },
        { x: 780, y: 410, r: 155, col: 'rgba(143, 212, 170, 0.22)' },
        { x: 140, y: 105, r: 160, col: 'rgba(243, 131, 40, 0.2)' },
      ],
      isCafe: true,
      spawn: { x: 230, y: 220 },
      neighborHome: { x: 465, y: 235 },
      neighborFar: { x: 775, y: 415 },
    },
  };

  function getLayoutForTheme(theme) {
    if (theme === 'cozy') return ROOM_LAYOUTS.loft;
    return ROOM_LAYOUTS[theme] || ROOM_LAYOUTS.loft;
  }

  const AVATAR_SKINS = [
    { id: 'photo', label: 'Фото анкеты', emoji: '📷', color: '#8fd4aa' },
    { id: 'box', label: '📦 Коробка', emoji: '📦', color: '#d4a36a' },
    { id: 'tram', label: '🚋 Трамвай', emoji: '🚋', color: '#4c80e8' },
    { id: 'moth', label: '🦋 Мотылёк', emoji: '🦋', color: '#f38328' },
    { id: 'cassette', label: '📼 Кассета', emoji: '📼', color: '#93d6ac' },
    { id: 'prism', label: '🔷 Кристалл', emoji: '🔷', color: '#5ce1ff' },
  ];

  // =========================================================================
  // 1. GEOMETRY & DYNAMIC WALL OCCLUSION RAYCAST
  // =========================================================================

  function circleRectHit(cx, cy, r, rect) {
    const nx = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
    const ny = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
    const dx = cx - nx, dy = cy - ny;
    return dx * dx + dy * dy < r * r;
  }

  function segIntersectsSeg(x1, y1, x2, y2, x3, y3, x4, y4) {
    const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    if (Math.abs(den) < 1e-6) return false;
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den;
    const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / den;
    return t > 0 && t < 1 && u > 0 && u < 1;
  }

  function countWallsBetween(x1, y1, x2, y2, innerWalls) {
    let hits = 0;
    for (const w of innerWalls) {
      const hit =
        segIntersectsSeg(x1, y1, x2, y2, w.x, w.y, w.x + w.w, w.y) ||
        segIntersectsSeg(x1, y1, x2, y2, w.x, w.y + w.h, w.x + w.w, w.y + w.h) ||
        segIntersectsSeg(x1, y1, x2, y2, w.x, w.y, w.x, w.y + w.h) ||
        segIntersectsSeg(x1, y1, x2, y2, w.x + w.w, w.y, w.x + w.w, w.y + w.h);
      if (hit) hits++;
    }
    return hits;
  }

  function zoneNameAt(x, y, layout) {
    for (const z of layout.zones) {
      if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) {
        return z.name.replace(/^\d+\s*\/\/\s*/, '');
      }
    }
    return layout.label;
  }

  // =========================================================================
  // 2. SPATIAL 3D AUDIO + LIVE WEBRTC MICROPHONE VOICE ENGINE
  // =========================================================================

  class SpatialAudioAndVoice {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.sources = {};
      this.timers = [];
      this.speakerMode = 'synth';
      this.speakerTitle = 'Встроенный Lo-Fi винил';
      this.audioEl = null;
      this.mediaNode = null;
      this.streamSpatialConnected = false;

      // Live Microphone + WebRTC Spatial Voice state
      this.micStream = null;
      this.micAnalyser = null;
      this.micData = null;
      this.micLevel = 0;
      this.peerConnections = new Map(); // peerKey -> RTCPeerConnection
      this.remoteVoiceChains = new Map(); // peerKey -> { filter, panner, gain, audioEl }
    }

    _ensureCtx() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!this.ctx) this.ctx = new Ctx();
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    }

    _createSpatialChain(x, y) {
      const input = this.ctx.createGain();
      input.gain.value = 1.0;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 18000;
      filter.Q.value = 0.7;

      const panner = this.ctx.createPanner();
      panner.panningModel = 'HRTF';
      panner.distanceModel = 'inverse';
      panner.refDistance = 85;
      panner.maxDistance = 1200;
      panner.rolloffFactor = 1.55;
      panner.positionX.value = x;
      panner.positionY.value = 0;
      panner.positionZ.value = y;

      const gain = this.ctx.createGain();
      gain.gain.value = 0.85;

      input.connect(filter).connect(panner).connect(gain).connect(this.ctx.destination);
      return { input, filter, panner, gain };
    }

    start(vinylPos, neighborPos) {
      if (this.enabled) return;
      if (!this._ensureCtx()) return;
      this.enabled = true;

      this.sources.vinyl = this._createSpatialChain(vinylPos.x, vinylPos.y);
      this.sources.neighbor = this._createSpatialChain(neighborPos.x, neighborPos.y);

      if (this.mediaNode && this.sources.vinyl) {
        try {
          this.mediaNode.disconnect();
          this.mediaNode.connect(this.sources.vinyl.input);
          this.streamSpatialConnected = true;
        } catch (_) {}
      }

      const chords = [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [293.66, 349.23, 440.0, 523.25],
        [196.0, 246.94, 293.66, 392.0],
      ];
      let cIdx = 0;
      const playVinylChord = () => {
        if (!this.enabled || !this.ctx || this.speakerMode !== 'synth') return;
        const now = this.ctx.currentTime;
        const notes = chords[cIdx++ % chords.length];
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          osc.type = i === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freq, now);
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.001, now);
          g.gain.linearRampToValueAtTime(0.15 / notes.length, now + 0.14);
          g.gain.exponentialRampToValueAtTime(0.001, now + 2.4);
          osc.connect(g).connect(this.sources.vinyl.input);
          osc.start(now + i * 0.025);
          osc.stop(now + 2.5);
        });
      };
      playVinylChord();
      this.timers.push(setInterval(playVinylChord, 2400));

      const playVoiceBlip = () => {
        if (!this.enabled || !this.ctx) return;
        const now = this.ctx.currentTime;
        const syllables = 3 + Math.floor(Math.random() * 3);
        const base = 240 + Math.random() * 110;
        for (let s = 0; s < syllables; s++) {
          const t0 = now + s * 0.11;
          const osc = this.ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(base + (Math.random() - 0.5) * 90, t0);
          osc.frequency.exponentialRampToValueAtTime(base + (Math.random() - 0.5) * 120, t0 + 0.08);
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.001, t0);
          g.gain.linearRampToValueAtTime(0.15, t0 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.095);
          osc.connect(g).connect(this.sources.neighbor.input);
          osc.start(t0);
          osc.stop(t0 + 0.1);
        }
      };
      setTimeout(playVoiceBlip, 500);
      this.timers.push(setInterval(playVoiceBlip, 2400));
    }

    stop() {
      this.enabled = false;
      this.timers.forEach((t) => clearInterval(t));
      this.timers = [];
      if (this.audioEl) { try { this.audioEl.pause(); } catch (_) {} }
      Object.values(this.sources).forEach((s) => { try { s.gain.gain.value = 0; } catch (_) {} });
      this.sources = {};
    }

    // --- Live Microphone Capture & Voice Activity Detection ---
    async toggleMic(onNegotiateAll) {
      if (this.micStream) {
        this.micStream.getTracks().forEach((t) => t.stop());
        this.micStream = null;
        this.micAnalyser = null;
        this.micLevel = 0;
        this.closeAllVoicePeers();
        return false;
      }
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Микрофон недоступен в этом браузере (нужен HTTPS или localhost)');
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false,
      });
      this.micStream = stream;
      this._ensureCtx();
      const src = this.ctx.createMediaStreamSource(stream);
      this.micAnalyser = this.ctx.createAnalyser();
      this.micAnalyser.fftSize = 256;
      this.micData = new Uint8Array(this.micAnalyser.frequencyBinCount);
      src.connect(this.micAnalyser);

      if (onNegotiateAll) onNegotiateAll();
      return true;
    }

    sampleMicLevel() {
      if (!this.micAnalyser || !this.micData) {
        this.micLevel = 0;
        return 0;
      }
      this.micAnalyser.getByteTimeDomainData(this.micData);
      let sum = 0;
      for (let i = 0; i < this.micData.length; i++) {
        const v = (this.micData[i] - 128) / 128;
        sum += v * v;
      }
      this.micLevel = Math.sqrt(sum / this.micData.length);
      return this.micLevel;
    }

    // --- WebRTC Peer-to-Peer Spatial Voice Mesh (via Supabase Realtime signaling) ---
    _getOrCreatePC(peerKey, sendSignalFn) {
      if (this.peerConnections.has(peerKey)) return this.peerConnections.get(peerKey);
      const pc = new RTCPeerConnection({
        iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
      });
      if (this.micStream) {
        this.micStream.getAudioTracks().forEach((tr) => pc.addTrack(tr, this.micStream));
      } else {
        try { pc.addTransceiver('audio', { direction: 'recvonly' }); } catch (_) {}
      }

      pc.onicecandidate = (ev) => {
        if (ev.candidate) sendSignalFn(peerKey, { kind: 'ice', candidate: ev.candidate });
      };

      pc.ontrack = (ev) => {
        const remoteStream = ev.streams[0] || new MediaStream([ev.track]);
        this._attachRemoteSpatialVoice(peerKey, remoteStream);
      };

      this.peerConnections.set(peerKey, pc);
      return pc;
    }

    _attachRemoteSpatialVoice(peerKey, stream) {
      if (!this._ensureCtx()) return;
      this.removeRemoteVoice(peerKey);

      // Chrome WebRTC->WebAudio workaround: anchor stream to a muted <audio> element
      const hiddenEl = document.createElement('audio');
      hiddenEl.srcObject = stream;
      hiddenEl.muted = true;
      hiddenEl.play().catch(() => {});

      const chain = this._createSpatialChain(300, 260);
      const src = this.ctx.createMediaStreamSource(stream);
      src.connect(chain.input);
      this.remoteVoiceChains.set(peerKey, { ...chain, audioEl: hiddenEl, src });
    }

    async initiateVoiceOffer(peerKey, sendSignalFn) {
      try {
        const pc = this._getOrCreatePC(peerKey, sendSignalFn);
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        sendSignalFn(peerKey, { kind: 'offer', sdp: offer });
      } catch (_) {}
    }

    async handleRtcSignal(payload, sendSignalFn) {
      const peerKey = payload.from;
      try {
        if (payload.kind === 'offer') {
          const pc = this._getOrCreatePC(peerKey, sendSignalFn);
          await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
          const ans = await pc.createAnswer();
          await pc.setLocalDescription(ans);
          sendSignalFn(peerKey, { kind: 'answer', sdp: ans });
        } else if (payload.kind === 'answer') {
          const pc = this.peerConnections.get(peerKey);
          if (pc) await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
        } else if (payload.kind === 'ice' && payload.candidate) {
          const pc = this.peerConnections.get(peerKey);
          if (pc) await pc.addIceCandidate(new RTCIceCandidate(payload.candidate));
        }
      } catch (_) {}
    }

    removeRemoteVoice(peerKey) {
      const chain = this.remoteVoiceChains.get(peerKey);
      if (chain) {
        try { chain.audioEl.pause(); chain.audioEl.srcObject = null; } catch (_) {}
        try { chain.gain.disconnect(); } catch (_) {}
        this.remoteVoiceChains.delete(peerKey);
      }
      const pc = this.peerConnections.get(peerKey);
      if (pc) {
        try { pc.close(); } catch (_) {}
        this.peerConnections.delete(peerKey);
      }
    }

    closeAllVoicePeers() {
      Array.from(this.peerConnections.keys()).forEach((k) => this.removeRemoteVoice(k));
    }

    async playExternalTrack(url, title, vinylPos, neighborPos) {
      if (!this.enabled) this.start(vinylPos, neighborPos);
      this._ensureCtx();
      if (!this.audioEl) {
        this.audioEl = document.getElementById('room-speaker-audio');
        this.audioEl.crossOrigin = 'anonymous';
      }
      this.speakerMode = 'stream';
      this.speakerTitle = title || 'Радио / Трек';

      if (!this.mediaNode && this.ctx && this.sources.vinyl) {
        try {
          this.mediaNode = this.ctx.createMediaElementSource(this.audioEl);
          this.mediaNode.connect(this.sources.vinyl.input);
          this.streamSpatialConnected = true;
        } catch (_) { this.streamSpatialConnected = false; }
      } else if (this.mediaNode && this.sources.vinyl) {
        try {
          this.mediaNode.disconnect();
          this.mediaNode.connect(this.sources.vinyl.input);
          this.streamSpatialConnected = true;
        } catch (_) {}
      }

      this.audioEl.src = url;
      this.audioEl.volume = 1.0;
      try {
        await this.audioEl.play();
        return true;
      } catch (_) {
        this.audioEl.crossOrigin = null;
        this.audioEl.src = url;
        try { await this.audioEl.play(); return true; }
        catch (err) { this.useBuiltinSynth(); throw err; }
      }
    }

    useBuiltinSynth() {
      this.speakerMode = 'synth';
      this.speakerTitle = 'Встроенный Lo-Fi винил';
      if (this.audioEl) { try { this.audioEl.pause(); this.audioEl.removeAttribute('src'); } catch (_) {} }
    }

    update(listenerX, listenerY, vinylPos, neighborPos, innerWalls, remotePeersMap) {
      if (!this.ctx) return null;
      const now = this.ctx.currentTime;

      const L = this.ctx.listener;
      if (L.positionX) {
        L.positionX.setTargetAtTime(listenerX, now, 0.04);
        L.positionY.setTargetAtTime(0, now, 0.04);
        L.positionZ.setTargetAtTime(listenerY, now, 0.04);
        L.forwardX.value = 0; L.forwardY.value = 0; L.forwardZ.value = -1;
        L.upX.value = 0; L.upY.value = 1; L.upZ.value = 0;
      }

      // Spatialize all live WebRTC remote peer voices!
      for (const [peerKey, chain] of this.remoteVoiceChains.entries()) {
        const rp = remotePeersMap.get(peerKey);
        if (!rp) continue;
        const distPx = Math.hypot(rp.x - listenerX, rp.y - listenerY);
        const walls = countWallsBetween(listenerX, listenerY, rp.x, rp.y, innerWalls);
        chain.panner.positionX.setTargetAtTime(rp.x, now, 0.05);
        chain.panner.positionZ.setTargetAtTime(rp.y, now, 0.05);
        chain.filter.frequency.setTargetAtTime(walls === 0 ? 18000 : walls === 1 ? 520 : 300, now, 0.08);
        chain.gain.gain.setTargetAtTime(Math.max(0.06, 1 - distPx / 1000) * (walls === 0 ? 1.0 : 0.48), now, 0.08);
      }

      if (!this.enabled) return null;

      const stats = {};
      [{ key: 'vinyl', pos: vinylPos }, { key: 'neighbor', pos: neighborPos }].forEach(({ key, pos }) => {
        const ch = this.sources[key];
        if (!ch) return;
        ch.panner.positionX.setTargetAtTime(pos.x, now, 0.05);
        ch.panner.positionZ.setTargetAtTime(pos.y, now, 0.05);

        const dx = pos.x - listenerX, dy = pos.y - listenerY;
        const distPx = Math.hypot(dx, dy);
        const walls = countWallsBetween(listenerX, listenerY, pos.x, pos.y, innerWalls);

        const targetFreq = walls === 0 ? 18000 : walls === 1 ? 520 : 300;
        const distAtten = Math.max(0.08, 1 - distPx / 1050);
        const wallAtten = walls === 0 ? 1.0 : walls === 1 ? 0.52 : 0.28;
        const targetGain = distAtten * wallAtten * 0.95;

        ch.filter.frequency.setTargetAtTime(targetFreq, now, 0.08);
        ch.gain.gain.setTargetAtTime(targetGain, now, 0.08);

        if (key === 'vinyl' && this.audioEl && this.speakerMode === 'stream' && !this.streamSpatialConnected) {
          this.audioEl.volume = Math.max(0.05, Math.min(1, targetGain));
        }

        const side = Math.abs(dx) < 35 ? 'По центру' : dx < 0 ? 'В левом ухе' : 'В правом ухе';
        stats[key] = { meters: (distPx / 45).toFixed(1), walls, freq: targetFreq, side };
      });
      return stats;
    }
  }

  // =========================================================================
  // 3. CHESS & CHECKERS ENGINE
  // =========================================================================

  const CHESS_GLYPHS = {
    wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
    bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟',
  };

  function initBoardGames(app) {
    const modal = document.getElementById('game-modal');
    const closeBtn = document.getElementById('btn-close-game');
    const boardEl = document.getElementById('game-board-grid');
    const statusEl = document.getElementById('game-status-text');
    const resetBtn = document.getElementById('btn-game-reset');
    const modeTabs = Array.from(document.querySelectorAll('[data-game-type]'));
    const botCheck = document.getElementById('game-vs-bot');

    let gameType = 'chess', board = [], turn = 'w', selected = null, legalTargets = [], winner = null;
    const inBounds = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

    function setupChess() {
      const back = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
      board = Array.from({ length: 8 }, () => Array(8).fill(null));
      for (let c = 0; c < 8; c++) { board[0][c] = 'b' + back[c]; board[1][c] = 'bP'; board[6][c] = 'wP'; board[7][c] = 'w' + back[c]; }
      turn = 'w'; selected = null; legalTargets = []; winner = null;
    }
    function setupCheckers() {
      board = Array.from({ length: 8 }, () => Array(8).fill(null));
      for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2 === 1) board[r][c] = 'bm';
      for (let r = 5; r < 8; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2 === 1) board[r][c] = 'wm';
      turn = 'w'; selected = null; legalTargets = []; winner = null;
    }

    function getChessMoves(r, c) {
      const p = board[r][c]; if (!p) return [];
      const col = p[0], kind = p[1], moves = [];
      const addSlide = (dirs) => {
        for (const [dr, dc] of dirs) {
          let nr = r + dr, nc = c + dc;
          while (inBounds(nr, nc)) {
            const t = board[nr][nc];
            if (!t) moves.push({ r: nr, c: nc });
            else { if (t[0] !== col) moves.push({ r: nr, c: nc, cap: true }); break; }
            nr += dr; nc += dc;
          }
        }
      };
      if (kind === 'P') {
        const dir = col === 'w' ? -1 : 1, start = col === 'w' ? 6 : 1;
        if (inBounds(r + dir, c) && !board[r + dir][c]) {
          moves.push({ r: r + dir, c });
          if (r === start && !board[r + 2 * dir][c]) moves.push({ r: r + 2 * dir, c });
        }
        for (const dc of [-1, 1]) {
          const nr = r + dir, nc = c + dc;
          if (inBounds(nr, nc) && board[nr][nc] && board[nr][nc][0] !== col) moves.push({ r: nr, c: nc, cap: true });
        }
      } else if (kind === 'N') {
        for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
          const nr = r + dr, nc = c + dc;
          if (inBounds(nr, nc) && (!board[nr][nc] || board[nr][nc][0] !== col)) moves.push({ r: nr, c: nc, cap: Boolean(board[nr][nc]) });
        }
      } else if (kind === 'B') addSlide([[-1,-1],[-1,1],[1,-1],[1,1]]);
      else if (kind === 'R') addSlide([[-1,0],[1,0],[0,-1],[0,1]]);
      else if (kind === 'Q') addSlide([[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]]);
      else if (kind === 'K') {
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const nr = r + dr, nc = c + dc;
          if (inBounds(nr, nc) && (!board[nr][nc] || board[nr][nc][0] !== col)) moves.push({ r: nr, c: nc, cap: Boolean(board[nr][nc]) });
        }
      }
      return moves;
    }

    function getCheckersMoves(r, c) {
      const p = board[r][c]; if (!p) return [];
      const col = p[0], isKing = p[1] === 'K', moves = [];
      const dirs = isKing ? [[-1,-1],[-1,1],[1,-1],[1,1]] : (col === 'w' ? [[-1,-1],[-1,1]] : [[1,-1],[1,1]]);
      for (const [dr, dc] of dirs) { const nr = r + dr, nc = c + dc; if (inBounds(nr, nc) && !board[nr][nc]) moves.push({ r: nr, c: nc }); }
      for (const [dr, dc] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
        const mr = r + dr, mc = c + dc, jr = r + 2 * dr, jc = c + 2 * dc;
        if (inBounds(jr, jc) && board[mr][mc] && board[mr][mc][0] !== col && !board[jr][jc]) moves.push({ r: jr, c: jc, cap: true, jumpR: mr, jumpC: mc });
      }
      return moves;
    }

    const getMoves = (r, c) => (gameType === 'chess' ? getChessMoves(r, c) : getCheckersMoves(r, c));

    function executeMove(fr, fc, mv) {
      const piece = board[fr][fc], captured = board[mv.r][mv.c];
      board[mv.r][mv.c] = piece; board[fr][fc] = null;
      if (gameType === 'chess') {
        if (piece === 'wP' && mv.r === 0) board[mv.r][mv.c] = 'wQ';
        if (piece === 'bP' && mv.r === 7) board[mv.r][mv.c] = 'bQ';
        if (captured && captured[1] === 'K') winner = turn === 'w' ? 'Белые победили!' : 'Чёрные победили!';
      } else {
        if (mv.jumpR !== undefined) board[mv.jumpR][mv.jumpC] = null;
        if (piece === 'wm' && mv.r === 0) board[mv.r][mv.c] = 'wK';
        if (piece === 'bm' && mv.r === 7) board[mv.r][mv.c] = 'bK';
        if (!board.flat().some((x) => x && x[0] === (turn === 'w' ? 'b' : 'w'))) winner = turn === 'w' ? 'Белые победили!' : 'Чёрные победили!';
      }
      app.playBlip(mv.cap ? 760 : 540);
      selected = null; legalTargets = [];
      turn = turn === 'w' ? 'b' : 'w';
      renderBoard();
      if (!winner && turn === 'b' && botCheck.checked) setTimeout(runBotMove, 420);
    }

    function runBotMove() {
      if (winner || turn !== 'b') return;
      const all = [];
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        if (board[r][c] && board[r][c][0] === 'b') getMoves(r, c).forEach((mv) => all.push({ fr: r, fc: c, mv }));
      }
      if (!all.length) { winner = 'Белые победили!'; renderBoard(); return; }
      const caps = all.filter((x) => x.mv.cap);
      const pool = caps.length ? caps : all;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      executeMove(pick.fr, pick.fc, pick.mv);
    }

    function renderBoard() {
      boardEl.innerHTML = '';
      statusEl.textContent = winner ? `🏆 ${winner}` : turn === 'w' ? 'Ход Белых' : botCheck.checked ? 'Сосед думает...' : 'Ход Чёрных';
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const sq = document.createElement('button');
          sq.type = 'button';
          const isSel = selected && selected.r === r && selected.c === c;
          const targetMv = legalTargets.find((m) => m.r === r && m.c === c);
          sq.className = `g-sq ${(r + c) % 2 === 1 ? 'dark' : 'light'}${isSel ? ' sel' : ''}${targetMv ? (targetMv.cap ? ' cap-hint' : ' move-hint') : ''}`;
          const p = board[r][c];
          if (p) sq.innerHTML = gameType === 'chess' ? `<span class="chess-piece ${p[0]}">${CHESS_GLYPHS[p]}</span>` : `<span class="checker-disc ${p[0]} ${p[1] === 'K' ? 'king' : ''}">${p[1] === 'K' ? '★' : ''}</span>`;
          sq.addEventListener('click', () => {
            if (winner || (turn === 'b' && botCheck.checked)) return;
            if (targetMv && selected) { executeMove(selected.r, selected.c, targetMv); return; }
            if (p && p[0] === turn) { selected = { r, c }; legalTargets = getMoves(r, c); renderBoard(); }
            else { selected = null; legalTargets = []; renderBoard(); }
          });
          boardEl.appendChild(sq);
        }
      }
    }

    const resetGame = () => { gameType === 'chess' ? setupChess() : setupCheckers(); renderBoard(); };
    modeTabs.forEach((btn) => btn.addEventListener('click', () => {
      gameType = btn.dataset.gameType;
      modeTabs.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      resetGame();
    }));
    resetBtn.addEventListener('click', resetGame);
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
    setupChess();
    return { open() { renderBoard(); modal.classList.remove('hidden'); } };
  }

  // =========================================================================
  // 4. IN-WORLD PINNED WALL TV (Chromeless YouTube IFrame API + Synced
  //    Play / Pause / Seek + Distance-Based Volume!)
  // =========================================================================

  let ytApiPromise = null;
  function ensureYtApi() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (ytApiPromise) return ytApiPromise;
    ytApiPromise = new Promise((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prev === 'function') prev();
        resolve(window.YT);
      };
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const s = document.createElement('script');
        s.src = 'https://www.youtube.com/iframe_api';
        s.async = true;
        s.onerror = () => resolve(null);
        document.head.appendChild(s);
      }
      setTimeout(() => resolve(window.YT && window.YT.Player ? window.YT : null), 4500);
    });
    return ytApiPromise;
  }

  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  }

  function extractYoutubeId(input) {
    const s = String(input || '').trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
    const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  function initPinnedWallTv(app, getRoomFn, getLayoutFn, getPlayerFn, broadcastTvFn) {
    const wallBox = document.getElementById('in-world-tv');
    const standbyEl = document.getElementById('wall-tv-standby');
    const playerMount = document.getElementById('wall-tv-player');
    const shieldEl = document.getElementById('wall-tv-shield');
    const pauseBadge = document.getElementById('wall-tv-pause-badge');
    const transportBar = document.getElementById('wall-tv-transport');
    const btnPlayPause = document.getElementById('btn-wall-tv-playpause');
    const seekInput = document.getElementById('wall-tv-seek');
    const timeLabel = document.getElementById('wall-tv-time');
    const btnMute = document.getElementById('btn-wall-tv-mute');
    const titlePill = document.getElementById('wall-tv-title');
    const btnRemote = document.getElementById('btn-wall-tv-remote');
    const btnZoom = document.getElementById('btn-wall-tv-zoom');
    const btnOff = document.getElementById('btn-wall-tv-off');

    const remoteModal = document.getElementById('tv-modal');
    const remoteClose = document.getElementById('btn-close-tv');
    const remoteForm = document.getElementById('tv-url-form');
    const remoteInput = document.getElementById('tv-url-input');
    const remoteNow = document.getElementById('tv-now-playing');

    let ytPlayer = null;
    let ytReady = false;
    let isRunning = false;
    let isPaused = false;
    let isMuted = false;
    let isScrubbing = false;
    let currentVideoId = null;
    let currentTitle = '';
    let basePositionSec = 0;
    let baseUpdatedAt = 0;
    let knownDuration = 240; // fallback duration until YT reports exact duration

    function positionOnWall() {
      const layout = getLayoutFn();
      const r = layout.tvRect;
      wallBox.style.left = `${(r.x / WORLD_W) * 100}%`;
      wallBox.style.top = `${(r.y / WORLD_H) * 100}%`;
      wallBox.style.width = `${(r.w / WORLD_W) * 100}%`;
      wallBox.style.height = `${(r.h / WORLD_H) * 100}%`;
    }

    function computeCurrentSec() {
      if (!isRunning) return 0;
      if (ytPlayer && ytReady && typeof ytPlayer.getCurrentTime === 'function') {
        const ytT = ytPlayer.getCurrentTime();
        if (Number.isFinite(ytT) && ytT > 0) return ytT;
      }
      if (isPaused) return basePositionSec;
      const elapsed = baseUpdatedAt > 0 ? Math.max(0, (Date.now() - baseUpdatedAt) / 1000) : 0;
      return basePositionSec + elapsed;
    }

    function refreshTransportUI() {
      btnPlayPause.textContent = isPaused ? '▶' : '⏸';
      pauseBadge.classList.toggle('hidden', !isPaused);
      btnMute.textContent = isMuted ? '🔇' : '🔊';

      if (!isRunning) return;
      let dur = knownDuration;
      let isLive = false;
      if (ytPlayer && ytReady && typeof ytPlayer.getDuration === 'function') {
        const d = ytPlayer.getDuration();
        if (Number.isFinite(d) && d > 1) { dur = d; knownDuration = d; }
        else if (d === 0) isLive = true;
      }

      const cur = computeCurrentSec();
      if (!isScrubbing) {
        seekInput.max = String(Math.max(10, Math.round(dur)));
        seekInput.value = String(Math.min(Math.round(dur), Math.round(cur)));
      }
      timeLabel.textContent = isLive && cur < 2 ? '● LIVE' : `${formatMmSs(cur)} / ${formatMmSs(dur)}`;
    }

    function applyDistanceVolume() {
      if (!isRunning || !ytPlayer || !ytReady || typeof ytPlayer.setVolume !== 'function') return;
      if (isMuted) { ytPlayer.mute(); return; }
      ytPlayer.unMute();
      const layout = getLayoutFn();
      const p = getPlayerFn();
      const tvCx = layout.tvRect.x + layout.tvRect.w / 2;
      const tvCy = layout.tvRect.y + layout.tvRect.h / 2;
      const dist = Math.hypot(p.x - tvCx, p.y - tvCy);
      const walls = countWallsBetween(p.x, p.y, tvCx, tvCy, layout.innerWalls);
      const distVol = Math.max(12, Math.min(100, Math.round(100 - dist * 0.12)));
      const finalVol = walls > 0 ? Math.max(8, Math.round(distVol * 0.35)) : distVol;
      ytPlayer.setVolume(finalVol);
    }

    function applyPlaybackToYtPlayer(vid, posSec, paused, forceReload) {
      if (!ytPlayer || !ytReady) return;
      const curLoaded = typeof ytPlayer.getVideoData === 'function' ? ytPlayer.getVideoData()?.video_id : null;
      if (forceReload || curLoaded !== vid) {
        if (paused) ytPlayer.cueVideoById({ videoId: vid, startSeconds: Math.floor(posSec) });
        else ytPlayer.loadVideoById({ videoId: vid, startSeconds: Math.floor(posSec) });
      } else {
        if (typeof ytPlayer.getCurrentTime === 'function') {
          const drift = Math.abs(ytPlayer.getCurrentTime() - posSec);
          if (drift > 1.2) ytPlayer.seekTo(posSec, true);
        } else {
          ytPlayer.seekTo(posSec, true);
        }
        if (paused) ytPlayer.pauseVideo();
        else ytPlayer.playVideo();
      }
      applyDistanceVolume();
    }

    async function loadVideo(vid, title, { posSec = 0, paused = false, updatedAt = Date.now(), forceReload = false } = {}) {
      currentVideoId = vid;
      currentTitle = title || vid;
      isRunning = true;
      isPaused = Boolean(paused);
      basePositionSec = Number(posSec || 0);
      baseUpdatedAt = Number(updatedAt || Date.now());

      standbyEl.classList.add('hidden');
      playerMount.classList.remove('hidden');
      shieldEl.classList.remove('hidden');
      transportBar.classList.remove('hidden');
      wallBox.classList.add('is-playing');
      titlePill.textContent = `${isPaused ? '⏸' : '●'} ${currentTitle}`;
      remoteNow.textContent = `📺 На стене комнаты: ${currentTitle}`;
      refreshTransportUI();

      const targetSec = isPaused ? basePositionSec : basePositionSec + Math.max(0, (Date.now() - baseUpdatedAt) / 1000);
      const YT = await ensureYtApi();
      if (!YT || !YT.Player) {
        // Graceful fallback chromeless iframe if YT API script couldn't load
        if (!playerMount.querySelector('iframe') || forceReload) {
          playerMount.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}?autoplay=${isPaused ? 0 : 1}&controls=0&modestbranding=1&rel=0&start=${Math.floor(targetSec)}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
        }
        return;
      }

      if (!ytPlayer) {
        playerMount.innerHTML = '<div id="wall-tv-yt-inner"></div>';
        ytPlayer = new YT.Player('wall-tv-yt-inner', {
          videoId: vid,
          playerVars: {
            autoplay: isPaused ? 0 : 1,
            controls: 0,
            modestbranding: 1,
            rel: 0,
            iv_load_policy: 3,
            disablekb: 1,
            fs: 0,
            playsinline: 1,
            start: Math.floor(targetSec),
          },
          events: {
            onReady: () => {
              ytReady = true;
              const liveTarget = isPaused ? basePositionSec : basePositionSec + Math.max(0, (Date.now() - baseUpdatedAt) / 1000);
              applyPlaybackToYtPlayer(currentVideoId, liveTarget, isPaused, false);
              refreshTransportUI();
            },
          },
        });
      } else if (ytReady) {
        applyPlaybackToYtPlayer(vid, targetSec, isPaused, forceReload);
      }
    }

    function stopLocal(silent = false) {
      isRunning = false;
      isPaused = false;
      currentVideoId = null;
      currentTitle = '';
      basePositionSec = 0;
      baseUpdatedAt = 0;
      if (ytPlayer && ytReady && typeof ytPlayer.stopVideo === 'function') {
        try { ytPlayer.stopVideo(); } catch (_) {}
      }
      playerMount.classList.add('hidden');
      shieldEl.classList.add('hidden');
      transportBar.classList.add('hidden');
      standbyEl.classList.remove('hidden');
      wallBox.classList.remove('is-playing', 'tv-zoomed');
      titlePill.textContent = '📺 ТЕЛИК ВЫКЛ';
      remoteNow.textContent = '📺 Телик выключен';
      if (!silent) app.showToast('⏹ Телик выключен для всей комнаты');
    }

    async function publishTvState(vid, title, playing, paused, positionSec, action = 'change') {
      const room = getRoomFn();
      const me = app.getCurrentUser();
      const byNick = me ? me.nick : 'кто-то';
      const updatedAt = Date.now();
      basePositionSec = Number(positionSec || 0);
      baseUpdatedAt = updatedAt;

      if (broadcastTvFn) {
        broadcastTvFn({ videoId: vid, title, playing, paused, positionSec: basePositionSec, updatedAt, byNick, action });
      }
      if (room) {
        try {
          const res = await window.GranAPI.updateRoomTv(
            room.id,
            vid || room.tvVideoId || 'jfKfPfyJRdk',
            title || room.tvTitle || 'YouTube',
            playing,
            paused,
            basePositionSec,
            updatedAt
          );
          app.applyBootstrap(res.bootstrap);
        } catch (_) {}
      }
    }

    async function togglePlayPauseForAll() {
      if (!isRunning || !currentVideoId) return;
      const curSec = computeCurrentSec();
      isPaused = !isPaused;
      basePositionSec = curSec;
      baseUpdatedAt = Date.now();
      titlePill.textContent = `${isPaused ? '⏸' : '●'} ${currentTitle}`;
      refreshTransportUI();

      if (ytPlayer && ytReady) {
        if (isPaused) ytPlayer.pauseVideo();
        else { ytPlayer.seekTo(curSec, true); ytPlayer.playVideo(); }
      }
      await publishTvState(currentVideoId, currentTitle, true, isPaused, curSec, isPaused ? 'pause' : 'play');
      app.showToast(isPaused ? `⏸ Пауза для всей комнаты (${formatMmSs(curSec)})` : `▶ Продолжили просмотр (${formatMmSs(curSec)})`);
    }

    async function seekForAll(targetSec) {
      if (!isRunning || !currentVideoId) return;
      const sec = Math.max(0, Number(targetSec || 0));
      basePositionSec = sec;
      baseUpdatedAt = Date.now();
      refreshTransportUI();
      if (ytPlayer && ytReady && typeof ytPlayer.seekTo === 'function') {
        ytPlayer.seekTo(sec, true);
        if (isPaused) ytPlayer.pauseVideo();
        else ytPlayer.playVideo();
      }
      await publishTvState(currentVideoId, currentTitle, true, isPaused, sec, 'seek');
      app.showToast(`⏩ Перемотано для всех на ${formatMmSs(sec)}`);
    }

    function openRemote() {
      remoteNow.textContent = isRunning ? `📺 На стене: ${currentTitle}` : '📺 Выбери ролик — он заиграет на стене для всех!';
      remoteModal.classList.remove('hidden');
      setTimeout(() => remoteInput.focus(), 50);
    }

    standbyEl.addEventListener('click', openRemote);
    btnRemote.addEventListener('click', openRemote);
    btnPlayPause.addEventListener('click', togglePlayPauseForAll);
    shieldEl.addEventListener('click', togglePlayPauseForAll);

    btnMute.addEventListener('click', () => {
      isMuted = !isMuted;
      applyDistanceVolume();
      refreshTransportUI();
    });

    seekInput.addEventListener('pointerdown', () => { isScrubbing = true; });
    seekInput.addEventListener('input', () => {
      timeLabel.textContent = `${formatMmSs(Number(seekInput.value))} / ${formatMmSs(Number(seekInput.max))}`;
    });
    seekInput.addEventListener('change', () => {
      isScrubbing = false;
      seekForAll(Number(seekInput.value));
    });

    btnZoom.addEventListener('click', () => {
      const zoomed = wallBox.classList.toggle('tv-zoomed');
      btnZoom.textContent = zoomed ? '⤡' : '⤢';
      btnZoom.title = zoomed ? 'Вернуть на стену комнаты' : 'Увеличить экран';
    });

    btnOff.addEventListener('click', async () => {
      const room = getRoomFn();
      stopLocal(false);
      await publishTvState(room?.tvVideoId || 'jfKfPfyJRdk', room?.tvTitle || 'YouTube', false, false, 0, 'stop');
    });

    remoteClose.addEventListener('click', () => remoteModal.classList.add('hidden'));
    remoteModal.addEventListener('click', (e) => { if (e.target === remoteModal) remoteModal.classList.add('hidden'); });

    remoteForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const vid = extractYoutubeId(remoteInput.value);
      if (!vid) { app.showToast('Вставь корректную ссылку на YouTube или ID (11 символов)'); return; }
      const title = `YouTube (${vid})`;
      remoteInput.value = '';
      remoteModal.classList.add('hidden');
      await loadVideo(vid, title, { posSec: 0, paused: false, updatedAt: Date.now(), forceReload: true });
      await publishTvState(vid, title, true, false, 0, 'change');
      app.showToast('📺 Ролик включён на стене для всех!');
    });

    document.querySelectorAll('.tv-preset-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const vid = btn.dataset.vid, title = btn.dataset.title;
        remoteModal.classList.add('hidden');
        await loadVideo(vid, title, { posSec: 0, paused: false, updatedAt: Date.now(), forceReload: true });
        await publishTvState(vid, title, true, false, 0, 'change');
        app.showToast(`📺 На стене для всех: ${title}`);
      });
    });

    // Periodic progress slider + distance volume tick
    setInterval(() => {
      if (!isRunning) return;
      refreshTransportUI();
      applyDistanceVolume();
    }, 500);

    return {
      openRemote,
      positionOnWall,
      applyRemoteSync(payload) {
        if (!payload) return;
        if (!payload.playing) {
          stopLocal(true);
          app.showToast(`⏹ ${payload.byNick || 'Сосед'} выключил телик`);
          return;
        }
        const isSameVid = isRunning && currentVideoId === payload.videoId;
        loadVideo(payload.videoId, payload.title, {
          posSec: payload.positionSec || 0,
          paused: Boolean(payload.paused),
          updatedAt: payload.updatedAt || Date.now(),
          forceReload: !isSameVid,
        });
        if (payload.action === 'pause') {
          app.showToast(`⏸ ${payload.byNick || 'Сосед'} поставил телик на паузу (${formatMmSs(payload.positionSec)})`);
        } else if (payload.action === 'play') {
          app.showToast(`▶ ${payload.byNick || 'Сосед'} снял телик с паузы (${formatMmSs(payload.positionSec)})`);
        } else if (payload.action === 'seek') {
          app.showToast(`⏩ ${payload.byNick || 'Сосед'} перемотал телик на ${formatMmSs(payload.positionSec)}`);
        } else {
          app.showToast(`📺 ${payload.byNick || 'Сосед'} включил: ${payload.title || payload.videoId}`);
        }
      },
      syncFromRoomRecord(room) {
        positionOnWall();
        if (!room || !room.tvPlaying || !room.tvVideoId) {
          if (isRunning) stopLocal(true);
          return;
        }
        const pos = room.tvPositionSec || 0;
        const paused = Boolean(room.tvPaused);
        const upd = room.tvUpdatedAt || room.tvStartedAt || Date.now();
        // Avoid redundant reload if already in sync
        if (isRunning && currentVideoId === room.tvVideoId && isPaused === paused && Math.abs(baseUpdatedAt - upd) < 500) {
          return;
        }
        loadVideo(room.tvVideoId, room.tvTitle || room.tvVideoId, {
          posSec: pos,
          paused,
          updatedAt: upd,
          forceReload: currentVideoId !== room.tvVideoId,
        });
      },
      isRunning: () => isRunning,
      stopLocal: () => stopLocal(true),
    };
  }

  // =========================================================================
  // 5. 3D MUSIC SPEAKER MODAL
  // =========================================================================

  function initSpeakerModal(app, audio, getRoomFn, getLayoutFn, getNeighborFn, onAudioStarted) {
    const modal = document.getElementById('speaker-modal');
    const closeBtn = document.getElementById('btn-close-speaker');
    const nowPlaying = document.getElementById('speaker-now-playing');
    const searchForm = document.getElementById('speaker-search-form');
    const searchInput = document.getElementById('speaker-search-input');
    const sourceSel = document.getElementById('speaker-source-type');
    const resultsBox = document.getElementById('speaker-results');
    const fileInput = document.getElementById('speaker-file-input');
    const btnSynth = document.getElementById('btn-speaker-synth');

    const close = () => modal.classList.add('hidden');
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

    async function activateTrack(url, title, saveToDb = true) {
      nowPlaying.textContent = `⏳ Подключаю: ${title}...`;
      try {
        await audio.playExternalTrack(url, title, getLayoutFn().vinyl, getNeighborFn());
        onAudioStarted();
        nowPlaying.textContent = `🔊 3D-Колонка играет: ${title}`;
        app.showToast(`🔊 В колонке играет: ${title}`);
        const room = getRoomFn();
        if (saveToDb && room && !url.startsWith('blob:')) {
          const res = await window.GranAPI.updateRoomSpeaker(room.id, title, url);
          app.applyBootstrap(res.bootstrap);
        }
      } catch (_) {
        nowPlaying.textContent = `⚠ Поток недоступен — вернул встроенный 3D Lo-Fi винил`;
      }
    }

    btnSynth.addEventListener('click', async () => {
      audio.useBuiltinSynth();
      if (!audio.enabled) audio.start(getLayoutFn().vinyl, getNeighborFn());
      onAudioStarted();
      nowPlaying.textContent = '🔊 3D-Колонка играет: Встроенный Lo-Fi винил';
      const room = getRoomFn();
      if (room) { try { const res = await window.GranAPI.updateRoomSpeaker(room.id, 'Встроенный Lo-Fi винил', ''); app.applyBootstrap(res.bootstrap); } catch (_) {} }
    });

    document.querySelectorAll('.speaker-preset-btn').forEach((btn) =>
      btn.addEventListener('click', () => activateTrack(btn.dataset.url, btn.dataset.title, true))
    );

    fileInput.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (f) activateTrack(URL.createObjectURL(f), f.name.replace(/\.[^.]+$/, ''), false);
    });

    searchForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = searchInput.value.trim();
      if (!q) return;
      resultsBox.innerHTML = '<div class="qa-q">🔍 Ищу музыку...</div>';
      try {
        if (sourceSel.value === 'radio') {
          const resp = await fetch(`https://de1.api.radio-browser.info/json/stations/search?name=${encodeURIComponent(q)}&limit=7&hidebroken=true&order=clickcount&reverse=true`);
          const list = (await resp.json() || []).filter((s) => s.url_resolved?.startsWith('https://'));
          resultsBox.innerHTML = list.length ? '' : '<div class="qa-q">Станций не найдено</div>';
          list.forEach((st) => {
            const row = document.createElement('button');
            row.type = 'button'; row.className = 'speaker-result-row';
            row.innerHTML = `<span>📻 ${st.name.slice(0, 42)}</span><small>${(st.tags || 'FM').slice(0, 20)}</small>`;
            row.addEventListener('click', () => activateTrack(st.url_resolved, st.name.slice(0, 40), true));
            resultsBox.appendChild(row);
          });
        } else {
          const resp = await fetch(`https://discoveryprovider.audius.co/v1/tracks/search?query=${encodeURIComponent(q)}&app_name=GRAN`);
          const tracks = ((await resp.json()).data || []).slice(0, 7);
          resultsBox.innerHTML = tracks.length ? '' : '<div class="qa-q">На Audius ничего не нашлось</div>';
          tracks.forEach((tr) => {
            const label = `${tr.user?.name || 'Artist'} — ${tr.title}`.slice(0, 48);
            const streamUrl = `https://discoveryprovider.audius.co/v1/tracks/${encodeURIComponent(tr.id)}/stream?app_name=GRAN`;
            const row = document.createElement('button');
            row.type = 'button'; row.className = 'speaker-result-row';
            row.innerHTML = `<span>🎵 ${label}</span><small>Audius 3D</small>`;
            row.addEventListener('click', () => activateTrack(streamUrl, label, true));
            resultsBox.appendChild(row);
          });
        }
      } catch (_) {
        resultsBox.innerHTML = '<div class="qa-q">API временно недоступен — выбери пресет или загрузи MP3!</div>';
      }
    });

    return {
      open() {
        const room = getRoomFn();
        nowPlaying.textContent = `🔊 Сейчас: ${audio.speakerTitle || room?.speakerTitle || 'Встроенный Lo-Fi винил'}`;
        modal.classList.remove('hidden');
      },
    };
  }

  // =========================================================================
  // 6. RICH ATMOSPHERIC ROOM RENDERER & CONTROLLER
  // =========================================================================

  function initRooms(app) {
    const canvas = document.getElementById('room-canvas');
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');

    const roomSelect = document.getElementById('room-select');
    const btnNewRoom = document.getElementById('btn-new-room');
    const btnInviteRoom = document.getElementById('btn-room-invite');
    const btnAddPortal = document.getElementById('btn-room-portal');
    const btnSpatialAudio = document.getElementById('btn-room-audio');
    const btnMic = document.getElementById('btn-room-mic');
    const btnNeighborMove = document.getElementById('btn-neighbor-move');
    const btnWebcam = document.getElementById('btn-room-webcam');
    const sizeSlider = document.getElementById('room-avatar-size');
    const sizeVal = document.getElementById('room-size-val');
    const skinSelect = document.getElementById('room-avatar-skin');
    const btnOpenGame = document.getElementById('btn-room-open-game');
    const btnOpenTv = document.getElementById('btn-room-open-tv');
    const btnOpenSpeaker = document.getElementById('btn-room-open-speaker');
    const chatForm = document.getElementById('room-say-form');
    const chatInput = document.getElementById('room-say-input');
    const audioHud = document.getElementById('room-audio-hud');
    const roomWebVid = document.getElementById('room-webcam-video');

    const privModal = document.getElementById('private-room-modal');
    const privForm = document.getElementById('private-room-form');
    const privClose = document.getElementById('btn-close-private-room');
    const privName = document.getElementById('pr-name');
    const privCode = document.getElementById('pr-code');
    const privTheme = document.getElementById('pr-theme');

    const invModal = document.getElementById('invite-modal');
    const invClose = document.getElementById('btn-close-invite');
    const invLinkInput = document.getElementById('invite-link-input');
    const invCopyBtn = document.getElementById('btn-copy-invite');
    const invFriendsList = document.getElementById('invite-friends-list');

    const portalModal = document.getElementById('portal-modal');
    const portalClose = document.getElementById('btn-close-portal');
    const portalForm = document.getElementById('portal-form');
    const portalTargetSel = document.getElementById('portal-target-room');
    const portalLabelIn = document.getElementById('portal-label-input');

    const audio = new SpatialAudioAndVoice();
    let activeRoomId = 'room-main';
    let running = false;
    let rafId = null;
    let webcamStream = null;
    let myPhotoImg = null;
    let neighborPhotoImg = null;

    const myPeerKey = `peer-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    let rtRoomHandle = null;
    const remotePeers = new Map();
    const remoteImgCache = new Map();
    let lastBroadcastTs = 0;

    // Rain drops for Night Balcony room
    const rainDrops = Array.from({ length: 48 }, () => ({
      x: 630 + Math.random() * 310,
      y: Math.random() * WORLD_H,
      len: 10 + Math.random() * 14,
      sp: 4 + Math.random() * 3.5,
    }));

    const keys = {};
    const joyVec = { x: 0, y: 0 };
    let walkTarget = null;
    const player = { x: 280, y: 295, scale: 1.0, skin: 'photo', bubble: '', bubbleUntil: 0, walkPhase: 0 };
    const neighbor = {
      x: 470, y: 275, targetX: 470, targetY: 275, inNextRoom: false, walkPhase: 0,
      nick: 'коробка_04', bubble: 'включи 🎙 микрофон или кликни на телик на стене!', bubbleUntil: Date.now() + 8000,
    };

    const getCurrentRoom = () => {
      const rooms = app.getState().rooms || [];
      return rooms.find((r) => r.id === activeRoomId) || rooms[0] || null;
    };
    const getLayout = () => getLayoutForTheme(getCurrentRoom()?.theme || 'loft');
    const getAllWalls = () => [...OUTER_WALLS, ...getLayout().innerWalls];
    const getRoomPortals = () => (app.getState().portals || []).filter((p) => p.fromRoomId === activeRoomId);

    const markAudioActiveUI = () => {
      btnSpatialAudio.textContent = '🎧 3D-Звук: ВКЛ ●';
      btnSpatialAudio.classList.add('active');
    };

    const gameModal = initBoardGames(app);
    const tvModal = initPinnedWallTv(app, getCurrentRoom, getLayout, () => player, (tvState) => {
      if (rtRoomHandle?.sendTvSync) rtRoomHandle.sendTvSync(tvState);
    });
    const speakerModal = initSpeakerModal(app, audio, getCurrentRoom, getLayout, () => neighbor, markAudioActiveUI);

    function connectRoomRealtime(rid) {
      remotePeers.clear();
      audio.closeAllVoicePeers();
      if (!window.GranAPI?.joinRoomRealtime) return;
      rtRoomHandle = window.GranAPI.joinRoomRealtime(rid, myPeerKey, {
        onPeerMove(data) {
          const isNew = !remotePeers.has(data.peerKey);
          remotePeers.set(data.peerKey, { ...data, lastSeen: Date.now() });
          if (data.photo && !remoteImgCache.has(data.photo)) {
            const img = new Image(); img.src = data.photo; remoteImgCache.set(data.photo, img);
          }
          // Auto-initiate WebRTC 3D voice connection if someone has mic on or we do
          if (isNew && (audio.micStream || data.micOn) && myPeerKey > data.peerKey) {
            audio.initiateVoiceOffer(data.peerKey, (to, sig) => rtRoomHandle?.sendRtcSignal(to, sig));
          }
        },
        onPeerJoin(peerKey) {
          if (audio.micStream && myPeerKey > peerKey) {
            audio.initiateVoiceOffer(peerKey, (to, sig) => rtRoomHandle?.sendRtcSignal(to, sig));
          }
        },
        onPeerLeave(key) {
          remotePeers.delete(key);
          audio.removeRemoteVoice(key);
        },
        onTvSync(payload) { tvModal.applyRemoteSync(payload); },
        onRtcSignal(payload) {
          audio.handleRtcSignal(payload, (to, sig) => rtRoomHandle?.sendRtcSignal(to, sig));
        },
      });
    }

    function broadcastMyState(force = false) {
      if (!rtRoomHandle) return;
      const now = Date.now();
      if (!force && now - lastBroadcastTs < 85) return;
      lastBroadcastTs = now;
      const me = app.getCurrentUser();
      rtRoomHandle.sendState({
        x: Math.round(player.x),
        y: Math.round(player.y),
        scale: player.scale,
        skin: player.skin,
        nick: me ? me.nick : 'гость',
        photo: me ? me.photo : '',
        bubble: now < player.bubbleUntil ? player.bubble : '',
        micOn: Boolean(audio.micStream),
        speaking: audio.micLevel > 0.035,
      });
    }

    skinSelect.innerHTML = AVATAR_SKINS.map((s) => `<option value="${s.id}">${s.label}</option>`).join('');

    function syncRoomSelector() {
      const rooms = app.getState().rooms || [];
      if (!rooms.some((r) => r.id === activeRoomId) && rooms.length) activeRoomId = rooms[0].id;
      roomSelect.innerHTML = rooms
        .map((r) => {
          const ico = r.isPrivate ? '🔒 ' : r.theme === 'cinema' ? '🎬 ' : r.theme === 'cafe' ? '☕ ' : r.theme === 'night' ? '🌧 ' : '🏠 ';
          return `<option value="${r.id}">${ico}${r.name}</option>`;
        })
        .join('');
      roomSelect.value = activeRoomId;

      const me = app.getCurrentUser();
      if (me && me.photo && (!myPhotoImg || myPhotoImg.src !== me.photo)) {
        myPhotoImg = new Image(); myPhotoImg.src = me.photo;
      }
      const nId = activeRoomId === 'room-night' ? 'seed-tram' : activeRoomId === 'room-cinema' ? 'seed-default-1' : activeRoomId === 'room-cafe' ? 'seed-cassette' : 'seed-box-1';
      const prof = app.getState().profiles.find((p) => p.id === nId) || app.getState().profiles[0];
      if (prof) {
        neighbor.nick = prof.nick;
        if (!neighborPhotoImg || neighborPhotoImg.src !== prof.photo) {
          neighborPhotoImg = new Image(); neighborPhotoImg.src = prof.photo;
        }
      }
    }

    async function teleportToRoom(roomId, prefilledCode = '') {
      const target = (app.getState().rooms || []).find((r) => r.id === roomId);
      if (!target) return;
      const me = app.getCurrentUser();
      if (target.hasAccessCode && target.ownerId !== me?.id) {
        const code = prefilledCode || window.prompt(`🔒 Комната «${target.name}» защищена кодом. Введи код доступа:`) || '';
        try {
          const ok = await window.GranAPI.verifyRoomAccess(target.id, code);
          if (!ok) {
            app.showToast('❌ Неверный код доступа к комнате!');
            roomSelect.value = activeRoomId;
            return;
          }
        } catch (_) {
          roomSelect.value = activeRoomId;
          return;
        }
      }
      activeRoomId = target.id;
      const layout = getLayout();
      player.x = layout.spawn.x; player.y = layout.spawn.y;
      neighbor.x = layout.neighborHome.x; neighbor.y = layout.neighborHome.y;
      neighbor.targetX = neighbor.x; neighbor.targetY = neighbor.y;
      neighbor.inNextRoom = false;
      walkTarget = null;
      syncRoomSelector();
      if (running) {
        connectRoomRealtime(activeRoomId);
        tvModal.syncFromRoomRecord(target);
      }
      app.playBlip(780);
      app.showToast(`🚪 Вы перешли в: ${target.name}`);
    }

    function moveWithWalls(ent, dx, dy, radius) {
      const walls = getAllWalls();
      const nx = ent.x + dx;
      if (!walls.some((w) => circleRectHit(nx, ent.y, radius, w))) ent.x = nx;
      const ny = ent.y + dy;
      if (!walls.some((w) => circleRectHit(ent.x, ny, radius, w))) ent.y = ny;
      ent.walkPhase = (ent.walkPhase || 0) + 0.24;
    }

    function updatePhysics() {
      const speed = 3.2;
      let dx = 0, dy = 0;
      if (keys['KeyW'] || keys['ArrowUp']) dy -= 1;
      if (keys['KeyS'] || keys['ArrowDown']) dy += 1;
      if (keys['KeyA'] || keys['ArrowLeft']) dx -= 1;
      if (keys['KeyD'] || keys['ArrowRight']) dx += 1;

      if (Math.hypot(joyVec.x, joyVec.y) > 0.12) {
        dx += joyVec.x;
        dy += joyVec.y;
      }

      if (dx || dy) {
        walkTarget = null;
        const len = Math.hypot(dx, dy);
        const mag = Math.min(1, len);
        moveWithWalls(player, (dx / len) * speed * mag, (dy / len) * speed * mag, 20 * player.scale);
      } else if (walkTarget) {
        const vx = walkTarget.x - player.x, vy = walkTarget.y - player.y, d = Math.hypot(vx, vy);
        if (d < 4) walkTarget = null;
        else moveWithWalls(player, (vx / d) * speed, (vy / d) * speed, 20 * player.scale);
      }

      const nvx = neighbor.targetX - neighbor.x, nvy = neighbor.targetY - neighbor.y, nd = Math.hypot(nvx, nvy);
      if (nd > 3) moveWithWalls(neighbor, (nvx / nd) * 2.1, (nvy / nd) * 2.1, 20);
    }

    // --- Atmospheric Furniture & Lighting Drawing Helpers ---
    function drawPlant(x, y, time) {
      const sway = Math.sin(time * 0.002 + x) * 1.5;
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath(); ctx.ellipse(x, y + 10, 14, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#a85a32';
      ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + sway * 0.04;
        ctx.fillStyle = i % 2 === 0 ? '#4d9c6e' : '#73c492';
        ctx.beginPath();
        ctx.ellipse(x + Math.cos(a) * 11, y + Math.sin(a) * 11, 9, 4.5, a, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawSofa(x, y, w, h, bodyCol = '#203b70', accentCol = '#8fd4aa') {
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.beginPath(); ctx.roundRect(x + 4, y + 6, w, h, 10); ctx.fill();
      ctx.fillStyle = bodyCol;
      ctx.strokeStyle = '#101f3d';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
      // Backrest & pillows
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.beginPath(); ctx.roundRect(x + 6, y + h - 14, w - 12, 10, 5); ctx.fill();
      ctx.fillStyle = '#f38328';
      ctx.beginPath(); ctx.roundRect(x + 12, y + 7, 22, 16, 5); ctx.fill();
      ctx.fillStyle = accentCol;
      ctx.beginPath(); ctx.roundRect(x + w - 34, y + 7, 22, 16, 5); ctx.fill();
      ctx.restore();
    }

    function drawWallPolaroids(x, yStart, count) {
      ctx.save();
      for (let i = 0; i < count; i++) {
        const py = yStart + i * 38;
        ctx.save();
        ctx.translate(x, py);
        ctx.rotate((i % 2 === 0 ? -1 : 1) * 0.08);
        ctx.fillStyle = '#f7f4ec';
        ctx.fillRect(0, 0, 22, 26);
        ctx.fillStyle = i % 2 === 0 ? '#557992' : '#d6823a';
        ctx.fillRect(3, 3, 16, 15);
        ctx.restore();
      }
      ctx.restore();
    }

    function drawAvatar(x, y, radius, nick, photoImg, skinId, videoEl, bubble, bubbleUntil, isMe, walkPhase, speaking) {
      const skin = AVATAR_SKINS.find((s) => s.id === skinId) || AVATAR_SKINS[0];
      const bob = Math.sin(walkPhase || 0) * 2.2;
      const drawY = y + bob;

      ctx.save();
      // Live Voice Activity Ring (glowing sound waves when speaking!)
      if (speaking) {
        const wave = (Date.now() % 650) / 650;
        ctx.strokeStyle = `rgba(143, 212, 170, ${(1 - wave) * 0.9})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, drawY, radius + 6 + wave * 18, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Ground shadow
      ctx.fillStyle = 'rgba(6, 12, 22, 0.5)';
      ctx.beginPath();
      ctx.ellipse(x, y + radius * 0.88, radius * 0.88, radius * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();

      // Halo ring
      ctx.beginPath();
      ctx.arc(x, drawY, radius + 3.5, 0, Math.PI * 2);
      ctx.fillStyle = speaking ? '#8fd4aa' : isMe ? '#f38328' : '#73c492';
      ctx.fill();

      // Clipped avatar circle
      ctx.save();
      ctx.beginPath(); ctx.arc(x, drawY, radius, 0, Math.PI * 2); ctx.clip();
      if (isMe && videoEl && webcamStream && videoEl.readyState >= 2) {
        ctx.drawImage(videoEl, x - radius, drawY - radius, radius * 2, radius * 2);
      } else if (skinId === 'photo' && photoImg && photoImg.complete && photoImg.naturalWidth > 0) {
        ctx.drawImage(photoImg, x - radius, drawY - radius, radius * 2, radius * 2);
      } else {
        ctx.fillStyle = skin.color;
        ctx.fillRect(x - radius, drawY - radius, radius * 2, radius * 2);
        ctx.font = `${Math.round(radius * 1.1)}px sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(skin.emoji, x, drawY + 2);
      }
      ctx.restore();

      // Nickname pill
      const displayNick = speaking ? `🎙 ${nick}` : nick;
      ctx.font = 'bold 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      const tw = ctx.measureText(displayNick).width + 12;
      ctx.fillStyle = 'rgba(13, 28, 56, 0.9)';
      ctx.beginPath(); ctx.roundRect(x - tw / 2, y + radius + 7, tw, 18, 5); ctx.fill();
      ctx.fillStyle = speaking ? '#b4e9c8' : '#f6f3eb';
      ctx.fillText(displayNick, x, y + radius + 19);

      if (bubble && Date.now() < bubbleUntil) {
        ctx.font = '12px "IBM Plex Mono", monospace';
        const bw = Math.min(240, ctx.measureText(bubble).width + 18);
        ctx.fillStyle = '#fbf9f4';
        ctx.strokeStyle = '#112757';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(x - bw / 2, drawY - radius - 35, bw, 24, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#112757';
        ctx.fillText(bubble.slice(0, 34), x, drawY - radius - 19);
      }
      ctx.restore();
    }

    function drawRoomScene() {
      const now = Date.now();
      const layout = getLayout();

      // 1. Textured Zone Floors
      layout.zones.forEach((z) => {
        ctx.fillStyle = z.bg;
        ctx.fillRect(z.x, z.y, z.w, z.h);

        if (z.floor === 'wood') {
          ctx.strokeStyle = 'rgba(255, 220, 175, 0.06)';
          ctx.lineWidth = 1;
          for (let y = z.y; y < z.y + z.h; y += 22) {
            ctx.beginPath(); ctx.moveTo(z.x, y); ctx.lineTo(z.x + z.w, y); ctx.stroke();
          }
          for (let x = z.x; x < z.x + z.w; x += 92) {
            ctx.beginPath(); ctx.moveTo(x, z.y); ctx.lineTo(x, z.y + z.h); ctx.stroke();
          }
        } else if (z.floor === 'tile') {
          ctx.strokeStyle = 'rgba(180, 233, 200, 0.07)';
          ctx.lineWidth = 1;
          for (let x = z.x; x < z.x + z.w; x += 34) { ctx.beginPath(); ctx.moveTo(x, z.y); ctx.lineTo(x, z.y + z.h); ctx.stroke(); }
          for (let y = z.y; y < z.y + z.h; y += 34) { ctx.beginPath(); ctx.moveTo(z.x, y); ctx.lineTo(z.x + z.w, y); ctx.stroke(); }
        } else if (z.floor === 'balcony') {
          // Midnight skyline backdrop on right edge of balcony!
          ctx.fillStyle = '#0c1426';
          ctx.fillRect(z.x + z.w - 72, z.y, 72, z.h);
          for (let b = 0; b < 7; b++) {
            const by = z.y + 18 + b * 74;
            ctx.fillStyle = '#182742';
            ctx.fillRect(z.x + z.w - 60, by, 48, 56);
            ctx.fillStyle = b % 2 === 0 ? 'rgba(255, 198, 108, 0.72)' : 'rgba(143, 212, 170, 0.65)';
            ctx.fillRect(z.x + z.w - 50, by + 12, 12, 10);
            ctx.fillRect(z.x + z.w - 30, by + 30, 12, 10);
          }
        }

        ctx.font = 'bold 10.5px "IBM Plex Mono", monospace';
        ctx.fillStyle = 'rgba(230, 244, 236, 0.45)';
        ctx.textAlign = 'left';
        ctx.fillText(z.name, z.x + 14, z.y + 22);
      });

      // 2. Room-Specific Decor & Furniture
      if (layout === ROOM_LAYOUTS.loft) {
        // Woven patterned vintage rug
        ctx.fillStyle = 'rgba(184, 92, 42, 0.36)';
        ctx.strokeStyle = 'rgba(255, 210, 145, 0.25)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(140, 185, 345, 290, 14); ctx.fill(); ctx.stroke();
        drawSofa(210, 210, 200, 46, '#234278', '#8fd4aa');
        drawPlant(50, 56, now);
        drawPlant(548, 56, now);
        drawPlant(906, 504, now);
        drawWallPolaroids(24, 140, 5);
        // Cozy armchair & steaming tea table in Cabinet
        drawSofa(720, 458, 110, 44, '#5e3545', '#f38328');
      } else if (layout.hasRain) {
        // Cozy cushions + steaming kettle + fairy lights
        ctx.fillStyle = 'rgba(143, 212, 170, 0.16)';
        ctx.beginPath(); ctx.roundRect(140, 195, 360, 255, 18); ctx.fill();
        drawSofa(180, 210, 180, 44, '#2a3c66', '#f38328');
        drawPlant(52, 500, now);
        drawWallPolaroids(24, 150, 4);
        // Animated rain streaks on balcony!
        ctx.strokeStyle = 'rgba(170, 215, 255, 0.35)';
        ctx.lineWidth = 1.4;
        rainDrops.forEach((d) => {
          d.y += d.sp; d.x -= d.sp * 0.25;
          if (d.y > WORLD_H) { d.y = 16; d.x = 635 + Math.random() * 305; }
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 4, d.y + d.len); ctx.stroke();
        });
        // Warm glowing fairy lights along partition
        for (let fy = 40; fy < 520; fy += 34) {
          const glow = 0.6 + 0.4 * Math.sin(now * 0.004 + fy);
          ctx.fillStyle = `rgba(255, 212, 120, ${glow})`;
          ctx.beginPath(); ctx.arc(628, fy, 4, 0, Math.PI * 2); ctx.fill();
        }
      } else if (layout.isCinema) {
        // Two cinema sofa rows + projector glow cone
        const cone = ctx.createLinearGradient(330, 240, 330, 510);
        cone.addColorStop(0, 'rgba(150, 200, 255, 0.14)');
        cone.addColorStop(1, 'rgba(150, 200, 255, 0)');
        ctx.fillStyle = cone;
        ctx.beginPath(); ctx.moveTo(150, 242); ctx.lineTo(510, 242); ctx.lineTo(590, 520); ctx.lineTo(70, 520); ctx.closePath(); ctx.fill();
        drawSofa(155, 290, 350, 46, '#5c1f35', '#f38328');
        drawSofa(155, 415, 350, 46, '#48182b', '#8fd4aa');
        drawPlant(56, 496, now);
        drawPlant(610, 496, now);
      } else if (layout.isCafe) {
        // Espresso bar + glowing neon sign + booth sofas
        ctx.fillStyle = '#5a3c28';
        ctx.strokeStyle = '#d4a36a';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(38, 42, 230, 56, 8); ctx.fill(); ctx.stroke();
        ctx.font = 'bold 12px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#ff9a47';
        ctx.textAlign = 'center';
        ctx.fillText('☕ ЭСПРЕССО-БАР ГРАНЬ 24/7', 153, 75);
        // Rising steam wisps from espresso bar
        ctx.strokeStyle = 'rgba(255, 245, 230, 0.32)';
        for (let s = 0; s < 3; s++) {
          const sx = 95 + s * 55;
          const off = Math.sin(now * 0.004 + s) * 4;
          ctx.beginPath(); ctx.moveTo(sx, 48); ctx.quadraticCurveTo(sx + off, 36, sx - off, 24); ctx.stroke();
        }
        drawSofa(690, 390, 180, 48, '#204a42', '#f38328');
        drawPlant(274, 48, now);
        drawPlant(904, 494, now);
      }

      // 3. Ambient Warm 2700K Light Pools
      (layout.lamps || []).forEach((lp) => {
        const g = ctx.createRadialGradient(lp.x, lp.y, 4, lp.x, lp.y, lp.r);
        g.addColorStop(0, lp.col);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(lp.x, lp.y, lp.r, 0, Math.PI * 2); ctx.fill();
      });

      // 4. Interactive Game Tables (Chess / Checkers)
      layout.gameTables.forEach((gt) => {
        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath(); ctx.roundRect(gt.x + 4, gt.y + 6, gt.w, gt.h, 8); ctx.fill();
        ctx.fillStyle = '#e7d5b5';
        ctx.strokeStyle = '#112757';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(gt.x, gt.y, gt.w, gt.h, 8); ctx.fill(); ctx.stroke();
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
          ctx.fillStyle = (r + c) % 2 === 0 ? '#f6f3eb' : '#1a3b82';
          ctx.fillRect(gt.x + 28 + c * 14, gt.y + 10 + r * 14, 14, 14);
        }
        ctx.fillStyle = '#f6f3eb';
        ctx.font = 'bold 10px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('♟ ШАХМАТЫ / ШАШКИ [E]', gt.x + gt.w / 2, gt.y + gt.h + 15);
        ctx.restore();
      });

      // 5. Interactive 3D Music Speaker / Vinyl
      const vn = layout.vinyl;
      if (audio.enabled) {
        const pulse = (now % 1800) / 1800;
        ctx.strokeStyle = `rgba(243, 131, 40, ${(1 - pulse) * 0.65})`;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(vn.x, vn.y, vn.r + pulse * 68, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = '#141e2e';
      ctx.strokeStyle = '#f38328';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(vn.x, vn.y, vn.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f38328';
      ctx.beginPath(); ctx.arc(vn.x, vn.y, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f6f3eb';
      ctx.font = 'bold 10px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('🔊 КОЛОНКА 3D [E]', vn.x, vn.y + vn.r + 14);

      // 6. Portal Bind-Doors (🚪)
      getRoomPortals().forEach((pt) => {
        ctx.save();
        ctx.fillStyle = '#142d5e';
        ctx.strokeStyle = '#5ce1ff';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(pt.x - 24, pt.y - 26, 48, 52, 8); ctx.fill(); ctx.stroke();
        ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('🚪', pt.x, pt.y - 2);
        ctx.font = 'bold 10px "IBM Plex Mono", monospace';
        const tag = `→ ${pt.label.slice(0, 18)}`;
        const tw = ctx.measureText(tag).width + 10;
        const labelX = Math.max(22 + tw / 2, Math.min(WORLD_W - 22 - tw / 2, pt.x));
        ctx.fillStyle = 'rgba(17, 39, 87, 0.92)';
        ctx.beginPath(); ctx.roundRect(labelX - tw / 2, pt.y + 28, tw, 16, 4); ctx.fill();
        ctx.fillStyle = '#9beeff';
        ctx.fillText(tag, labelX, pt.y + 36);
        ctx.restore();
      });

      // 7. Acoustic Ray Lines
      if (audio.enabled) {
        [{ pos: vn, col: '#f38328' }, { pos: neighbor, col: '#8fd4aa' }].forEach(({ pos, col }) => {
          const walls = countWallsBetween(player.x, player.y, pos.x, pos.y, layout.innerWalls);
          ctx.save();
          ctx.strokeStyle = walls > 0 ? 'rgba(255, 190, 120, 0.35)' : col;
          ctx.globalAlpha = walls > 0 ? 0.65 : 0.32;
          if (walls > 0) ctx.setLineDash([6, 6]);
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(player.x, player.y); ctx.lineTo(pos.x, pos.y); ctx.stroke();
          ctx.restore();
        });
      }

      // 8. Walls with subtle 3D top bevel
      getAllWalls().forEach((w) => {
        ctx.fillStyle = '#10234d';
        ctx.fillRect(w.x, w.y, w.w, w.h);
        ctx.strokeStyle = 'rgba(143, 212, 170, 0.72)';
        ctx.lineWidth = 1;
        ctx.strokeRect(w.x + 0.5, w.y + 0.5, w.w - 1, w.h - 1);
      });

      // 9. Avatars (Neighbor + Remote Realtime Multiplayer Peers + Local Player)
      const myMicSpeaking = audio.sampleMicLevel() > 0.035;
      drawAvatar(neighbor.x, neighbor.y, 22, neighbor.nick, neighborPhotoImg, neighborPhotoImg ? 'photo' : 'box', null, neighbor.bubble, neighbor.bubbleUntil, false, neighbor.walkPhase, false);

      for (const [k, rp] of remotePeers.entries()) {
        if (now - rp.lastSeen > 15000) { remotePeers.delete(k); continue; }
        const rImg = rp.photo ? remoteImgCache.get(rp.photo) : null;
        drawAvatar(rp.x, rp.y, 22 * (rp.scale || 1), rp.nick || 'гость', rImg, rp.skin || 'photo', null, rp.bubble || '', now + 100, false, 0, Boolean(rp.speaking));
      }

      const me = app.getCurrentUser();
      drawAvatar(player.x, player.y, 22 * player.scale, me ? me.nick : 'ты (гость)', myPhotoImg, player.skin, roomWebVid, player.bubble, player.bubbleUntil, true, player.walkPhase, myMicSpeaking);
      broadcastMyState(false);

      // 10. Spatial Audio Update & HUD Readout
      const stats = audio.update(player.x, player.y, vn, neighbor, layout.innerWalls, remotePeers);
      const myZone = zoneNameAt(player.x, player.y, layout);
      const micTag = audio.micStream ? (myMicSpeaking ? '🎙 Говоришь ●' : '🎙 Микрофон ВКЛ') : '🎙 Микрофон ВЫКЛ';
      if (stats) {
        const vInfo = stats.vinyl, nInfo = stats.neighbor;
        audioHud.innerHTML =
          `📍 <strong>${myZone}</strong> | ${micTag} | ` +
          `🔊 ${audio.speakerTitle.slice(0, 18)}: ${vInfo.meters}м • ${vInfo.side} • ${vInfo.walls ? `🧱 глухо (${vInfo.freq}Hz)` : 'чисто'} | ` +
          `📦 ${neighbor.nick}: ${nInfo.meters}м • ${nInfo.side} • ${nInfo.walls ? `🧱 глухо` : 'чисто'}`;
      } else {
        audioHud.innerHTML = `📍 <strong>${myZone}</strong> (${layout.label}) • ${micTag} • Видео телика играет прямо на стене комнаты!`;
      }
      updateTouchActionHint();
    }

    function loop() {
      if (!running) return;
      updatePhysics();
      drawRoomScene();
      rafId = requestAnimationFrame(loop);
    }

    // Canvas click -> Game tables, 3D Speaker, Portals, or Walk
    canvas.addEventListener('pointerdown', (e) => {
      const r = canvas.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * WORLD_W;
      const y = ((e.clientY - r.top) / r.height) * WORLD_H;
      const layout = getLayout();

      for (const gt of layout.gameTables) {
        if (x >= gt.x && x <= gt.x + gt.w && y >= gt.y && y <= gt.y + gt.h) { gameModal.open(); return; }
      }
      if (Math.hypot(x - layout.vinyl.x, y - layout.vinyl.y) <= layout.vinyl.r + 12) { speakerModal.open(); return; }
      for (const pt of getRoomPortals()) {
        if (Math.abs(x - pt.x) <= 28 && Math.abs(y - pt.y) <= 30) { teleportToRoom(pt.toRoomId); return; }
      }
      walkTarget = { x, y };
    });

    // Shared Nearby Interaction helper (used by both KeyE and Mobile Touch [E] button!)
    function findNearbyInteractable() {
      const layout = getLayout();
      for (const pt of getRoomPortals()) {
        if (Math.hypot(player.x - pt.x, player.y - pt.y) < 95) {
          return { kind: 'portal', label: '🚪 Дверь', run: () => teleportToRoom(pt.toRoomId) };
        }
      }
      const tvCx = layout.tvRect.x + layout.tvRect.w / 2, tvCy = layout.tvRect.y + layout.tvRect.h;
      if (Math.hypot(player.x - tvCx, player.y - tvCy) < 140) {
        return { kind: 'tv', label: '📺 Телик', run: () => tvModal.openRemote() };
      }
      for (const gt of layout.gameTables) {
        if (Math.hypot(player.x - (gt.x + 56), player.y - (gt.y + 38)) < 130) {
          return { kind: 'game', label: '♟ Игры', run: () => gameModal.open() };
        }
      }
      if (Math.hypot(player.x - layout.vinyl.x, player.y - layout.vinyl.y) < 110) {
        return { kind: 'speaker', label: '🔊 Колонка', run: () => speakerModal.open() };
      }
      return null;
    }

    function triggerInteractNearby() {
      const hit = findNearbyInteractable();
      if (hit) {
        if (navigator.vibrate) try { navigator.vibrate(16); } catch (_) {}
        hit.run();
      } else {
        app.showToast('Подойди ближе к 📺 Телику, ♟ Столику, 🔊 Колонке или 🚪 Двери');
      }
    }

    const touchJoyBase = document.getElementById('touch-joystick-base');
    const touchJoyKnob = document.getElementById('touch-joystick-knob');
    const btnTouchE = document.getElementById('btn-touch-action-e');
    const touchELabel = document.getElementById('touch-action-e-label');
    const btnTouchMic = document.getElementById('btn-touch-mic-quick');

    function updateTouchActionHint() {
      if (!btnTouchE || !touchELabel) return;
      const hit = findNearbyInteractable();
      btnTouchE.classList.toggle('is-near', Boolean(hit));
      touchELabel.textContent = hit ? hit.label : 'Действие';
    }

    if (touchJoyBase && touchJoyKnob) {
      let joyPointerId = null;
      const maxRadius = 34;

      const updateStickFromPoint = (clientX, clientY) => {
        const rect = touchJoyBase.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        let dx = clientX - cx;
        let dy = clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > maxRadius) {
          dx = (dx / dist) * maxRadius;
          dy = (dy / dist) * maxRadius;
        }
        joyVec.x = dx / maxRadius;
        joyVec.y = dy / maxRadius;
        touchJoyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      };

      const resetStick = () => {
        joyPointerId = null;
        joyVec.x = 0;
        joyVec.y = 0;
        touchJoyKnob.style.transform = 'translate(0px, 0px)';
        touchJoyBase.classList.remove('active');
      };

      touchJoyBase.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        joyPointerId = e.pointerId;
        touchJoyBase.classList.add('active');
        try { touchJoyBase.setPointerCapture(e.pointerId); } catch (_) {}
        updateStickFromPoint(e.clientX, e.clientY);
      });

      touchJoyBase.addEventListener('pointermove', (e) => {
        if (joyPointerId !== e.pointerId) return;
        e.preventDefault();
        updateStickFromPoint(e.clientX, e.clientY);
      });

      touchJoyBase.addEventListener('pointerup', (e) => { if (joyPointerId === e.pointerId) resetStick(); });
      touchJoyBase.addEventListener('pointercancel', (e) => { if (joyPointerId === e.pointerId) resetStick(); });
    }

    if (btnTouchE) btnTouchE.addEventListener('click', triggerInteractNearby);
    if (btnTouchMic) btnTouchMic.addEventListener('click', () => btnMic.click());

    window.addEventListener('keydown', (e) => {
      if (!running) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      keys[e.code] = true;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (e.code === 'KeyE') triggerInteractNearby();
    });
    window.addEventListener('keyup', (e) => { keys[e.code] = false; });

    // Toolbar controls
    roomSelect.addEventListener('change', () => teleportToRoom(roomSelect.value));
    sizeSlider.addEventListener('input', () => {
      player.scale = Math.max(0.6, Math.min(1.6, parseFloat(sizeSlider.value)));
      sizeVal.textContent = `${player.scale.toFixed(1)}×`;
    });
    skinSelect.addEventListener('change', () => { player.skin = skinSelect.value; app.playBlip(580); });

    btnSpatialAudio.addEventListener('click', () => {
      if (audio.enabled) {
        audio.stop();
        btnSpatialAudio.textContent = '🎧 3D-Звук: ВЫКЛ';
        btnSpatialAudio.classList.remove('active');
      } else {
        audio.start(getLayout().vinyl, neighbor);
        markAudioActiveUI();
        app.showToast('🎧 Бинауральный 3D-звук активен!');
      }
    });

    // Live 3D Microphone Voice Chat Toggle!
    btnMic.addEventListener('click', async () => {
      try {
        const active = await audio.toggleMic(() => {
          // Offer WebRTC audio connection to every live peer currently in this room
          for (const peerKey of remotePeers.keys()) {
            audio.initiateVoiceOffer(peerKey, (to, sig) => rtRoomHandle?.sendRtcSignal(to, sig));
          }
        });
        btnMic.textContent = active ? '🎙 Микрофон: ВКЛ ●' : '🎙 Микрофон';
        btnMic.classList.toggle('active', active);
        if (btnTouchMic) btnTouchMic.classList.toggle('active', active);
        broadcastMyState(true);
        app.showToast(active ? '🎙 Микрофон включён — ваш голос передаётся в 3D-звуке!' : '🎙 Микрофон выключен');
      } catch (err) {
        app.showToast(err.message || 'Не удалось включить микрофон');
      }
    });

    btnNeighborMove.addEventListener('click', () => {
      const layout = getLayout();
      neighbor.inNextRoom = !neighbor.inNextRoom;
      const dest = neighbor.inNextRoom ? layout.neighborFar : layout.neighborHome;
      neighbor.targetX = dest.x; neighbor.targetY = dest.y;
      neighbor.bubble = neighbor.inNextRoom ? 'ухожу за стену — звук станет глуше!' : 'вернулся в общую зону!';
      neighbor.bubbleUntil = Date.now() + 5000;
      app.playBlip(660);
    });

    btnWebcam.addEventListener('click', async () => {
      if (webcamStream) {
        webcamStream.getTracks().forEach((t) => t.stop());
        webcamStream = null; roomWebVid.srcObject = null;
        btnWebcam.textContent = '🎥 Вебка';
        btnWebcam.classList.remove('active');
        return;
      }
      if (!navigator.mediaDevices?.getUserMedia) { app.showToast('Веб-камера недоступна'); return; }
      try {
        webcamStream = await navigator.mediaDevices.getUserMedia({ video: { width: 240, height: 240 }, audio: false });
        roomWebVid.srcObject = webcamStream;
        await roomWebVid.play();
        btnWebcam.textContent = '🎥 Вебка ●';
        btnWebcam.classList.add('active');
      } catch (_) { app.showToast('Нет доступа к веб-камере'); }
    });

    btnOpenGame.addEventListener('click', () => gameModal.open());
    btnOpenTv.addEventListener('click', () => tvModal.openRemote());
    btnOpenSpeaker.addEventListener('click', () => speakerModal.open());

    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const txt = chatInput.value.trim();
      if (!txt) return;
      player.bubble = txt; player.bubbleUntil = Date.now() + 5500;
      chatInput.value = ''; app.playBlip(680);
      broadcastMyState(true);
    });

    document.querySelectorAll('.room-emote-btn').forEach((btn) =>
      btn.addEventListener('click', () => {
        player.bubble = btn.dataset.emote; player.bubbleUntil = Date.now() + 4000;
        app.playBlip(700); broadcastMyState(true);
      })
    );

    // Private Room Creation (now supports all 4 architectural themes!)
    btnNewRoom.addEventListener('click', () => { privName.value = ''; privCode.value = ''; privModal.classList.remove('hidden'); });
    privClose.addEventListener('click', () => privModal.classList.add('hidden'));
    privModal.addEventListener('click', (e) => { if (e.target === privModal) privModal.classList.add('hidden'); });
    privForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = privName.value.trim();
      if (!name) return;
      const me = app.getCurrentUser();
      try {
        const res = await window.GranAPI.createRoom({
          name, ownerId: me?.id || null, ownerNick: me?.nick || 'Аноним',
          isPrivate: true, accessCode: privCode.value.trim(), theme: privTheme.value,
        });
        activeRoomId = res.id;
        app.applyBootstrap(res.bootstrap);
        teleportToRoom(res.id);
        privModal.classList.add('hidden');
        app.showToast(`🔒 Личная комната «${name}» создана!`);
      } catch (err) { app.showToast('Ошибка: ' + err.message); }
    });

    // Room Invite Modal
    btnInviteRoom.addEventListener('click', () => {
      const room = getCurrentRoom();
      if (!room) return;
      invLinkInput.value = `${window.location.origin}/?room=${encodeURIComponent(room.id)}`;
      const me = app.getCurrentUser();
      invFriendsList.innerHTML = '';
      const peers = app.getState().profiles.filter((p) => !me || p.id !== me.id);
      if (!me) {
        invFriendsList.innerHTML = '<div class="qa-q">Войди в аккаунт, чтобы отправлять приглашения в ЛС!</div>';
      } else {
        peers.forEach((peer) => {
          const row = document.createElement('div');
          row.className = 'invite-friend-row';
          row.innerHTML = `<span><strong>${peer.nick}</strong> (@${peer.login})</span><button type="button" class="retro-chip-btn dark-chip">✉ Пригласить</button>`;
          row.querySelector('button').addEventListener('click', async () => {
            try {
              const res = await window.GranAPI.sendMessage({ fromId: me.id, toId: peer.id, type: 'room_invite', text: room.name, nick: room.id });
              app.applyBootstrap(res.bootstrap);
              app.playBlip(740);
              app.showToast(`✉ Приглашение отправлено ${peer.nick} в ЛС!`);
            } catch (err) { app.showToast('Ошибка: ' + err.message); }
          });
          invFriendsList.appendChild(row);
        });
      }
      invModal.classList.remove('hidden');
    });
    invClose.addEventListener('click', () => invModal.classList.add('hidden'));
    invModal.addEventListener('click', (e) => { if (e.target === invModal) invModal.classList.add('hidden'); });
    invCopyBtn.addEventListener('click', () => { navigator.clipboard?.writeText(invLinkInput.value).catch(() => {}); app.showToast('🔗 Ссылка скопирована!'); });

    // Portal Bind-Door Creation
    btnAddPortal.addEventListener('click', () => {
      const others = (app.getState().rooms || []).filter((r) => r.id !== activeRoomId);
      if (!others.length) { app.showToast('Нет другой комнаты для привязки'); return; }
      portalTargetSel.innerHTML = others.map((r) => `<option value="${r.id}">${r.isPrivate ? '🔒 ' : '🏠 '}${r.name}</option>`).join('');
      portalLabelIn.value = '';
      portalModal.classList.remove('hidden');
    });
    portalClose.addEventListener('click', () => portalModal.classList.add('hidden'));
    portalModal.addEventListener('click', (e) => { if (e.target === portalModal) portalModal.classList.add('hidden'); });
    portalForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const me = app.getCurrentUser();
      try {
        const res = await window.GranAPI.createPortal({
          fromRoomId: activeRoomId, toRoomId: portalTargetSel.value, label: portalLabelIn.value.trim(),
          x: Math.max(54, Math.min(WORLD_W - 54, player.x)), y: Math.max(60, Math.min(WORLD_H - 64, player.y)),
          createdBy: me ? me.nick : 'Аноним',
        });
        app.applyBootstrap(res.bootstrap);
        portalModal.classList.add('hidden');
        app.playBlip(760);
        app.showToast('🚪 Дверь-бинд установлена!');
      } catch (err) { app.showToast('Ошибка: ' + err.message); }
    });

    return {
      enter(optionalRoomId) {
        if (optionalRoomId) activeRoomId = optionalRoomId;
        syncRoomSelector();
        const layout = getLayout();
        player.x = layout.spawn.x; player.y = layout.spawn.y;
        neighbor.x = layout.neighborHome.x; neighbor.y = layout.neighborHome.y;
        neighbor.targetX = neighbor.x; neighbor.targetY = neighbor.y;
        connectRoomRealtime(activeRoomId);
        tvModal.syncFromRoomRecord(getCurrentRoom());
        if (!running) { running = true; loop(); }
      },
      leave() {
        running = false;
        joyVec.x = 0; joyVec.y = 0;
        if (touchJoyKnob) touchJoyKnob.style.transform = 'translate(0px, 0px)';
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        if (window.GranAPI?.leaveRoomRealtime) window.GranAPI.leaveRoomRealtime();
        rtRoomHandle = null;
        tvModal.stopLocal();
        audio.closeAllVoicePeers();
        if (audio.enabled) {
          audio.stop();
          btnSpatialAudio.textContent = '🎧 3D-Звук: ВЫКЛ';
          btnSpatialAudio.classList.remove('active');
        }
      },
      sync() {
        syncRoomSelector();
        if (running) tvModal.syncFromRoomRecord(getCurrentRoom());
      },
      openRoomById(rid) { teleportToRoom(rid); },
    };
  }

  window.GranRooms = { initRooms };
})();
