const HLS_SCRIPT = "/hik_gateway/hls.min.js";
const LAYOUTS = [1, 4, 6, 9, 16];
const DEFAULT_SETTINGS = { latency: "auto", protocol: "auto", codecs: {} };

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
const ICON_STAGE_FS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M12 4v13M2.5 10.5h19"/><path d="M8 20.5h8M12 17v3.5"/></svg>`;
const ICON_VOLUME_ON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>`;
const ICON_VOLUME_OFF = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>`;
const ICON_EXPAND = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>`;
const ICON_COLLAPSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>`;
const ICON_RELOAD = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"/></svg>`;
const ICON_CLOSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`;
const ICON_GEAR = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.65 8.86a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9c.2.47.62.83 1.11 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51.97z"/></svg>`;

const STYLE = `
  :host { display: block; height: 100%; overflow: hidden; background: #14181f; color: #d9e1ec; font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif; font-size: 13px; }
  * { box-sizing: border-box; }
  .app { height: 100%; overflow: hidden; display: flex; flex-direction: column; background: #14181f; }
  .app:fullscreen { width: 100vw; height: 100vh; }
  button { font-family: inherit; cursor: pointer; }

  .titlebar { display: flex; align-items: center; gap: 8px; padding: 6px 10px; min-height: 44px; background: #1d232c; border-bottom: 1px solid #2c3542; flex-wrap: wrap; }
  .tb-left { display: flex; align-items: center; gap: 9px; min-width: 170px; flex: 1; }
  .tb-tabs { display: flex; align-items: center; gap: 3px; }
  .tab-btn { height: 28px; padding: 0 10px; border-radius: 4px; border: 1px solid #354152; background: #242c37; color: #9bacc2; font-size: 12px; font-weight: 600; white-space: nowrap; }
  .tab-btn:hover { color: #fff; border-color: #4a5b73; }
  .tab-btn.active { background: #2a6fd6; border-color: #2a6fd6; color: #fff; }
  .logo { width: 30px; height: 30px; border-radius: 5px; display: grid; place-items: center; background: #2a6fd6; color: #fff; flex: none; }
  .logo svg { width: 18px; height: 18px; }
  .tb-titles { min-width: 0; }
  .app-title { font-size: 14px; font-weight: 600; color: #f0f4fa; line-height: 1.15; white-space: nowrap; }
  .app-sub { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: 11px; color: #8797ad; margin-top: 2px; line-height: 1.2; }
  .tb-right { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-left: auto; }
  .tb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 5px; height: 30px; padding: 0 9px; border-radius: 4px; border: 1px solid #354152; background: #242c37; color: #d3deec; font-size: 12px; font-weight: 600; transition: all .12s ease; }
  .tb-btn svg { width: 15px; height: 15px; }
  .tb-btn:hover { background: #2c3745; border-color: #4a5b73; color: #fff; }
  .tb-btn.icon { width: 30px; padding: 0; }
  .pill { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 600; color: #8fdca4; white-space: nowrap; }
  .pill.offline { color: #f2a2a2; }
  .dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
  .sb-sep { width: 1px; height: 12px; background: #3a475a; }
  .status-info { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .clock { display: flex; align-items: baseline; gap: 5px; font-variant-numeric: tabular-nums; margin: 0 2px; }
  .clock .time { font-size: 12.5px; font-weight: 600; color: #e6eef9; }
  .clock .date { font-size: 10.5px; color: #8596ad; }
  .layout-group { display: inline-flex; align-items: center; height: 24px; border: 1px solid #354152; border-radius: 3px; overflow: hidden; background: #242c37; }
  .layout-btn { min-width: 25px; height: 22px; padding: 0 4px; border: none; background: transparent; color: #9bacc2; font-size: 11px; font-weight: 700; }
  .layout-btn + .layout-btn { border-left: 1px solid #354152; }
  .layout-btn:hover { color: #fff; background: #2c3745; }
  .layout-btn.active { background: #2a6fd6; color: #fff; }

  .workspace { flex: 1; display: flex; min-height: 0; }
  .sidebar { width: 236px; flex: none; background: #1a2029; border-right: 1px solid #2b3442; display: flex; flex-direction: column; min-height: 0; }
  .side-head { display: flex; justify-content: space-between; align-items: center; padding: 10px 12px 8px; font-size: 12px; font-weight: 700; color: #aebcd0; text-transform: uppercase; letter-spacing: 0.6px; border-bottom: 1px solid #2a3341; }
  .side-count { font-size: 11px; color: #7f90a8; text-transform: none; letter-spacing: 0; font-weight: 500; }
  .side-device { display: flex; align-items: center; gap: 6px; padding: 8px 8px 4px 10px; color: #dbe6f4; font-size: 12.5px; font-weight: 600; }
  .side-device > svg { width: 15px; height: 15px; color: #6ea8ff; flex: none; }
  .device-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .device-gear { width: 22px; height: 22px; border: none; background: transparent; color: #8fa9c9; display: grid; place-items: center; padding: 0; border-radius: 3px; flex: none; }
  .device-gear svg { width: 14px; height: 14px; }
  .device-gear:hover { background: #2c3745; color: #fff; }
  .side-hint { padding: 0 12px 8px; font-size: 11px; color: #7f92aa; line-height: 1.35; }
  .tree-arrow { color: #7f90a8; font-size: 10px; }
  .side-search { padding: 6px 10px 8px; }
  .side-search input { width: 100%; height: 28px; border-radius: 4px; border: 1px solid #303b4b; background: #131820; color: #dbe6f4; padding: 0 8px; font-size: 12px; outline: none; }
  .side-search input:focus { border-color: #3b8ef3; }
  .side-hint { padding: 0 12px 8px; font-size: 11px; color: #7f92aa; line-height: 1.35; }
  .cam-list { flex: 1; overflow: auto; padding: 2px 6px 8px; }
  .cam-item { display: flex; align-items: center; gap: 8px; padding: 7px 8px 7px 18px; border-radius: 4px; border-left: 2px solid transparent; cursor: pointer; user-select: none; }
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

  .stage { position: relative; flex: 1; min-width: 0; min-height: 0; padding: 1px; background: #0e1218; overflow: hidden; display: flex; flex-direction: column; }
  .stage[hidden] { display: none; }
  .composite-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill; background: #000; z-index: 6; display: block; }
  .archive-view { flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; gap: 6px; padding: 6px; background: #0e1218; }
  .archive-view[hidden] { display: none; }
  .arch-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
  .arch-toolbar select, .arch-toolbar input[type="date"] { height: 28px; border-radius: 4px; border: 1px solid #354152; background: #1d2633; color: #dbe6f4; padding: 0 6px; font-size: 12px; outline: none; }
  .arch-toolbar select:focus, .arch-toolbar input[type="date"]:focus { border-color: #3b8ef3; }
  .arch-btn { height: 28px; padding: 0 10px; border-radius: 4px; border: 1px solid #2a6fd6; background: #2a6fd6; color: #fff; font-size: 12px; font-weight: 600; white-space: nowrap; }
  .arch-btn:hover { background: #347be3; }
  .arch-btn.secondary { background: #242c37; border-color: #354152; color: #d3deec; }
  .arch-btn.secondary:hover { background: #2c3745; color: #fff; }
  .arch-btn:disabled { opacity: 0.5; cursor: default; }
  .arch-status { font-size: 11.5px; color: #8797ad; }
  .arch-timeline-wrap { display: flex; flex-direction: column; gap: 3px; flex: none; }
  .arch-timeline { position: relative; height: 34px; background: #151c27; border: 1px solid #303c4d; border-radius: 4px; overflow: hidden; }
  .arch-segments { position: absolute; inset: 0; }
  .arch-seg { position: absolute; top: 5px; bottom: 5px; background: #2a6fd6; opacity: 0.72; border-radius: 2px; cursor: pointer; }
  .arch-seg:hover { opacity: 1; background: #3b8ef3; }
  .arch-playhead { position: absolute; top: 0; bottom: 0; width: 2px; background: #ffd166; left: 0; pointer-events: none; z-index: 2; }
  .arch-timeline input[type="range"] { position: absolute; left: 0; top: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; z-index: 3; }
  .arch-times { display: flex; justify-content: space-between; font-size: 11px; color: #8797ad; font-variant-numeric: tabular-nums; }
  .arch-player-wrap { flex: 1; min-height: 0; position: relative; background: #000; border: 1px solid #263241; display: flex; }
  .arch-player-wrap video { width: 100%; height: 100%; min-height: 0; display: block; background: #000; }
  .arch-spinner { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: #d4e4f8; font-size: 12px; background: rgba(8, 12, 18, 0.5); pointer-events: none; }
  .arch-spinner[hidden] { display: none; }
  .arch-foot { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 11.5px; color: #8797ad; flex-wrap: wrap; }
  .dvr-panel { width: min(640px, 100%); }
  .dvr-body { padding: 10px 12px 12px; overflow: auto; display: flex; flex-direction: column; gap: 10px; }
  .dvr-section { border-bottom: 1px solid #2c3849; padding-bottom: 8px; }
  .dvr-section:last-child { border-bottom: none; padding-bottom: 0; }
  .dvr-title { font-size: 12px; font-weight: 700; color: #c9d7ea; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.4px; }
  .dvr-row { display: flex; justify-content: space-between; gap: 12px; font-size: 12px; padding: 3px 0; }
  .dvr-row .k { color: #8797ad; flex: none; }
  .dvr-row .v { color: #e1ebfa; text-align: right; word-break: break-word; }
  .dvr-ch { border: 1px solid #2c3849; border-radius: 4px; padding: 6px 8px; margin-top: 6px; background: #1a222e; }
  .dvr-ch-head { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; font-weight: 600; color: #e1ebfa; margin-bottom: 3px; }
  .dvr-ch-stream { display: flex; justify-content: space-between; gap: 10px; font-size: 11.5px; color: #a9bdd6; padding: 2px 0; flex-wrap: wrap; }
  .dvr-ch-stream span:first-child { color: #7f92aa; }
  .stage:fullscreen { width: 100vw; height: 100vh; padding: 1px; background: #0e1218; }
  .grid { display: grid; gap: 1px; flex: 1; min-height: 0; height: 100%; align-content: stretch; grid-auto-rows: minmax(0, 1fr); }
  .grid[data-layout="1"] { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); }
  .grid[data-layout="4"] { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); }
  .grid[data-layout="6"] { grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); }
  .grid[data-layout="9"] { grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); }
  .grid[data-layout="16"] { grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: repeat(4, minmax(0, 1fr)); }
  .tile { position: relative; background: #000; overflow: hidden; min-width: 0; min-height: 0; height: 100%; cursor: pointer; }
  .tile.selected { box-shadow: inset 0 0 0 2px #3b8ef3; }
  .empty-cell { height: 100%; background: #10151d; border: 1px dashed #2c3849; display: flex; align-items: center; justify-content: center; color: #7f92aa; cursor: pointer; transition: all .12s ease; min-width: 0; min-height: 0; }
  .empty-cell:hover { border-color: #3b8ef3; background: #131c28; color: #bcd4f2; }
  .empty-cell.selected { border-color: #3b8ef3; border-style: solid; box-shadow: inset 0 0 0 1px rgba(59,142,243,0.35); }
  .empty-inner { display: flex; flex-direction: column; align-items: center; gap: 5px; padding: 8px; text-align: center; }
  .empty-inner svg { width: 24px; height: 24px; opacity: 0.75; }
  .empty-title { font-size: 12px; font-weight: 600; }
  .empty-sub { font-size: 10px; color: #63758c; }

  .overlay-top, .overlay-bottom { position: absolute; left: 0; right: 0; z-index: 3; display: flex; justify-content: space-between; align-items: center; gap: 8px; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .15s ease; }
  .overlay-top { top: 0; padding: 5px 9px 16px; background: linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0)); }
  .overlay-bottom { bottom: 0; padding: 24px 5px 5px 9px; background: linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0)); }
  @media (hover: hover) {
    .tile:hover .overlay-top, .tile:hover .overlay-bottom { opacity: 1; visibility: visible; pointer-events: auto; }
  }
  @media (hover: none) {
    .tile.selected .overlay-top, .tile.selected .overlay-bottom { opacity: 1; visibility: visible; pointer-events: auto; }
  }
  .cam-name { font-size: 12px; font-weight: 600; color: #f0f5fc; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; text-shadow: 0 1px 4px rgba(0,0,0,0.9); }
  .status { display: inline-flex; align-items: center; gap: 5px; flex: none; font-size: 10.5px; font-weight: 600; color: #dbe7f6; text-shadow: 0 1px 3px rgba(0,0,0,0.9); }
  .status::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: #9fb0c6; }
  .tile[data-status="live"] .status { color: #7ee29b; }
  .tile[data-status="live"] .status::before { background: #22c55e; box-shadow: 0 0 5px rgba(34,197,94,0.8); }
  .tile[data-status="connecting"] .status { color: #f0c96a; }
  .tile[data-status="connecting"] .status::before { background: #eab308; animation: pulse 1s infinite; }
  .tile[data-status="error"] .status, .tile.offline .status { color: #f4a3a3; }
  .tile[data-status="error"] .status::before, .tile.offline .status::before { background: #ef4444; }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
  .tile .video-wrap { position: absolute; inset: 0; background: #000; overflow: hidden; }
  .video { width: 100%; height: 100%; object-fit: fill; background: #000; display: block; }
  .tile.offline .video { opacity: 0.2; }
  .cam-meta { font-size: 10.5px; color: #c3d3e8; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-shadow: 0 1px 3px rgba(0,0,0,0.9); }
  .tile-actions { display: flex; align-items: center; gap: 3px; flex: none; }
  .quality-btn { height: 20px; padding: 0 6px; border-radius: 3px; border: 1px solid rgba(160,185,215,0.45); background: rgba(16,24,35,0.72); color: #e1edfc; font-size: 10px; font-weight: 700; white-space: nowrap; }
  .quality-btn:hover { background: rgba(38,58,84,0.9); color: #fff; }
  .icon-btn { width: 21px; height: 21px; border-radius: 3px; border: 1px solid transparent; background: rgba(16,24,35,0.55); color: #dbe8f8; display: grid; place-items: center; padding: 0; transition: all .12s ease; }
  .icon-btn svg { width: 13px; height: 13px; }
  .icon-btn:hover { background: rgba(38,58,84,0.9); border-color: rgba(120,160,215,0.5); color: #fff; }
  .icon-btn.active { color: #7ee29b; }
  .icon-btn.danger:hover { background: #5b2a2e; border-color: #8f4b52; color: #ffd7d7; }
  .spinner { position: absolute; inset: 0; z-index: 2; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 8px; background: rgba(8, 12, 18, 0.45); color: #d4e4f8; font-size: 11.5px; font-weight: 600; pointer-events: none; text-shadow: 0 1px 3px rgba(0,0,0,0.9); }
  .tile[data-status="connecting"] .spinner { display: flex; }
  .ring { width: 26px; height: 26px; border-radius: 50%; border: 2.5px solid rgba(110,168,255,0.25); border-top-color: #6ea8ff; animation: spin 0.9s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .tile-error { position: absolute; inset: 0; z-index: 4; display: none; flex-direction: column; align-items: center; justify-content: center; gap: 8px; background: rgba(8, 12, 18, 0.75); color: #f3b4b4; font-size: 12px; font-weight: 600; padding: 12px; text-align: center; }
  .tile[data-status="error"] .tile-error { display: flex; }
  .tile-error button { height: 26px; padding: 0 10px; border-radius: 3px; border: 1px solid #6b3a3a; background: #3b2325; color: #ffd9d9; font-size: 11.5px; font-weight: 600; }
  .empty { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: #7f92aa; text-align: center; padding: 40px 16px; }
  .empty[hidden] { display: none; }
  .empty h2 { margin: 0; color: #dbe6f4; font-size: 16px; font-weight: 600; }
  .empty code { background: #1c2530; border: 1px solid #344154; border-radius: 3px; padding: 2px 6px; color: #7fb7ff; }

  .picker-backdrop, .settings-backdrop { position: fixed; inset: 0; background: rgba(4, 8, 14, 0.62); display: flex; align-items: center; justify-content: center; z-index: 100; padding: 14px; }
  .picker-backdrop[hidden], .settings-backdrop[hidden] { display: none; }
  .picker, .settings-panel { width: min(420px, 100%); max-height: 78vh; background: #1d2530; border: 1px solid #3a4a60; border-radius: 6px; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); display: flex; flex-direction: column; overflow: hidden; }
  .sett .seg-btn { flex: 1; }
  .picker-head { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; background: #232d3a; border-bottom: 1px solid #334153; font-size: 13px; font-weight: 600; color: #e8eff9; }
  .picker-close { width: 24px; height: 24px; border-radius: 3px; border: none; background: transparent; color: #9fb2ca; display: grid; place-items: center; }
  .picker-close svg { width: 14px; height: 14px; }
  .picker-close:hover { background: #334153; color: #fff; }
  .picker-list { overflow: auto; padding: 6px; }
  .picker-item { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 9px; border: none; background: transparent; color: #dce7f5; text-align: left; border-radius: 4px; font-size: 12.5px; }
  .picker-item:hover { background: #2a3a50; }
  .picker-item .p-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .picker-item .p-meta { color: #7f92aa; font-size: 11px; flex: none; }
  .settings-body { padding: 10px 12px 12px; display: flex; flex-direction: column; gap: 10px; overflow: auto; }
  .set-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
  .set-label { font-size: 12px; font-weight: 600; color: #c9d7ea; min-width: 120px; }
  .seg { display: inline-flex; align-items: center; border-radius: 4px; border: 1px solid #354152; background: #242c37; overflow: hidden; }
  .seg-btn { height: 28px; padding: 0 9px; border: none; background: transparent; color: #9bacc2; font-size: 11.5px; font-weight: 600; white-space: nowrap; }
  .seg-btn + .seg-btn { border-left: 1px solid #354152; }
  .seg-btn:hover { color: #eaf1fb; background: #2c3745; }
  .seg-btn.active { background: #2a6fd6; color: #fff; }
  .set-note { font-size: 11px; color: #7f92aa; line-height: 1.4; border-top: 1px solid #2c3849; padding-top: 8px; }
  .toast { position: fixed; top: 54px; left: 50%; transform: translateX(-50%); background: #243449; border: 1px solid #3b8ef3; color: #e6f0ff; padding: 8px 14px; border-radius: 4px; font-size: 12.5px; font-weight: 600; z-index: 120; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45); max-width: 90vw; text-align: center; }
  .toast[hidden] { display: none; }

  @media (max-width: 900px) {
    .sidebar { width: 180px; }
    .clock .date { display: none; }
  }
  @media (max-width: 760px) {
    .titlebar { padding: 5px 7px; gap: 6px; }
    .tb-left { min-width: 0; }
    .app-title { font-size: 13px; }
    .app-sub { font-size: 10.5px; }
    .status-info { display: none; }
    .clock { display: none; }
    .tb-btn .txt { display: none; }
    .tb-btn { padding: 0 8px; height: 29px; }
    .tb-btn.icon { width: 29px; }
    .layout-btn { min-width: 24px; height: 21px; font-size: 10.5px; }
    .layout-group { height: 23px; }
  }
  @media (max-width: 680px) {
    .sidebar { display: none; }
    .stage { overflow: auto; }
    .grid { height: auto; flex: none; align-content: start; grid-auto-rows: auto; }
    .grid .tile, .grid .empty-cell { height: auto; }
    .grid .tile { aspect-ratio: 16 / 9; }
    .grid .empty-cell { aspect-ratio: 16 / 9; }
    .grid[data-layout="1"] .tile, .grid[data-layout="1"] .empty-cell { height: calc(100vh - 140px); aspect-ratio: auto; }
    .grid[data-layout="4"] { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; }
    .grid[data-layout="6"], .grid[data-layout="9"], .grid[data-layout="16"] { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: none; }

    /* В полноэкранном режиме на телефоне сетка снова занимает весь экран, без прокрутки и карточек 16:9 */
    .app:fullscreen .workspace { flex: 1; min-height: 0; }
    .app:fullscreen .stage, .stage:fullscreen { overflow: hidden; }
    .app:fullscreen .grid, .stage:fullscreen .grid {
      height: 100%; flex: 1 1 auto; align-content: stretch; grid-auto-rows: minmax(0, 1fr);
    }
    .app:fullscreen .grid .tile, .app:fullscreen .grid .empty-cell,
    .stage:fullscreen .grid .tile, .stage:fullscreen .grid .empty-cell {
      height: 100%; aspect-ratio: auto;
    }
    .app:fullscreen .grid[data-layout="1"], .stage:fullscreen .grid[data-layout="1"] {
      grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr);
    }
    .app:fullscreen .grid[data-layout="4"], .stage:fullscreen .grid[data-layout="4"] {
      grid-template-columns: minmax(0, 1fr); grid-template-rows: repeat(4, minmax(0, 1fr));
    }
    .app:fullscreen .grid[data-layout="6"], .stage:fullscreen .grid[data-layout="6"] {
      grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr));
    }
    .app:fullscreen .grid[data-layout="9"], .stage:fullscreen .grid[data-layout="9"] {
      grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(5, minmax(0, 1fr));
    }
    .app:fullscreen .grid[data-layout="16"], .stage:fullscreen .grid[data-layout="16"] {
      grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(8, minmax(0, 1fr));
    }
  }
`;

class StreamSession {
  constructor(panel, entityId, tile, cellIndex, channel) {
    this.panel = panel;
    this.entityId = entityId;
    this.tile = tile;
    this.cellIndex = cellIndex;
    this.channel = channel;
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
    this._watchdog = null;
    this._syncTimer = null;
    this._retryTimer = null;
    this._stalledSince = 0;
    this._lastTime = -1;
    this._lastToastTs = 0;
    this._pipPaused = false;
  }

  _startSyncCorrector(token) {
    this._stopSyncCorrector();
    this._syncTimer = setInterval(() => {
      if (token !== this._token || !this.active || this.mode !== "hls") return;
      const opts = this.panel._cameraOptions(this.channel);
      if (opts.latency !== "sync") { if (this.video && this.video.playbackRate !== 1) this.video.playbackRate = 1; return; }
      const hls = this.hls;
      const v = this.video;
      if (!hls || !v || !hls.playingDate) return;
      // Цель синхронизации: показывать кадр ровно на 1 секунду позади реального времени
      const target = Date.now() - 1000;
      const drift = target - hls.playingDate.getTime();
      let rate = 1;
      if (Math.abs(drift) > 150) {
        rate = Math.max(0.8, Math.min(1.5, 1 + drift / 2000));
      }
      if (Math.abs(v.playbackRate - rate) > 0.01) v.playbackRate = rate;
    }, 1000);
  }

  _stopSyncCorrector() {
    if (this._syncTimer) {
      clearInterval(this._syncTimer);
      this._syncTimer = null;
    }
    try { if (this.video) this.video.playbackRate = 1; } catch (e) { /* ignore */ }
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
      if (!this.tile.isConnected) return;
      if (!this.active && !this.panel._isOffline(this.entityId)) {
        this.failed = false;
        this.start(true);
      }
    }, delayMs || 4000);
  }

  _startWatchdog(token) {
    this._stopWatchdog();
    this._lastTime = -1;
    this._stalledSince = 0;
    this._watchdog = setInterval(() => {
      if (token !== this._token || !this.active) return;
      if (!this.tile.isConnected) return;
      if (document.hidden || this._pipPaused) return;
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

  resumePlayback() {
    this._lastTime = -1;
    this._stalledSince = 0;
    if (!this.active) return;
    try {
      const p = this.video.play();
      if (p && p.catch) p.catch(() => {});
    } catch (e) { /* ignore */ }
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
    const opts = this.panel._cameraOptions(this.channel);
    let first, second;
    if (opts.protocol === "webrtc") {
      first = () => this._startWebRTC(token);
      second = () => this._startHls(token);
    } else if (opts.protocol === "hls") {
      first = () => this._startHls(token);
      second = () => this._startHls(token);
    } else {
      first = () => this._startHls(token);
      second = () => this._startWebRTC(token);
    }
    try {
      await first();
    } catch (err) {
      if (token !== this._token) return;
      this._cleanupTransport();
      if (opts.protocol === "hls") {
        try {
          await second();
        } catch (err2) {
          if (token !== this._token) return;
          this._cleanupTransport();
          this.active = false;
          this._fail(err2 && err2.message);
          return;
        }
      } else {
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
    }
    if (token !== this._token || !this.active) return;
    try { const p = this.video.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ }
    this._startWatchdog(token);
    this._startSyncCorrector(token);
  }

  async stop() {
    this._token++;
    this.active = false;
    this.failed = false;
    this.mode = null;
    this._stopWatchdog();
    this._stopSyncCorrector();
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
    await this._waitVideoPlaying(token, 8000);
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
    const opts = this.panel._cameraOptions(this.channel);
    let latencyCfg;
    if (opts.latency === "realtime") {
      latencyCfg = { lowLatencyMode: true, liveSyncDuration: 0.8, liveMaxLatencyDuration: 2.0, maxLiveSyncPlaybackRate: 2.0 };
    } else if (opts.latency === "sync") {
      latencyCfg = { lowLatencyMode: true, liveSyncDuration: 1.0, liveMaxLatencyDuration: 2.5, maxLiveSyncPlaybackRate: 1.2 };
    } else {
      latencyCfg = { lowLatencyMode: true, liveSyncDuration: 1.0, liveMaxLatencyDuration: 2.5, maxLiveSyncPlaybackRate: 1.6 };
    }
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
        const hls = new Hls(Object.assign({
          backBufferLength: 30,
          enableWorker: true,
          manifestLoadingTimeOut: 60000,
          levelLoadingTimeOut: 60000,
          fragLoadingTimeOut: 60000,
          manifestLoadingMaxRetry: 6,
          levelLoadingMaxRetry: 6,
          fragLoadingMaxRetry: 6,
          startFragPrefetch: true,
        }, latencyCfg));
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
    this._cells = new Map();
    this._sessions = new Map();
    this._sideItems = new Map();
    this._channelsKey = "";
    this._channelGroups = [];
    this._activeCell = null;
    this._pickerCell = null;
    this._settingsChannel = null;
    this._settingsCellIndex = null;
    this._clockTimer = null;
    this._toastTimer = null;
    this._tab = "live";
    this._soundChannels = new Set();
    this._audio = new Map();
    this._dvrEntryId = null;
    this._archive = { cid: null, date: null, matches: [], midnight: 0, clipPath: null };
    try { this._layout = parseInt(localStorage.getItem("hik_gateway_layout") || "4", 10); } catch (e) { this._layout = 4; }
    if (!LAYOUTS.includes(this._layout)) this._layout = 4;
    this._prevLayout = this._layout === 1 ? 4 : this._layout;
    this._assignments = new Array(16).fill(null);
    this._singleChannel = null;
    this._settings = {};
    try {
      const as = JSON.parse(localStorage.getItem("hik_gateway_assignments") || "[]");
      if (Array.isArray(as)) {
        for (let i = 0; i < 16; i++) this._assignments[i] = as[i] ? String(as[i]) : null;
      }
      const sc = localStorage.getItem("hik_gateway_single");
      if (sc) this._singleChannel = sc;
      const st = JSON.parse(localStorage.getItem("hik_gateway_camera_settings") || "{}");
      if (st && typeof st === "object") this._settings = st;
      // миграция старых предпочтений качества
      try {
        const oldQ = JSON.parse(localStorage.getItem("hik_gateway_quality_prefs") || "{}");
        if (oldQ && typeof oldQ === "object") {
          for (const [ch, q] of Object.entries(oldQ)) {
            if ((q === "sub" || q === "main") && !(this._settings[ch] && this._settings[ch].quality)) {
              this._settings[ch] = Object.assign({}, this._settings[ch] || {}, { quality: q });
            }
          }
        }
      } catch (e) { /* ignore */ }
    } catch (e) { /* ignore */ }
    this._onKey = (e) => {
      if (e.key !== "Escape") return;
      if (this._dvrEntryId != null) { this._closeDvrSettings(); return; }
      if (this._settingsChannel != null) { this._closeSettings(); return; }
      if (this._pickerCell != null) this._closePicker();
    };
    this._onResize = () => { this._fitHeight(); if (this._composite) this._refreshCompositeLayout(this._composite); };
    this._onFsChange = () => this._handleFullscreenChange();
    this._onVisibility = () => {
      if (document.hidden) { if (this._composite) this._switchCompositeToPip(this._composite); }
      else this._afterViewportChange();
    };
    this._onPageShow = () => this._afterViewportChange();
    this._selectTimer = null;
    this._pipVideo = null;
    this._composite = null;
    this._compositeTimer = null;
    this._vpTimers = [];
    this._rendered = false;
  }

  _fitHeight() {
    if (!this.isConnected || document.hidden) return;
    if (document.fullscreenElement) return;
    const top = Math.max(0, Math.round(this.getBoundingClientRect().top));
    const vv = window.visualViewport;
    const vh = (vv && vv.height) ? vv.height : window.innerHeight;
    const h = Math.max(320, Math.round(vh - top));
    this.style.height = h + "px";
  }

  _afterViewportChange() {
    for (const t of this._vpTimers) clearTimeout(t);
    this._vpTimers = [];
    for (const ms of [0, 120, 350, 800]) {
      this._vpTimers.push(setTimeout(() => this._fitHeight(), ms));
    }
    if (document.hidden) return;
    const comp = this._composite;
    if (comp && !document.fullscreenElement && !comp.inPip && document.pictureInPictureElement !== comp.video) {
      this._scheduleCompositeCheck();
    }
    if (!this._pipVideo && !document.pictureInPictureElement) {
      for (const s of this._sessions.values()) {
        if (!s.active || s._pipPaused) continue;
        if (s.video && s.video.paused) s.resumePlayback();
      }
    }
  }

  _isTouch() {
    try { return !!(window.matchMedia && window.matchMedia("(hover: none)").matches); } catch (e) { return false; }
  }

  _occupiedTiles() {
    return Array.from(this._cells.values()).filter((c) => c.channel && c.el && c.el.classList.contains("tile"));
  }

  _supportsComposite() {
    try {
      return typeof HTMLCanvasElement !== "undefined"
        && typeof HTMLCanvasElement.prototype.captureStream === "function"
        && typeof MediaStream !== "undefined";
    } catch (e) { return false; }
  }

  _setTilesPipDisabled(disabled) {
    for (const cell of this._cells.values()) {
      const v = cell.el && cell.el.querySelector ? cell.el.querySelector("video") : null;
      if (!v) continue;
      if (disabled) {
        if (v._compPipOrig === undefined) v._compPipOrig = !!v.disablePictureInPicture;
        v.disablePictureInPicture = true;
      } else if (v._compPipOrig !== undefined) {
        v.disablePictureInPicture = !!v._compPipOrig;
        delete v._compPipOrig;
      }
    }
  }

  _handleFullscreenChange() {
    this._afterViewportChange();
    if (this._compositeTimer) { clearTimeout(this._compositeTimer); this._compositeTimer = null; }
    if (document.fullscreenElement) {
      if (this._isTouch()) setTimeout(() => this._tryActivateComposite(), 80);
    } else if (this._composite) {
      const comp = this._composite;
      if (document.pictureInPictureElement === comp.video || comp.inPip) return;
      this._scheduleCompositeCheck();
    }
  }

  _scheduleCompositeCheck() {
    if (this._compositeTimer) clearTimeout(this._compositeTimer);
    this._compositeTimer = setTimeout(() => {
      this._compositeTimer = null;
      const comp = this._composite;
      if (!comp) return;
      if (document.fullscreenElement) return;
      if (document.hidden) return;
      if (comp.inPip || document.pictureInPictureElement === comp.video) return;
      this._deactivateComposite();
    }, 1000);
  }

  _tryActivateComposite() {
    if (this._composite || document.fullscreenElement == null) return;
    if (!this._isTouch() || !this._supportsComposite()) return;
    if (this._occupiedTiles().length < 2) return;
    if (!this._stage || this._stage.hidden) return;
    this._activateComposite();
  }

  _activateComposite() {
    const stage = this._stage;
    if (!stage || this._composite) return;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const video = document.createElement("video");
    video.className = "composite-video";
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("autoplay", "");
    video.disablePictureInPicture = false;
    const comp = {
      canvas, ctx, video, stream: null, worker: null, timer: null, raf: 0,
      active: true, fps: 15, last: 0, inPip: false, mode: "screen",
      cells: [], onResize: null,
    };
    this._composite = comp;
    this._setTilesPipDisabled(true);
    stage.appendChild(video);
    this._layoutCompositeScreen(comp);
    try {
      comp.stream = canvas.captureStream(15);
      video.srcObject = comp.stream;
    } catch (e) {
      this._deactivateComposite();
      return;
    }
    const tryPlay = () => { try { const p = video.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ } };
    comp.tryPlay = tryPlay;
    tryPlay();
    video.addEventListener("loadedmetadata", tryPlay);
    comp.onEnter = () => {
      comp.inPip = true;
      this._switchCompositeToPip(comp);
    };
    comp.onLeave = () => {
      comp.inPip = false;
      if (document.fullscreenElement) return;
      if (document.hidden) return;
      this._deactivateComposite();
    };
    video.addEventListener("enterpictureinpicture", comp.onEnter);
    video.addEventListener("leavepictureinpicture", comp.onLeave);
    const loop = (ts) => {
      if (!comp.active) return;
      this._drawComposite(comp, ts, false);
      comp.raf = requestAnimationFrame(loop);
    };
    comp.raf = requestAnimationFrame(loop);
    // В фоне (PiP / свёрнутое приложение) rAF останавливается — рисуем по тикам Worker + таймера
    try {
      const blob = new Blob(["setInterval(function(){postMessage(1)},70);"], { type: "text/javascript" });
      const url = URL.createObjectURL(blob);
      const worker = new Worker(url);
      URL.revokeObjectURL(url);
      worker.onmessage = () => {
        if (comp.active && (document.hidden || comp.inPip || document.pictureInPictureElement === video)) {
          this._drawComposite(comp, performance.now(), false);
        }
      };
      comp.worker = worker;
    } catch (e) { /* ignore */ }
    comp.timer = setInterval(() => {
      if (!comp.active) return;
      if (document.hidden || comp.inPip || document.pictureInPictureElement === video) {
        this._drawComposite(comp, performance.now(), false);
      }
    }, 70);
    comp.onResize = () => { if (comp.active) this._refreshCompositeLayout(comp); };
    window.addEventListener("resize", comp.onResize);
    this._drawComposite(comp, performance.now(), true);
  }

  _layoutCompositeScreen(comp) {
    if (!comp || !comp.active || comp.mode === "pip") return;
    const stage = this._stage;
    if (!stage) return;
    const sw = stage.clientWidth, sh = stage.clientHeight;
    if (!sw || !sh) return;
    const scale = 1024 / Math.max(sw, sh);
    const w = Math.max(2, Math.round(sw * scale / 2) * 2);
    const h = Math.max(2, Math.round(sh * scale / 2) * 2);
    const resized = Math.abs(comp.canvas.width - w) > 2 || Math.abs(comp.canvas.height - h) > 2;
    if (resized) { comp.canvas.width = w; comp.canvas.height = h; }
    const sr = stage.getBoundingClientRect();
    const kx = comp.canvas.width / sw, ky = comp.canvas.height / sh;
    const cells = [];
    for (const cell of this._cells.values()) {
      if (!cell.channel || !cell.el) continue;
      const el = cell.el;
      const v = el.querySelector("video");
      if (!v || !el.isConnected) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      cells.push({
        video: v,
        x: Math.round((r.left - sr.left) * kx),
        y: Math.round((r.top - sr.top) * ky),
        w: Math.max(1, Math.round(r.width * kx)),
        h: Math.max(1, Math.round(r.height * ky)),
        drew: false,
      });
    }
    const same = !resized && comp.mode === "screen" && comp.cells.length === cells.length
      && cells.every((c, i) => {
        const o = comp.cells[i];
        return o && o.video === c.video && o.x === c.x && o.y === c.y && o.w === c.w && o.h === c.h;
      });
    if (same) return;
    comp.cells = cells;
    comp.fps = 15;
    comp.mode = "screen";
    comp.ctx.fillStyle = "#000";
    comp.ctx.fillRect(0, 0, comp.canvas.width, comp.canvas.height);
  }

  _layoutCompositePip(comp) {
    if (!comp || !comp.active) return;
    const layout = LAYOUTS.includes(this._layout) ? this._layout : 4;
    let cols, rows;
    if (layout === 1) { cols = 1; rows = 1; }
    else if (layout === 4) { cols = 2; rows = 2; }
    else if (layout === 6) { cols = 3; rows = 2; }
    else if (layout === 9) { cols = 3; rows = 3; }
    else { cols = 4; rows = 4; }
    const w = 960, h = 540;
    if (comp.canvas.width !== w || comp.canvas.height !== h) {
      comp.canvas.width = w;
      comp.canvas.height = h;
    }
    comp.layoutKey = "";
    const cells = [];
    for (let i = 0; i < layout; i++) {
      const cell = this._cells.get(i);
      const el = cell && cell.el;
      const v = cell && cell.channel && el ? el.querySelector("video") : null;
      if (!cell || !cell.channel || !v) continue;
      const col = i % cols, row = Math.floor(i / cols);
      if (row >= rows) break;
      const x = Math.round(col * w / cols), y = Math.round(row * h / rows);
      cells.push({
        video: v, x, y,
        w: Math.round((col + 1) * w / cols) - x,
        h: Math.round((row + 1) * h / rows) - y,
        drew: false,
      });
    }
    comp.cells = cells;
    comp.mode = "pip";
    comp.fps = 12;
    comp.ctx.fillStyle = "#000";
    comp.ctx.fillRect(0, 0, w, h);
    comp.last = 0;
  }

  _switchCompositeToPip(comp) {
    if (!comp || !comp.active || comp.mode === "pip") return;
    this._layoutCompositePip(comp);
    this._drawComposite(comp, performance.now(), true);
    try { const p = comp.video.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ }
  }

  _refreshCompositeLayout(comp) {
    if (!comp || !comp.active) return;
    if (comp.mode === "pip" || comp.inPip || document.hidden || document.pictureInPictureElement === comp.video) return;
    this._layoutCompositeScreen(comp);
    this._drawComposite(comp, performance.now(), true);
  }

  _drawComposite(comp, ts, force) {
    if (!comp || !comp.active) return;
    const dt = 1000 / (comp.fps || 12) - 5;
    if (!force && comp.last && ts - comp.last < dt) return;
    comp.last = ts;
    const { ctx, cells } = comp;
    if (!cells || !cells.length) return;
    for (const cx of cells) {
      const v = cx.video;
      if (v && v.readyState >= 2 && v.videoWidth > 0) {
        try {
          ctx.drawImage(v, cx.x, cx.y, cx.w, cx.h);
          cx.drew = true;
        } catch (e) { /* ignore */ }
      } else if (!cx.drew) {
        ctx.fillStyle = "#0e1218";
        ctx.fillRect(cx.x, cx.y, cx.w, cx.h);
        cx.drew = true;
      }
    }
  }

  _deactivateComposite() {
    const comp = this._composite;
    if (!comp) return;
    comp.active = false;
    this._composite = null;
    if (comp.raf) { try { cancelAnimationFrame(comp.raf); } catch (e) { /* ignore */ } }
    if (comp.timer) clearInterval(comp.timer);
    if (comp.worker) { try { comp.worker.terminate(); } catch (e) { /* ignore */ } }
    if (comp.onResize) window.removeEventListener("resize", comp.onResize);
    try { comp.video.removeEventListener("enterpictureinpicture", comp.onEnter); } catch (e) { /* ignore */ }
    try { comp.video.removeEventListener("leavepictureinpicture", comp.onLeave); } catch (e) { /* ignore */ }
    try { comp.video.removeEventListener("loadedmetadata", comp.tryPlay); } catch (e) { /* ignore */ }
    try { comp.video.pause(); } catch (e) { /* ignore */ }
    try { comp.video.srcObject = null; comp.video.removeAttribute("src"); comp.video.load(); } catch (e) { /* ignore */ }
    if (comp.stream) { try { comp.stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* ignore */ } }
    try { comp.video.remove(); } catch (e) { /* ignore */ }
    if (this._stage) this._stage.classList.remove("composite-on");
    this._setTilesPipDisabled(false);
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
    window.addEventListener("orientationchange", this._onResize);
    window.addEventListener("pageshow", this._onPageShow);
    document.addEventListener("visibilitychange", this._onVisibility);
    document.addEventListener("fullscreenchange", this._onFsChange);
    document.addEventListener("webkitfullscreenchange", this._onFsChange);
    if (window.visualViewport) window.visualViewport.addEventListener("resize", this._onResize);
    setTimeout(() => this._fitHeight(), 120);
    setTimeout(() => this._fitHeight(), 600);
    this._syncChannels();
    this._updateStates();
  }

  disconnectedCallback() {
    if (this._clockTimer) { clearInterval(this._clockTimer); this._clockTimer = null; }
    if (this._toastTimer) { clearTimeout(this._toastTimer); this._toastTimer = null; }
    if (this._selectTimer) { clearTimeout(this._selectTimer); this._selectTimer = null; }
    if (this._compositeTimer) { clearTimeout(this._compositeTimer); this._compositeTimer = null; }
    this._deactivateComposite();
    for (const t of this._vpTimers) clearTimeout(t);
    this._vpTimers = [];
    window.removeEventListener("keydown", this._onKey);
    window.removeEventListener("resize", this._onResize);
    window.removeEventListener("orientationchange", this._onResize);
    window.removeEventListener("pageshow", this._onPageShow);
    document.removeEventListener("visibilitychange", this._onVisibility);
    document.removeEventListener("fullscreenchange", this._onFsChange);
    document.removeEventListener("webkitfullscreenchange", this._onFsChange);
    if (window.visualViewport) window.visualViewport.removeEventListener("resize", this._onResize);
    this._stopAllSessions();
    for (const key of Array.from(this._soundChannels)) this._stopSound(key);
    this._soundChannels.clear();
    this._stopArchiveVideo();
    this._cells.clear();
    this._sideItems.clear();
    this._channelsKey = "";
    this._settingsChannel = null;
    this._dvrEntryId = null;
    this._pickerCell = null;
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
            <div class="tb-titles">
              <div class="app-title">Центр видеонаблюдения</div>
              <div class="app-sub">
                <span class="pill" id="onlineBadge"><span class="dot"></span><span id="onlineText">0 / 0 онлайн</span></span>
                <span class="sb-sep"></span>
                <span class="status-info" id="statusInfo">Hikvision · локальный шлюз</span>
              </div>
            </div>
          </div>
          <div class="tb-tabs"><button class="tab-btn active" id="tabLive">Живой просмотр</button><button class="tab-btn" id="tabArchive">Записи</button></div>
          <div class="tb-right">
            <div class="layout-group" title="Раскладка">${layoutButtons}</div>
            <div class="clock"><span class="time" id="clockTime">--:--:--</span><span class="date" id="clockDate"></span></div>
            <button class="tb-btn" id="btnRefresh" title="Перезапустить все потоки">${ICON_REFRESH}<span class="txt">Обновить</span></button>
            <button class="tb-btn icon" id="btnFs" title="Во весь экран (страница)">${ICON_FS}</button>
            <button class="tb-btn icon" id="btnStageFs" title="Развернуть камеры на весь экран">${ICON_STAGE_FS}</button>
          </div>
        </header>
        <div class="workspace">
          <aside class="sidebar">
            <div class="side-head"><span>Устройства</span><span class="side-count" id="sideCount"></span></div>
            <div class="side-search"><input id="camSearch" type="search" placeholder="Поиск камеры…" autocomplete="off"></div>
            <div class="side-hint">Кликните ячейку, затем камеру — или кликните камеру, чтобы назначить её в свободное окно. Шестерёнка у регистратора — его настройки.</div>
            <div class="cam-list" id="camList"></div>
            <div class="side-foot">Hik Gateway · локальный доступ</div>
          </aside>
          <main class="stage" id="stage">
            <div class="grid" id="grid" data-layout="${this._layout}"></div>
            <div class="empty" id="empty" hidden>
              <h2>Камеры не найдены</h2>
              <div>Проверьте интеграцию <code>Hik Gateway</code> в Настройки → Устройства и службы.</div>
            </div>
          </main>
          <main class="archive-view" id="archiveView" hidden>
            <div class="arch-toolbar">
              <select id="archChannel" title="Камера"></select>
              <input type="date" id="archDate">
              <button class="arch-btn" id="archSearch">Найти</button>
              <select id="archDuration" title="Длина фрагмента">
                <option value="60">1 мин</option>
                <option value="300" selected>5 мин</option>
                <option value="600">10 мин</option>
                <option value="1800">30 мин</option>
              </select>
              <span class="arch-status" id="archStatus"></span>
            </div>
            <div class="arch-timeline-wrap">
              <div class="arch-timeline" id="archTimeline">
                <div class="arch-segments" id="archSegments"></div>
                <div class="arch-playhead" id="archPlayhead"></div>
                <input type="range" id="archSlider" min="0" max="86399" step="1" value="0">
              </div>
              <div class="arch-times"><span>00:00</span><span id="archSelectedLabel">--:--:--</span><span>24:00</span></div>
            </div>
            <div class="arch-player-wrap">
              <video id="archVideo" controls playsinline preload="metadata"></video>
              <div class="arch-spinner" id="archSpinner" hidden><div class="ring"></div><span>Загрузка записи…</span></div>
            </div>
            <div class="arch-foot">
              <span id="archInfo">Выберите время на шкале и отпустите ползунок</span>
              <button class="arch-btn secondary" id="archDownload">Скачать фрагмент</button>
            </div>
          </main>
        </div>
      </div>
      <div class="picker-backdrop" id="pickerBackdrop" hidden>
        <div class="picker" role="dialog" aria-modal="true">
          <div class="picker-head"><span id="pickerTitle">Выберите камеру</span><button class="picker-close" id="pickerClose" title="Закрыть">${ICON_CLOSE}</button></div>
          <div class="picker-list" id="pickerList"></div>
        </div>
      </div>
      <div class="settings-backdrop" id="settingsBackdrop" hidden>
        <div class="settings-panel" role="dialog" aria-modal="true">
          <div class="picker-head"><span id="settingsTitle">Настройки камеры</span><button class="picker-close" id="settingsClose" title="Закрыть">${ICON_CLOSE}</button></div>
          <div class="settings-body">
            <div class="set-row"><div class="set-label">Задержка</div>
              <div class="seg" id="setLatency">
                <button class="seg-btn" data-val="sync">Синхр.</button>
                <button class="seg-btn" data-val="realtime">Реальное</button>
                <button class="seg-btn" data-val="auto">Авто</button>
              </div>
            </div>
            <div class="set-row"><div class="set-label">Протокол</div>
              <div class="seg" id="setProtocol">
                <button class="seg-btn" data-val="auto">Авто</button>
                <button class="seg-btn" data-val="hls">HLS</button>
                <button class="seg-btn" data-val="webrtc">WebRTC</button>
              </div>
            </div>
            <div class="set-row"><div class="set-label">Битрейт / поток</div>
              <div class="seg" id="setQuality">
                <button class="seg-btn" data-val="sub">Суб 640×360</button>
                <button class="seg-btn" data-val="main">Основной 2560×1440</button>
              </div>
            </div>
            <div class="set-row"><div class="set-label">Кодек потока</div>
              <div class="seg" id="setCodec">
                <button class="seg-btn" data-val="H.264">H.264</button>
                <button class="seg-btn" data-val="H.265">H.265</button>
              </div>
            </div>
            <div class="set-note" id="settingsNote"></div>
          </div>
        </div>
      </div>
      <div class="settings-backdrop" id="dvrBackdrop" hidden>
        <div class="settings-panel dvr-panel" role="dialog" aria-modal="true">
          <div class="picker-head"><span id="dvrTitle">Настройки регистратора</span><button class="picker-close" id="dvrClose" title="Закрыть">${ICON_CLOSE}</button></div>
          <div class="dvr-body" id="dvrBody"></div>
        </div>
      </div>
      <div class="toast" id="toast" hidden></div>`;
    this._grid = this.shadowRoot.getElementById("grid");
    this._stage = this.shadowRoot.getElementById("stage");
    this._empty = this.shadowRoot.getElementById("empty");
    this._statusInfo = this.shadowRoot.getElementById("statusInfo");
    this._onlineBadge = this.shadowRoot.getElementById("onlineBadge");
    this._onlineText = this.shadowRoot.getElementById("onlineText");
    this._clockTime = this.shadowRoot.getElementById("clockTime");
    this._clockDate = this.shadowRoot.getElementById("clockDate");
    this._btnRefresh = this.shadowRoot.getElementById("btnRefresh");
    this._btnFs = this.shadowRoot.getElementById("btnFs");
    this._btnStageFs = this.shadowRoot.getElementById("btnStageFs");
    this._camList = this.shadowRoot.getElementById("camList");
    this._camSearch = this.shadowRoot.getElementById("camSearch");
    this._sideCount = this.shadowRoot.getElementById("sideCount");
    this._layoutBtns = Array.from(this.shadowRoot.querySelectorAll(".layout-btn"));
    this._pickerBackdrop = this.shadowRoot.getElementById("pickerBackdrop");
    this._pickerList = this.shadowRoot.getElementById("pickerList");
    this._pickerTitle = this.shadowRoot.getElementById("pickerTitle");
    this._pickerClose = this.shadowRoot.getElementById("pickerClose");
    this._settingsBackdrop = this.shadowRoot.getElementById("settingsBackdrop");
    this._settingsTitle = this.shadowRoot.getElementById("settingsTitle");
    this._settingsClose = this.shadowRoot.getElementById("settingsClose");
    this._settingsNote = this.shadowRoot.getElementById("settingsNote");
    this._toastEl = this.shadowRoot.getElementById("toast");
    this._tabLive = this.shadowRoot.getElementById("tabLive");
    this._tabArchive = this.shadowRoot.getElementById("tabArchive");
    this._archiveView = this.shadowRoot.getElementById("archiveView");
    this._archChannel = this.shadowRoot.getElementById("archChannel");
    this._archDate = this.shadowRoot.getElementById("archDate");
    this._archSearchBtn = this.shadowRoot.getElementById("archSearch");
    this._archDuration = this.shadowRoot.getElementById("archDuration");
    this._archStatus = this.shadowRoot.getElementById("archStatus");
    this._archSegments = this.shadowRoot.getElementById("archSegments");
    this._archPlayhead = this.shadowRoot.getElementById("archPlayhead");
    this._archSlider = this.shadowRoot.getElementById("archSlider");
    this._archSelectedLabel = this.shadowRoot.getElementById("archSelectedLabel");
    this._archVideo = this.shadowRoot.getElementById("archVideo");
    this._archSpinner = this.shadowRoot.getElementById("archSpinner");
    this._archInfo = this.shadowRoot.getElementById("archInfo");
    this._archDownloadBtn = this.shadowRoot.getElementById("archDownload");
    this._dvrBackdrop = this.shadowRoot.getElementById("dvrBackdrop");
    this._dvrTitle = this.shadowRoot.getElementById("dvrTitle");
    this._dvrBody = this.shadowRoot.getElementById("dvrBody");
    this._dvrClose = this.shadowRoot.getElementById("dvrClose");
    const now = new Date();
    if (this._archDate) {
      this._archDate.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    }
    this._tabLive.addEventListener("click", () => this._setTab("live"));
    this._tabArchive.addEventListener("click", () => this._setTab("archive"));
    this._archSearchBtn.addEventListener("click", () => this._archiveSearch());
    this._archChannel.addEventListener("change", () => { this._archive.cid = this._archChannel.value; this._archiveSearch(); });
    this._archDate.addEventListener("change", () => this._archiveSearch());
    this._archSlider.addEventListener("input", () => {
      const sec = parseInt(this._archSlider.value, 10) || 0;
      this._archiveUpdatePlayhead(sec);
    });
    this._archSlider.addEventListener("change", () => {
      const sec = parseInt(this._archSlider.value, 10) || 0;
      this._archivePlayAt(sec, false);
    });
    this._archDownloadBtn.addEventListener("click", () => {
      const sec = parseInt(this._archSlider.value, 10) || 0;
      this._archivePlayAt(sec, true);
    });
    this._archVideo.addEventListener("playing", () => { if (this._archSpinner) this._archSpinner.hidden = true; });
    this._archVideo.addEventListener("waiting", () => { if (this._archSpinner) this._archSpinner.hidden = false; });
    this._archVideo.addEventListener("error", () => {
      if (this._archSpinner) this._archSpinner.hidden = true;
      if (this._archStatus) this._archStatus.textContent = "Ошибка воспроизведения записи";
    });
    this._dvrClose.addEventListener("click", () => this._closeDvrSettings());
    this._dvrBackdrop.addEventListener("click", (e) => { if (e.target === this._dvrBackdrop) this._closeDvrSettings(); });
    this._btnRefresh.addEventListener("click", () => this._restartAll());
    this._stage.addEventListener("click", (e) => {
      if (e.target === this._stage || e.target === this._grid) this._clearSelection();
    });
    this._btnFs.addEventListener("click", () => {
      const app = this.shadowRoot.querySelector(".app");
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (app && app.requestFullscreen) app.requestFullscreen().catch(() => {});
    });
    this._btnStageFs.addEventListener("click", () => {
      if (document.fullscreenElement) { document.exitFullscreen().catch(() => {}); return; }
      const stage = this._stage;
      if (stage && stage.requestFullscreen) {
        stage.requestFullscreen().then(() => setTimeout(() => this._fitHeight(), 100)).catch(() => {});
      }
    });
    for (const btn of this._layoutBtns) {
      btn.addEventListener("click", () => this._setLayout(parseInt(btn.dataset.layout, 10)));
    }
    this._camSearch.addEventListener("input", () => this._filterSidebar());
    this._pickerClose.addEventListener("click", () => this._closePicker());
    this._pickerBackdrop.addEventListener("click", (e) => { if (e.target === this._pickerBackdrop) this._closePicker(); });
    this._settingsClose.addEventListener("click", () => this._closeSettings());
    this._settingsBackdrop.addEventListener("click", (e) => { if (e.target === this._settingsBackdrop) this._closeSettings(); });
    for (const key of ["setLatency", "setProtocol", "setQuality", "setCodec"]) {
      const box = this.shadowRoot.getElementById(key);
      if (!box) continue;
      box.addEventListener("click", (e) => {
        const btn = e.target.closest(".seg-btn");
        if (!btn) return;
        const map = { setLatency: "latency", setProtocol: "protocol", setQuality: "quality", setCodec: "codec" };
        this._changeSetting(map[key], btn.dataset.val);
      });
    }
    this._updateLayoutButtons();
    this._rendered = true;
  }

  _cameraOptions(channel) {
    const key = String(channel);
    const s = this._settings[key] || {};
    // channel здесь — cid (entry_id::channel)
    let quality = s.quality;
    if (quality !== "sub" && quality !== "main") quality = this._layout === 1 ? "main" : "sub";
    const codecs = (s.codecs && typeof s.codecs === "object") ? s.codecs : {};
    return {
      latency: ["auto", "sync", "realtime"].includes(s.latency) ? s.latency : "auto",
      protocol: ["auto", "hls", "webrtc"].includes(s.protocol) ? s.protocol : "auto",
      quality,
      codec: codecs[quality] === "H.265" ? "H.265" : "H.264",
    };
  }

  _savePrefs() {
    try {
      localStorage.setItem("hik_gateway_layout", String(this._layout));
      localStorage.setItem("hik_gateway_assignments", JSON.stringify(this._assignments));
      localStorage.setItem("hik_gateway_single", this._singleChannel || "");
      localStorage.setItem("hik_gateway_camera_settings", JSON.stringify(this._settings));
    } catch (e) { /* ignore */ }
  }

  async _signed(path) {
    try {
      const res = await this._hass.callWS({ type: "auth/sign_path", path, expires: 3600 });
      return (res && res.path) ? res.path : path;
    } catch (e) {
      return path;
    }
  }

  async _getJSON(path) {
    const sp = await this._signed(path);
    const r = await fetch(sp, { credentials: "same-origin" });
    const t = await r.text();
    if (!r.ok) throw new Error(t || ("HTTP " + r.status));
    return JSON.parse(t);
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

  _toggleSound(channel, cellIndex) {
    const key = String(channel);
    if (this._soundChannels.has(key)) {
      this._soundChannels.delete(key);
      this._stopSound(key, false);
      this._updateSoundButtons();
      return;
    }
    this._soundChannels.add(key);
    this._startSound(key, cellIndex).then(() => this._updateSoundButtons());
    this._updateSoundButtons();
  }

  _stopSound(channel, remove) {
    const key = String(channel);
    const item = this._audio.get(key);
    if (item) {
      try {
        item.audio.pause();
        item.audio.removeAttribute("src");
        item.audio.load();
      } catch (e) { /* ignore */ }
      this._audio.delete(key);
    }
    if (remove !== false) this._soundChannels.delete(key);
  }

  async _startSound(channel, cellIndex) {
    const key = String(channel);
    const g = this._group(key);
    if (!g) { this._soundChannels.delete(key); return; }
    this._stopSound(key, false);
    const cell = cellIndex != null ? this._cells.get(cellIndex) : null;
    const quality = (cell && cell.channel === key && cell.quality) || this._cellQualityForChannel(key);
    const path = `/api/hik_gateway/audio?entry_id=${encodeURIComponent(g.entry_id)}&channel=${encodeURIComponent(g.channel)}&stream=${quality === "main" ? "main" : "sub"}`;
    const signed = await this._signed(path);
    const audio = new Audio();
    audio.autoplay = true;
    audio.preload = "auto";
    this._audio.set(key, { audio, quality });
    audio.addEventListener("error", () => {
      if (!this._soundChannels.has(key)) return;
      setTimeout(() => { if (this._soundChannels.has(key)) this._restartSound(key); }, 4000);
    });
    audio.addEventListener("ended", () => {
      if (!this._soundChannels.has(key)) return;
      setTimeout(() => { if (this._soundChannels.has(key)) this._restartSound(key); }, 1500);
    });
    audio.src = signed;
    try {
      await audio.play();
    } catch (e) {
      this._showToast("Не удалось включить звук: " + ((e && e.message) || "нажмите ещё раз"), 4000);
      this._stopSound(key);
    }
  }

  _restartSound(channel) {
    const key = String(channel);
    if (!this._soundChannels.has(key)) return;
    const idx = this._findCellIndexByChannel(key);
    if (idx == null) { this._stopSound(key); this._updateSoundButtons(); return; }
    this._startSound(key, idx).then(() => this._updateSoundButtons());
  }

  _findCellIndexByChannel(channel) {
    const key = String(channel);
    for (const [i, c] of this._cells.entries()) if (c.channel === key) return i;
    return null;
  }

  _updateSoundButtons() {
    for (const cell of this._cells.values()) {
      if (!cell.el || !cell.channel) continue;
      const btn = cell.el.querySelector(".act-sound");
      if (!btn) continue;
      const on = this._soundChannels.has(String(cell.channel));
      btn.classList.toggle("active", on);
      btn.innerHTML = on ? ICON_VOLUME_ON : ICON_VOLUME_OFF;
      btn.title = on ? "Выключить звук камеры" : "Включить звук камеры (можно у нескольких)";
    }
  }

  _pruneSounds() {
    for (const key of Array.from(this._soundChannels)) {
      const used = Array.from(this._cells.values()).some((c) => c.channel === key);
      if (!used) this._stopSound(key);
    }
    this._updateSoundButtons();
  }

  async _openDvrSettings(entryId, name, host) {
    this._dvrEntryId = String(entryId);
    this._dvrTitle.textContent = `Настройки регистратора: ${name || entryId}`;
    this._dvrBody.innerHTML = `<div class="dvr-row"><span class="k">Загрузка данных регистратора…</span></div>`;
    this._dvrBackdrop.hidden = false;
    try {
      const data = await this._getJSON(`/api/hik_gateway/dvr_info?entry_id=${encodeURIComponent(entryId)}`);
      if (this._dvrEntryId !== String(entryId)) return;
      this._renderDvrInfo(data, host);
    } catch (e) {
      this._dvrBody.innerHTML = "";
      const row = document.createElement("div");
      row.className = "dvr-row";
      row.textContent = "Ошибка загрузки: " + ((e && e.message) || e);
      this._dvrBody.appendChild(row);
    }
  }

  _closeDvrSettings() {
    this._dvrEntryId = null;
    if (this._dvrBackdrop) this._dvrBackdrop.hidden = true;
  }

  _renderDvrInfo(data, host) {
    const body = this._dvrBody;
    body.innerHTML = "";
    const dev = data.device || {};
    const sec1 = document.createElement("div");
    sec1.className = "dvr-section";
    const t1 = document.createElement("div");
    t1.className = "dvr-title";
    t1.textContent = "Устройство";
    sec1.appendChild(t1);
    const addRow = (parent, k, v) => {
      const row = document.createElement("div");
      row.className = "dvr-row";
      const kk = document.createElement("span");
      kk.className = "k";
      kk.textContent = k;
      const vv = document.createElement("span");
      vv.className = "v";
      vv.textContent = v || "—";
      row.append(kk, vv);
      parent.appendChild(row);
    };
    addRow(sec1, "Модель", dev.model);
    addRow(sec1, "Имя", dev.deviceName);
    addRow(sec1, "Серийный номер", dev.serialNumber);
    addRow(sec1, "Прошивка", [dev.firmwareVersion, dev.firmwareReleasedDate].filter(Boolean).join(" · "));
    addRow(sec1, "MAC", dev.macAddress);
    addRow(sec1, "Адрес", host || dev.macAddress || "");
    body.appendChild(sec1);

    const sec2 = document.createElement("div");
    sec2.className = "dvr-section";
    const t2 = document.createElement("div");
    t2.className = "dvr-title";
    t2.textContent = "Параметры потоков каналов";
    sec2.appendChild(t2);
    for (const ch of data.channels || []) {
      const box = document.createElement("div");
      box.className = "dvr-ch";
      const head = document.createElement("div");
      head.className = "dvr-ch-head";
      const left = document.createElement("span");
      left.textContent = `#${ch.id} · ${ch.name || ("Канал " + ch.id)}`;
      const right = document.createElement("span");
      right.style.color = ch.online ? "#7ee29b" : "#f4a3a3";
      right.textContent = ch.online ? "в сети" : "не в сети";
      head.append(left, right);
      box.appendChild(head);
      const streams = ch.streams || {};
      for (const [key, label] of [["main", "Основной"], ["sub", "Суб"]]) {
        const info = streams[key];
        if (!info) continue;
        const line = document.createElement("div");
        line.className = "dvr-ch-stream";
        const l = document.createElement("span");
        l.textContent = label;
        const r = document.createElement("span");
        if (info.error) r.textContent = "ошибка: " + info.error;
        else {
          const bits = [];
          if (info.codec) bits.push(info.codec);
          if (info.width && info.height) bits.push(`${info.width}×${info.height}`);
          if (info.bitrate) bits.push(`${Math.round(info.bitrate / 1000)} кбит/с`);
          if (info.fps) bits.push(`${info.fps} fps`);
          r.textContent = bits.join(" · ") || "—";
        }
        line.append(l, r);
        box.appendChild(line);
      }
      sec2.appendChild(box);
    }
    if (!(data.channels || []).length) {
      const d = document.createElement("div");
      d.className = "dvr-row";
      d.textContent = "Каналы не найдены";
      sec2.appendChild(d);
    }
    body.appendChild(sec2);
  }

  _setTab(tab) {
    if (tab === this._tab) return;
    this._tab = tab;
    this._tabLive.classList.toggle("active", tab === "live");
    this._tabArchive.classList.toggle("active", tab === "archive");
    if (tab === "archive") {
      this._deactivateComposite();
      this._stage.hidden = true;
      this._archiveView.hidden = false;
      for (const s of this._sessions.values()) if (s.active) s.stop();
      this._initArchive();
    } else {
      this._archiveView.hidden = true;
      this._stage.hidden = false;
      this._stopArchiveVideo();
      this._startAllCells();
      this._updateStates();
    }
  }

  _populateArchiveChannels() {
    if (!this._archChannel) return;
    const prev = this._archChannel.value;
    this._archChannel.innerHTML = "";
    const byDev = new Map();
    for (const g of this._channelGroups) {
      const key = g.entry_id || "default";
      let arr = byDev.get(key);
      if (!arr) { arr = []; byDev.set(key, arr); }
      arr.push(g);
    }
    for (const arr of byDev.values()) {
      const og = document.createElement("optgroup");
      og.label = arr[0].device_name || "Регистратор";
      for (const g of arr) {
        const o = document.createElement("option");
        o.value = g.cid;
        o.textContent = `${g.name || ("Канал " + g.channel)} (#${g.channel})`;
        og.appendChild(o);
      }
      this._archChannel.appendChild(og);
    }
    if (prev && this._channelGroups.some((g) => g.cid === prev)) this._archChannel.value = prev;
    else if (this._channelGroups.length) this._archChannel.value = this._channelGroups[0].cid;
  }

  _archiveSelectChannel(cid) {
    this._populateArchiveChannels();
    if (this._archChannel) this._archChannel.value = String(cid);
    if (this._tab !== "archive") this._setTab("archive");
    else this._archiveSearch();
  }

  _initArchive() {
    this._populateArchiveChannels();
    if (this._archDate && !this._archDate.value) {
      const now = new Date();
      this._archDate.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    }
    this._archiveSearch();
  }

  _stopArchiveVideo() {
    if (!this._archVideo) return;
    try {
      this._archVideo.pause();
      this._archVideo.removeAttribute("src");
      this._archVideo.srcObject = null;
      this._archVideo.load();
    } catch (e) { /* ignore */ }
    if (this._archSpinner) this._archSpinner.hidden = true;
  }

  _archiveFmt(d) {
    try { return d.toLocaleTimeString("ru-RU"); } catch (e) { return ""; }
  }

  _archiveUpdatePlayhead(sec) {
    const s = Math.max(0, Math.min(86399, sec));
    if (this._archPlayhead) this._archPlayhead.style.left = `${(s / 86400) * 100}%`;
    if (this._archSelectedLabel) {
      const hh = String(Math.floor(s / 3600)).padStart(2, "0");
      const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
      const ss = String(s % 60).padStart(2, "0");
      this._archSelectedLabel.textContent = `${hh}:${mm}:${ss}`;
    }
  }

  _archiveFindSegment(sec) {
    const t = this._archive.midnight + sec * 1000;
    return (this._archive.matches || []).find((m) => {
      const s = new Date(m.start).getTime();
      const e = new Date(m.end).getTime();
      return s <= t && t < e;
    }) || null;
  }

  _archiveRenderSegments() {
    if (!this._archSegments) return;
    this._archSegments.innerHTML = "";
    const midnight = this._archive.midnight;
    for (const m of this._archive.matches || []) {
      const s = new Date(m.start).getTime();
      const e = new Date(m.end).getTime();
      const left = Math.max(0, Math.min(100, ((s - midnight) / 86400000) * 100));
      const right = Math.max(0, Math.min(100, ((e - midnight) / 86400000) * 100));
      if (right <= 0 || left >= 100) continue;
      const seg = document.createElement("div");
      seg.className = "arch-seg";
      seg.style.left = `${left}%`;
      seg.style.width = `${Math.max(0.25, right - left)}%`;
      seg.title = `${this._archiveFmt(new Date(s))} — ${this._archiveFmt(new Date(e))}`;
      seg.addEventListener("click", () => {
        const t0 = Math.max(s, midnight);
        const sec = Math.max(0, Math.min(86399, Math.floor((t0 - midnight) / 1000)));
        this._archSlider.value = String(sec);
        this._archiveUpdatePlayhead(sec);
        this._archivePlayAt(sec, false);
      });
      this._archSegments.appendChild(seg);
    }
  }

  async _archiveSearch() {
    const cid = this._archChannel ? this._archChannel.value : "";
    const g = this._group(cid);
    const date = this._archDate ? this._archDate.value : "";
    this._stopArchiveVideo();
    if (this._archSegments) this._archSegments.innerHTML = "";
    this._archive.matches = [];
    if (!g || !date) {
      if (this._archStatus) this._archStatus.textContent = "Нет камер или даты";
      return;
    }
    this._archive.cid = cid;
    this._archive.date = date;
    const [y, m, d] = date.split("-").map(Number);
    this._archive.midnight = new Date(y, m - 1, d).getTime();
    if (this._archStatus) this._archStatus.textContent = "Поиск записей…";
    if (this._archSearchBtn) this._archSearchBtn.disabled = true;
    try {
      const data = await this._getJSON(`/api/hik_gateway/recordings?entry_id=${encodeURIComponent(g.entry_id)}&channel=${encodeURIComponent(g.channel)}&date=${encodeURIComponent(date)}`);
      if (this._tab !== "archive" || this._archive.cid !== cid || this._archive.date !== date) return;
      const matches = data.matches || [];
      this._archive.matches = matches;
      if (this._archStatus) this._archStatus.textContent = matches.length ? `Найдено записей: ${matches.length}` : "Записей нет";
      this._archiveRenderSegments();
      if (!matches.length) {
        if (this._archInfo) this._archInfo.textContent = "За выбранную дату записей нет";
        return;
      }
      const now = new Date();
      let sec = null;
      if (now.getTime() >= this._archive.midnight && now.getTime() < this._archive.midnight + 86400000) {
        sec = Math.floor((now.getTime() - this._archive.midnight) / 1000);
      }
      if (sec == null || !this._archiveFindSegment(sec)) {
        const first = matches[0];
        sec = Math.max(0, Math.min(86399, Math.floor((new Date(first.start).getTime() - this._archive.midnight) / 1000)));
      }
      if (this._archSlider) this._archSlider.value = String(sec);
      this._archiveUpdatePlayhead(sec);
      await this._archivePlayAt(sec, false);
    } catch (e) {
      if (this._archStatus) this._archStatus.textContent = "Ошибка поиска: " + ((e && e.message) || e);
    } finally {
      if (this._archSearchBtn) this._archSearchBtn.disabled = false;
    }
  }

  async _archivePlayAt(sec, download) {
    const g = this._group(this._archive.cid);
    const matches = this._archive.matches || [];
    if (!g || !matches.length) {
      this._showToast("Записей нет — выберите дату и нажмите «Найти»", 3500);
      return;
    }
    let t = this._archive.midnight + sec * 1000;
    let m = this._archiveFindSegment(sec);
    if (!m) {
      m = matches.find((x) => new Date(x.start).getTime() > t) || matches[matches.length - 1];
      t = new Date(m.start).getTime();
      sec = Math.max(0, Math.min(86399, Math.floor((t - this._archive.midnight) / 1000)));
      if (this._archSlider) this._archSlider.value = String(sec);
      this._archiveUpdatePlayhead(sec);
    }
    const segStart = new Date(m.start).getTime();
    const segEnd = new Date(m.end).getTime();
    const offset = Math.max(0, Math.floor((t - segStart) / 1000));
    const durSel = parseInt((this._archDuration && this._archDuration.value) || "300", 10) || 300;
    const segLen = Math.floor((segEnd - segStart) / 1000);
    const duration = Math.max(1, Math.min(durSel, Math.max(1, segLen - offset), 1800));
    const params = new URLSearchParams({
      entry_id: g.entry_id,
      track: m.track || "",
      name: m.name || "",
      size: m.size || "",
      seg_start: m.start_hik || "",
      seg_end: m.end_hik || "",
      offset: String(offset),
      duration: String(duration),
    });
    if (download) params.set("download", "1");
    const path = "/api/hik_gateway/archive_stream?" + params.toString();
    const signed = await this._signed(path);
    if (download) {
      const a = document.createElement("a");
      a.href = signed;
      a.download = `clip_${g.channel}_${m.start_hik || "clip"}.mp4`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (this._archInfo) this._archInfo.textContent = "Скачивание фрагмента…";
      return;
    }
    if (this._archSpinner) this._archSpinner.hidden = false;
    const v = this._archVideo;
    if (!v) return;
    v.pause();
    v.removeAttribute("src");
    v.src = signed;
    v.load();
    try { const p = v.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ }
    if (this._archInfo) {
      const clipStart = new Date(segStart + offset * 1000);
      const clipEnd = new Date(segStart + (offset + duration) * 1000);
      this._archInfo.textContent = `Фрагмент ${this._archiveFmt(clipStart)} — ${this._archiveFmt(clipEnd)} · запись ${this._archiveFmt(new Date(segStart))}—${this._archiveFmt(new Date(segEnd))}`;
    }
  }

  _updateLayoutButtons() {
    if (!this._layoutBtns) return;
    for (const btn of this._layoutBtns) {
      btn.classList.toggle("active", parseInt(btn.dataset.layout, 10) === this._layout);
    }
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
      const entryId = String(a.entry_id || "default");
      const chNum = a.channel != null ? String(a.channel) : st.entity_id;
      const cid = `${entryId}::${chNum}`;
      let g = groups.get(cid);
      if (!g) {
        g = {
          cid, entryId, channel: chNum,
          entry_id: entryId,
          device_name: a.device_name || "Регистратор",
          dvr_host: a.dvr_host || "",
          name: a.channel_name || a.friendly_name || st.entity_id,
          model: a.model || "",
          states: {},
        };
        groups.set(cid, g);
      }
      const q = a.quality === "main" ? "main" : "sub";
      g.states[q] = st;
    }
    return Array.from(groups.values()).sort((x, y) =>
      String(x.device_name).localeCompare(String(y.device_name), "ru") ||
      (Number(x.channel) || 999) - (Number(y.channel) || 999));
  }

  _group(channel) {
    const s = String(channel);
    const direct = this._channelGroups.find((g) => g.cid === s);
    if (direct) return direct;
    if (!s.includes("::")) {
      const legacy = this._channelGroups.find((g) => g.channel === s);
      if (legacy) return legacy;
    }
    return null;
  }

  _resolveCid(value) {
    if (value == null || value === "") return null;
    const s = String(value);
    if (this._channelGroups.some((g) => g.cid === s)) return s;
    const legacy = this._channelGroups.find((g) => g.channel === s);
    return legacy ? legacy.cid : null;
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
    const key = String(g.cid);
    const s = this._settings[key] || {};
    let q = s.quality;
    if (q !== "sub" && q !== "main") q = this._layout === 1 ? "main" : "sub";
    if (g.states[q]) return q;
    if (g.states.sub) return "sub";
    if (g.states.main) return "main";
    return null;
  }

  _cellChannel(index) {
    if (this._layout === 1) return index === 0 ? this._resolveCid(this._singleChannel) : null;
    return this._resolveCid(this._assignments[index]);
  }

  _syncChannels() {
    if (!this._grid || !this._hass) return;
    const groups = this._readChannels();
    const key = groups.map((g) => `${g.cid}:${g.states.sub ? g.states.sub.entity_id : ""}:${g.states.main ? g.states.main.entity_id : ""}:${g.name}:${g.device_name}`).join("|");
    if (key === this._channelsKey) return;
    this._channelsKey = key;
    this._channelGroups = groups;
    this._rebuildSidebar();
    this._renderGrid();
    this._populateArchiveChannels();
    this._updateSubtitle();
  }

  _rebuildSidebar() {
    this._sideItems.clear();
    this._camList.innerHTML = "";
    const byDev = new Map();
    for (const g of this._channelGroups) {
      const key = g.entry_id || "default";
      let dev = byDev.get(key);
      if (!dev) {
        dev = { entryId: key, name: g.device_name || "Регистратор", host: g.dvr_host || "", channels: [] };
        byDev.set(key, dev);
      }
      dev.channels.push(g);
    }
    for (const dev of byDev.values()) {
      const devEl = document.createElement("div");
      devEl.className = "side-device";
      const arrow = document.createElement("span");
      arrow.className = "tree-arrow";
      arrow.textContent = "▾";
      const icoWrap = document.createElement("span");
      icoWrap.innerHTML = ICON_CAM;
      const icoSvg = icoWrap.querySelector("svg");
      const nameEl = document.createElement("span");
      nameEl.className = "device-name";
      nameEl.textContent = dev.name + (dev.host ? ` · ${dev.host}` : "");
      const gear = document.createElement("button");
      gear.className = "device-gear";
      gear.title = "Настройки регистратора";
      gear.innerHTML = ICON_GEAR;
      gear.addEventListener("click", (e) => { e.stopPropagation(); this._openDvrSettings(dev.entryId, dev.name, dev.host); });
      devEl.append(arrow, icoSvg || icoWrap, nameEl, gear);
      this._camList.appendChild(devEl);

      for (const g of dev.channels) {
        const item = document.createElement("div");
        item.className = "cam-item";
        item.dataset.channel = g.cid;
        item.dataset.name = `${dev.name} ${g.name || ""} ${g.channel}`.toLowerCase();
        const arrow2 = document.createElement("span");
        arrow2.className = "tree-arrow";
        arrow2.textContent = "▸";
        const icoWrap2 = document.createElement("span");
        icoWrap2.innerHTML = ICON_CAM;
        const icoSvg2 = icoWrap2.querySelector("svg");
        if (icoSvg2) icoSvg2.classList.add("cam-ico");
        const text = document.createElement("span");
        text.className = "cam-item-text";
        text.textContent = g.name || `Канал ${g.channel}`;
        const idEl = document.createElement("span");
        idEl.className = "cam-item-id";
        idEl.textContent = `#${g.channel}`;
        const dot = document.createElement("span");
        dot.className = "cam-dot";
        item.append(arrow2, icoSvg2 || icoWrap2, text, idEl, dot);
        item.addEventListener("click", () => {
          if (this._tab === "archive") this._archiveSelectChannel(g.cid);
          else this._assignFromSidebar(g.cid);
        });
        item.addEventListener("dblclick", (e) => {
          e.preventDefault();
          if (this._tab === "live") this._openSingle(g.cid);
        });
        this._camList.appendChild(item);
        this._sideItems.set(g.cid, { item, dot, channel: g.channel, entryId: g.entry_id, deviceName: dev.name });
      }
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

  _renderGrid() {
    if (!this._grid) return;
    const sounds = Array.from(this._soundChannels);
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
    this._pruneSounds();
    for (const key of sounds) {
      if (this._soundChannels.has(key)) this._restartSound(key);
    }
    this._updateSoundButtons();
    if (this._tab === "live") this._startAllCells();
    if (this._composite) {
      if (this._occupiedTiles().length < 2) this._deactivateComposite();
      else { this._setTilesPipDisabled(true); this._refreshCompositeLayout(this._composite); }
    }
  }

  _buildCellElement(index, channel) {
    const g = channel ? this._group(channel) : null;
    if (g) {
      const q = this._qualityFor(g);
      const st = q ? g.states[q] : null;
      if (st) {
        const tile = this._createTile(g, q, st, index);
        this._cells.set(index, { el: tile, channel: g.cid, entityId: st.entity_id, quality: q });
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
    if (this._composite) {
      video._compPipOrig = false;
      video.disablePictureInPicture = true;
    }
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
    metaEl.textContent = [model, `канал ${g.channel}`, quality === "main" ? "основной" : "суб"].filter(Boolean).join(" · ");
    const actions = document.createElement("div");
    actions.className = "tile-actions";
    const btnQuality = document.createElement("button");
    btnQuality.className = "quality-btn";
    btnQuality.dataset.q = quality;
    btnQuality.textContent = quality === "main" ? "Основной" : "Суб";
    btnQuality.title = "Переключить поток (суб/основной)";
    const btnSound = document.createElement("button");
    btnSound.className = "icon-btn act-sound" + (this._soundChannels.has(String(g.cid)) ? " active" : "");
    btnSound.title = "Звук камеры (можно включать у нескольких камер)";
    btnSound.innerHTML = this._soundChannels.has(String(g.cid)) ? ICON_VOLUME_ON : ICON_VOLUME_OFF;
    const btnSettings = document.createElement("button");
    btnSettings.className = "icon-btn act-settings";
    btnSettings.title = "Настройки камеры";
    btnSettings.innerHTML = ICON_GEAR;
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
    actions.append(btnQuality, btnSound, btnSettings, btnReload, btnFocus, btnRemove);
    bottom.append(metaEl, actions);
    wrap.append(video, spinner, errBox, top, bottom);
    tile.append(wrap);

    const stop = (e) => e.stopPropagation();
    btnQuality.addEventListener("click", (e) => { stop(e); this._toggleCellQuality(index); });
    btnSound.addEventListener("click", (e) => { stop(e); this._toggleSound(g.cid, index); });
    btnSettings.addEventListener("click", (e) => { stop(e); this._openSettings(g.cid, index); });
    btnReload.addEventListener("click", (e) => { stop(e); this._restartCell(index); });
    btnFocus.addEventListener("click", (e) => {
      stop(e);
      if (this._layout === 1) this._setLayout(this._prevLayout && this._prevLayout !== 1 ? this._prevLayout : 4);
      else this._openSingle(g.cid);
    });
    btnRemove.addEventListener("click", (e) => { stop(e); this._assignCell(index, null); });
    btnRetry.addEventListener("click", (e) => { stop(e); this._restartCell(index); });
    tile.addEventListener("pointerdown", () => { if (this._isTouch()) this._scheduleDeselect(); }, true);
    tile.addEventListener("click", (e) => { e.stopPropagation(); this._selectCell(index, false); });
    tile.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      if (this._layout !== 1) this._openSingle(g.cid);
    });
    // Автоматический PiP браузера (телефон, полноэкранный режим + выход из приложения):
    // оставляем играть только камеру в PiP-окне, остальные временно приостанавливаем.
    video.addEventListener("enterpictureinpicture", () => {
      this._pipVideo = video;
      for (const s of this._sessions.values()) {
        if (s.video && s.video !== video) {
          s._pipPaused = true;
          try { s.video.pause(); } catch (e) { /* ignore */ }
        }
      }
    });
    video.addEventListener("leavepictureinpicture", () => {
      if (this._pipVideo === video) this._pipVideo = null;
      for (const s of this._sessions.values()) {
        if (s._pipPaused) {
          s._pipPaused = false;
          if (!document.pictureInPictureElement) s.resumePlayback();
        }
      }
      this._afterViewportChange();
    });

    this._sessions.set(index, new StreamSession(this, entityId, tile, index, g.cid));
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
    if (!openPicker) this._scheduleDeselect();
    else if (this._selectTimer) { clearTimeout(this._selectTimer); this._selectTimer = null; }
    const cell = this._cells.get(index);
    if (openPicker && cell && !cell.channel) this._openPicker(index);
  }

  _scheduleDeselect() {
    if (this._selectTimer) { clearTimeout(this._selectTimer); this._selectTimer = null; }
    if (!this._isTouch()) return;
    this._selectTimer = setTimeout(() => {
      this._selectTimer = null;
      if (this._pickerCell != null || this._settingsChannel != null || this._dvrEntryId != null) return;
      this._clearSelection();
    }, 4000);
  }

  _clearSelection() {
    this._activeCell = null;
    for (const cell of this._cells.values()) cell.el.classList.remove("selected");
    this._updateSidebarHighlight();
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

  _replaceCell(index, channel) {
    const old = this._cells.get(index);
    if (!old) return;
    const oldSession = this._sessions.get(index);
    if (oldSession) oldSession.stop();
    this._sessions.delete(index);
    this._cells.delete(index);
    const ref = old.el.nextSibling;
    old.el.remove();
    const newEl = this._buildCellElement(index, channel || null);
    this._grid.insertBefore(newEl, ref);
    newEl.classList.toggle("selected", this._activeCell === index);
    if (channel && this._tab === "live") this._startCell(index);
  }

  _assignCell(index, channel) {
    if (index == null || index < 0 || index >= this._layout) return;
    const cid = channel ? this._resolveCid(channel) : null;
    if (this._layout === 1) this._singleChannel = cid;
    else this._assignments[index] = cid;
    this._savePrefs();
    this._replaceCell(index, cid);
    this._pruneSounds();
    if (channel) {
      const next = this._firstEmptyIndex();
      this._activeCell = next != null ? next : null;
      if (next != null) {
        for (const [i, cell] of this._cells.entries()) cell.el.classList.toggle("selected", i === next);
      }
    } else {
      this._activeCell = index;
      for (const [i, cell] of this._cells.entries()) cell.el.classList.toggle("selected", i === index);
    }
    this._updateSidebarHighlight();
    this._scheduleDeselect();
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
        meta.textContent = `${g.device_name || ""} #${g.channel}`.trim();
        const dot = document.createElement("span");
        dot.className = "cam-dot" + (this._isGroupOnline(g) ? " online" : " offline");
        btn.append(svg || ico, name, meta, dot);
        btn.addEventListener("click", () => { const idx = this._pickerCell; this._closePicker(); this._assignCell(idx, g.cid); });
        this._pickerList.appendChild(btn);
      }
    }
    this._pickerBackdrop.hidden = false;
  }

  _closePicker() {
    this._pickerCell = null;
    if (this._pickerBackdrop) this._pickerBackdrop.hidden = true;
    this._scheduleDeselect();
  }

  _cellQualityForChannel(channel) {
    const ch = String(channel);
    const cell = Array.from(this._cells.values()).find((c) => c.channel === ch && c.quality);
    if (cell) return cell.quality;
    const g = this._group(ch);
    return g ? this._qualityFor(g) : "sub";
  }

  _openSettings(channel, cellIndex) {
    const g = this._group(channel);
    if (!g) return;
    this._settingsChannel = String(channel);
    this._settingsCellIndex = cellIndex != null ? cellIndex : null;
    this._renderSettings();
    this._settingsBackdrop.hidden = false;
  }

  _renderSettings() {
    const ch = this._settingsChannel;
    if (ch == null) return;
    const g = this._group(ch);
    if (!g) { this._closeSettings(); return; }
    const cell = this._settingsCellIndex != null ? this._cells.get(this._settingsCellIndex) : null;
    const quality = (cell && cell.quality) || this._cellQualityForChannel(ch);
    const opts = this._cameraOptions(ch);
    const s = this._settings[ch] || {};
    const codecs = (s.codecs && typeof s.codecs === "object") ? s.codecs : {};
    const codec = codecs[quality] === "H.265" ? "H.265" : "H.264";
    this._settingsTitle.textContent = `Настройки: ${g.name || ("Канал " + g.channel)} (${g.device_name || "Регистратор"} · #${g.channel})`;
    const setActive = (id, val) => {
      const box = this.shadowRoot.getElementById(id);
      if (!box) return;
      for (const b of box.querySelectorAll(".seg-btn")) {
        b.classList.toggle("active", b.dataset.val === val);
      }
    };
    setActive("setLatency", opts.latency);
    setActive("setProtocol", opts.protocol);
    setActive("setQuality", quality);
    setActive("setCodec", codec);
    if (this._settingsNote) {
      const qLabel = quality === "main" ? "основной 2560×1440" : "суб 640×360";
      this._settingsNote.textContent =
        `Текущий поток: ${qLabel} · кодек ${codec}. ` +
        "Задержка: «Синхр.» — одинаковый буфер для камер, «Реальное» — минимальная задержка/гонка за эфиром, «Авто» — баланс. " +
        "Протокол: Авто (HLS, резерв WebRTC), HLS или WebRTC (с резервом HLS). " +
        "Смена кодека выполняется на регистраторе для выбранного потока; H.265 поддерживается не всеми браузерами.";
    }
  }

  _closeSettings() {
    this._settingsChannel = null;
    this._settingsCellIndex = null;
    if (this._settingsBackdrop) this._settingsBackdrop.hidden = true;
  }

  _changeSetting(key, val) {
    const ch = this._settingsChannel;
    if (ch == null) return;
    const g = this._group(ch);
    if (!g) return;
    this._settings[ch] = Object.assign({}, this._settings[ch] || {});
    if (key === "latency") {
      this._settings[ch].latency = ["auto", "sync", "realtime"].includes(val) ? val : "auto";
      this._savePrefs();
      this._renderSettings();
      this._restartChannel(ch);
    } else if (key === "protocol") {
      this._settings[ch].protocol = ["auto", "hls", "webrtc"].includes(val) ? val : "auto";
      this._savePrefs();
      this._renderSettings();
      this._restartChannel(ch);
    } else if (key === "quality") {
      if (val !== "sub" && val !== "main") return;
      if (!g.states[val]) { this._showToast("Поток " + val + " недоступен для этого канала"); return; }
      this._settings[ch].quality = val;
      this._savePrefs();
      this._applyChannelQuality(ch);
      this._renderSettings();
    } else if (key === "codec") {
      const codec = val === "H.265" ? "H.265" : "H.264";
      const cell = this._settingsCellIndex != null ? this._cells.get(this._settingsCellIndex) : null;
      const quality = (cell && cell.quality) || this._cellQualityForChannel(ch);
      const codecs = Object.assign({}, this._settings[ch].codecs || {});
      const prev = codecs[quality] === "H.265" ? "H.265" : "H.264";
      codecs[quality] = codec;
      this._settings[ch].codecs = codecs;
      this._savePrefs();
      this._renderSettings();
      if (prev === codec) return;
      this._showToast(`Меняю кодек ${quality === "main" ? "основного" : "суб"}-потока на ${codec}…`, 4000);
      const promise = this._hass.callService("hik_gateway", "set_stream_codec", {
        entry_id: g.entry_id, channel: Number(g.channel), stream: quality, codec,
      });
      Promise.resolve(promise).then(() => {
        this._showToast(`Кодек ${quality === "main" ? "основного" : "суб"}-потока изменён на ${codec}`);
        setTimeout(() => this._restartChannel(ch), 1500);
      }).catch((err) => {
        this._settings[ch].codecs[quality] = prev;
        this._savePrefs();
        this._renderSettings();
        this._showToast("Не удалось изменить кодек: " + ((err && err.message) || "ошибка"), 6000);
      });
    }
  }

  _restartChannel(channel) {
    const ch = String(channel);
    for (const [index, cell] of this._cells.entries()) {
      if (cell.channel === ch) this._restartCell(index);
    }
  }

  _applyChannelQuality(channel) {
    const ch = String(channel);
    const indices = Array.from(this._cells.entries()).filter(([, cell]) => cell.channel === ch).map(([i]) => i);
    for (const index of indices) this._replaceCell(index, ch);
    for (const [i, cell] of this._cells.entries()) cell.el.classList.toggle("selected", i === this._activeCell);
    if (this._soundChannels.has(ch)) this._restartSound(ch);
    this._pruneSounds();
    this._updateSoundButtons();
    this._updateSidebarHighlight();
  }

  _toggleCellQuality(index) {
    const cell = this._cells.get(index);
    if (!cell || !cell.channel) return;
    const g = this._group(cell.channel);
    if (!g) return;
    const newQ = cell.quality === "main" ? "sub" : "main";
    if (!g.states[newQ]) return;
    this._settings[cell.channel] = Object.assign({}, this._settings[cell.channel] || {}, { quality: newQ });
    this._savePrefs();
    this._applyChannelQuality(cell.channel);
    if (this._settingsChannel === String(cell.channel)) this._renderSettings();
  }

  _openSingle(channel) {
    const g = this._group(channel);
    if (!g) return;
    if (this._layout !== 1) this._prevLayout = this._layout;
    this._singleChannel = this._resolveCid(channel) || String(channel);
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
    if (this._statusInfo) {
      const devCount = new Set(this._channelGroups.map((g) => g.entry_id || "default")).size;
      this._statusInfo.textContent = devCount > 1
        ? `Hikvision · регистраторов: ${devCount} · камер: ${this._channelGroups.length}`
        : `Hikvision DS-N208P(C) · камер: ${this._channelGroups.length}`;
    }
  }

  _updateStates() {
    if (!this._rendered || !this._hass) return;
    const groups = this._readChannels();
    const key = groups.map((g) => `${g.cid}:${g.states.sub ? g.states.sub.entity_id : ""}:${g.states.main ? g.states.main.entity_id : ""}:${g.name}:${g.device_name}`).join("|");
    if (key !== this._channelsKey) {
      this._syncChannels();
      return;
    }
    let onlineGroups = 0;
    for (const g of groups) {
      const online = this._isGroupOnline(g);
      if (online) onlineGroups++;
      const side = this._sideItems.get(g.cid);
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
      } else if (this._tab === "live" && !s.active && !s.failed) {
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
