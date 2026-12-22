/**
 * ГРАНЬ // /ankety/ — Hardened Cloud Supabase Data & Realtime Layer
 * - Cryptographic 256-bit session tokens via `x-gran-session` header (revoked on logout)
 * - Strict RLS on private DMs (`messages`), follows, votes, sparks & private room codes
 * - Server-side rate limiting, CHECK length validation & 3MB image-only Storage limits
 * - Capped pagination queries ready for production traffic on Render Static Site
 */
(() => {
  'use strict';

  const SUPABASE_URL = 'https://ivkiihjsbzczurjbgxqt.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_-FEvVSU4l_3xevsE5aQ9Ew_DSi8vaZG';
  const TOKEN_KEY = 'gran_session_token_v3';

  let sessionToken = localStorage.getItem(TOKEN_KEY) || '';
  let sb = createSupabaseClient(sessionToken);

  function createSupabaseClient(token) {
    return window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      global: {
        headers: token ? { 'x-gran-session': token } : {},
      },
      realtime: { params: { eventsPerSecond: 15 } },
    });
  }

  function setSessionToken(token) {
    sessionToken = token || '';
    if (sessionToken) localStorage.setItem(TOKEN_KEY, sessionToken);
    else localStorage.removeItem(TOKEN_KEY);

    // Rebuild client with updated x-gran-session header and reattach realtime if active
    if (dbChannel) {
      try { sb.removeChannel(dbChannel); } catch (_) {}
      dbChannel = null;
    }
    if (activeRoomChannel) {
      try { sb.removeChannel(activeRoomChannel); } catch (_) {}
      activeRoomChannel = null;
    }
    sb = createSupabaseClient(sessionToken);
    if (savedRealtimeCallback) subscribeRealtime(savedRealtimeCallback);
  }

  function sanitizeUrl(val, fallback = 'assets/logo.jpg') {
    const s = String(val || '').trim();
    if (!s) return fallback;
    if (/^\s*(javascript|vbscript|data:text\/html)/i.test(s)) return fallback;
    return s;
  }

  function svgUri(svg) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());
  }

  const PRESET_IMAGES = {
    'preset:box': svgUri(`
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
    'preset:tram': svgUri(`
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
    'preset:cassette': svgUri(`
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
    'preset:moth': svgUri(`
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
    'preset:panelka': svgUri(`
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
  };

  function resolvePhoto(val) {
    if (!val) return 'assets/logo.jpg';
    return PRESET_IMAGES[val] || sanitizeUrl(val);
  }

  function nowLabels() {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yy = String(d.getFullYear()).slice(-2);
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
    return { createdAt: `${dd}/${mm}/${yy}(${days[d.getDay()]})${hh}:${mi}`, dateStamp: `${dd}.${mm}.${yy}`, hhmm: `${hh}:${mi}` };
  }

  async function maybeUploadPhoto(photoStr) {
    if (!photoStr || !photoStr.startsWith('data:image/')) return sanitizeUrl(photoStr);
    if (photoStr.startsWith('data:image/svg+xml')) return photoStr;
    try {
      const res = await fetch(photoStr);
      const blob = await res.blob();
      if (blob.size > 3 * 1024 * 1024) {
        throw new Error('Фото слишком большое (макс. 3 МБ).');
      }
      const ext = blob.type.includes('png') ? 'png' : blob.type.includes('webp') ? 'webp' : 'jpg';
      const path = `photos/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await sb.storage.from('gran-media').upload(path, blob, {
        contentType: blob.type || 'image/jpeg',
        upsert: true,
      });
      if (error) return photoStr;
      const { data } = sb.storage.from('gran-media').getPublicUrl(path);
      return data?.publicUrl || photoStr;
    } catch (err) {
      if (String(err.message || '').includes('3 МБ')) throw err;
      return photoStr;
    }
  }

  function mapProfile(r, notesByProfile) {
    return {
      id: r.id,
      login: r.login,
      postNo: r.post_no,
      createdAt: r.created_at,
      dateStamp: r.date_stamp,
      mode: r.mode,
      nick: r.nick,
      age: r.age,
      city: r.city,
      photo: resolvePhoto(r.photo),
      filter: r.filter,
      energy: r.energy,
      redFlag: r.red_flag,
      hotTake: r.hot_take,
      hotVotes: { based: r.hot_votes_based || 0, spicy: r.hot_votes_spicy || 0 },
      irony: r.irony,
      weirdness: r.weirdness,
      music: r.music,
      movie: r.movie,
      hobby: r.hobby,
      comfort: r.comfort,
      quote: r.quote,
      identity: r.identity,
      soul3am: r.soul_3am,
      soundChar: r.sound_char,
      winxpFile: r.winxp_file,
      superpower: r.superpower,
      apocalypse: r.apocalypse,
      platonic: Array.isArray(r.platonic) ? r.platonic : [],
      romantic: Array.isArray(r.romantic) ? r.romantic : [],
      sparks: r.sparks || 0,
      tilt: r.tilt || 0,
      tape: r.tape || '',
      botReplies: Array.isArray(r.bot_replies) ? r.bot_replies : [],
      notes: notesByProfile[r.id] || [],
    };
  }

  async function getBootstrap() {
    const [
      profRes, folRes, msgRes, noteRes, duetRes, thrRes, repRes, capRes, roomRes, portRes, mySparksRes, myVotesRes,
    ] = await Promise.all([
      sb.from('profiles').select('*').order('inserted_at', { ascending: false }).limit(80),
      sb.from('follows').select('follower_id, target_id').limit(500),
      sb.from('messages').select('*').order('created_at', { ascending: true }).limit(200),
      sb.from('polaroid_notes').select('*').order('created_at', { ascending: false }).limit(120),
      sb.from('duet_strips').select('*').order('created_at', { ascending: false }).limit(40),
      sb.from('board_threads').select('*').order('created_at', { ascending: false }).limit(40),
      sb.from('thread_replies').select('*').order('created_at', { ascending: true }).limit(200),
      sb.from('time_capsules').select('*').order('created_at', { ascending: false }).limit(40),
      sb.from('rooms').select('id,name,owner_id,owner_nick,is_private,has_access_code,theme,tv_video_id,tv_title,tv_playing,tv_started_at,tv_paused,tv_position_sec,tv_updated_at,speaker_title,speaker_url').order('created_at', { ascending: true }).limit(50),
      sb.from('room_portals').select('*').order('created_at', { ascending: true }).limit(100),
      sb.from('profile_sparks').select('profile_id'),
      sb.from('hottake_votes').select('profile_id, vote_kind'),
    ]);

    if (profRes.error) throw new Error(profRes.error.message);

    const notesByProfile = {};
    (noteRes.data || []).forEach((n) => {
      if (!notesByProfile[n.profile_id]) notesByProfile[n.profile_id] = [];
      notesByProfile[n.profile_id].push({ id: n.id, author: n.author_nick, text: n.text });
    });

    const profiles = (profRes.data || []).map((r) => mapProfile(r, notesByProfile));

    const follows = {};
    (folRes.data || []).forEach((f) => {
      if (!follows[f.follower_id]) follows[f.follower_id] = [];
      follows[f.follower_id].push(f.target_id);
    });

    // Strict RLS guarantees `msgRes.data` ONLY contains messages where current user is sender/recipient!
    const messages = {};
    (msgRes.data || []).forEach((m) => {
      if (!messages[m.pair_key]) messages[m.pair_key] = [];
      messages[m.pair_key].push({
        id: m.id,
        from: m.from_id,
        to: m.to_id,
        type: m.msg_type,
        text: m.text,
        photo: resolvePhoto(m.photo),
        nick: m.nick,
        time: m.time_label,
        unlockAt: m.unlock_at,
      });
    });

    const duets = (duetRes.data || []).map((d) => ({
      id: d.id, userAId: d.user_a_id, userBId: d.user_b_id,
      caption: d.caption, compatPct: d.compat_pct, sticker: d.sticker, dateStamp: d.date_stamp,
    }));

    const repliesByThread = {};
    (repRes.data || []).forEach((r) => {
      if (!repliesByThread[r.thread_id]) repliesByThread[r.thread_id] = [];
      repliesByThread[r.thread_id].push({
        id: r.id, postNo: r.post_no, authorId: r.author_id, authorNick: r.author_nick,
        replyToNo: r.reply_to_no, body: r.body, createdLabel: r.created_label,
      });
    });

    const threads = (thrRes.data || []).map((t) => ({
      id: t.id, postNo: t.post_no, authorId: t.author_id, authorNick: t.author_nick,
      authorPhoto: resolvePhoto(t.author_photo), tag: t.tag, title: t.title, body: t.body,
      attachPolaroid: Boolean(t.attach_polaroid), createdLabel: t.created_label,
      replies: repliesByThread[t.id] || [],
    }));

    const capsules = (capRes.data || []).map((c) => ({
      id: c.id, authorId: c.author_id, authorNick: c.author_nick, targetNick: c.target_nick,
      title: c.title, message: c.message, photo: resolvePhoto(c.photo), filter: c.filter,
      unlockAt: Number(c.unlock_at), createdLabel: c.created_label,
    }));

    const rooms = (roomRes.data || []).map((r) => ({
      id: r.id, name: r.name, ownerId: r.owner_id, ownerNick: r.owner_nick,
      isPrivate: Boolean(r.is_private), hasAccessCode: Boolean(r.has_access_code), theme: r.theme,
      tvVideoId: r.tv_video_id, tvTitle: r.tv_title, tvPlaying: Boolean(r.tv_playing),
      tvStartedAt: Number(r.tv_started_at || 0), tvPaused: Boolean(r.tv_paused),
      tvPositionSec: Number(r.tv_position_sec || 0), tvUpdatedAt: Number(r.tv_updated_at || 0),
      speakerTitle: r.speaker_title, speakerUrl: sanitizeUrl(r.speaker_url, ''),
    }));

    const portals = (portRes.data || []).map((p) => ({
      id: p.id, fromRoomId: p.from_room_id, toRoomId: p.to_room_id,
      label: p.label, x: p.x, y: p.y, createdBy: p.created_by,
    }));

    const mySparks = {};
    (mySparksRes.data || []).forEach((s) => { mySparks[s.profile_id] = true; });
    const myVotes = {};
    (myVotesRes.data || []).forEach((v) => { myVotes[v.profile_id] = v.vote_kind; });

    return {
      dbEngine: 'Supabase Cloud • RLS 🔒',
      hasSession: Boolean(sessionToken),
      serverTimeMs: Date.now(),
      profiles, follows, messages, duets, threads, capsules, rooms, portals,
      mySparks, myVotes,
    };
  }

  let dbChannel = null;
  let savedRealtimeCallback = null;
  function subscribeRealtime(onChange) {
    savedRealtimeCallback = onChange;
    if (dbChannel) return;
    let debounce = null;
    const trigger = () => {
      if (debounce) clearTimeout(debounce);
      debounce = setTimeout(async () => {
        try { onChange(await getBootstrap()); } catch (_) {}
      }, 340);
    };

    dbChannel = sb
      .channel('gran-db-sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, trigger)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'follows' }, trigger)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'polaroid_notes' }, trigger)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'duet_strips' }, trigger)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'board_threads' }, trigger)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'thread_replies' }, trigger)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'time_capsules' }, trigger)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rooms' }, trigger)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'room_portals' }, trigger)
      .on('broadcast', { event: 'dm_ping' }, trigger)
      .subscribe();
  }

  let activeRoomChannel = null;
  function joinRoomRealtime(roomId, myPeerKey, callbacks) {
    leaveRoomRealtime();
    const ch = sb.channel(`gran-room-${roomId}`, {
      config: { broadcast: { self: false }, presence: { key: myPeerKey } },
    });

    ch.on('broadcast', { event: 'avatar_move' }, ({ payload }) => {
      if (payload && payload.peerKey !== myPeerKey && callbacks.onPeerMove) callbacks.onPeerMove(payload);
    });
    ch.on('broadcast', { event: 'tv_sync' }, ({ payload }) => {
      if (payload && payload.peerKey !== myPeerKey && callbacks.onTvSync) callbacks.onTvSync(payload);
    });
    ch.on('broadcast', { event: 'speaker_sync' }, ({ payload }) => {
      if (payload && payload.peerKey !== myPeerKey && callbacks.onSpeakerSync) callbacks.onSpeakerSync(payload);
    });
    ch.on('broadcast', { event: 'rtc_signal' }, ({ payload }) => {
      if (payload && payload.from !== myPeerKey && (!payload.to || payload.to === myPeerKey) && callbacks.onRtcSignal) {
        callbacks.onRtcSignal(payload);
      }
    });
    ch.on('presence', { event: 'join' }, ({ key }) => {
      if (key && key !== myPeerKey && callbacks.onPeerJoin) callbacks.onPeerJoin(key);
    });
    ch.on('presence', { event: 'leave' }, ({ key }) => {
      if (key && callbacks.onPeerLeave) callbacks.onPeerLeave(key);
    });

    ch.subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        try { await ch.track({ peerKey: myPeerKey, joinedAt: Date.now() }); } catch (_) {}
      }
    });

    activeRoomChannel = ch;
    return {
      sendState(state) {
        if (activeRoomChannel === ch) ch.send({ type: 'broadcast', event: 'avatar_move', payload: { peerKey: myPeerKey, ...state } });
      },
      sendTvSync(tvState) {
        if (activeRoomChannel === ch) ch.send({ type: 'broadcast', event: 'tv_sync', payload: { peerKey: myPeerKey, ...tvState } });
      },
      sendSpeakerSync(speakerState) {
        if (activeRoomChannel === ch) ch.send({ type: 'broadcast', event: 'speaker_sync', payload: { peerKey: myPeerKey, ...speakerState } });
      },
      sendRtcSignal(toPeerKey, signalData) {
        if (activeRoomChannel === ch) ch.send({ type: 'broadcast', event: 'rtc_signal', payload: { from: myPeerKey, to: toPeerKey || null, ...signalData } });
      },
    };
  }

  function leaveRoomRealtime() {
    if (activeRoomChannel) {
      try { sb.removeChannel(activeRoomChannel); } catch (_) {}
      activeRoomChannel = null;
    }
  }

  window.GranAPI = {
    getBootstrap,
    subscribeRealtime,
    joinRoomRealtime,
    leaveRoomRealtime,
    hasSession: () => Boolean(sessionToken),

    async register(payload) {
      const ts = nowLabels();
      const tapes = ['', 'tape-orange', 'tape-navy'];
      const uploadedPhoto = await maybeUploadPhoto(payload.photo);
      const cleanData = {
        ...payload,
        photo: uploadedPhoto,
        createdAt: ts.createdAt,
        dateStamp: ts.dateStamp,
        tape: tapes[Math.floor(Math.random() * tapes.length)],
      };
      delete cleanData.password;

      const { data, error } = await sb.rpc('register_gran_profile', {
        p_data: cleanData,
        p_password: payload.password,
      });
      if (error) throw new Error(error.message);

      setSessionToken(data.session_token);
      const boot = await getBootstrap();
      const created = boot.profiles.find((p) => p.id === data.profile.id) || mapProfile(data.profile, {});
      return { profile: created, bootstrap: boot };
    },

    async login(login, password) {
      const { data, error } = await sb.rpc('login_gran_profile', { p_login: login, p_password: password });
      if (error) throw new Error(error.message);
      setSessionToken(data.session_token);
      const boot = await getBootstrap();
      const prof = boot.profiles.find((p) => p.id === data.profile.id) || mapProfile(data.profile, {});
      return { profile: prof, bootstrap: boot };
    },

    async logout() {
      try { await sb.rpc('logout_gran_session'); } catch (_) {}
      setSessionToken('');
    },

    async toggleFollow(followerId, targetId) {
      const { data: ex } = await sb
        .from('follows')
        .select('follower_id')
        .eq('follower_id', followerId)
        .eq('target_id', targetId)
        .maybeSingle();

      let following = false;
      if (ex) {
        const { error } = await sb.from('follows').delete().eq('follower_id', followerId).eq('target_id', targetId);
        if (error) throw new Error('Войди заново, чтобы управлять подписками.');
      } else {
        const { error } = await sb.from('follows').insert({ follower_id: followerId, target_id: targetId });
        if (error) throw new Error('Войди заново, чтобы подписываться.');
        following = true;
      }
      return { following, bootstrap: await getBootstrap() };
    },

    async sendMessage(payload) {
      const ts = nowLabels();
      const pairKey = [payload.fromId, payload.toId].sort().join('__');
      const id = `msg-${Date.now()}-${Math.floor(Math.random() * 90 + 10)}`;
      const { error } = await sb.from('messages').insert({
        id,
        pair_key: pairKey,
        from_id: payload.fromId,
        to_id: payload.toId,
        msg_type: payload.type || 'text',
        text: String(payload.text || '').slice(0, 580),
        photo: sanitizeUrl(payload.photo || '', ''),
        nick: String(payload.nick || '').slice(0, 60),
        time_label: ts.hhmm,
        unlock_at: payload.unlockAt || null,
      });
      if (error) throw new Error('Войди заново, чтобы отправлять личные сообщения.');
      // Send lightweight ping (no message content!) so open recipient tab refreshes via RLS
      if (dbChannel) {
        try { dbChannel.send({ type: 'broadcast', event: 'dm_ping', payload: { at: Date.now() } }); } catch (_) {}
      }
      return { id, bootstrap: await getBootstrap() };
    },

    async triggerBotReply(seedId) {
      const ts = nowLabels();
      const { error } = await sb.rpc('trigger_seed_bot_reply', { p_seed_id: seedId, p_time_label: ts.hhmm });
      if (error) throw new Error(error.message);
      return { bootstrap: await getBootstrap() };
    },

    async addNote(profileId, authorNick, text) {
      const id = `note-${Date.now()}`;
      const { error } = await sb.from('polaroid_notes').insert({
        id, profile_id: profileId, author_nick: authorNick || 'аноним', text: String(text || '').slice(0, 130),
      });
      if (error) throw new Error('Войди в аккаунт, чтобы оставлять заметки!');
      return { id, bootstrap: await getBootstrap() };
    },

    async voteHotTake(profileId, kind) {
      const { error } = await sb.rpc('vote_gran_hottake', { p_profile_id: profileId, p_kind: kind });
      if (error) throw new Error(error.message);
      return { bootstrap: await getBootstrap() };
    },

    async toggleSpark(profileId) {
      const { data, error } = await sb.rpc('toggle_gran_spark', { p_profile_id: profileId });
      if (error) throw new Error(error.message);
      return { added: Boolean(data?.added), bootstrap: await getBootstrap() };
    },

    async createDuet(payload) {
      const ts = nowLabels();
      const id = `duet-${Date.now()}`;
      const { error } = await sb.from('duet_strips').insert({
        id, user_a_id: payload.userAId, user_b_id: payload.userBId,
        caption: String(payload.caption || 'кадр из фотобудки ГРАНИ').slice(0, 90),
        compat_pct: payload.compatPct || 82, sticker: payload.sticker || '✦ ДУЭТ', date_stamp: ts.dateStamp,
      });
      if (error) throw new Error('Войди в аккаунт, чтобы создавать дуэты!');
      return { id, bootstrap: await getBootstrap() };
    },

    async createThread(payload) {
      const ts = nowLabels();
      const [{ data: mt }, { data: mr }] = await Promise.all([
        sb.from('board_threads').select('post_no').order('post_no', { ascending: false }).limit(1),
        sb.from('thread_replies').select('post_no').order('post_no', { ascending: false }).limit(1),
      ]);
      const nextNo = Math.max(2000, mt?.[0]?.post_no || 2000, mr?.[0]?.post_no || 2000) + 1;
      const id = `thr-${Date.now()}`;
      const { error } = await sb.from('board_threads').insert({
        id, post_no: nextNo, author_id: payload.authorId, author_nick: payload.authorNick || 'Аноним',
        author_photo: sanitizeUrl(payload.authorPhoto || '', ''), tag: payload.tag || 'вайб',
        title: String(payload.title || '').slice(0, 120), body: String(payload.body || '').slice(0, 950),
        attach_polaroid: Boolean(payload.attachPolaroid), created_label: ts.createdAt,
      });
      if (error) throw new Error('Войди в аккаунт, чтобы создавать треды!');
      return { id, bootstrap: await getBootstrap() };
    },

    async replyThread(payload) {
      const ts = nowLabels();
      const [{ data: mt }, { data: mr }] = await Promise.all([
        sb.from('board_threads').select('post_no').order('post_no', { ascending: false }).limit(1),
        sb.from('thread_replies').select('post_no').order('post_no', { ascending: false }).limit(1),
      ]);
      const nextNo = Math.max(2000, mt?.[0]?.post_no || 2000, mr?.[0]?.post_no || 2000) + 1;
      const id = `rep-${Date.now()}`;
      const { error } = await sb.from('thread_replies').insert({
        id, post_no: nextNo, thread_id: payload.threadId, author_id: payload.authorId,
        author_nick: payload.authorNick || 'Аноним', reply_to_no: payload.replyToNo || null,
        body: String(payload.body || '').slice(0, 580), created_label: ts.createdAt,
      });
      if (error) throw new Error('Войди в аккаунт, чтобы отвечать в тредах!');
      return { id, bootstrap: await getBootstrap() };
    },

    async createCapsule(payload) {
      const ts = nowLabels();
      const id = `cap-${Date.now()}`;
      const unlockAt = Date.now() + Math.max(5, Number(payload.delaySeconds || 12)) * 1000;
      const { error } = await sb.from('time_capsules').insert({
        id, author_id: payload.authorId, author_nick: payload.authorNick || 'Аноним',
        target_nick: String(payload.targetNick || 'для всей доски').slice(0, 50),
        title: String(payload.title || '').slice(0, 90), message: String(payload.message || '').slice(0, 480),
        photo: await maybeUploadPhoto(payload.photo || 'assets/logo.jpg'),
        filter: payload.filter || 'vintage', unlock_at: unlockAt, created_label: ts.createdAt,
      });
      if (error) throw new Error('Войди в аккаунт, чтобы запечатывать капсулы!');
      return { id, unlockAt, bootstrap: await getBootstrap() };
    },

    async createRoom(payload) {
      const { data, error } = await sb.rpc('create_gran_room', {
        p_name: payload.name,
        p_is_private: Boolean(payload.isPrivate),
        p_access_code: payload.accessCode || '',
        p_theme: payload.theme || 'loft',
      });
      if (error) throw new Error(error.message);
      return { id: data.id, bootstrap: await getBootstrap() };
    },

    async verifyRoomAccess(roomId, code) {
      const { data, error } = await sb.rpc('verify_room_access', { p_room_id: roomId, p_code: code || '' });
      if (error) throw new Error(error.message);
      return Boolean(data);
    },

    async updateRoomTv(roomId, tvVideoId, tvTitle, tvPlaying = true, tvPaused = false, tvPositionSec = 0, tvUpdatedAt = Date.now()) {
      const { error } = await sb
        .from('rooms')
        .update({
          tv_video_id: tvVideoId, tv_title: tvTitle, tv_playing: Boolean(tvPlaying),
          tv_started_at: tvPlaying ? Number(tvUpdatedAt || Date.now()) : 0,
          tv_paused: Boolean(tvPaused), tv_position_sec: Number(tvPositionSec || 0),
          tv_updated_at: Number(tvUpdatedAt || Date.now()),
        })
        .eq('id', roomId);
      if (error) throw new Error('Войди в аккаунт, чтобы управлять теликом комнаты!');
      return { bootstrap: await getBootstrap() };
    },

    async updateRoomSpeaker(roomId, speakerTitle, speakerUrl) {
      const { error } = await sb
        .from('rooms')
        .update({ speaker_title: speakerTitle, speaker_url: sanitizeUrl(speakerUrl, '') })
        .eq('id', roomId);
      if (error) throw new Error('Войди в аккаунт, чтобы управлять колонкой!');
      return { bootstrap: await getBootstrap() };
    },

    async createPortal(payload) {
      const id = `portal-${Date.now()}`;
      let label = (payload.label || '').trim();
      if (!label) {
        const { data } = await sb.from('rooms').select('name').eq('id', payload.toRoomId).maybeSingle();
        label = data?.name || 'Комната';
      }
      const { error } = await sb.from('room_portals').insert({
        id, from_room_id: payload.fromRoomId, to_room_id: payload.toRoomId,
        label: label.slice(0, 32), x: payload.x || 90, y: payload.y || 460,
        created_by: payload.createdBy || 'Аноним',
      });
      if (error) throw new Error('Войди в аккаунт, чтобы ставить двери-бинды!');
      return { id, bootstrap: await getBootstrap() };
    },
  };
})();
