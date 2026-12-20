const HLS_SCRIPT = "/hik_gateway/hls.min.js";

function loadHls() {
  if (window.Hls) return Promise.resolve(window.Hls);
  if (!window.__hikGatewayHlsPromise) {
    window.__hikGatewayHlsPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = HLS_SCRIPT;
      s.async = true;
      s.onload = () => (window.Hls ? resolve(window.Hls) : reject(new Error("hls.js not loaded")));
      s.onerror = () => reject(new Error("hls.js load error"));
      document.head.appendChild(s);
    });
  }
  return window.__hikGatewayHlsPromise;
}

const STYLE = `
  :host { display: block; height: 100%; background: #070b12; color: #e6edf7; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
  * { box-sizing: border-box; }
  .app { min-height: 100%; display: flex; flex-direction: column; background:
      radial-gradient(1200px 600px at 80% -10%, rgba(34, 211, 238, 0.12), transparent 60%),
      radial-gradient(900px 500px at 0% 110%, rgba(59, 130, 246, 0.10), transparent 55%),
      #070b12; }
  .topbar { display: flex; align-items: center; gap: 18px; padding: 14px 22px; background: rgba(10, 16, 27, 0.82);
      border-bottom: 1px solid rgba(148, 163, 184, 0.16); backdrop-filter: blur(12px); position: sticky; top: 0; z-index: 5; flex-wrap: wrap; }
  .brand { display: flex; align-items: center; gap: 12px; min-width: 240px; flex: 1; }
  .brand-icon { width: 42px; height: 42px; border-radius: 12px; display: grid; place-items: center;
      background: linear-gradient(135deg, #0ea5e9, #2563eb); color: #fff; box-shadow: 0 8px 24px rgba(14,165,233,0.35); }
  .brand-icon svg { width: 24px; height: 24px; }
  h1 { margin: 0; font-size: 19px; font-weight: 700; letter-spacing: 0.2px; }
  .sub { margin-top: 3px; font-size: 12px; color: #8ea3bf; }
  .meta { display: flex; align-items: center; gap: 12px; }
  .pill { display: inline-flex; align-items: center; gap: 7px; padding: 6px 11px; border-radius: 999px; font-size: 12px; font-weight: 600;
      background: rgba(34, 197, 94, 0.12); color: #86efac; border: 1px solid rgba(34, 197, 94, 0.28); }
  .pill.offline { background: rgba(239, 68, 68, 0.12); color: #fca5a5; border-color: rgba(239, 68, 68, 0.3); }
  .dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; box-shadow: 0 0 10px currentColor; }
  .clock { text-align: right; line-height: 1.1; }
  .clock .time { font-size: 20px; font-weight: 700; font-variant-numeric: tabular-nums; letter-spacing: 0.5px; }
  .clock .date { font-size: 11px; color: #8ea3bf; margin-top: 2px; }
  .actions { display: flex; gap: 8px; flex-wrap: wrap; }
  button { font-family: inherit; cursor: pointer; }
  .btn { display: inline-flex; align-items: center; gap: 7px; height: 36px; padding: 0 13px; border-radius: 10px; border: 1px solid rgba(148,163,184,0.22);
      background: rgba(15, 23, 42, 0.75); color: #dbeafe; font-size: 13px; font-weight: 600; transition: all .15s ease; }
  .btn:hover { border-color: rgba(56, 189, 248, 0.55); background: rgba(14, 116, 144, 0.22); color: #fff; }
  .btn:disabled { opacity: 0.45; cursor: default; }
  .btn.icon { width: 36px; padding: 0; justify-content: center; font-size: 16px; }
  .stage { flex: 1; padding: 18px 22px 24px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 460px), 1fr)); gap: 14px; }
  .grid.focused { grid-template-columns: 1fr; }
  .grid.focused .tile:not(.active) { display: none; }
  .tile { position: relative; aspect-ratio: 16 / 9; border-radius: 14px; overflow: hidden; background: #020617;
      border: 1px solid rgba(148, 163, 184, 0.18); box-shadow: 0 12px 34px rgba(0, 0, 0, 0.45); transition: border-color .15s ease, transform .15s ease; }
  .grid:not(.focused) .tile:hover { border-color: rgba(56, 189, 248, 0.55); transform: translateY(-1px); }
  .tile.active { border-color: rgba(56, 189, 248, 0.75); box-shadow: 0 0 0 1px rgba(56,189,248,0.25), 0 16px 40px rgba(0,0,0,0.55); }
  .video { width: 100%; height: 100%; object-fit: cover; background: #000; display: block; }
  .tile.active .video { object-fit: contain; }
  .tile.offline .video { opacity: 0.25; }
  .overlay-top { position: absolute; left: 0; right: 0; top: 0; display: flex; justify-content: space-between; align-items: flex-start; gap: 10px;
      padding: 12px 14px 34px; background: linear-gradient(to bottom, rgba(2,6,23,0.88), rgba(2,6,23,0)); pointer-events: none; }
  .cam-name { font-size: 14px; font-weight: 700; text-shadow: 0 1px 6px rgba(0,0,0,0.8); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .status { display: inline-flex; align-items: center; gap: 6px; flex: none; padding: 4px 9px; border-radius: 999px; font-size: 11px; font-weight: 700;
      background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(148, 163, 184, 0.25); color: #cbd5e1; backdrop-filter: blur(6px); }
  .status::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: #94a3b8; }
  .tile[data-status="live"] .status { color: #86efac; border-color: rgba(34,197,94,0.35); background: rgba(6, 78, 59, 0.55); }
  .tile[data-status="live"] .status::before { background: #22c55e; box-shadow: 0 0 8px #22c55e; animation: pulse 1.8s infinite; }
  .tile[data-status="connecting"] .status { color: #fcd34d; border-color: rgba(245,158,11,0.35); background: rgba(120, 53, 15, 0.45); }
  .tile[data-status="connecting"] .status::before { background: #f59e0b; animation: pulse 1s infinite; }
  .tile[data-status="error"] .status, .tile.offline .status { color: #fca5a5; border-color: rgba(239,68,68,0.35); background: rgba(127, 29, 29, 0.45); }
  .tile[data-status="error"] .status::before, .tile.offline .status::before { background: #ef4444; }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
  .overlay-bottom { position: absolute; left: 0; right: 0; bottom: 0; display: flex; justify-content: space-between; align-items: flex-end; gap: 10px;
      padding: 34px 12px 11px; background: linear-gradient(to top, rgba(2,6,23,0.86), rgba(2,6,23,0)); }
  .cam-meta { font-size: 11px; color: #a9bdd6; text-shadow: 0 1px 5px rgba(0,0,0,0.8); min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .tile-actions { display: flex; gap: 6px; flex: none; }
  .icon-btn { width: 32px; height: 32px; border-radius: 9px; border: 1px solid rgba(148,163,184,0.25); background: rgba(15,23,42,0.72);
      color: #e2e8f0; display: grid; place-items: center; font-size: 15px; backdrop-filter: blur(6px); transition: all .15s ease; }
  .icon-btn:hover { border-color: rgba(56,189,248,0.65); background: rgba(14,116,144,0.4); color: #fff; }
  .spinner { position: absolute; inset: 0; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 10px;
      background: rgba(2, 6, 23, 0.45); color: #bae6fd; font-size: 12px; font-weight: 600; pointer-events: none; }
  .tile[data-status="connecting"] .spinner { display: flex; }
  .ring { width: 34px; height: 34px; border-radius: 50%; border: 3px solid rgba(56,189,248,0.22); border-top-color: #38bdf8; animation: spin 0.9s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .tile-error { position: absolute; inset: 0; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 10px;
      background: rgba(2, 6, 23, 0.72); color: #fecaca; font-size: 13px; font-weight: 600; text-align: center; padding: 16px; }
  .tile[data-status="error"] .tile-error { display: flex; }
  .tile-error button { height: 32px; padding: 0 13px; border-radius: 9px; border: 1px solid rgba(248,113,113,0.45); background: rgba(127,29,29,0.45); color: #fee2e2; font-weight: 600; font-size: 12px; }
  .tile-error button:hover { background: rgba(153,27,27,0.65); }
  .empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 80px 20px; color: #8ea3bf; text-align: center; }
  .empty h2 { margin: 0; color: #dbeafe; font-size: 18px; }
  .empty code { background: rgba(15,23,42,0.8); border: 1px solid rgba(148,163,184,0.2); border-radius: 8px; padding: 3px 8px; color: #7dd3fc; }
  @media (max-width: 720px) {
    .topbar { padding: 12px 14px; gap: 10px; }
    .brand { min-width: 100%; }
    .stage { padding: 12px 10px 18px; }
    .clock { display: none; }
    .btn span.txt { display: none; }
    .btn { padding: 0 10px; }
  }
`;

class StreamSession {
  constructor(panel, entityId, tile) {
    this.panel = panel;
    this.entityId = entityId;
    this.tile = tile;
    this.video = tile.querySelector("video");
    this.statusEl = tile.querySelector(".status");
    this.connText = tile.querySelector(".conn-text");
    this.active = false;
    this.failed = false;
    this.mode = null;
    this.unsub = null;
    this.pc = null;
    this.hls = null;
    this._token = 0;
    this._forceHls = this.panel._preferHls === true;
    this._watchdog = null;
    this._retryTimer = null;
    this._stalledSince = 0;
    this._lastTime = -1;
    this._fallbacking = false;
  }

  _setStatus(kind, text) {
    this.tile.dataset.status = kind;
    if (this.statusEl) this.statusEl.textContent = text;
    if (this.connText && kind === "connecting") this.connText.textContent = "Подключение…";
  }

  _setLive() {
    this._setStatus("live", this.mode === "webrtc" ? "В эфире · WebRTC" : "В эфире · HLS");
  }

  _fail() {
    this.failed = true;
    this._setStatus("error", "Нет потока");
    this._scheduleRetry();
  }

  _scheduleRetry(delayMs) {
    if (this._retryTimer) return;
    this._retryTimer = setTimeout(() => {
      this._retryTimer = null;
      if (!this.active && !this.panel._offline.has(this.entityId)) {
        this.failed = false;
        this.start(true);
      }
    }, delayMs || 12000);
  }

  _startWatchdog(token) {
    this._stopWatchdog();
    this._lastTime = -1;
    this._stalledSince = 0;
    this._watchdog = setInterval(() => {
      if (token !== this._token || !this.active) return;
      if (this.panel._focus && this.panel._focus !== this.entityId) return;
      const v = this.video;
      if (!v) return;
      const t = v.currentTime || 0;
      if (t > this._lastTime + 0.05) {
        this._lastTime = t;
        this._stalledSince = 0;
        return;
      }
      if (!this._stalledSince) {
        this._stalledSince = Date.now();
        return;
      }
      if (Date.now() - this._stalledSince > 8000) {
        // Поток завис — перезапускаем, переключаясь на HLS
        this._stalledSince = 0;
        this._forceHls = true;
        this.start(true);
      }
    }, 2000);
  }

  _stopWatchdog() {
    if (this._watchdog) {
      clearInterval(this._watchdog);
      this._watchdog = null;
    }
  }

  ensureStarted() {
    if (this.active || this.failed || this.panel._offline.has(this.entityId)) return;
    this.start(false);
  }

  async start(force) {
    if (this.active && !force) return;
    if (force) this.failed = false;
    await this.stop();
    if (this.panel._offline.has(this.entityId)) return;
    this.active = true;
    const token = this._token;
    this._setStatus("connecting", "Подключение…");
    const tryWebrtcFirst = !this._forceHls;
    const first = tryWebrtcFirst ? () => this._startWebRTC(token) : () => this._startHls(token);
    const second = tryWebrtcFirst ? () => this._startHls(token) : () => this._startWebRTC(token);
    try {
      await first();
    } catch (err) {
      if (token !== this._token) return;
      this._cleanupTransport();
      if (tryWebrtcFirst) this._forceHls = true;
      try {
        await second();
      } catch (err2) {
        if (token !== this._token) return;
        this._cleanupTransport();
        this.active = false;
        this._fail();
        return;
      }
    }
    if (token !== this._token || !this.active) return;
    try { const p = this.video.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ }
    this._startWatchdog(token);
  }

  async stop() {
    this._token++;
    this.active = false;
    this.failed = false;
    this.mode = null;
    this._stopWatchdog();
    if (this._retryTimer) {
      clearTimeout(this._retryTimer);
      this._retryTimer = null;
    }
    this._cleanupTransport();
  }

  _cleanupTransport() {
    if (this.unsub) {
      try { this.unsub(); } catch (e) { /* ignore */ }
      this.unsub = null;
    }
    if (this.pc) {
      try { this.pc.ontrack = null; this.pc.onconnectionstatechange = null; this.pc.close(); } catch (e) { /* ignore */ }
      this.pc = null;
    }
    if (this.hls) {
      try { this.hls.destroy(); } catch (e) { /* ignore */ }
      this.hls = null;
    }
    try { this.video.srcObject = null; } catch (e) { /* ignore */ }
    try { this.video.removeAttribute("src"); this.video.load(); } catch (e) { /* ignore */ }
  }

  _waitIce(pc, timeoutMs) {
    return new Promise((resolve) => {
      if (pc.iceGatheringState === "complete") return resolve();
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        pc.removeEventListener("icegatheringstatechange", onChange);
        resolve();
      };
      const onChange = () => { if (pc.iceGatheringState === "complete") finish(); };
      const timer = setTimeout(finish, timeoutMs);
      pc.addEventListener("icegatheringstatechange", onChange);
    });
  }

  _waitVideoPlaying(token, timeoutMs) {
    return new Promise((resolve, reject) => {
      let done = false;
      const cleanup = () => {
        clearTimeout(timer);
        this.video.removeEventListener("playing", onPlaying);
        this.video.removeEventListener("loadeddata", onPlaying);
        this.video.removeEventListener("error", onError);
      };
      const finish = (ok) => {
        if (done) return;
        done = true;
        cleanup();
        if (ok) resolve(); else reject(new Error("no video"));
      };
      const onPlaying = () => {
        if (token !== this._token) return finish(false);
        finish(true);
      };
      const onError = () => finish(false);
      const timer = setTimeout(() => finish(false), timeoutMs);
      this.video.addEventListener("playing", onPlaying);
      this.video.addEventListener("loadeddata", onPlaying);
      this.video.addEventListener("error", onError);
      try { const p = this.video.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ }
    });
  }

  async _startWebRTC(token) {
    const hass = this.panel._hass;
    if (!hass || typeof RTCPeerConnection === "undefined") throw new Error("no webrtc");
    const cfg = await hass.callWS({ type: "camera/webrtc/get_client_config", entity_id: this.entityId });
    if (token !== this._token) throw new Error("cancelled");
    const pc = new RTCPeerConnection((cfg && cfg.configuration) || {});
    this.pc = pc;
    pc.addTransceiver("video", { direction: "recvonly" });
    pc.addTransceiver("audio", { direction: "recvonly" });
    const remote = new MediaStream();
    pc.ontrack = (ev) => {
      if (token !== this._token) return;
      if (ev.track && ev.track.kind === "video") {
        const stream = (ev.streams && ev.streams[0]) ? ev.streams[0] : remote;
        if (!(ev.streams && ev.streams[0])) {
          try { remote.addTrack(ev.track); } catch (e) { /* ignore */ }
        }
        this.video.srcObject = stream;
        try { const p = this.video.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ }
      }
    };
    pc.onconnectionstatechange = () => {
      if (token !== this._token || this.pc !== pc) return;
      if (pc.connectionState === "failed") {
        if (this.mode === "webrtc" && !this._fallbacking) {
          this._fallbacking = true;
          this._forceHls = true;
          setTimeout(() => {
            this._fallbacking = false;
            if (token === this._token && this.active) this.start(true);
          }, 100);
        }
      }
    };
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    await this._waitIce(pc, 500);
    if (token !== this._token) throw new Error("cancelled");
    const sdp = (pc.localDescription && pc.localDescription.sdp) || offer.sdp || "";
    if (!sdp) throw new Error("empty offer");
    let remoteSet = false;
    const pending = [];
    let resolveAnswer, rejectAnswer;
    const answerPromise = new Promise((resolve, reject) => { resolveAnswer = resolve; rejectAnswer = reject; });
    let answerDone = false;
    const finishAnswer = (err) => {
      if (answerDone) return;
      answerDone = true;
      clearTimeout(answerTimer);
      if (err) rejectAnswer(err); else resolveAnswer();
    };
    const answerTimer = setTimeout(() => finishAnswer(new Error("webrtc answer timeout")), 6000);
    const unsub = await hass.connection.subscribeMessage(async (msg) => {
      if (token !== this._token || !msg) return;
      if (msg.type === "answer") {
        try {
          await pc.setRemoteDescription({ type: "answer", sdp: msg.answer });
          remoteSet = true;
          for (const c of pending.splice(0)) {
            try { await pc.addIceCandidate(c); } catch (e) { /* ignore */ }
          }
          finishAnswer(null);
        } catch (e) {
          finishAnswer(e);
        }
      } else if (msg.type === "candidate" && msg.candidate) {
        if (!remoteSet) pending.push(msg.candidate);
        else { try { await pc.addIceCandidate(msg.candidate); } catch (e) { /* ignore */ } }
      } else if (msg.type === "error") {
        finishAnswer(new Error(msg.message || msg.code || "webrtc error"));
      }
    }, { type: "camera/webrtc/offer", entity_id: this.entityId, offer: sdp });
    if (token !== this._token) {
      try { unsub(); } catch (e) { /* ignore */ }
      throw new Error("cancelled");
    }
    this.unsub = unsub;
    try {
      await answerPromise;
    } catch (e) {
      clearTimeout(answerTimer);
      throw e;
    }
    if (token !== this._token) throw new Error("cancelled");
    await this._waitVideoPlaying(token, 6000);
    if (token !== this._token) throw new Error("cancelled");
    this.mode = "webrtc";
    this._setLive();
  }

  async _startHls(token) {
    const hass = this.panel._hass;
    if (!hass) throw new Error("no hass");
    const Hls = await loadHls();
    if (token !== this._token) throw new Error("cancelled");
    const res = await hass.callWS({ type: "camera/stream", entity_id: this.entityId, format: "hls" });
    if (token !== this._token) throw new Error("cancelled");
    const url = (res && (res.url || res)) || "";
    if (!url) throw new Error("no hls url");
    this.mode = "hls";
    if (Hls && Hls.isSupported()) {
      await new Promise((resolve, reject) => {
        let done = false;
        const finish = (err) => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          if (err) reject(err); else resolve();
        };
        const timer = setTimeout(() => finish(new Error("hls timeout")), 20000);
        const hls = new Hls({
          lowLatencyMode: true,
          backBufferLength: 30,
          enableWorker: true,
          manifestLoadingTimeOut: 30000,
          levelLoadingTimeOut: 30000,
          fragLoadingTimeOut: 30000,
          manifestLoadingMaxRetry: 4,
          levelLoadingMaxRetry: 4,
          fragLoadingMaxRetry: 4,
          startFragPrefetch: true,
        });
        this.hls = hls;
        hls.on(Hls.Events.ERROR, (_ev, data) => {
          if (data && data.fatal) finish(new Error(data.details || "hls error"));
        });
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          try { const p = this.video.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ }
        });
        this.video.addEventListener("playing", () => {
          if (token !== this._token) return finish(new Error("cancelled"));
          this._setLive();
          finish(null);
        }, { once: true });
        hls.loadSource(url);
        hls.attachMedia(this.video);
      });
    } else if (this.video.canPlayType("application/vnd.apple.mpegurl")) {
      await new Promise((resolve, reject) => {
        let done = false;
        const finish = (err) => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          if (err) reject(err); else resolve();
        };
        const timer = setTimeout(() => finish(new Error("hls timeout")), 20000);
        this.video.addEventListener("playing", () => {
          if (token !== this._token) return finish(new Error("cancelled"));
          this._setLive();
          finish(null);
        }, { once: true });
        this.video.addEventListener("error", () => finish(new Error("native hls error")), { once: true });
        this.video.src = url;
        try { const p = this.video.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ }
      });
    } else {
      throw new Error("hls not supported");
    }
    if (token !== this._token) throw new Error("cancelled");
    this._setLive();
  }
}

class HikGatewayPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._hass = null;
    this._panel = null;
    this._tiles = new Map();
    this._sessions = new Map();
    this._offline = new Set();
    this._key = "";
    this._focus = null;
    this._clockTimer = null;
    // HLS через HA работает одинаково в LAN, Tailscale и через VPS (TLS),
    // а WebRTC оставляем как резервный вариант, если HLS не поднялся.
    this._preferHls = true;
    this._onKey = (e) => {
      if (e.key === "Escape" && this._focus) this._setFocus(null);
    };
    this._rendered = false;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._rendered) return;
    this._sync();
    this._updateStates();
  }

  set panel(panel) {
    this._panel = panel;
  }

  connectedCallback() {
    this._render();
    this._startClock();
    window.addEventListener("keydown", this._onKey);
    this._sync();
    this._updateStates();
  }

  disconnectedCallback() {
    if (this._clockTimer) { clearInterval(this._clockTimer); this._clockTimer = null; }
    window.removeEventListener("keydown", this._onKey);
    for (const s of this._sessions.values()) s.stop();
    this._sessions.clear();
    this._tiles.clear();
    this._key = "";
    this._rendered = false;
    if (this.shadowRoot) this.shadowRoot.innerHTML = "";
  }

  _render() {
    this.shadowRoot.innerHTML = `
      <style>${STYLE}</style>
      <div class="app" tabindex="-1">
        <header class="topbar">
          <div class="brand">
            <div class="brand-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 8.5A2.5 2.5 0 0 1 4.5 6h10A2.5 2.5 0 0 1 17 8.5v7a2.5 2.5 0 0 1-2.5 2.5h-10A2.5 2.5 0 0 1 2 15.5z"/>
                <path d="m17 10 5-3v10l-5-3z"/>
              </svg>
            </div>
            <div>
              <h1>Центр видеонаблюдения</h1>
              <div class="sub" id="subtitle">Hikvision · локальный шлюз</div>
            </div>
          </div>
          <div class="meta">
            <span class="pill" id="onlineBadge"><span class="dot"></span><span id="onlineText">0 / 0</span></span>
            <div class="clock">
              <div class="time" id="clockTime">--:--:--</div>
              <div class="date" id="clockDate"></div>
            </div>
          </div>
          <div class="actions">
            <button class="btn" id="btnRefresh" title="Перезапустить все потоки"><span>⟳</span><span class="txt">Обновить</span></button>
            <button class="btn" id="btnGrid" title="Показать все камеры" disabled><span>▦</span><span class="txt">Сетка</span></button>
            <button class="btn icon" id="btnFs" title="Во весь экран">⛶</button>
          </div>
        </header>
        <main class="stage">
          <div class="grid" id="grid"></div>
          <div class="empty" id="empty" hidden>
            <h2>Камеры не найдены</h2>
            <div>Проверьте интеграцию <code>Hik Gateway</code> в Настройки → Устройства и службы.</div>
          </div>
        </main>
      </div>`;
    this._grid = this.shadowRoot.getElementById("grid");
    this._empty = this.shadowRoot.getElementById("empty");
    this._subtitle = this.shadowRoot.getElementById("subtitle");
    this._onlineBadge = this.shadowRoot.getElementById("onlineBadge");
    this._onlineText = this.shadowRoot.getElementById("onlineText");
    this._clockTime = this.shadowRoot.getElementById("clockTime");
    this._clockDate = this.shadowRoot.getElementById("clockDate");
    this._btnGrid = this.shadowRoot.getElementById("btnGrid");
    this._btnRefresh = this.shadowRoot.getElementById("btnRefresh");
    const btnFs = this.shadowRoot.getElementById("btnFs");
    this._btnRefresh.addEventListener("click", () => this._restartAll());
    this._btnGrid.addEventListener("click", () => this._setFocus(null));
    btnFs.addEventListener("click", () => {
      const app = this.shadowRoot.querySelector(".app");
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (app && app.requestFullscreen) app.requestFullscreen().catch(() => {});
    });
    this._rendered = true;
  }

  _startClock() {
    const tick = () => {
      if (!this._clockTime) return;
      const now = new Date();
      this._clockTime.textContent = now.toLocaleTimeString("ru-RU");
      this._clockDate.textContent = now.toLocaleDateString("ru-RU", { weekday: "short", day: "2-digit", month: "long" });
    };
    tick();
    this._clockTimer = setInterval(tick, 1000);
  }

  _cameras() {
    if (!this._hass) return [];
    const list = [];
    for (const st of Object.values(this._hass.states)) {
      if (!st || !st.entity_id || !st.entity_id.startsWith("camera.")) continue;
      const a = st.attributes || {};
      if (a.integration !== "hik_gateway") continue;
      list.push(st);
    }
    list.sort((x, y) => {
      const cx = (x.attributes && x.attributes.channel) || 999;
      const cy = (y.attributes && y.attributes.channel) || 999;
      return cx - cy || x.entity_id.localeCompare(y.entity_id);
    });
    return list;
  }

  _sync() {
    if (!this._grid || !this._hass) return;
    const cams = this._cameras();
    const key = cams.map((c) => c.entity_id).join("|");
    if (key === this._key) return;
    this._key = key;
    for (const s of this._sessions.values()) s.stop();
    this._sessions.clear();
    this._tiles.clear();
    this._offline = new Set();
    this._focus = null;
    this._grid.innerHTML = "";
    this._grid.classList.remove("focused");
    this._btnGrid.disabled = true;
    this._empty.hidden = cams.length > 0;
    for (const cam of cams) this._createTile(cam);
    this._updateSubtitle(cams);
  }

  _createTile(cam) {
    const a = cam.attributes || {};
    const tile = document.createElement("article");
    tile.className = "tile";
    tile.dataset.entity = cam.entity_id;
    tile.dataset.status = "connecting";
    const video = document.createElement("video");
    video.className = "video";
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    const spinner = document.createElement("div");
    spinner.className = "spinner";
    spinner.innerHTML = `<div class="ring"></div><span class="conn-text">Подключение…</span>`;
    const top = document.createElement("div");
    top.className = "overlay-top";
    const nameEl = document.createElement("div");
    nameEl.className = "cam-name";
    nameEl.textContent = a.friendly_name || cam.entity_id;
    const statusEl = document.createElement("div");
    statusEl.className = "status";
    statusEl.textContent = "Подключение";
    top.append(nameEl, statusEl);
    const bottom = document.createElement("div");
    bottom.className = "overlay-bottom";
    const metaEl = document.createElement("div");
    metaEl.className = "cam-meta";
    const model = a.model || "Hikvision";
    const ch = a.channel != null ? `канал ${a.channel}` : "";
    metaEl.textContent = [model, ch, a.stream_type].filter(Boolean).join(" · ");
    const actions = document.createElement("div");
    actions.className = "tile-actions";
    const btnReload = document.createElement("button");
    btnReload.className = "icon-btn act-reload";
    btnReload.title = "Перезапустить поток";
    btnReload.textContent = "⟳";
    const btnFocus = document.createElement("button");
    btnFocus.className = "icon-btn act-focus";
    btnFocus.title = "Развернуть / свернуть";
    btnFocus.textContent = "⛶";
    actions.append(btnReload, btnFocus);
    bottom.append(metaEl, actions);
    const errBox = document.createElement("div");
    errBox.className = "tile-error";
    const errText = document.createElement("span");
    errText.textContent = "Поток недоступен";
    const btnRetry = document.createElement("button");
    btnRetry.className = "retry";
    btnRetry.textContent = "Повторить";
    errBox.append(errText, btnRetry);
    tile.append(video, spinner, top, bottom, errBox);
    btnFocus.addEventListener("click", (e) => { e.stopPropagation(); this._setFocus(this._focus === cam.entity_id ? null : cam.entity_id); });
    btnReload.addEventListener("click", (e) => { e.stopPropagation(); this._restartCamera(cam.entity_id); });
    btnRetry.addEventListener("click", (e) => { e.stopPropagation(); this._restartCamera(cam.entity_id); });
    tile.addEventListener("dblclick", () => this._setFocus(this._focus === cam.entity_id ? null : cam.entity_id));
    this._grid.appendChild(tile);
    this._tiles.set(cam.entity_id, tile);
    this._sessions.set(cam.entity_id, new StreamSession(this, cam.entity_id, tile));
  }

  _setFocus(entityId) {
    const prev = this._focus;
    this._focus = entityId || null;
    for (const [id, tile] of this._tiles.entries()) tile.classList.toggle("active", id === this._focus);
    if (this._grid) this._grid.classList.toggle("focused", !!this._focus);
    if (this._btnGrid) this._btnGrid.disabled = !this._focus;
    if (this._focus) {
      // В режиме одной камеры останавливаем скрытые потоки, чтобы не грузить Pi и клиент
      for (const [id, s] of this._sessions.entries()) {
        if (id !== this._focus) {
          s.stop();
          if (!this._offline.has(id)) s._setStatus("connecting", "Пауза");
          else s._setStatus("error", "Не в сети");
        }
      }
    } else if (prev) {
      for (const [id, s] of this._sessions.entries()) {
        if (this._offline.has(id)) {
          s._setStatus("error", "Не в сети");
        } else if (!s.active && !s.failed) {
          s._setStatus("connecting", "Подключение…");
          s.ensureStarted();
        }
      }
    }
  }

  _restartCamera(entityId) {
    const s = this._sessions.get(entityId);
    if (!s) return;
    s.failed = false;
    s.start(true);
  }

  _restartAll() {
    for (const id of this._sessions.keys()) this._restartCamera(id);
  }

  _updateSubtitle(cams) {
    if (!this._subtitle) return;
    const a = (cams[0] && cams[0].attributes) || {};
    const stream = a.stream_type === "sub" ? "суб-поток" : "основной поток";
    this._subtitle.textContent = `Hikvision · ${cams.length} камер · ${stream}`;
  }

  _updateStates() {
    if (!this._rendered || !this._hass) return;
    const cams = this._cameras();
    const ids = new Set(cams.map((c) => c.entity_id));
    if (ids.size !== this._tiles.size) {
      this._sync();
      return;
    }
    let online = 0;
    for (const [id, tile] of this._tiles.entries()) {
      const st = this._hass.states[id];
      const avail = !!st && st.state !== "unavailable" && st.state !== "unknown";
      const s = this._sessions.get(id);
      const nameEl = tile.querySelector(".cam-name");
      if (st && nameEl) nameEl.textContent = (st.attributes && st.attributes.friendly_name) || id;
      if (avail) {
        online++;
        this._offline.delete(id);
        tile.classList.remove("offline");
        if (s) {
          if (!s.active && !s.failed && tile.dataset.status === "live") {
            // keep as is
          }
          if (!s.active && !s.failed) s.ensureStarted();
        }
      } else {
        this._offline.add(id);
        tile.classList.add("offline");
        if (s && s.active) {
          s.stop();
          s._setStatus("error", "Не в сети");
        } else if (s && tile.dataset.status !== "error") {
          s.stop();
          s._setStatus("error", "Не в сети");
        } else if (s) {
          s._setStatus("error", "Не в сети");
        }
      }
    }
    if (this._onlineText) this._onlineText.textContent = `${online} / ${cams.length} онлайн`;
    if (this._onlineBadge) {
      this._onlineBadge.classList.toggle("offline", online === 0 && cams.length > 0);
      const dot = this._onlineBadge.querySelector(".dot");
      if (dot) dot.style.display = online > 0 ? "" : "none";
    }
  }
}

if (!customElements.get("hik-gateway-panel")) {
  customElements.define("hik-gateway-panel", HikGatewayPanel);
}
