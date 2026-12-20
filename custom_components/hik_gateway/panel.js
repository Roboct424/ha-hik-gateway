const HLS_SCRIPT = "/hik_gateway/hls.min.js";
const QUALITY_LABEL = { sub: "суб", main: "основной" };
const LAYOUTS = [1, 4, 6, 9, 16];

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
const ICON_FS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>`;
const ICON_EXPAND = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>`;
const ICON_COLLAPSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>`;
const ICON_RELOAD = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"/></svg>`;

const STYLE = `
  :host { display: block; height: 100%; background: #14181f; color: #d9e1ec; font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif; font-size: 13px; }
  * { box-sizing: border-box; }
  .app { min-height: 100%; height: 100%; display: flex; flex-direction: column; background: #14181f; }
  button { font-family: inherit; cursor: pointer; }

  .titlebar { display: flex; align-items: center; gap: 16px; padding: 0 14px; min-height: 48px; background: #1d232c; border-bottom: 1px solid #2c3542; flex-wrap: wrap; }
  .tb-left { display: flex; align-items: center; gap: 10px; min-width: 220px; flex: 1; padding: 6px 0; }
  .logo { width: 32px; height: 32px; border-radius: 6px; display: grid; place-items: center; background: #2a6fd6; color: #fff; flex: none; }
  .logo svg { width: 19px; height: 19px; }
  .app-title { font-size: 15px; font-weight: 600; color: #f0f4fa; line-height: 1.15; }
  .app-sub { font-size: 11px; color: #8797ad; margin-top: 2px; }
  .tb-tabs { display: flex; align-items: stretch; height: 48px; gap: 2px; }
  .tab { display: inline-flex; align-items: center; padding: 0 14px; font-size: 12.5px; font-weight: 600; color: #8fa0b8; border-bottom: 2px solid transparent; }
  .tab.active { color: #eaf2fc; border-bottom-color: #3b8ef3; background: rgba(59, 142, 243, 0.08); }
  .tb-right { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; padding: 6px 0; }
  .tb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 32px; padding: 0 10px; border-radius: 4px;
      border: 1px solid #354152; background: #242c37; color: #d3deec; font-size: 12px; font-weight: 600; transition: all .12s ease; }
  .tb-btn svg { width: 15px; height: 15px; }
  .tb-btn:hover { background: #2c3745; border-color: #4a5b73; color: #fff; }
  .tb-btn.icon { width: 32px; padding: 0; }

  .workspace { flex: 1; display: flex; min-height: 0; }
  .sidebar { width: 236px; flex: none; background: #1a2029; border-right: 1px solid #2b3442; display: flex; flex-direction: column; min-height: 0; }
  .side-head { display: flex; justify-content: space-between; align-items: center; padding: 10px 12px 8px; font-size: 12px; font-weight: 700; color: #aebcd0; text-transform: uppercase; letter-spacing: 0.6px; border-bottom: 1px solid #2a3341; }
  .side-count { font-size: 11px; color: #7f90a8; text-transform: none; letter-spacing: 0; font-weight: 500; }
  .side-device { display: flex; align-items: center; gap: 6px; padding: 8px 12px 4px; color: #dbe6f4; font-size: 12.5px; font-weight: 600; }
  .side-device svg { width: 15px; height: 15px; color: #6ea8ff; }
  .tree-arrow { color: #7f90a8; font-size: 10px; }
  .side-search { padding: 6px 10px 8px; }
  .side-search input { width: 100%; height: 28px; border-radius: 4px; border: 1px solid #303b4b; background: #131820; color: #dbe6f4; padding: 0 8px; font-size: 12px; outline: none; }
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

  .stage { flex: 1; min-width: 0; min-height: 0; padding: 6px; background: #0e1218; overflow: auto; display: flex; flex-direction: column; }
  .grid { display: grid; gap: 4px; flex: 1; min-height: 0; align-content: start; }
  .grid[data-layout="1"] { grid-template-columns: minmax(0, 1fr); align-content: stretch; height: 100%; }
  .grid[data-layout="4"] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .grid[data-layout="6"] { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .grid[data-layout="9"] { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .grid[data-layout="16"] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .grid[data-layout="1"] .tile:not(.active) { display: none; }
  .grid[data-layout="1"] .empty-cell { display: none; }
  .tile { display: flex; flex-direction: column; background: #1b212b; border: 1px solid #303a48; border-radius: 2px; overflow: hidden; min-width: 0; min-height: 0; }
  .grid:not([data-layout="1"]) .tile:hover { border-color: #4b5c73; }
  .tile.active { border-color: #3b8ef3; box-shadow: 0 0 0 1px #3b8ef3; }
  .grid[data-layout="1"] .tile.active { height: 100%; }
  .empty-cell { aspect-ratio: 16 / 9; background: #11161e; border: 1px solid #232d3a; border-radius: 2px; }
  .tile-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; height: 26px; padding: 0 8px 0 9px; background: #232b36; border-bottom: 1px solid #2e3948; flex: none; }
  .cam-name { font-size: 12px; font-weight: 600; color: #e8eff9; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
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
  .grid[data-layout="1"] .tile.active .video-wrap { flex: 1; aspect-ratio: auto; }
  .video { width: 100%; height: 100%; object-fit: cover; background: #000; display: block; }
  .grid[data-layout="1"] .tile.active .video { object-fit: contain; }
  .tile.offline .video { opacity: 0.2; }
  .tile-foot { display: flex; justify-content: space-between; align-items: center; gap: 6px; height: 27px; padding: 0 4px 0 9px; background: #1b222c; border-top: 1px solid #2a3442; flex: none; }
  .cam-meta { font-size: 10.5px; color: #7f92aa; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .tile-actions { display: flex; align-items: center; gap: 3px; flex: none; }
  .quality-btn { height: 20px; padding: 0 6px; border-radius: 3px; border: 1px solid #354152; background: #242c37; color: #b9cbe3; font-size: 10px; font-weight: 700; white-space: nowrap; }
  .quality-btn:hover { background: #2c3a4c; border-color: #4b5c73; color: #fff; }
  .quality-btn[data-q="main"] { border-color: #3b6ea8; color: #9ecbff; }
  .icon-btn { width: 21px; height: 21px; border-radius: 3px; border: 1px solid transparent; background: transparent; color: #9fb2ca; display: grid; place-items: center; padding: 0; transition: all .12s ease; }
  .icon-btn svg { width: 13px; height: 13px; }
  .icon-btn:hover { background: #2c3745; border-color: #415169; color: #fff; }
  .spinner { position: absolute; inset: 0; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 8px; background: rgba(8, 12, 18, 0.6); color: #b9cbe2; font-size: 11.5px; font-weight: 600; pointer-events: none; }
  .tile[data-status="connecting"] .spinner { display: flex; }
  .ring { width: 28px; height: 28px; border-radius: 50%; border: 2.5px solid rgba(110,168,255,0.25); border-top-color: #6ea8ff; animation: spin 0.9s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .tile-error { position: absolute; inset: 0; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 8px; background: rgba(8, 12, 18, 0.82); color: #f3b4b4; font-size: 12px; font-weight: 600; padding: 12px; text-align: center; }
  .tile[data-status="error"] .tile-error { display: flex; }
  .tile-error button { height: 26px; padding: 0 10px; border-radius: 3px; border: 1px solid #6b3a3a; background: #3b2325; color: #ffd9d9; font-size: 11.5px; font-weight: 600; }
  .tile-error button:hover { background: #4d2c2f; }
  .empty { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: #7f92aa; text-align: center; padding: 40px 16px; }
  .empty h2 { margin: 0; color: #dbe6f4; font-size: 16px; font-weight: 600; }
  .empty code { background: #1c2530; border: 1px solid #344154; border-radius: 3px; padding: 2px 6px; color: #7fb7ff; }

  .statusbar { display: flex; justify-content: space-between; align-items: center; gap: 12px; height: 34px; padding: 0 12px; background: #1d232c; border-top: 1px solid #2c3542; flex: none; flex-wrap: wrap; }
  .sb-left, .sb-right { display: flex; align-items: center; gap: 10px; }
  .pill { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 600; color: #8fdca4; }
  .pill.offline { color: #f2a2a2; }
  .dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
  .sb-sep { width: 1px; height: 16px; background: #354152; }
  .status-info { font-size: 11.5px; color: #8798af; }
  .layout-group { display: inline-flex; align-items: center; height: 24px; border: 1px solid #354152; border-radius: 3px; overflow: hidden; background: #242c37; }
  .layout-btn { min-width: 28px; height: 22px; padding: 0 5px; border: none; background: transparent; color: #9bacc2; font-size: 11.5px; font-weight: 700; }
  .layout-btn + .layout-btn { border-left: 1px solid #354152; }
  .layout-btn:hover { color: #fff; background: #2c3745; }
  .layout-btn.active { background: #2a6fd6; color: #fff; }
  .clock { display: flex; align-items: baseline; gap: 8px; font-variant-numeric: tabular-nums; }
  .clock .time { font-size: 13px; font-weight: 600; color: #e6eef9; }
  .clock .date { font-size: 11px; color: #8596ad; }

  @media (max-width: 900px) {
    .sidebar { width: 180px; }
    .tb-tabs { display: none; }
    .clock .date { display: none; }
  }
  @media (max-width: 680px) {
    .sidebar { display: none; }
    .stage { padding: 3px; }
    .tb-left { min-width: 0; }
    .tb-btn .txt { display: none; }
    .tb-btn { padding: 0 8px; }
    .status-info { display: none; }
    .grid[data-layout="4"] { grid-template-columns: minmax(0, 1fr); }
    .grid[data-layout="6"], .grid[data-layout="9"] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .grid[data-layout="16"] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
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
      if (!this.tile.isConnected) return;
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
    this._tileByChannel = new Map();
    this._sessions = new Map();
    this._sideItems = new Map();
    this._offline = new Set();
    this._channelsKey = "";
    this._channelGroups = [];
    this._focusChannel = null;
    this._clockTimer = null;
    this._preferHls = true;
    try { this._layout = parseInt(localStorage.getItem("hik_gateway_layout") || "4", 10); } catch (e) { this._layout = 4; }
    if (!LAYOUTS.includes(this._layout)) this._layout = 4;
    this._prevLayout = this._layout === 1 ? 4 : this._layout;
    this._qualityPrefs = {};
    try {
      const raw = JSON.parse(localStorage.getItem("hik_gateway_quality_prefs") || "{}");
      if (raw && typeof raw === "object") this._qualityPrefs = raw;
    } catch (e) { this._qualityPrefs = {}; }
    this._onKey = (e) => {
      if (e.key === "Escape" && this._layout === 1) this._setLayout(this._prevLayout || 4);
    };
    this._rendered = false;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._rendered) return;
    this._syncChannels();
    this._updateStates();
  }

  set panel(panel) {
    this._panel = panel;
  }

  connectedCallback() {
    this._render();
    this._startClock();
    window.addEventListener("keydown", this._onKey);
    this._syncChannels();
    this._updateStates();
  }

  disconnectedCallback() {
    if (this._clockTimer) { clearInterval(this._clockTimer); this._clockTimer = null; }
    window.removeEventListener("keydown", this._onKey);
    for (const s of this._sessions.values()) s.stop();
    this._sessions.clear();
    this._tiles.clear();
    this._tileByChannel.clear();
    this._sideItems.clear();
    this._offline = new Set();
    this._channelsKey = "";
    this._rendered = false;
    if (this.shadowRoot) this.shadowRoot.innerHTML = "";
  }

  _render() {
    const layoutButtons = [1, 4, 6, 9, 16].map((n) =>
      `<button class="layout-btn" data-layout="${n}" title="${{1:"1 камера",4:"Сетка 2×2 (4)",6:"Сетка 3×2 (6)",9:"Сетка 3×3 (9)",16:"Сетка 4×4 (16)"}[n]}">${n}</button>`
    ).join("");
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
            <button class="tb-btn" id="btnRefresh" title="Перезапустить все потоки">${ICON_REFRESH}<span class="txt">Обновить</span></button>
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
            <div class="grid" id="grid" data-layout="${this._layout}"></div>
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
            <div class="layout-group" title="Раскладка">${layoutButtons}</div>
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
    this._btnRefresh = this.shadowRoot.getElementById("btnRefresh");
    this._btnFs = this.shadowRoot.getElementById("btnFs");
    this._camList = this.shadowRoot.getElementById("camList");
    this._camSearch = this.shadowRoot.getElementById("camSearch");
    this._sideCount = this.shadowRoot.getElementById("sideCount");
    this._layoutBtns = Array.from(this.shadowRoot.querySelectorAll(".layout-btn"));
    this._btnRefresh.addEventListener("click", () => this._restartAll());
    this._btnFs.addEventListener("click", () => {
      const app = this.shadowRoot.querySelector(".app");
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (app && app.requestFullscreen) app.requestFullscreen().catch(() => {});
    });
    for (const btn of this._layoutBtns) {
      btn.addEventListener("click", () => this._setLayout(parseInt(btn.dataset.layout, 10)));
    }
    this._camSearch.addEventListener("input", () => this._filterSidebar());
    this._updateLayoutButtons();
    this._rendered = true;
  }

  _updateLayoutButtons() {
    if (!this._layoutBtns) return;
    for (const btn of this._layoutBtns) {
      btn.classList.toggle("active", parseInt(btn.dataset.layout, 10) === this._layout);
    }
  }

  _savePrefs() {
    try {
      localStorage.setItem("hik_gateway_layout", String(this._layout));
      localStorage.setItem("hik_gateway_quality_prefs", JSON.stringify(this._qualityPrefs));
    } catch (e) { /* ignore */ }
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

  _readChannels() {
    if (!this._hass) return [];
    const groups = new Map();
    for (const st of Object.values(this._hass.states)) {
      if (!st || !st.entity_id || !st.entity_id.startsWith("camera.")) continue;
      const a = st.attributes || {};
      if (a.integration !== "hik_gateway") continue;
      const ch = a.channel != null ? String(a.channel) : st.entity_id;
      let g = groups.get(ch);
      if (!g) {
        g = { channel: ch, name: a.channel_name || a.friendly_name || st.entity_id, model: a.model || "", states: {} };
        groups.set(ch, g);
      }
      const q = a.quality === "main" ? "main" : "sub";
      g.states[q] = st;
    }
    const list = Array.from(groups.values()).sort((x, y) => (Number(x.channel) || 999) - (Number(y.channel) || 999));
    return list;
  }

  _qualityFor(g) {
    const single = this._layout === 1;
    let q = this._qualityPrefs[g.channel];
    if (!["sub", "main"].includes(q)) q = single ? "main" : "sub";
    if (g.states[q]) return q;
    if (g.states.sub) return "sub";
    if (g.states.main) return "main";
    return null;
  }

  _syncChannels() {
    if (!this._grid || !this._hass) return;
    const groups = this._readChannels();
    const key = groups.map((g) => `${g.channel}:${g.states.sub ? g.states.sub.entity_id : ""}:${g.states.main ? g.states.main.entity_id : ""}`).join("|");
    if (key === this._channelsKey) return;
    this._channelsKey = key;
    this._channelGroups = groups;
    this._rebuildSidebar();
    if (this._focusChannel && !groups.some((g) => g.channel === this._focusChannel)) this._focusChannel = null;
    this._applyLayout();
  }

  _rebuildSidebar() {
    this._sideItems.clear();
    this._camList.innerHTML = "";
    for (const g of this._channelGroups) {
      const item = document.createElement("div");
      item.className = "cam-item";
      item.dataset.channel = g.channel;
      item.dataset.name = (g.name || "").toLowerCase();
      const arrow = document.createElement("span");
      arrow.className = "tree-arrow";
      arrow.textContent = "▸";
      const icoWrap = document.createElement("span");
      icoWrap.innerHTML = ICON_CAM;
      const icoSvg = icoWrap.querySelector("svg");
      if (icoSvg) icoSvg.classList.add("cam-ico");
      const text = document.createElement("span");
      text.className = "cam-item-text";
      text.textContent = g.name || `Канал ${g.channel}`;
      const idEl = document.createElement("span");
      idEl.className = "cam-item-id";
      idEl.textContent = `#${g.channel}`;
      const dot = document.createElement("span");
      dot.className = "cam-dot";
      item.append(arrow, icoSvg || icoWrap, text, idEl, dot);
      item.addEventListener("click", () => this._openSingle(g.channel));
      this._camList.appendChild(item);
      this._sideItems.set(g.channel, { item, dot });
    }
    if (this._sideCount) this._sideCount.textContent = `${this._channelGroups.length}`;
    if (this._focusChannel) {
      const info = this._sideItems.get(this._focusChannel);
      if (info) info.item.classList.add("active");
    }
    if (this._camSearch && this._camSearch.value) this._filterSidebar();
  }

  _filterSidebar() {
    const q = ((this._camSearch && this._camSearch.value) || "").trim().toLowerCase();
    for (const { item } of this._sideItems.values()) {
      item.style.display = (!q || (item.dataset.name || "").includes(q)) ? "" : "none";
    }
  }

  _stopAllSessions() {
    for (const s of this._sessions.values()) s.stop();
    this._sessions.clear();
    this._tiles.clear();
    this._tileByChannel.clear();
  }

  _applyLayout() {
    if (!this._grid) return;
    this._stopAllSessions();
    this._offline = new Set();
    this._grid.innerHTML = "";
    this._grid.dataset.layout = String(this._layout);
    this._updateLayoutButtons();
    const groups = this._channelGroups;
    this._empty.hidden = groups.length > 0;
    for (const info of this._sideItems.values()) info.item.classList.remove("active");
    if (this._layout === 1) {
      if (!this._focusChannel) this._focusChannel = groups.length ? groups[0].channel : null;
      if (this._focusChannel) {
        const info = this._sideItems.get(this._focusChannel);
        if (info) info.item.classList.add("active");
      }
    } else {
      this._focusChannel = null;
    }
    let visibleCount = 0;
    for (const g of groups) {
      const q = this._qualityFor(g);
      if (!q) continue;
      const tile = this._createTile(g, q);
      if (this._layout === 1) {
        const active = g.channel === this._focusChannel;
        tile.classList.toggle("active", active);
        if (active) visibleCount++;
      } else {
        visibleCount++;
      }
    }
    if (this._layout > 1) {
      const extra = Math.max(0, this._layout - visibleCount);
      for (let i = 0; i < extra; i++) {
        const cell = document.createElement("div");
        cell.className = "empty-cell";
        this._grid.appendChild(cell);
      }
    }
    this._updateSubtitle();
    this._startVisible();
  }

  _createTile(g, quality) {
    const st = g.states[quality];
    const a = st.attributes || {};
    const entityId = st.entity_id;
    const name = g.name || a.channel_name || a.friendly_name || entityId;
    const model = a.model || g.model || "Hikvision";
    const tile = document.createElement("article");
    tile.className = "tile";
    tile.dataset.entity = entityId;
    tile.dataset.channel = g.channel;
    tile.dataset.quality = quality;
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
    metaEl.textContent = [model, `канал ${g.channel}`].filter(Boolean).join(" · ");
    const actions = document.createElement("div");
    actions.className = "tile-actions";
    const btnQuality = document.createElement("button");
    btnQuality.className = "quality-btn";
    btnQuality.dataset.q = quality;
    btnQuality.textContent = quality === "main" ? "Основной" : "Суб";
    btnQuality.title = "Переключить качество этой камеры";
    const btnReload = document.createElement("button");
    btnReload.className = "icon-btn act-reload";
    btnReload.title = "Перезапустить поток";
    btnReload.innerHTML = ICON_RELOAD;
    const btnFocus = document.createElement("button");
    btnFocus.className = "icon-btn act-focus";
    btnFocus.title = this._layout === 1 ? "Вернуть сетку" : "Развернуть камеру";
    btnFocus.innerHTML = this._layout === 1 ? ICON_COLLAPSE : ICON_EXPAND;
    actions.append(btnQuality, btnReload, btnFocus);
    foot.append(metaEl, actions);
    tile.append(head, wrap, foot);

    btnQuality.addEventListener("click", (e) => { e.stopPropagation(); this._toggleChannelQuality(g.channel); });
    btnFocus.addEventListener("click", (e) => { e.stopPropagation(); if (this._layout === 1) this._setLayout(this._prevLayout || 4); else this._openSingle(g.channel); });
    btnReload.addEventListener("click", (e) => { e.stopPropagation(); this._restartCamera(entityId); });
    btnRetry.addEventListener("click", (e) => { e.stopPropagation(); this._restartCamera(entityId); });
    tile.addEventListener("dblclick", () => { if (this._layout === 1) this._setLayout(this._prevLayout || 4); else this._openSingle(g.channel); });

    this._grid.appendChild(tile);
    this._tiles.set(entityId, tile);
    this._sessions.set(entityId, new StreamSession(this, entityId, tile));
    this._tileByChannel.set(g.channel, { tile, entityId, quality, group: g });
    return tile;
  }

  _toggleChannelQuality(channel) {
    const g = this._channelGroups.find((x) => x.channel === String(channel));
    if (!g) return;
    const current = this._tileByChannel.get(String(channel));
    const curQ = current ? current.quality : this._qualityFor(g);
    const newQ = curQ === "main" ? "sub" : "main";
    if (!g.states[newQ]) return;
    this._qualityPrefs[String(channel)] = newQ;
    this._savePrefs();
    if (this._layout === 1 && this._focusChannel !== String(channel)) return;
    // Пересобираем только эту камеру
    const old = this._tileByChannel.get(String(channel));
    if (old) {
      const s = this._sessions.get(old.entityId);
      if (s) s.stop();
      this._sessions.delete(old.entityId);
      this._tiles.delete(old.entityId);
      const next = old.tile.nextSibling;
      old.tile.remove();
      const newTile = this._createTile(g, newQ);
      if (next) this._grid.insertBefore(newTile, next);
      if (this._layout === 1) newTile.classList.toggle("active", g.channel === this._focusChannel);
    }
    this._startVisible();
  }

  _startVisible() {
    const visible = new Set();
    if (this._layout === 1) {
      const info = this._tileByChannel.get(this._focusChannel);
      if (info) visible.add(info.entityId);
    } else {
      for (const info of this._tileByChannel.values()) visible.add(info.entityId);
    }
    for (const [entityId, session] of this._sessions.entries()) {
      if (!visible.has(entityId)) {
        if (session.active) session.stop();
        if (!this._offline.has(entityId)) session._setStatus("connecting", "Пауза");
        continue;
      }
      if (this._offline.has(entityId)) continue;
      session.ensureStarted();
    }
  }

  _setLayout(n) {
    if (!LAYOUTS.includes(n)) return;
    if (n === 1) {
      if (this._layout !== 1) this._prevLayout = this._layout;
      if (!this._focusChannel) this._focusChannel = this._channelGroups.length ? this._channelGroups[0].channel : null;
    } else {
      this._focusChannel = null;
    }
    this._layout = n;
    this._savePrefs();
    this._applyLayout();
    this._updateStates();
  }

  _openSingle(channel) {
    if (!channel) return;
    if (this._layout !== 1) this._prevLayout = this._layout;
    this._layout = 1;
    this._focusChannel = String(channel);
    this._savePrefs();
    this._applyLayout();
    this._updateStates();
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

  _updateSubtitle() {
    if (!this._subtitle) return;
    this._subtitle.textContent = `Hikvision · ${this._channelGroups.length} камер · локальный шлюз`;
    if (this._statusInfo) this._statusInfo.textContent = `Hikvision DS-N208P(C) · камер: ${this._channelGroups.length}`;
  }

  _updateStates() {
    if (!this._rendered || !this._hass) return;
    const groups = this._readChannels();
    const key = groups.map((g) => `${g.channel}:${g.states.sub ? g.states.sub.entity_id : ""}:${g.states.main ? g.states.main.entity_id : ""}`).join("|");
    if (key !== this._channelsKey) {
      this._syncChannels();
      return;
    }
    let online = 0;
    for (const [channel, info] of this._tileByChannel.entries()) {
      const g = groups.find((x) => x.channel === channel) || info.group;
      const st = g.states[info.quality] || (this._hass && this._hass.states[info.entityId]);
      const avail = !!st && st.state !== "unavailable" && st.state !== "unknown";
      const tile = info.tile;
      const s = this._sessions.get(info.entityId);
      if (st) {
        const nameEl = tile.querySelector(".cam-name");
        const a = st.attributes || {};
        if (nameEl) nameEl.textContent = a.channel_name || a.friendly_name || g.name || info.entityId;
      }
      const side = this._sideItems.get(channel);
      if (side) {
        side.dot.classList.toggle("online", avail);
        side.dot.classList.toggle("offline", !avail);
      }
      const visible = this._layout !== 1 || channel === this._focusChannel;
      if (avail) {
        online++;
        this._offline.delete(info.entityId);
        tile.classList.remove("offline");
        if (visible && s && !s.active && !s.failed) s.ensureStarted();
      } else {
        this._offline.add(info.entityId);
        tile.classList.add("offline");
        if (s) {
          if (s.active) s.stop();
          s._setStatus("error", "Не в сети");
        }
      }
    }
    const total = this._tileByChannel.size;
    if (this._onlineText) this._onlineText.textContent = `${online} / ${total} онлайн`;
    if (this._onlineBadge) {
      this._onlineBadge.classList.toggle("offline", online === 0 && total > 0);
      const dot = this._onlineBadge.querySelector(".dot");
      if (dot) dot.style.display = online > 0 ? "" : "none";
    }
  }
}

if (!customElements.get("hik-gateway-panel")) {
  customElements.define("hik-gateway-panel", HikGatewayPanel);
}
