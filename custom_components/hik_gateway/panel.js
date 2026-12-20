const HLS_SCRIPT = "/hik_gateway/hls.min.js";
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
const ICON_PLUS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/><path d="M9.5 9.5v5M7 12h5"/></svg>`;
const ICON_REFRESH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/></svg>`;
const ICON_FS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>`;
const ICON_EXPAND = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>`;
const ICON_COLLAPSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>`;
const ICON_RELOAD = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"/></svg>`;
const ICON_CLOSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`;

const STYLE = `
  :host { display: block; height: 100%; overflow: hidden; background: #14181f; color: #d9e1ec; font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif; font-size: 13px; }
  * { box-sizing: border-box; }
  .app { height: 100%; overflow: hidden; display: flex; flex-direction: column; background: #14181f; }
  .app:fullscreen { width: 100vw; height: 100vh; }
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
  .tb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 32px; padding: 0 10px; border-radius: 4px; border: 1px solid #354152; background: #242c37; color: #d3deec; font-size: 12px; font-weight: 600; transition: all .12s ease; }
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
  .cam-item { display: flex; align-items: center; gap: 8px; padding: 7px 8px; border-radius: 4px; border-left: 2px solid transparent; cursor: pointer; user-select: none; }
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
  .side-hint { padding: 0 12px 8px; font-size: 11px; color: #7f92aa; line-height: 1.35; }

  .stage { flex: 1; min-width: 0; min-height: 0; padding: 6px; background: #0e1218; overflow: hidden; display: flex; flex-direction: column; }
  .grid { display: grid; gap: 2px; flex: 1; min-height: 0; height: 100%; align-content: stretch; grid-auto-rows: minmax(0, 1fr); }
  .grid[data-layout="1"] { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); }
  .grid[data-layout="4"] { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); }
  .grid[data-layout="6"] { grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); }
  .grid[data-layout="9"] { grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); }
  .grid[data-layout="16"] { grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: repeat(4, minmax(0, 1fr)); }
  .tile { position: relative; background: #000; overflow: hidden; min-width: 0; min-height: 0; height: 100%; cursor: pointer; }
  .tile.selected { box-shadow: inset 0 0 0 2px #3b8ef3; }
  .empty-cell { height: 100%; background: #10151d; border: 1px dashed #2c3849; border-radius: 0; display: flex; align-items: center; justify-content: center; color: #7f92aa; cursor: pointer; transition: all .12s ease; min-width: 0; min-height: 0; }
  .empty-cell:hover { border-color: #3b8ef3; background: #131c28; color: #bcd4f2; }
  .empty-cell.selected { border-color: #3b8ef3; border-style: solid; box-shadow: inset 0 0 0 1px rgba(59,142,243,0.35); }
  .empty-inner { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px; text-align: center; }
  .empty-inner svg { width: 26px; height: 26px; opacity: 0.75; }
  .empty-title { font-size: 12.5px; font-weight: 600; }
  .empty-sub { font-size: 10.5px; color: #63758c; }
  .overlay-top, .overlay-bottom { position: absolute; left: 0; right: 0; z-index: 3; display: flex; justify-content: space-between; align-items: center; gap: 8px;
      opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .15s ease; }
  .overlay-top { top: 0; padding: 6px 10px 14px; background: linear-gradient(to bottom, rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0)); }
  .overlay-bottom { bottom: 0; padding: 22px 6px 5px 10px; background: linear-gradient(to top, rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0)); }
  .tile:hover .overlay-top, .tile:hover .overlay-bottom,
  .tile.selected .overlay-top, .tile.selected .overlay-bottom,
  .tile:focus-within .overlay-top, .tile:focus-within .overlay-bottom { opacity: 1; visibility: visible; pointer-events: auto; }
  .cam-name { font-size: 12px; font-weight: 600; color: #f0f5fc; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; text-shadow: 0 1px 4px rgba(0,0,0,0.9); }
  .status { display: inline-flex; align-items: center; gap: 5px; flex: none; font-size: 10.5px; font-weight: 600; color: #9db0c9; }
  .status::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: #7d8ea5; }
  .tile[data-status="live"] .status { color: #6fd08c; }
  .tile[data-status="live"] .status::before { background: #22c55e; box-shadow: 0 0 5px rgba(34,197,94,0.8); }
  .tile[data-status="connecting"] .status { color: #e6b85c; }
  .tile[data-status="connecting"] .status::before { background: #eab308; animation: pulse 1s infinite; }
  .tile[data-status="error"] .status, .tile.offline .status { color: #f08a8a; }
  .tile[data-status="error"] .status::before, .tile.offline .status::before { background: #ef4444; }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
  .tile .video-wrap { position: absolute; inset: 0; background: #000; overflow: hidden; }
  .video { width: 100%; height: 100%; object-fit: contain; background: #000; display: block; }
  .tile.offline .video { opacity: 0.2; }
  .cam-meta { font-size: 10.5px; color: #b8c9df; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-shadow: 0 1px 3px rgba(0,0,0,0.9); }
  .tile-actions { display: flex; align-items: center; gap: 3px; flex: none; }
  .quality-btn { height: 20px; padding: 0 6px; border-radius: 3px; border: 1px solid #354152; background: #242c37; color: #b9cbe3; font-size: 10px; font-weight: 700; white-space: nowrap; }
  .quality-btn:hover { background: #2c3a4c; border-color: #4b5c73; color: #fff; }
  .quality-btn[data-q="main"] { border-color: #3b6ea8; color: #9ecbff; }
  .icon-btn { width: 21px; height: 21px; border-radius: 3px; border: 1px solid transparent; background: transparent; color: #9fb2ca; display: grid; place-items: center; padding: 0; transition: all .12s ease; }
  .icon-btn svg { width: 13px; height: 13px; }
  .icon-btn:hover { background: #2c3745; border-color: #415169; color: #fff; }
  .icon-btn.danger:hover { background: #4a2528; border-color: #7a3c42; color: #ffd7d7; }
  .spinner { position: absolute; inset: 0; z-index: 2; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 8px; background: rgba(8, 12, 18, 0.6); color: #b9cbe2; font-size: 11.5px; font-weight: 600; pointer-events: none; }
  .tile[data-status="connecting"] .spinner { display: flex; }
  .ring { width: 28px; height: 28px; border-radius: 50%; border: 2.5px solid rgba(110,168,255,0.25); border-top-color: #6ea8ff; animation: spin 0.9s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .tile-error { position: absolute; inset: 0; z-index: 4; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 8px; background: rgba(8, 12, 18, 0.82); color: #f3b4b4; font-size: 12px; font-weight: 600; padding: 12px; text-align: center; }
  .tile[data-status="error"] .tile-error { display: flex; }
  .tile-error button { height: 26px; padding: 0 10px; border-radius: 3px; border: 1px solid #6b3a3a; background: #3b2325; color: #ffd9d9; font-size: 11.5px; font-weight: 600; }
  .tile-error button:hover { background: #4d2c2f; }
  .empty { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: #7f92aa; text-align: center; padding: 40px 16px; }
  .empty[hidden] { display: none; }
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

  .picker-backdrop { position: fixed; inset: 0; background: rgba(4, 8, 14, 0.62); display: flex; align-items: center; justify-content: center; z-index: 100; padding: 16px; }
  .picker-backdrop[hidden] { display: none; }
  .picker { width: min(420px, 100%); max-height: 72vh; background: #1d2530; border: 1px solid #3a4a60; border-radius: 6px; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); display: flex; flex-direction: column; overflow: hidden; }
  .picker-head { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; background: #232d3a; border-bottom: 1px solid #334153; font-size: 13px; font-weight: 600; color: #e8eff9; }
  .picker-close { width: 24px; height: 24px; border-radius: 3px; border: none; background: transparent; color: #9fb2ca; display: grid; place-items: center; }
  .picker-close svg { width: 14px; height: 14px; }
  .picker-close:hover { background: #334153; color: #fff; }
  .picker-list { overflow: auto; padding: 6px; }
  .picker-item { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 9px; border: none; background: transparent; color: #dce7f5; text-align: left; border-radius: 4px; font-size: 12.5px; }
  .picker-item:hover { background: #2a3a50; }
  .picker-item .p-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .picker-item .p-meta { color: #7f92aa; font-size: 11px; flex: none; }
  .picker-empty { padding: 18px; text-align: center; color: #889ab2; font-size: 12px; }
  .toast { position: fixed; top: 58px; left: 50%; transform: translateX(-50%); background: #243449; border: 1px solid #3b8ef3;
      color: #e6f0ff; padding: 8px 14px; border-radius: 4px; font-size: 12.5px; font-weight: 600; z-index: 120;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45); max-width: 90vw; text-align: center; }
  .toast[hidden] { display: none; }

  @media (max-width: 900px) {
    .sidebar { width: 180px; }
    .tb-tabs { display: none; }
    .clock .date { display: none; }
  }
  @media (max-width: 680px) {
    .sidebar { display: none; }
    .stage { padding: 3px; overflow: auto; }
    .tb-left { min-width: 0; }
    .tb-btn .txt { display: none; }
    .tb-btn { padding: 0 8px; }
    .status-info { display: none; }
    .grid { height: auto; flex: none; align-content: start; grid-auto-rows: auto; }
    .grid .tile, .grid .empty-cell { height: auto; }
    .grid .video-wrap { aspect-ratio: 16 / 9; flex: none; }
    .grid .empty-cell { aspect-ratio: 16 / 9; }
    .grid[data-layout="1"] .tile { height: calc(100vh - 150px); }
    .grid[data-layout="4"] { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; }
    .grid[data-layout="6"], .grid[data-layout="9"], .grid[data-layout="16"] { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: none; }
  }
`;

class StreamSession {
  constructor(panel, entityId, tile, cellIndex) {
    this.panel = panel;
    this.entityId = entityId;
    this.tile = tile;
    this.cellIndex = cellIndex;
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
    if (this.connText && kind === "connecting") this.connText.textContent = text;
  }

  _setLive() {
    this._setStatus("live", this.mode === "webrtc" ? "В эфире · WebRTC" : "В эфире · HLS");
  }

  _fail(reason) {
    this.failed = true;
    this._setStatus("connecting", "Переподключение…");
    const now = Date.now();
    if (!this._lastToastTs || now - this._lastToastTs > 30000) {
      this._lastToastTs = now;
      let text = "поток недоступен";
      if (reason) {
        const s = String(reason);
        if (/codec|bufferAddCodec|not supported/i.test(s)) text = "кодек не поддерживается браузером";
        else if (/timeout|timed out|time out/i.test(s)) text = "таймаут загрузки потока";
        else text = s.slice(0, 70);
      }
      this.panel._showToast("Поток недоступен (" + text + ") — переподключение…", 4500);
    }
    this._scheduleRetry(4000);
  }

  _scheduleRetry(delayMs) {
    if (this._retryTimer) return;
    this._retryTimer = setTimeout(() => {
      this._retryTimer = null;
      if (!this.active && !this.tile.isConnected) return;
      if (!this.active && !this.panel._isOffline(this.entityId)) {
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
      if (Date.now() - this._stalledSince > 5000) {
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
    if (!this.tile.isConnected) return;
    if (this.active || this.failed || this.panel._isOffline(this.entityId)) return;
    this.start(false);
  }

  async start(force) {
    if (this.active && !force) return;
    if (!this.tile.isConnected) return;
    if (force) this.failed = false;
    await this.stop();
    if (!this.tile.isConnected) return;
    if (this.panel._isOffline(this.entityId)) return;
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
        this._fail(err2 && err2.message);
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
        const timer = setTimeout(() => finish(new Error("hls timeout")), 60000);
        const hls = new Hls({
          lowLatencyMode: true,
          backBufferLength: 30,
          enableWorker: true,
          manifestLoadingTimeOut: 60000,
          levelLoadingTimeOut: 60000,
          fragLoadingTimeOut: 60000,
          manifestLoadingMaxRetry: 6,
          levelLoadingMaxRetry: 6,
          fragLoadingMaxRetry: 6,
          startFragPrefetch: true,
          liveSyncDurationCount: 2,
          liveMaxLatencyDurationCount: 4,
          maxLiveSyncPlaybackRate: 1.5,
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
        const timer = setTimeout(() => finish(new Error("hls timeout")), 60000);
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
    this._cells = new Map();     // cellIndex -> {el, channel, entityId, quality}
    this._sessions = new Map();  // cellIndex -> StreamSession
    this._sideItems = new Map(); // channel -> {item, dot}
    this._channelsKey = "";
    this._channelGroups = [];
    this._activeCell = null;
    this._pickerCell = null;
    this._clockTimer = null;
    this._toastTimer = null;
    try { this._layout = parseInt(localStorage.getItem("hik_gateway_layout") || "4", 10); } catch (e) { this._layout = 4; }
    if (!LAYOUTS.includes(this._layout)) this._layout = 4;
    this._prevLayout = this._layout === 1 ? 4 : this._layout;
    this._qualityPrefs = {};
    this._assignments = new Array(16).fill(null);
    this._singleChannel = null;
    try {
      const qp = JSON.parse(localStorage.getItem("hik_gateway_quality_prefs") || "{}");
      if (qp && typeof qp === "object") this._qualityPrefs = qp;
      const as = JSON.parse(localStorage.getItem("hik_gateway_assignments") || "[]");
      if (Array.isArray(as)) {
        for (let i = 0; i < 16; i++) this._assignments[i] = as[i] ? String(as[i]) : null;
      }
      const sc = localStorage.getItem("hik_gateway_single");
      if (sc) this._singleChannel = sc;
    } catch (e) { /* ignore */ }
    this._onKey = (e) => {
      if (e.key !== "Escape") return;
      if (this._pickerCell != null) this._closePicker();
    };
    this._onResize = () => this._fitHeight();
    this._rendered = false;
  }

  _fitHeight() {
    if (!this.isConnected) return;
    const top = Math.max(0, Math.round(this.getBoundingClientRect().top));
    const h = Math.max(320, Math.round(window.innerHeight - top));
    this.style.height = h + "px";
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
    this._fitHeight();
    this._startClock();
    window.addEventListener("keydown", this._onKey);
    window.addEventListener("resize", this._onResize);
    setTimeout(() => this._fitHeight(), 120);
    setTimeout(() => this._fitHeight(), 600);
    this._syncChannels();
    this._updateStates();
  }

  disconnectedCallback() {
    if (this._clockTimer) { clearInterval(this._clockTimer); this._clockTimer = null; }
    if (this._toastTimer) { clearTimeout(this._toastTimer); this._toastTimer = null; }
    window.removeEventListener("keydown", this._onKey);
    window.removeEventListener("resize", this._onResize);
    this._stopAllSessions();
    this._cells.clear();
    this._sideItems.clear();
    this._channelsKey = "";
    this._rendered = false;
    if (this.shadowRoot) this.shadowRoot.innerHTML = "";
  }

  _render() {
    const layoutButtons = LAYOUTS.map((n) =>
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
            <div class="side-hint">Кликните ячейку, затем камеру — или кликните камеру, чтобы назначить её в свободное окно.</div>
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
      </div>
      <div class="picker-backdrop" id="pickerBackdrop" hidden>
        <div class="picker" role="dialog" aria-modal="true">
          <div class="picker-head"><span id="pickerTitle">Выберите камеру</span><button class="picker-close" id="pickerClose" title="Закрыть">${ICON_CLOSE}</button></div>
          <div class="picker-list" id="pickerList"></div>
        </div>
      </div>
      <div class="toast" id="toast" hidden></div>`;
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
    this._pickerBackdrop = this.shadowRoot.getElementById("pickerBackdrop");
    this._pickerList = this.shadowRoot.getElementById("pickerList");
    this._pickerTitle = this.shadowRoot.getElementById("pickerTitle");
    this._pickerClose = this.shadowRoot.getElementById("pickerClose");
    this._toastEl = this.shadowRoot.getElementById("toast");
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
    this._pickerClose.addEventListener("click", () => this._closePicker());
    this._pickerBackdrop.addEventListener("click", (e) => { if (e.target === this._pickerBackdrop) this._closePicker(); });
    this._updateLayoutButtons();
    this._rendered = true;
  }

  _showToast(text, ms) {
    if (!this._toastEl) return;
    this._toastEl.textContent = text;
    this._toastEl.hidden = false;
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this._toastTimer = null;
      if (this._toastEl) this._toastEl.hidden = true;
    }, ms || 6000);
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
      localStorage.setItem("hik_gateway_assignments", JSON.stringify(this._assignments));
      localStorage.setItem("hik_gateway_single", this._singleChannel || "");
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
    return Array.from(groups.values()).sort((x, y) => (Number(x.channel) || 999) - (Number(y.channel) || 999));
  }

  _group(channel) {
    return this._channelGroups.find((g) => g.channel === String(channel)) || null;
  }

  _isGroupOnline(g) {
    if (!g) return false;
    return Object.values(g.states).some((st) => st && st.state !== "unavailable" && st.state !== "unknown");
  }

  _isOffline(entityId) {
    const st = this._hass && this._hass.states[entityId];
    if (!st) return true;
    return st.state === "unavailable" || st.state === "unknown";
  }

  _qualityFor(g) {
    let q = this._qualityPrefs[g.channel];
    if (!["sub", "main"].includes(q)) q = this._layout === 1 ? "main" : "sub";
    if (g.states[q]) return q;
    if (g.states.sub) return "sub";
    if (g.states.main) return "main";
    return null;
  }

  _cellChannel(index) {
    if (this._layout === 1) return index === 0 ? this._singleChannel : null;
    return this._assignments[index] || null;
  }

  _syncChannels() {
    if (!this._grid || !this._hass) return;
    const groups = this._readChannels();
    const key = groups.map((g) => `${g.channel}:${g.states.sub ? g.states.sub.entity_id : ""}:${g.states.main ? g.states.main.entity_id : ""}:${g.name}`).join("|");
    if (key === this._channelsKey) return;
    this._channelsKey = key;
    this._channelGroups = groups;
    this._rebuildSidebar();
    this._renderGrid();
    this._updateSubtitle();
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
      item.addEventListener("click", () => this._assignFromSidebar(g.channel));
      item.addEventListener("dblclick", (e) => { e.preventDefault(); this._openSingle(g.channel); });
      this._camList.appendChild(item);
      this._sideItems.set(g.channel, { item, dot });
    }
    if (this._sideCount) this._sideCount.textContent = `${this._channelGroups.length}`;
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
  }

  _cellsCount() {
    return this._layout;
  }

  _renderGrid() {
    if (!this._grid) return;
    this._stopAllSessions();
    this._cells.clear();
    this._grid.innerHTML = "";
    this._grid.dataset.layout = String(this._layout);
    this._updateLayoutButtons();
    this._empty.hidden = this._channelGroups.length > 0;
    this._activeCell = null;
    for (let i = 0; i < this._layout; i++) {
      const channel = this._cellChannel(i);
      const el = this._buildCellElement(i, channel);
      this._grid.appendChild(el);
    }
    this._updateSidebarHighlight();
    this._startAllCells();
  }

  _buildCellElement(index, channel) {
    const g = channel ? this._group(channel) : null;
    if (g) {
      const q = this._qualityFor(g);
      const st = q ? g.states[q] : null;
      if (st) {
        const tile = this._createTile(g, q, st, index);
        this._cells.set(index, { el: tile, channel: g.channel, entityId: st.entity_id, quality: q });
        return tile;
      }
    }
    const empty = document.createElement("div");
    empty.className = "empty-cell";
    empty.dataset.index = String(index);
    empty.innerHTML = `<div class="empty-inner">${ICON_PLUS}<div class="empty-title">Назначить камеру</div><div class="empty-sub">Ячейка ${index + 1}</div></div>`;
    empty.addEventListener("click", () => this._selectCell(index, true));
    this._cells.set(index, { el: empty, channel: null, entityId: null, quality: null });
    return empty;
  }

  _createTile(g, quality, st, index) {
    const a = st.attributes || {};
    const entityId = st.entity_id;
    const name = g.name || a.channel_name || a.friendly_name || entityId;
    const model = a.model || g.model || "Hikvision";
    const tile = document.createElement("article");
    tile.className = "tile";
    tile.dataset.index = String(index);
    tile.dataset.entity = entityId;
    tile.dataset.channel = g.channel;
    tile.dataset.quality = quality;
    tile.dataset.status = "connecting";

    const top = document.createElement("div");
    top.className = "overlay-top";
    const nameEl = document.createElement("div");
    nameEl.className = "cam-name";
    nameEl.textContent = name;
    const statusEl = document.createElement("div");
    statusEl.className = "status";
    statusEl.textContent = "Подключение";
    top.append(nameEl, statusEl);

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

    const bottom = document.createElement("div");
    bottom.className = "overlay-bottom";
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
    btnFocus.title = this._layout === 1 ? "Вернуть сетку" : "Открыть 1×1";
    btnFocus.innerHTML = this._layout === 1 ? ICON_COLLAPSE : ICON_EXPAND;
    const btnRemove = document.createElement("button");
    btnRemove.className = "icon-btn danger act-remove";
    btnRemove.title = "Убрать камеру из ячейки";
    btnRemove.innerHTML = ICON_CLOSE;
    actions.append(btnQuality, btnReload, btnFocus, btnRemove);
    bottom.append(metaEl, actions);
    wrap.append(video, spinner, errBox, top, bottom);
    tile.append(wrap);

    const stop = (e) => e.stopPropagation();
    btnQuality.addEventListener("click", (e) => { stop(e); this._toggleCellQuality(index); });
    btnReload.addEventListener("click", (e) => { stop(e); this._restartCell(index); });
    btnFocus.addEventListener("click", (e) => {
      stop(e);
      if (this._layout === 1) this._setLayout(this._prevLayout && this._prevLayout !== 1 ? this._prevLayout : 4);
      else this._openSingle(g.channel);
    });
    btnRemove.addEventListener("click", (e) => { stop(e); this._assignCell(index, null); });
    tile.addEventListener("click", (e) => { e.stopPropagation(); this._selectCell(index, false); });
    tile.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      if (this._layout !== 1) this._openSingle(g.channel);
    });
    // Клики по кнопкам не должны всплывать к tile как выбор ячейки — они и так stopPropagation
    btnRetry.addEventListener("click", (e) => { e.stopPropagation(); this._restartCell(index); });

    this._sessions.set(index, new StreamSession(this, entityId, tile, index));
    return tile;
  }

  _startCell(index) {
    const cell = this._cells.get(index);
    if (!cell || !cell.entityId) return;
    const s = this._sessions.get(index);
    if (!s) return;
    if (this._isOffline(cell.entityId)) {
      s._setStatus("error", "Не в сети");
      return;
    }
    s.ensureStarted();
  }

  _startAllCells() {
    for (const index of this._cells.keys()) this._startCell(index);
  }

  _selectCell(index, openPicker) {
    this._activeCell = index;
    for (const [i, cell] of this._cells.entries()) {
      cell.el.classList.toggle("selected", i === index);
    }
    this._updateSidebarHighlight();
    const cell = this._cells.get(index);
    if (openPicker && cell && !cell.channel) this._openPicker(index);
  }

  _updateSidebarHighlight() {
    const active = this._activeCell != null ? this._cells.get(this._activeCell) : null;
    const ch = active ? active.channel : null;
    for (const [channel, info] of this._sideItems.entries()) {
      info.item.classList.toggle("active", channel === ch);
    }
  }

  _firstEmptyIndex() {
    if (this._layout === 1) return this._singleChannel ? null : 0;
    for (let i = 0; i < this._layout; i++) if (!this._assignments[i]) return i;
    return null;
  }

  _assignCell(index, channel) {
    if (index == null || index < 0 || index >= this._layout) return;
    if (this._layout === 1) this._singleChannel = channel ? String(channel) : null;
    else this._assignments[index] = channel ? String(channel) : null;
    this._savePrefs();
    // Пересобираем только эту ячейку
    const old = this._cells.get(index);
    const oldSession = this._sessions.get(index);
    if (oldSession) oldSession.stop();
    this._sessions.delete(index);
    this._cells.delete(index);
    let inserted = null;
    if (old && old.el && old.el.parentNode === this._grid) {
      const ref = old.el.nextSibling;
      old.el.remove();
      inserted = this._buildCellElement(index, channel || null);
      this._grid.insertBefore(inserted, ref);
    } else {
      inserted = this._buildCellElement(index, channel || null);
      this._grid.appendChild(inserted);
    }
    if (inserted) inserted.classList.toggle("selected", index === this._activeCell);
    if (channel) {
      const next = this._firstEmptyIndex();
      this._activeCell = next != null ? next : null;
      if (next != null) {
        for (const [i, cell] of this._cells.entries()) cell.el.classList.toggle("selected", i === next);
      }
      this._startCell(index);
    } else {
      this._activeCell = index;
      for (const [i, cell] of this._cells.entries()) cell.el.classList.toggle("selected", i === index);
    }
    this._updateSidebarHighlight();
  }

  _assignFromSidebar(channel) {
    const g = this._group(channel);
    if (!g) return;
    let target = this._activeCell;
    if (target == null || target >= this._layout) target = this._firstEmptyIndex();
    if (target == null) target = 0;
    this._closePicker();
    this._assignCell(target, channel);
  }

  _openPicker(index) {
    this._pickerCell = index;
    if (!this._pickerTitle || !this._pickerList) return;
    this._pickerTitle.textContent = `Камера для ячейки ${index + 1}`;
    this._pickerList.innerHTML = "";
    if (!this._channelGroups.length) {
      const d = document.createElement("div");
      d.className = "picker-empty";
      d.textContent = "Камеры не найдены";
      this._pickerList.appendChild(d);
    } else {
      for (const g of this._channelGroups) {
        const btn = document.createElement("button");
        btn.className = "picker-item";
        const ico = document.createElement("span");
        ico.innerHTML = ICON_CAM;
        const svg = ico.querySelector("svg");
        if (svg) { svg.classList.add("cam-ico"); svg.style.width = "16px"; svg.style.height = "16px"; svg.style.color = "#8fa9c9"; }
        const name = document.createElement("span");
        name.className = "p-name";
        name.textContent = g.name || `Канал ${g.channel}`;
        const meta = document.createElement("span");
        meta.className = "p-meta";
        meta.textContent = `#${g.channel}`;
        const dot = document.createElement("span");
        dot.className = "cam-dot" + (this._isGroupOnline(g) ? " online" : " offline");
        btn.append(svg || ico, name, meta, dot);
        btn.addEventListener("click", () => { const idx = this._pickerCell; this._closePicker(); this._assignCell(idx, g.channel); });
        this._pickerList.appendChild(btn);
      }
    }
    this._pickerBackdrop.hidden = false;
  }

  _closePicker() {
    this._pickerCell = null;
    if (this._pickerBackdrop) this._pickerBackdrop.hidden = true;
  }

  _openSingle(channel) {
    const g = this._group(channel);
    if (!g) return;
    if (this._layout !== 1) this._prevLayout = this._layout;
    this._singleChannel = String(channel);
    this._layout = 1;
    this._savePrefs();
    this._closePicker();
    this._renderGrid();
    this._updateSubtitle();
    this._updateStates();
  }

  _setLayout(n) {
    if (!LAYOUTS.includes(n)) return;
    if (n === this._layout) return;
    if (this._layout !== 1) this._prevLayout = this._layout;
    if (n === 1 && !this._singleChannel) {
      this._singleChannel = this._assignments.find(Boolean) || null;
    }
    this._layout = n;
    this._savePrefs();
    this._closePicker();
    this._renderGrid();
    this._updateSubtitle();
    this._updateStates();
  }

  _toggleCellQuality(index) {
    const cell = this._cells.get(index);
    if (!cell || !cell.channel) return;
    const g = this._group(cell.channel);
    if (!g) return;
    const newQ = cell.quality === "main" ? "sub" : "main";
    if (!g.states[newQ]) return;
    this._qualityPrefs[g.channel] = newQ;
    this._savePrefs();
    const wasSelected = this._activeCell === index;
    this._assignCell(index, g.channel);
    if (wasSelected) {
      // оставляем выбранной ту же ячейку
      this._activeCell = index;
      for (const [i, c] of this._cells.entries()) c.el.classList.toggle("selected", i === index);
      this._updateSidebarHighlight();
    }
  }

  _restartCell(index) {
    const s = this._sessions.get(index);
    if (!s) return;
    s.failed = false;
    s.start(true);
  }

  _restartAll() {
    for (const index of this._sessions.keys()) this._restartCell(index);
  }

  _updateSubtitle() {
    if (!this._subtitle) return;
    this._subtitle.textContent = `Hikvision · ${this._channelGroups.length} камер · локальный шлюз`;
    if (this._statusInfo) this._statusInfo.textContent = `Hikvision DS-N208P(C) · камер: ${this._channelGroups.length}`;
  }

  _updateStates() {
    if (!this._rendered || !this._hass) return;
    const groups = this._readChannels();
    const key = groups.map((g) => `${g.channel}:${g.states.sub ? g.states.sub.entity_id : ""}:${g.states.main ? g.states.main.entity_id : ""}:${g.name}`).join("|");
    if (key !== this._channelsKey) {
      this._syncChannels();
      return;
    }
    let onlineGroups = 0;
    for (const g of groups) {
      const online = this._isGroupOnline(g);
      if (online) onlineGroups++;
      const side = this._sideItems.get(g.channel);
      if (side) {
        side.dot.classList.toggle("online", online);
        side.dot.classList.toggle("offline", !online);
      }
    }
    for (const [index, cell] of this._cells.entries()) {
      if (!cell.entityId) continue;
      const st = this._hass.states[cell.entityId];
      const offline = this._isOffline(cell.entityId);
      const tile = cell.el;
      if (st) {
        const a = st.attributes || {};
        const nameEl = tile.querySelector(".cam-name");
        if (nameEl) nameEl.textContent = a.channel_name || a.friendly_name || cell.channel;
      }
      tile.classList.toggle("offline", offline);
      const s = this._sessions.get(index);
      if (!s) continue;
      if (offline) {
        if (s.active) s.stop();
        s._setStatus("error", "Не в сети");
      } else if (!s.active && !s.failed) {
        s.ensureStarted();
      }
    }
    const total = groups.length;
    if (this._onlineText) this._onlineText.textContent = `${onlineGroups} / ${total} онлайн`;
    if (this._onlineBadge) {
      this._onlineBadge.classList.toggle("offline", onlineGroups === 0 && total > 0);
      const dot = this._onlineBadge.querySelector(".dot");
      if (dot) dot.style.display = onlineGroups > 0 ? "" : "none";
    }
  }
}

if (!customElements.get("hik-gateway-panel")) {
  customElements.define("hik-gateway-panel", HikGatewayPanel);
}
