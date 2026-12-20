const HLS_SCRIPT = "/hik_gateway/hls.min.js";
const QUALITY_LABEL = { sub: "суб", main: "основной" };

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

const ICON_CAM = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h9A1.5 1.5 0 0 1 15 7.5v9A1.5 1.5 0 0 1 13.5 18h-9A1.5 1.5 0 0 1 3 16.5z"/><path d="m15 10 6-3.5v11L15 14z"/></svg>`;
const ICON_REFRESH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/></svg>`;
const ICON_GRID = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7.5" height="7.5" rx="1"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1"/></svg>`;
const ICON_FS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>`;
const ICON_EXPAND = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>`;
const ICON_RELOAD = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"/></svg>`;

const STYLE = `
  :host { display: block; height: 100%; background: #14181f; color: #d9e1ec; font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif; font-size: 13px; }
  * { box-sizing: border-box; }
  .app { min-height: 100%; height: 100%; display: flex; flex-direction: column; background: #14181f; }
  button { font-family: inherit; cursor: pointer; }

  /* Верхняя панель */
  .titlebar { display: flex; align-items: center; gap: 16px; padding: 0 14px; min-height: 50px; background: #1d232c;
      border-bottom: 1px solid #2c3542; flex-wrap: wrap; }
  .tb-left { display: flex; align-items: center; gap: 10px; min-width: 220px; flex: 1; padding: 7px 0; }
  .logo { width: 32px; height: 32px; border-radius: 6px; display: grid; place-items: center; background: #2a6fd6; color: #fff; flex: none; }
  .logo svg { width: 19px; height: 19px; }
  .app-title { font-size: 15px; font-weight: 600; color: #f0f4fa; letter-spacing: 0.1px; line-height: 1.15; }
  .app-sub { font-size: 11px; color: #8797ad; margin-top: 2px; }
  .tb-tabs { display: flex; align-items: stretch; height: 50px; gap: 2px; }
  .tab { display: inline-flex; align-items: center; padding: 0 14px; font-size: 12.5px; font-weight: 600; color: #8fa0b8; border-bottom: 2px solid transparent; }
  .tab.active { color: #eaf2fc; border-bottom-color: #3b8ef3; background: rgba(59, 142, 243, 0.08); }
  .tb-right { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; padding: 6px 0; }
  .tb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 32px; padding: 0 10px; border-radius: 4px;
      border: 1px solid #354152; background: #242c37; color: #d3deec; font-size: 12px; font-weight: 600; transition: all .12s ease; }
  .tb-btn svg { width: 15px; height: 15px; }
  .tb-btn:hover { background: #2c3745; border-color: #4a5b73; color: #fff; }
  .tb-btn.active { background: #2a5f9e; border-color: #3b8ef3; color: #fff; }
  .tb-btn.icon { width: 32px; padding: 0; }
  .seg { display: inline-flex; align-items: center; height: 32px; border-radius: 4px; border: 1px solid #354152; background: #242c37; padding: 0; overflow: hidden; }
  .seg-btn { height: 30px; padding: 0 9px; border: none; background: transparent; color: #9bacc2; font-size: 12px; font-weight: 600; }
  .seg-btn + .seg-btn { border-left: 1px solid #354152; }
  .seg-btn:hover { color: #eaf1fb; background: #2c3745; }
  .seg-btn.active { background: #2a6fd6; color: #fff; }

  /* Рабочая область */
  .workspace { flex: 1; display: flex; min-height: 0; }
  .sidebar { width: 248px; flex: none; background: #1a2029; border-right: 1px solid #2b3442; display: flex; flex-direction: column; min-height: 0; }
  .side-head { display: flex; justify-content: space-between; align-items: center; padding: 10px 12px 8px; font-size: 12px; font-weight: 700;
      color: #aebcd0; text-transform: uppercase; letter-spacing: 0.6px; border-bottom: 1px solid #2a3341; }
  .side-count { font-size: 11px; color: #7f90a8; text-transform: none; letter-spacing: 0; font-weight: 500; }
  .side-device { display: flex; align-items: center; gap: 6px; padding: 8px 12px 4px; color: #dbe6f4; font-size: 12.5px; font-weight: 600; }
  .side-device svg { width: 15px; height: 15px; color: #6ea8ff; }
  .tree-arrow { color: #7f90a8; font-size: 10px; }
  .side-search { padding: 6px 10px 8px; }
  .side-search input { width: 100%; height: 28px; border-radius: 4px; border: 1px solid #303b4b; background: #131820; color: #dbe6f4;
      padding: 0 8px; font-size: 12px; outline: none; }
  .side-search input:focus { border-color: #3b8ef3; }
  .cam-list { flex: 1; overflow: auto; padding: 2px 6px 8px; }
  .cam-item { display: flex; align-items: center; gap: 8px; padding: 7px 8px; border-radius: 4px; border-left: 2px solid transparent; cursor: pointer; }
  .cam-item:hover { background: #242c38; }
  .cam-item.active { background: #213a5c; border-left-color: #3b8ef3; }
  .cam-item .tree-arrow { flex: none; }
  .cam-item svg.cam-ico { width: 15px; height: 15px; color: #93a6bf; flex: none; }
  .cam-item.active svg.cam-ico { color: #7fb7ff; }
  .cam-item-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12.5px; }
  .cam-item-id { font-size: 10.5px; color: #7689a2; flex: none; }
  .cam-dot { width: 7px; height: 7px; border-radius: 50%; background: #64748b; flex: none; }
  .cam-dot.online { background: #22c55e; box-shadow: 0 0 5px rgba(34,197,94,0.7); }
  .cam-dot.offline { background: #ef4444; }
  .side-foot { padding: 8px 12px; border-top: 1px solid #2a3341; font-size: 11px; color: #6f8199; }

  /* Сетка */
  .stage { flex: 1; min-width: 0; min-height: 0; padding: 8px; background: #0e1218; overflow: auto; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 6px; }
  .grid.focused { grid-template-columns: 1fr; height: 100%; }
  .grid.focused .tile:not(.active) { display: none; }
  .tile { display: flex; flex-direction: column; background: #1b212b; border: 1px solid #303a48; border-radius: 2px; overflow: hidden; min-height: 0; }
  .grid:not(.focused) .tile:hover { border-color: #4b5c73; }
  .tile.active { border-color: #3b8ef3; box-shadow: 0 0 0 1px #3b8ef3; }
  .tile-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; height: 28px; padding: 0 8px 0 10px;
      background: #232b36; border-bottom: 1px solid #2e3948; flex: none; }
  .cam-name { font-size: 12.5px; font-weight: 600; color: #e8eff9; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
  .status { display: inline-flex; align-items: center; gap: 5px; flex: none; font-size: 10.5px; font-weight: 600; color: #9db0c9; }
  .status::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: #7d8ea5; }
  .tile[data-status="live"] .status { color: #6fd08c; }
  .tile[data-status="live"] .status::before { background: #22c55e; box-shadow: 0 0 5px rgba(34,197,94,0.8); }
  .tile[data-status="connecting"] .status { color: #e6b85c; }
  .tile[data-status="connecting"] .status::before { background: #eab308; animation: pulse 1s infinite; }
  .tile[data-status="error"] .status, .tile.offline .status { color: #f08a8a; }
  .tile[data-status="error"] .status::before, .tile.offline .status::before { background: #ef4444; }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
  .video-wrap { position: relative; aspect-ratio: 16 / 9; background: #000; overflow: hidden; min-height: 0; flex: none; }
  .grid.focused .tile.active { flex: 1; height: 100%; }
  .grid.focused .tile.active .video-wrap { flex: 1; aspect-ratio: auto; }
  .video { width: 100%; height: 100%; object-fit: cover; background: #000; display: block; }
  .tile.active .video { object-fit: contain; }
  .tile.offline .video { opacity: 0.2; }
  .tile-foot { display: flex; justify-content: space-between; align-items: center; gap: 8px; height: 28px; padding: 0 5px 0 10px;
      background: #1b222c; border-top: 1px solid #2a3442; flex: none; }
  .cam-meta { font-size: 10.5px; color: #7f92aa; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .tile-actions { display: flex; gap: 3px; flex: none; }
  .icon-btn { width: 22px; height: 22px; border-radius: 3px; border: 1px solid transparent; background: transparent; color: #9fb2ca;
      display: grid; place-items: center; padding: 0; transition: all .12s ease; }
  .icon-btn svg { width: 13px; height: 13px; }
  .icon-btn:hover { background: #2c3745; border-color: #415169; color: #fff; }
  .spinner { position: absolute; inset: 0; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
      background: rgba(8, 12, 18, 0.6); color: #b9cbe2; font-size: 11.5px; font-weight: 600; pointer-events: none; }
  .tile[data-status="connecting"] .spinner { display: flex; }
  .ring { width: 28px; height: 28px; border-radius: 50%; border: 2.5px solid rgba(110,168,255,0.25); border-top-color: #6ea8ff; animation: spin 0.9s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .tile-error { position: absolute; inset: 0; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
      background: rgba(8, 12, 18, 0.82); color: #f3b4b4; font-size: 12px; font-weight: 600; padding: 12px; text-align: center; }
  .tile[data-status="error"] .tile-error { display: flex; }
  .tile-error button { height: 26px; padding: 0 10px; border-radius: 3px; border: 1px solid #6b3a3a; background: #3b2325; color: #ffd9d9; font-size: 11.5px; font-weight: 600; }
  .tile-error button:hover { background: #4d2c2f; }
  .empty { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: #7f92aa; text-align: center; padding: 40px 16px; }
  .empty h2 { margin: 0; color: #dbe6f4; font-size: 16px; font-weight: 600; }
  .empty code { background: #1c2530; border: 1px solid #344154; border-radius: 3px; padding: 2px 6px; color: #7fb7ff; }

  /* Нижняя строка состояния */
  .statusbar { display: flex; justify-content: space-between; align-items: center; gap: 12px; height: 34px; padding: 0 12px;
      background: #1d232c; border-top: 1px solid #2c3542; flex: none; flex-wrap: wrap; }
  .sb-left, .sb-right { display: flex; align-items: center; gap: 10px; }
  .pill { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 600; color: #8fdca4; }
  .pill.offline { color: #f2a2a2; }
  .dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
  .sb-sep { width: 1px; height: 16px; background: #354152; }
  .status-info { font-size: 11.5px; color: #8798af; }
  .layout-group { display: inline-flex; align-items: center; height: 24px; border: 1px solid #354152; border-radius: 3px; overflow: hidden; background: #242c37; }
  .layout-btn { width: 28px; height: 22px; border: none; background: transparent; color: #9bacc2; font-size: 11.5px; font-weight: 700; }
  .layout-btn + .layout-btn { border-left: 1px solid #354152; }
  .layout-btn:hover { color: #fff; background: #2c3745; }
  .layout-btn.active { background: #2a6fd6; color: #fff; }
  .clock { display: flex; align-items: baseline; gap: 8px; font-variant-numeric: tabular-nums; }
  .clock .time { font-size: 13px; font-weight: 600; color: #e6eef9; }
  .clock .date { font-size: 11px; color: #8596ad; }

  @media (max-width: 900px) {
    .sidebar { width: 190px; }
    .tb-tabs { display: none; }
    .clock .date { display: none; }
  }
  @media (max-width: 680px) {
    .sidebar { display: none; }
    .stage { padding: 5px; }
    .tb-left { min-width: 0; }
    .tb-btn .txt { display: none; }
    .tb-btn { padding: 0 8px; }
    .status-info { display: none; }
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
    this._forceHls = true;
    this._watchdog = null;
    this._retryTimer = null;
    this._stalledSince = 0;
    this._lastTime = -1;
    this._fallbacking = false;
  }

  _setStatus(kind, text) {
    this.tile.dataset.status = kind;
    if (this.statusEl) this.statusEl.textContent = text;
    if (this.connText && kind === "connecting") this.connText.textContent = text === "Пауза" ? "Пауза" : "Подключение…";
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
        const timer = setTimeout(() => finish(new Error("hls timeout")), 30000);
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
        const timer = setTimeout(() => finish(new Error("hls timeout")), 30000);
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
    this._sideItems = new Map();
    this._offline = new Set();
    this._key = "";
    this._focus = null;
    this._clockTimer = null;
    this._preferHls = true;
    try { this._quality = localStorage.getItem("hik_gateway_quality") || "sub"; } catch (e) { this._quality = "sub"; }
    if (!["sub", "main"].includes(this._quality)) this._quality = "sub";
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
    this._sideItems.clear();
    this._offline = new Set();
    this._key = "";
    this._rendered = false;
    if (this.shadowRoot) this.shadowRoot.innerHTML = "";
  }

  _render() {
    this.shadowRoot.innerHTML = `
      <style>${STYLE}</style>
      <div class="app" tabindex="-1">
        <header class="titlebar">
          <div class="tb-left">
            <div class="logo" aria-hidden="true">${ICON_CAM}</div>
            <div>
              <div class="app-title">Центр видеонаблюдения</div>
              <div class="app-sub" id="subtitle">Hikvision · локальный шлюз</div>
            </div>
          </div>
          <div class="tb-tabs"><span class="tab active">Живой просмотр</span></div>
          <div class="tb-right">
            <div class="seg" title="Качество потока">
              <button class="seg-btn" id="qSub" title="Суб-поток 640×360 — легче для сетки">Суб</button>
              <button class="seg-btn" id="qMain" title="Основной поток 2560×1440 — выше качество">Основной</button>
            </div>
            <button class="tb-btn" id="btnRefresh" title="Перезапустить все потоки">${ICON_REFRESH}<span class="txt">Обновить</span></button>
            <button class="tb-btn" id="btnGrid" title="Показать все камеры сеткой">${ICON_GRID}<span class="txt">Сетка</span></button>
            <button class="tb-btn icon" id="btnFs" title="Во весь экран">${ICON_FS}</button>
          </div>
        </header>
        <div class="workspace">
          <aside class="sidebar">
            <div class="side-head"><span>Устройства</span><span class="side-count" id="sideCount"></span></div>
            <div class="side-device"><span class="tree-arrow">▾</span>${ICON_CAM}<span>Регистратор</span></div>
            <div class="side-search"><input id="camSearch" type="search" placeholder="Поиск камеры…" autocomplete="off"></div>
            <div class="cam-list" id="camList"></div>
            <div class="side-foot">Hik Gateway · локальный доступ</div>
          </aside>
          <main class="stage">
            <div class="grid" id="grid"></div>
            <div class="empty" id="empty" hidden>
              <h2>Камеры не найдены</h2>
              <div>Проверьте интеграцию <code>Hik Gateway</code> в Настройки → Устройства и службы.</div>
            </div>
          </main>
        </div>
        <footer class="statusbar">
          <div class="sb-left">
            <span class="pill" id="onlineBadge"><span class="dot"></span><span id="onlineText">0 / 0</span></span>
            <span class="sb-sep"></span>
            <span class="status-info" id="statusInfo">Hikvision · локальный шлюз</span>
          </div>
          <div class="sb-right">
            <div class="layout-group" title="Раскладка">
              <button class="layout-btn" id="lay1" title="Одна камера">1</button>
              <button class="layout-btn active" id="lay4" title="Сетка 2×2">4</button>
            </div>
            <div class="clock"><span class="time" id="clockTime">--:--:--</span><span class="date" id="clockDate"></span></div>
          </div>
        </footer>
      </div>`;
    this._grid = this.shadowRoot.getElementById("grid");
    this._empty = this.shadowRoot.getElementById("empty");
    this._subtitle = this.shadowRoot.getElementById("subtitle");
    this._statusInfo = this.shadowRoot.getElementById("statusInfo");
    this._onlineBadge = this.shadowRoot.getElementById("onlineBadge");
    this._onlineText = this.shadowRoot.getElementById("onlineText");
    this._clockTime = this.shadowRoot.getElementById("clockTime");
    this._clockDate = this.shadowRoot.getElementById("clockDate");
    this._btnGrid = this.shadowRoot.getElementById("btnGrid");
    this._btnRefresh = this.shadowRoot.getElementById("btnRefresh");
    this._qSub = this.shadowRoot.getElementById("qSub");
    this._qMain = this.shadowRoot.getElementById("qMain");
    this._btnFs = this.shadowRoot.getElementById("btnFs");
    this._camList = this.shadowRoot.getElementById("camList");
    this._camSearch = this.shadowRoot.getElementById("camSearch");
    this._sideCount = this.shadowRoot.getElementById("sideCount");
    this._lay1 = this.shadowRoot.getElementById("lay1");
    this._lay4 = this.shadowRoot.getElementById("lay4");
    this._btnRefresh.addEventListener("click", () => this._restartAll());
    this._btnGrid.addEventListener("click", () => this._setFocus(null));
    this._qSub.addEventListener("click", () => this._setQuality("sub"));
    this._qMain.addEventListener("click", () => this._setQuality("main"));
    this._btnFs.addEventListener("click", () => {
      const app = this.shadowRoot.querySelector(".app");
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (app && app.requestFullscreen) app.requestFullscreen().catch(() => {});
    });
    this._lay1.addEventListener("click", () => this._focusFirstOrSelected());
    this._lay4.addEventListener("click", () => this._setFocus(null));
    this._camSearch.addEventListener("input", () => this._filterSidebar());
    this._updateQualityButtons();
    this._updateLayoutButtons();
    this._rendered = true;
  }

  _updateQualityButtons() {
    if (this._qSub) this._qSub.classList.toggle("active", this._quality === "sub");
    if (this._qMain) this._qMain.classList.toggle("active", this._quality === "main");
  }

  _updateLayoutButtons() {
    if (this._lay1) this._lay1.classList.toggle("active", !!this._focus);
    if (this._lay4) this._lay4.classList.toggle("active", !this._focus);
    if (this._btnGrid) this._btnGrid.classList.toggle("active", !this._focus);
  }

  _setQuality(q) {
    if (q === this._quality || !["sub", "main"].includes(q)) return;
    this._quality = q;
    try { localStorage.setItem("hik_gateway_quality", q); } catch (e) { /* ignore */ }
    this._updateQualityButtons();
    this._focus = null;
    this._key = "";
    this._sync();
    this._updateStates();
  }

  _focusFirstOrSelected() {
    if (this._focus) return;
    const ids = Array.from(this._tiles.keys());
    if (ids.length) this._setFocus(ids[0]);
  }

  _startClock() {
    const tick = () => {
      if (!this._clockTime) return;
      const now = new Date();
      this._clockTime.textContent = now.toLocaleTimeString("ru-RU");
      if (this._clockDate) this._clockDate.textContent = now.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" });
    };
    tick();
    this._clockTimer = setInterval(tick, 1000);
  }

  _channels() {
    if (!this._hass) return [];
    const groups = new Map();
    for (const st of Object.values(this._hass.states)) {
      if (!st || !st.entity_id || !st.entity_id.startsWith("camera.")) continue;
      const a = st.attributes || {};
      if (a.integration !== "hik_gateway") continue;
      const ch = a.channel != null ? a.channel : st.entity_id;
      let g = groups.get(ch);
      if (!g) {
        g = {
          channel: ch,
          name: a.channel_name || a.friendly_name || st.entity_id,
          model: a.model || "",
          states: {},
        };
        groups.set(ch, g);
      }
      const q = a.quality === "main" ? "main" : "sub";
      g.states[q] = st;
    }
    const list = Array.from(groups.values()).sort((x, y) => {
      const cx = Number(x.channel) || 999;
      const cy = Number(y.channel) || 999;
      return cx - cy;
    });
    for (const g of list) {
      const q = this._quality;
      if (g.states[q]) {
        g.state = g.states[q];
        g.quality = q;
      } else if (g.states.sub) {
        g.state = g.states.sub;
        g.quality = "sub";
      } else if (g.states.main) {
        g.state = g.states.main;
        g.quality = "main";
      } else {
        g.state = null;
      }
    }
    return list.filter((g) => g.state);
  }

  _sync() {
    if (!this._grid || !this._hass) return;
    const channels = this._channels();
    const key = channels.map((c) => c.state.entity_id).join("|");
    if (key === this._key) return;
    this._key = key;
    for (const s of this._sessions.values()) s.stop();
    this._sessions.clear();
    this._tiles.clear();
    this._sideItems.clear();
    this._offline = new Set();
    this._focus = null;
    this._grid.innerHTML = "";
    this._camList.innerHTML = "";
    this._grid.classList.remove("focused");
    this._updateLayoutButtons();
    this._empty.hidden = channels.length > 0;
    for (const ch of channels) {
      this._createSideItem(ch);
      this._createTile(ch);
    }
    if (this._camSearch && this._camSearch.value) this._filterSidebar();
    this._updateSubtitle(channels);
    if (this._sideCount) this._sideCount.textContent = `${channels.length}`;
  }

  _createSideItem(ch) {
    const st = ch.state;
    const a = st.attributes || {};
    const entityId = st.entity_id;
    const name = ch.name || a.channel_name || a.friendly_name || entityId;
    const item = document.createElement("div");
    item.className = "cam-item";
    item.dataset.entity = entityId;
    item.dataset.name = name.toLowerCase();
    const arrow = document.createElement("span");
    arrow.className = "tree-arrow";
    arrow.textContent = "▸";
    const ico = document.createElement("span");
    ico.innerHTML = ICON_CAM;
    ico.className = "cam-ico-wrap";
    const icoSvg = ico.querySelector("svg");
    if (icoSvg) icoSvg.classList.add("cam-ico");
    const text = document.createElement("span");
    text.className = "cam-item-text";
    text.textContent = name;
    const idEl = document.createElement("span");
    idEl.className = "cam-item-id";
    idEl.textContent = `#${ch.channel}`;
    const dot = document.createElement("span");
    dot.className = "cam-dot";
    item.append(arrow, icoSvg || ico, text, idEl, dot);
    item.addEventListener("click", () => {
      if (this._focus === entityId) this._setFocus(null);
      else this._setFocus(entityId);
    });
    this._camList.appendChild(item);
    this._sideItems.set(entityId, { item, dot });
  }

  _filterSidebar() {
    const q = (this._camSearch && this._camSearch.value || "").trim().toLowerCase();
    for (const { item } of this._sideItems.values()) {
      item.style.display = (!q || (item.dataset.name || "").includes(q)) ? "" : "none";
    }
  }

  _createTile(ch) {
    const st = ch.state;
    const a = st.attributes || {};
    const entityId = st.entity_id;
    const name = ch.name || a.channel_name || a.friendly_name || entityId;
    const model = a.model || ch.model || "Hikvision";
    const quality = ch.quality;
    const tile = document.createElement("article");
    tile.className = "tile";
    tile.dataset.entity = entityId;
    tile.dataset.channel = String(ch.channel);
    tile.dataset.status = "connecting";

    const head = document.createElement("header");
    head.className = "tile-head";
    const nameEl = document.createElement("div");
    nameEl.className = "cam-name";
    nameEl.textContent = name;
    const statusEl = document.createElement("div");
    statusEl.className = "status";
    statusEl.textContent = "Подключение";
    head.append(nameEl, statusEl);

    const wrap = document.createElement("div");
    wrap.className = "video-wrap";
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
    const errBox = document.createElement("div");
    errBox.className = "tile-error";
    const errText = document.createElement("span");
    errText.textContent = "Поток недоступен";
    const btnRetry = document.createElement("button");
    btnRetry.className = "retry";
    btnRetry.textContent = "Повторить";
    errBox.append(errText, btnRetry);
    wrap.append(video, spinner, errBox);

    const foot = document.createElement("footer");
    foot.className = "tile-foot";
    const metaEl = document.createElement("div");
    metaEl.className = "cam-meta";
    metaEl.textContent = [model, `канал ${ch.channel}`, QUALITY_LABEL[quality] || quality].filter(Boolean).join(" · ");
    const actions = document.createElement("div");
    actions.className = "tile-actions";
    const btnReload = document.createElement("button");
    btnReload.className = "icon-btn act-reload";
    btnReload.title = "Перезапустить поток";
    btnReload.innerHTML = ICON_RELOAD;
    const btnFocus = document.createElement("button");
    btnFocus.className = "icon-btn act-focus";
    btnFocus.title = "Развернуть / свернуть";
    btnFocus.innerHTML = ICON_EXPAND;
    actions.append(btnReload, btnFocus);
    foot.append(metaEl, actions);

    tile.append(head, wrap, foot);

    btnFocus.addEventListener("click", (e) => { e.stopPropagation(); this._setFocus(this._focus === entityId ? null : entityId); });
    btnReload.addEventListener("click", (e) => { e.stopPropagation(); this._restartCamera(entityId); });
    btnRetry.addEventListener("click", (e) => { e.stopPropagation(); this._restartCamera(entityId); });
    tile.addEventListener("dblclick", () => this._setFocus(this._focus === entityId ? null : entityId));

    this._grid.appendChild(tile);
    this._tiles.set(entityId, tile);
    this._sessions.set(entityId, new StreamSession(this, entityId, tile));
  }

  _setFocus(entityId) {
    const prev = this._focus;
    this._focus = entityId || null;
    for (const [id, tile] of this._tiles.entries()) tile.classList.toggle("active", id === this._focus);
    for (const [id, info] of this._sideItems.entries()) info.item.classList.toggle("active", id === this._focus);
    if (this._grid) this._grid.classList.toggle("focused", !!this._focus);
    this._updateLayoutButtons();
    if (this._focus) {
      for (const [id, s] of this._sessions.entries()) {
        if (id !== this._focus) {
          s.stop();
          if (!this._offline.has(id)) s._setStatus("connecting", "Пауза");
          else s._setStatus("error", "Не в сети");
        }
      }
      const s = this._sessions.get(this._focus);
      if (s && !s.active && !s.failed) {
        this._offline.delete(this._focus);
        s._setStatus("connecting", "Подключение…");
        s.ensureStarted();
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

  _updateSubtitle(channels) {
    if (!this._subtitle) return;
    const shown = channels.length ? channels[0].quality : this._quality;
    const stream = shown === "main" ? "основной поток" : "суб-поток";
    this._subtitle.textContent = `Hikvision · ${channels.length} камер · ${stream}`;
    if (this._statusInfo) this._statusInfo.textContent = `Hikvision DS-N208P(C) · ${stream}`;
  }

  _updateStates() {
    if (!this._rendered || !this._hass) return;
    const channels = this._channels();
    const ids = new Set(channels.map((c) => c.state.entity_id));
    if (ids.size !== this._tiles.size || channels.some((c) => !this._tiles.has(c.state.entity_id))) {
      this._sync();
      return;
    }
    let online = 0;
    for (const [id, tile] of this._tiles.entries()) {
      const st = this._hass.states[id];
      const avail = !!st && st.state !== "unavailable" && st.state !== "unknown";
      const s = this._sessions.get(id);
      if (st) {
        const nameEl = tile.querySelector(".cam-name");
        const a = st.attributes || {};
        if (nameEl) nameEl.textContent = a.channel_name || a.friendly_name || id;
      }
      const side = this._sideItems.get(id);
      if (side) {
        side.dot.classList.toggle("online", avail);
        side.dot.classList.toggle("offline", !avail);
      }
      if (avail) {
        online++;
        this._offline.delete(id);
        tile.classList.remove("offline");
        if (s && !s.active && !s.failed) {
          if (!this._focus || this._focus === id) s.ensureStarted();
        }
      } else {
        this._offline.add(id);
        tile.classList.add("offline");
        if (s) {
          if (s.active) {
            s.stop();
            s._setStatus("error", "Не в сети");
          } else if (tile.dataset.status !== "error") {
            s.stop();
            s._setStatus("error", "Не в сети");
          } else {
            s._setStatus("error", "Не в сети");
          }
        }
      }
    }
    if (this._onlineText) this._onlineText.textContent = `${online} / ${channels.length} онлайн`;
    if (this._onlineBadge) {
      this._onlineBadge.classList.toggle("offline", online === 0 && channels.length > 0);
      const dot = this._onlineBadge.querySelector(".dot");
      if (dot) dot.style.display = online > 0 ? "" : "none";
    }
  }
}

if (!customElements.get("hik-gateway-panel")) {
  customElements.define("hik-gateway-panel", HikGatewayPanel);
}
