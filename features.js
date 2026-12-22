/**
 * ГРАНЬ // /ankety/ — 5 Creative Features Module
 * 1. Analog Photobooth (Webcam + Upload + Film Filters + Grain + Light Leak + Stickers)
 * 2. Duet Photo-Booth Strips
 * 3. Cozy /b/ Mini-Threads (>>No. replies + > greentext + Polaroid attachments)
 * 4. Constellation Connection Map (Interactive HTML5 Canvas Graph)
 * 5. Time Capsules (Live countdown + Wax-seal crack + Polaroid reveal)
 */
(() => {
  'use strict';

  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatBodyWithGreentext(text) {
    return String(text || '')
      .split('\n')
      .map((line) => {
        const safe = esc(line).replace(/&gt;&gt;(\d+)/g, '<span class="quote-link">&gt;&gt;$1</span>');
        if (line.trim().startsWith('>') && !line.trim().startsWith('>>')) {
          return `<span class="gt-line">${safe}</span>`;
        }
        return safe;
      })
      .join('<br/>');
  }

  function formatCountdown(msLeft) {
    if (msLeft <= 0) return '00:00';
    const totalSec = Math.ceil(msLeft / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) return `${hrs}ч ${String(mins).padStart(2, '0')}м`;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  // =========================================================================
  // FEATURE 1: ANALOG PHOTOBOOTH (Webcam / Upload + Live Canvas Effects)
  // =========================================================================

  let boothStream = null;
  let boothRaf = null;
  let boothImage = null;
  let boothFilter = 'sx70';
  let boothStickers = [];
  let boothOnApply = null;

  function loadImgObj(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function stopBoothCamera() {
    if (boothRaf) cancelAnimationFrame(boothRaf);
    boothRaf = null;
    if (boothStream) {
      boothStream.getTracks().forEach((t) => t.stop());
      boothStream = null;
    }
    const vid = document.getElementById('booth-video');
    if (vid) vid.srcObject = null;
  }

  function drawBoothFrame() {
    const canvas = document.getElementById('booth-canvas');
    const vid = document.getElementById('booth-video');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    ctx.save();
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#182b3e';
    ctx.fillRect(0, 0, W, H);

    // Filter string
    if (boothFilter === 'sx70') ctx.filter = 'contrast(1.08) saturate(0.92) sepia(0.24) brightness(1.02)';
    else if (boothFilter === 'mint') ctx.filter = 'contrast(1.08) saturate(0.9) hue-rotate(-14deg) brightness(1.05)';
    else if (boothFilter === 'noir') ctx.filter = 'grayscale(0.9) contrast(1.32) brightness(0.96)';
    else if (boothFilter === 'vhs') ctx.filter = 'contrast(1.18) saturate(1.32) hue-rotate(8deg)';
    else ctx.filter = 'none';

    const src = boothStream && vid.readyState >= 2 ? vid : boothImage;
    if (src) {
      const sw = src.videoWidth || src.naturalWidth || W;
      const sh = src.videoHeight || src.naturalHeight || H;
      const side = Math.min(sw, sh);
      const sx = (sw - side) * 0.5;
      const sy = (sh - side) * 0.5;
      ctx.drawImage(src, sx, sy, side, side, 0, 0, W, H);
    }
    ctx.filter = 'none';

    // VHS scanlines
    if (boothFilter === 'vhs') {
      ctx.fillStyle = 'rgba(20, 40, 80, 0.14)';
      for (let y = 0; y < H; y += 5) ctx.fillRect(0, y, W, 2);
    }

    // Warm orange analog light leak
    if (document.getElementById('booth-leak')?.checked) {
      const grad = ctx.createLinearGradient(0, 0, W * 0.65, H * 0.6);
      grad.addColorStop(0, 'rgba(243, 131, 40, 0.42)');
      grad.addColorStop(0.35, 'rgba(255, 195, 110, 0.16)');
      grad.addColorStop(1, 'rgba(243, 131, 40, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    // Film grain overlay
    if (document.getElementById('booth-grain')?.checked) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      for (let i = 0; i < 650; i++) {
        ctx.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5);
      }
    }

    // Vignette
    const vig = ctx.createRadialGradient(W / 2, H / 2, W * 0.25, W / 2, H / 2, W * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(10, 20, 34, 0.42)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    // Date stamp
    if (document.getElementById('booth-date')?.checked) {
      const d = new Date();
      const stamp = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getFullYear()).slice(-2)}`;
      ctx.font = 'bold 18px monospace';
      ctx.fillStyle = 'rgba(255, 165, 68, 0.92)';
      ctx.textAlign = 'right';
      ctx.fillText(stamp, W - 16, H - 16);
    }

    // Stamped stickers
    boothStickers.forEach((st) => {
      ctx.save();
      ctx.translate(st.x, st.y);
      ctx.rotate(st.rot);
      ctx.font = 'bold 16px monospace';
      const tw = ctx.measureText(st.label).width;
      ctx.fillStyle = 'rgba(17, 39, 87, 0.88)';
      ctx.strokeStyle = '#8fd4aa';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-tw / 2 - 10, -15, tw + 20, 30, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fbf9f4';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.label, 0, 1);
      ctx.restore();
    });

    ctx.restore();
    if (boothStream) {
      boothRaf = requestAnimationFrame(drawBoothFrame);
    }
  }

  function initPhotobooth(app) {
    const modal = document.getElementById('photobooth-modal');
    const closeBtn = document.getElementById('btn-close-booth');
    const webcamBtn = document.getElementById('btn-booth-webcam');
    const fileInput = document.getElementById('booth-file-input');
    const snapBtn = document.getElementById('btn-booth-snap');
    const cdEl = document.getElementById('booth-countdown');

    function close() {
      stopBoothCamera();
      modal.classList.add('hidden');
    }

    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

    document.querySelectorAll('#booth-filters [data-bf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        boothFilter = btn.dataset.bf;
        document.querySelectorAll('#booth-filters [data-bf]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        drawBoothFrame();
      });
    });

    ['booth-grain', 'booth-leak', 'booth-date'].forEach((id) => {
      document.getElementById(id)?.addEventListener('change', drawBoothFrame);
    });

    document.querySelectorAll('#booth-stickers [data-st]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.st;
        if (val === 'CLEAR') {
          boothStickers = [];
        } else {
          boothStickers.push({
            label: val,
            x: 85 + Math.random() * 250,
            y: 65 + Math.random() * 260,
            rot: (Math.random() - 0.5) * 0.28,
          });
        }
        app.playBlip(640);
        drawBoothFrame();
      });
    });

    webcamBtn.addEventListener('click', async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        app.showToast('Веб-камера недоступна — используй «↑ Своё фото» или готовый кадр!');
        return;
      }
      try {
        stopBoothCamera();
        boothStream = await navigator.mediaDevices.getUserMedia({ video: { width: 480, height: 480 }, audio: false });
        const vid = document.getElementById('booth-video');
        vid.srcObject = boothStream;
        await vid.play();
        webcamBtn.textContent = '🎥 Камера активна ●';
        drawBoothFrame();
      } catch (_) {
        app.showToast('Нет доступа к веб-камере — можно редактировать любое фото!');
      }
    });

    fileInput.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = async () => {
        stopBoothCamera();
        boothImage = await loadImgObj(r.result);
        drawBoothFrame();
      };
      r.readAsDataURL(f);
    });

    snapBtn.addEventListener('click', () => {
      // Quick 3-2-1 shutter feel (fast 350ms steps so it's snappy!)
      let count = 3;
      cdEl.textContent = String(count);
      cdEl.classList.remove('hidden');
      app.playBlip(520);
      const t = setInterval(() => {
        count--;
        if (count > 0) {
          cdEl.textContent = String(count);
          app.playBlip(580);
        } else {
          clearInterval(t);
          cdEl.classList.add('hidden');
          drawBoothFrame();
          app.playPolaroidSound();
          const canvas = document.getElementById('booth-canvas');
          const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
          if (boothOnApply) boothOnApply(dataUrl);
          close();
          app.showToast('📷 Кадр из фотобудки добавлен в анкету!');
        }
      }, 320);
    });

    return {
      async open(initialPhotoUrl, onApply) {
        boothOnApply = onApply;
        boothStickers = [];
        boothFilter = 'sx70';
        webcamBtn.textContent = '🎥 Включить веб-камеру';
        boothImage = await loadImgObj(initialPhotoUrl || 'assets/logo.jpg');
        modal.classList.remove('hidden');
        drawBoothFrame();
      },
    };
  }

  // =========================================================================
  // FEATURE 2: DUET PHOTO-BOOTH STRIPS
  // =========================================================================

  function renderDuets(app) {
    const box = document.getElementById('duets-list');
    if (!box) return;
    const { duets, profiles } = app.getState();
    box.innerHTML = '';

    if (!duets || duets.length === 0) {
      box.innerHTML = '<div class="qa-q">Пока нет дуэтов — открой любую анкету и нажми «🎞 Дуэт-стрип»!</div>';
      return;
    }

    duets.forEach((d) => {
      const a = profiles.find((p) => p.id === d.userAId);
      const b = profiles.find((p) => p.id === d.userBId);
      if (!a || !b) return;
      const el = document.createElement('div');
      el.className = 'duet-strip-card';
      el.innerHTML = `
        <span class="duet-sticker-tag">${esc(d.sticker)}</span>
        <div class="duet-frames">
          <img src="${a.photo}" alt="${esc(a.nick)}" class="duet-photo" data-open="${a.id}" />
          <img src="${b.photo}" alt="${esc(b.nick)}" class="duet-photo" data-open="${b.id}" />
        </div>
        <div class="duet-names">${esc(a.nick)} × ${esc(b.nick)}</div>
        <div class="duet-caption-text">&gt; ${esc(d.caption)}</div>
        <div class="duet-meta">
          <span>химия: ${d.compatPct}%</span>
          <span>${esc(d.dateStamp)}</span>
        </div>
      `;
      el.querySelectorAll('[data-open]').forEach((img) => {
        img.addEventListener('click', () => app.openDossier(img.dataset.open));
      });
      box.appendChild(el);
    });
  }

  function initDuetModal(app) {
    const modal = document.getElementById('duet-modal');
    const closeBtn = document.getElementById('btn-close-duet');
    const form = document.getElementById('duet-form');
    const slot = document.getElementById('duet-preview-slot');
    const capIn = document.getElementById('duet-caption');
    const stickerSel = document.getElementById('duet-sticker');
    let targetId = null;

    function close() { modal.classList.add('hidden'); }
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const me = app.getCurrentUser();
      const peer = app.getState().profiles.find((p) => p.id === targetId);
      if (!me || !peer) return;
      const compat = app.computeCompatibility(me, peer);
      try {
        const res = await window.GranAPI.createDuet({
          userAId: me.id,
          userBId: peer.id,
          caption: capIn.value.trim(),
          sticker: stickerSel.value,
          compatPct: compat,
        });
        app.applyBootstrap(res.bootstrap);
        close();
        app.playPolaroidSound();
        app.showToast(`🎞 Дуэт-стрип ${me.nick} × ${peer.nick} повешен на доску!`);
      } catch (err) {
        app.showToast('Ошибка создания дуэта: ' + err.message);
      }
    });

    return {
      open(peerId) {
        const me = app.getCurrentUser();
        if (!me) {
          app.showToast('Сначала войди или создай анкету, чтобы делать дуэт-стрипы!');
          app.openLoginModal();
          return;
        }
        const peer = app.getState().profiles.find((p) => p.id === peerId);
        if (!peer) return;
        targetId = peerId;
        const compat = app.computeCompatibility(me, peer);
        capIn.value = `${me.identity} × ${peer.identity} — совпадение на ${compat}%`;
        slot.innerHTML = `
          <div class="duet-strip-card" style="width:240px">
            <div class="duet-frames">
              <img src="${me.photo}" class="duet-photo" alt="" />
              <img src="${peer.photo}" class="duet-photo" alt="" />
            </div>
            <div class="duet-names">${esc(me.nick)} × ${esc(peer.nick)}</div>
            <div class="duet-meta"><span>химия: ${compat}%</span><span>GRAN-DUET</span></div>
          </div>
        `;
        modal.classList.remove('hidden');
      },
    };
  }

  // =========================================================================
  // FEATURE 3: COZY /b/ MINI-THREADS
  // =========================================================================

  function initThreads(app) {
    const toggleBtn = document.getElementById('btn-toggle-new-thread');
    const form = document.getElementById('new-thread-form');
    const tTitle = document.getElementById('t-title');
    const tTag = document.getElementById('t-tag');
    const tBody = document.getElementById('t-body');
    const tAttach = document.getElementById('t-attach-polaroid');

    toggleBtn.addEventListener('click', () => {
      form.classList.toggle('hidden');
      if (!form.classList.contains('hidden')) tTitle.focus();
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const me = app.getCurrentUser();
      const title = tTitle.value.trim();
      const body = tBody.value.trim();
      if (!title || !body) return;
      try {
        const res = await window.GranAPI.createThread({
          authorId: me ? me.id : null,
          authorNick: me ? me.nick : 'Аноним',
          authorPhoto: me ? me.photo : 'assets/logo.jpg',
          tag: tTag.value,
          title,
          body,
          attachPolaroid: tAttach.checked,
        });
        tTitle.value = '';
        tBody.value = '';
        form.classList.add('hidden');
        app.applyBootstrap(res.bootstrap);
        app.playBlip(680);
        app.showToast('🧵 Тред опубликован в базе!');
      } catch (err) {
        app.showToast('Ошибка: ' + err.message);
      }
    });
  }

  function renderThreads(app) {
    const list = document.getElementById('threads-list');
    if (!list) return;
    const { threads } = app.getState();
    list.innerHTML = '';

    threads.forEach((t) => {
      const card = document.createElement('article');
      card.className = 'thread-card';
      const thumbHtml = t.attachPolaroid && t.authorPhoto
        ? `<div class="thread-polaroid-thumb" data-author-id="${esc(t.authorId || '')}"><img src="${t.authorPhoto}" alt="" /></div>`
        : '';

      const repliesHtml = (t.replies || [])
        .map((r) => `
          <div class="reply-item">
            <div class="reply-meta">
              <strong class="thread-author">${esc(r.authorNick)}</strong>
              <span>${esc(r.createdLabel)}</span>
              <button type="button" class="thread-post-no" data-quote-no="${r.postNo}" data-thread-id="${t.id}">No.${r.postNo}</button>
            </div>
            <div class="thread-text">${formatBodyWithGreentext(r.body)}</div>
          </div>
        `)
        .join('');

      card.innerHTML = `
        <div class="thread-head">
          <span class="thread-tag">[${esc(t.tag)}]</span>
          <span class="thread-title">${esc(t.title)}</span>
          <span class="thread-author">${esc(t.authorNick)}</span>
          <span>${esc(t.createdLabel)}</span>
          <button type="button" class="thread-post-no" data-quote-no="${t.postNo}" data-thread-id="${t.id}">No.${t.postNo}</button>
        </div>
        <div class="thread-body-row">
          ${thumbHtml}
          <div class="thread-text">${formatBodyWithGreentext(t.body)}</div>
        </div>
        <div class="thread-replies">${repliesHtml}</div>
        <form class="reply-form" data-reply-thread="${t.id}">
          <input type="text" maxlength="280" placeholder="Ответить в тред (поддерживает >>${t.postNo} и > greentext)..." required />
          <button type="submit" class="retro-chip-btn dark-chip">Ответить</button>
        </form>
      `;

      const thumb = card.querySelector('.thread-polaroid-thumb');
      if (thumb && thumb.dataset.authorId) {
        thumb.addEventListener('click', () => app.openDossier(thumb.dataset.authorId));
      }

      const replyForm = card.querySelector('.reply-form');
      const replyInput = replyForm.querySelector('input');

      card.querySelectorAll('[data-quote-no]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const prefix = `>>${btn.dataset.quoteNo} `;
          if (!replyInput.value.includes(prefix)) {
            replyInput.value = prefix + replyInput.value;
          }
          replyInput.focus();
        });
      });

      replyForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const txt = replyInput.value.trim();
        if (!txt) return;
        const me = app.getCurrentUser();
        const m = txt.match(/>>(\d+)/);
        try {
          const res = await window.GranAPI.replyThread({
            threadId: t.id,
            authorId: me ? me.id : null,
            authorNick: me ? me.nick : 'Аноним',
            replyToNo: m ? Number(m[1]) : null,
            body: txt,
          });
          replyInput.value = '';
          app.applyBootstrap(res.bootstrap);
          app.playBlip(640);
        } catch (err) {
          app.showToast('Ошибка ответа: ' + err.message);
        }
      });

      list.appendChild(card);
    });
  }

  // =========================================================================
  // FEATURE 4: CONSTELLATION CONNECTION MAP (Interactive Canvas Graph)
  // =========================================================================

  let mapNodes = [];
  let mapEdges = [];
  let mapImgCache = new Map();
  let mapDragNode = null;
  let mapHoverNode = null;
  let mapDownPos = null;
  let mapInitialized = false;

  const ENERGY_COLORS = {
    chaos: '#f38328',
    night: '#4c80e8',
    cozy: '#8fd4aa',
    debate: '#e05263',
  };

  function buildConstellationData(app, width, height) {
    const { profiles, follows } = app.getState();
    const cx = width * 0.5;
    const cy = height * 0.5;
    const radius = Math.min(width, height) * 0.34;

    const prevMap = new Map(mapNodes.map((n) => [n.id, n]));
    mapNodes = profiles.map((p, i) => {
      const angle = (i / Math.max(1, profiles.length)) * Math.PI * 2 - Math.PI / 2;
      const old = prevMap.get(p.id);
      if (!mapImgCache.has(p.photo)) {
        const img = new Image();
        img.src = p.photo;
        img.onload = () => drawConstellation(app);
        mapImgCache.set(p.photo, img);
      }
      return {
        id: p.id,
        profile: p,
        x: old ? Math.max(46, Math.min(width - 46, old.x)) : cx + Math.cos(angle) * radius,
        y: old ? Math.max(46, Math.min(height - 46, old.y)) : cy + Math.sin(angle) * radius,
        r: app.getCurrentUser()?.id === p.id ? 30 : 25,
      };
    });

    mapEdges = [];
    const seen = new Set();
    for (let i = 0; i < profiles.length; i++) {
      for (let j = i + 1; j < profiles.length; j++) {
        const a = profiles[i];
        const b = profiles[j];
        const mAB = app.computeMatch(a, b);
        const mBA = app.computeMatch(b, a);
        const subAB = (follows[a.id] || []).includes(b.id);
        const subBA = (follows[b.id] || []).includes(a.id);

        if (mAB.matched || mBA.matched) {
          const isRom = mAB.type === 'romantic' || mAB.type === 'mutual' || mBA.type === 'romantic';
          mapEdges.push({ a: a.id, b: b.id, kind: isRom ? 'rom' : 'plat' });
          seen.add(`${a.id}|${b.id}`);
        }
        if ((subAB || subBA) && !seen.has(`${a.id}|${b.id}`)) {
          mapEdges.push({ a: a.id, b: b.id, kind: 'sub' });
        }
      }
    }
  }

  function drawConstellation(app) {
    const canvas = document.getElementById('constellation-canvas');
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
    }

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    // Subtle background coordinate grid & stars
    ctx.strokeStyle = 'rgba(143, 212, 170, 0.07)';
    ctx.lineWidth = 1;
    for (let x = 0; x < rect.width; x += 44) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, rect.height); ctx.stroke();
    }
    for (let y = 0; y < rect.height; y += 44) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(rect.width, y); ctx.stroke();
    }

    const nodeById = new Map(mapNodes.map((n) => [n.id, n]));

    // Draw connection threads
    mapEdges.forEach((e) => {
      const na = nodeById.get(e.a);
      const nb = nodeById.get(e.b);
      if (!na || !nb) return;
      const highlight = mapHoverNode && (mapHoverNode.id === na.id || mapHoverNode.id === nb.id);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(na.x, na.y);
      ctx.lineTo(nb.x, nb.y);
      if (e.kind === 'rom') {
        ctx.strokeStyle = highlight ? '#ff9d4d' : 'rgba(243, 131, 40, 0.72)';
        ctx.lineWidth = highlight ? 3.2 : 2.1;
      } else if (e.kind === 'plat') {
        ctx.strokeStyle = highlight ? '#b4e9c8' : 'rgba(143, 212, 170, 0.68)';
        ctx.lineWidth = highlight ? 2.8 : 1.9;
      } else {
        ctx.strokeStyle = highlight ? '#ffffff' : 'rgba(191, 226, 255, 0.5)';
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = highlight ? 2.2 : 1.4;
      }
      ctx.stroke();
      ctx.restore();
    });

    // Draw Polaroid portrait nodes
    const meId = app.getCurrentUser()?.id;
    mapNodes.forEach((n) => {
      const p = n.profile;
      const isHover = mapHoverNode && mapHoverNode.id === n.id;
      const ringCol = ENERGY_COLORS[p.energy] || '#8fd4aa';

      ctx.save();
      if (isHover || n.id === meId) {
        ctx.shadowColor = ringCol;
        ctx.shadowBlur = 18;
      }
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r + 3, 0, Math.PI * 2);
      ctx.fillStyle = n.id === meId ? '#ffffff' : ringCol;
      ctx.fill();
      ctx.restore();

      // Clipped circular avatar
      ctx.save();
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.clip();
      const img = mapImgCache.get(p.photo);
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, n.x - n.r, n.y - n.r, n.r * 2, n.r * 2);
      } else {
        ctx.fillStyle = '#2c4354';
        ctx.fill();
      }
      ctx.restore();

      // Label pill below node
      ctx.font = 'bold 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#f6f3eb';
      ctx.fillText(p.nick, n.x, n.y + n.r + 16);
      ctx.font = '10px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#93d6ac';
      ctx.fillText(p.identity || 'человек', n.x, n.y + n.r + 29);
    });
  }

  function initConstellation(app) {
    const canvas = document.getElementById('constellation-canvas');
    const tooltip = document.getElementById('map-tooltip');
    const recenterBtn = document.getElementById('btn-map-recenter');
    if (!canvas || mapInitialized) return;
    mapInitialized = true;

    function getPt(e) {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    function hitNode(pt) {
      for (let i = mapNodes.length - 1; i >= 0; i--) {
        const n = mapNodes[i];
        if (Math.hypot(pt.x - n.x, pt.y - n.y) <= n.r + 6) return n;
      }
      return null;
    }

    canvas.addEventListener('pointerdown', (e) => {
      const pt = getPt(e);
      mapDownPos = pt;
      mapDragNode = hitNode(pt);
    });

    canvas.addEventListener('pointermove', (e) => {
      const pt = getPt(e);
      if (mapDragNode) {
        const r = canvas.getBoundingClientRect();
        mapDragNode.x = Math.max(36, Math.min(r.width - 36, pt.x));
        mapDragNode.y = Math.max(36, Math.min(r.height - 46, pt.y));
        drawConstellation(app);
        return;
      }
      const h = hitNode(pt);
      if (h !== mapHoverNode) {
        mapHoverNode = h;
        drawConstellation(app);
      }
      if (h) {
        const me = app.getCurrentUser();
        const compat = me && me.id !== h.id ? ` • совместимость ${app.computeCompatibility(me, h.profile)}%` : '';
        tooltip.innerHTML = `<strong>${esc(h.profile.nick)}</strong> (@${esc(h.profile.login)})<br/>id: ${esc(h.profile.identity)}${compat}<br/><em>Клик — открыть полароид</em>`;
        tooltip.style.left = `${Math.min(pt.x + 14, canvas.parentElement.clientWidth - 220)}px`;
        tooltip.style.top = `${Math.max(10, pt.y - 12)}px`;
        tooltip.classList.remove('hidden');
      } else {
        tooltip.classList.add('hidden');
      }
    });

    canvas.addEventListener('pointerup', (e) => {
      const pt = getPt(e);
      if (mapDragNode && mapDownPos && Math.hypot(pt.x - mapDownPos.x, pt.y - mapDownPos.y) < 6) {
        app.openDossier(mapDragNode.id);
      }
      mapDragNode = null;
    });

    recenterBtn.addEventListener('click', () => {
      mapNodes = [];
      renderConstellation(app);
    });

    window.addEventListener('resize', () => {
      if (!document.getElementById('view-map').classList.contains('hidden')) {
        drawConstellation(app);
      }
    });
  }

  function renderConstellation(app) {
    initConstellation(app);
    const canvas = document.getElementById('constellation-canvas');
    if (!canvas) return;
    const r = canvas.parentElement.getBoundingClientRect();
    buildConstellationData(app, Math.max(r.width, 600), Math.max(r.height, 440));
    drawConstellation(app);
  }

  // =========================================================================
  // FEATURE 5: TIME CAPSULES (Live Countdown + Wax-Seal Open & Develop!)
  // =========================================================================

  let capsuleTickTimer = null;

  function renderCapsules(app) {
    const box = document.getElementById('capsules-list');
    if (!box) return;
    const { capsules } = app.getState();
    const now = Date.now();
    box.innerHTML = '';

    if (!capsules || capsules.length === 0) {
      box.innerHTML = '<div class="qa-q">Нет капсул времени — запечатай первую!</div>';
      return;
    }

    capsules.forEach((c) => {
      const left = c.unlockAt - now;
      const ready = left <= 0;
      const el = document.createElement('div');
      el.className = 'capsule-envelope' + (ready ? ' ready' : '');
      el.innerHTML = `
        <div class="capsule-left">
          <div class="capsule-seal">${ready ? '🔓' : '🔒'}</div>
          <div>
            <div class="capsule-title">${esc(c.title)}</div>
            <div class="capsule-sub">от ${esc(c.authorNick)} • кому: ${esc(c.targetNick)}</div>
          </div>
        </div>
        ${
          ready
            ? `<button type="button" class="retro-action-btn small" data-open-cap="${c.id}">Вскрыть!</button>`
            : `<span class="capsule-timer" data-cap-unlock="${c.unlockAt}">⏳ ${formatCountdown(left)}</span>`
        }
      `;
      const btn = el.querySelector('[data-open-cap]');
      if (btn) {
        btn.addEventListener('click', () => {
          app.openCapsulePolaroid(c);
        });
      }
      box.appendChild(el);
    });

    // Live 1s countdown ticker
    if (!capsuleTickTimer) {
      capsuleTickTimer = setInterval(() => {
        const nowMs = Date.now();
        let needsRerender = false;
        document.querySelectorAll('[data-cap-unlock]').forEach((span) => {
          const left = Number(span.dataset.capUnlock) - nowMs;
          if (left <= 0) needsRerender = true;
          else span.textContent = `⏳ ${formatCountdown(left)}`;
        });
        if (needsRerender) renderCapsules(app);
      }, 1000);
    }
  }

  function initCapsuleModal(app) {
    const modal = document.getElementById('capsule-modal');
    const closeBtn = document.getElementById('btn-close-capsule');
    const form = document.getElementById('capsule-form');
    const titleIn = document.getElementById('cap-title');
    const targetIn = document.getElementById('cap-target');
    const msgIn = document.getElementById('cap-message');
    const delaySel = document.getElementById('cap-delay');

    function close() { modal.classList.add('hidden'); }
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const me = app.getCurrentUser();
      const title = titleIn.value.trim();
      const message = msgIn.value.trim();
      if (!title || !message) return;
      try {
        const res = await window.GranAPI.createCapsule({
          authorId: me ? me.id : null,
          authorNick: me ? me.nick : 'Аноним',
          targetNick: targetIn.value.trim() || 'для всей доски',
          title,
          message,
          photo: me ? me.photo : 'assets/logo.jpg',
          filter: me ? me.filter : 'vintage',
          delaySeconds: Number(delaySel.value || 12),
        });
        titleIn.value = '';
        targetIn.value = '';
        msgIn.value = '';
        close();
        app.applyBootstrap(res.bootstrap);
        app.playBlip(720);
        app.showToast('⏳ Капсула времени запечатана сургучной печатью!');
      } catch (err) {
        app.showToast('Ошибка создания капсулы: ' + err.message);
      }
    });

    return {
      open() {
        modal.classList.remove('hidden');
        setTimeout(() => titleIn.focus(), 50);
      },
    };
  }

  window.GranFeatures = {
    initPhotobooth,
    initDuetModal,
    initThreads,
    initCapsuleModal,
    renderDuets,
    renderThreads,
    renderConstellation,
    renderCapsules,
  };
})();
