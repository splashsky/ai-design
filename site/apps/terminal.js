// Interactive Terminal Emulator Showcase App
// Uses only --ds-* and --ds-term-* tokens and .ds-* semantic classes

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function rgbToHex(val) {
  if (!val) return '';
  const trimmed = val.trim();
  if (trimmed.startsWith('#')) return trimmed.toUpperCase();
  const match = trimmed.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
  if (!match) return trimmed;
  const r = Number(match[1]).toString(16).padStart(2, '0');
  const g = Number(match[2]).toString(16).padStart(2, '0');
  const b = Number(match[3]).toString(16).padStart(2, '0');
  const hex = `#${r}${g}${b}`.toUpperCase();
  if (match[4] !== undefined && Number(match[4]) < 1) {
    return `${hex} (${Math.round(Number(match[4]) * 100)}%)`;
  }
  return hex;
}

function readToken(el, name) {
  const styles = getComputedStyle(el);
  return styles.getPropertyValue(name).trim();
}

function resolveColor(el, tokenName) {
  const probe = document.createElement('span');
  probe.style.position = 'absolute';
  probe.style.visibility = 'hidden';
  probe.style.color = `var(${tokenName})`;
  el.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  probe.remove();
  return rgbToHex(computed) || readToken(el, tokenName) || 'n/a';
}

function makeAsciiBanner(themeName) {
  const clean = (themeName || 'DS').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  const mono = (clean.slice(0, 2) || 'DS').padEnd(2, 'X');
  return [
    '  ┌──────────────┐',
    '  │ ▄▄▄▄▄▄▄▄▄▄▄▄ │',
    `  │ █  [ ${mono} ]  █ │`,
    '  │ █  DESIGN  █ │',
    '  │ █  STUDIO  █ │',
    '  │ ▀▀▀▀▀▀▀▀▀▀▀▀ │',
    '  └──────────────┘',
  ];
}

function longestCommonPrefix(list) {
  if (!list.length) return '';
  let prefix = list[0];
  for (let i = 1; i < list.length; i++) {
    while (!list[i].toLowerCase().startsWith(prefix.toLowerCase()) && prefix.length > 0) {
      prefix = prefix.slice(0, -1);
    }
  }
  return prefix;
}

const COMMANDS = [
  'help',
  'neofetch',
  'theme',
  'random',
  'search',
  'palette',
  'apps',
  'open',
  'era',
  'tree',
  'demo',
  'cat',
  'ls',
  'date',
  'whoami',
  'echo',
  'clear',
];

const SHOWCASE_APPS = [
  { id: 'website', label: 'Website', desc: 'Marketing landing page, pricing & hero' },
  { id: 'blog', label: 'Blog', desc: 'Long-form editorial article & typography' },
  { id: 'settings', label: 'Settings', desc: 'Desktop OS preferences & form controls' },
  { id: 'terminal', label: 'Terminal', desc: 'Interactive ANSI CLI & token inspector' },
  { id: 'dashboard', label: 'Dashboard', desc: 'SaaS ops workspace, issues & charts' },
  { id: 'chat', label: 'Chat', desc: 'Team messaging & AI assistant threads' },
  { id: 'music', label: 'Music', desc: 'Streaming player, queue & waveform' },
  { id: 'mail', label: 'Mail', desc: 'Inbox triage, threads & compose view' },
  { id: 'canvas', label: 'Canvas', desc: 'Spatial design board & layer inspector' },
  { id: 'spec', label: 'Spec', desc: 'Live token table & component specimen' },
];

const APP_IDS = SHOWCASE_APPS.map((a) => a.id);

const PALETTE_TOKENS = [
  '--ds-bg',
  '--ds-surface',
  '--ds-text',
  '--ds-accent',
  '--ds-accent-secondary',
  '--ds-success',
  '--ds-warning',
  '--ds-danger',
];

const ALL_INSPECT_TOKENS = [
  '--ds-bg',
  '--ds-bg-subtle',
  '--ds-surface',
  '--ds-text',
  '--ds-text-muted',
  '--ds-accent',
  '--ds-accent-secondary',
  '--ds-border',
  '--ds-success',
  '--ds-warning',
  '--ds-danger',
  '--ds-term-bg',
  '--ds-term-header',
  '--ds-term-text',
  '--ds-term-prompt',
  '--ds-term-accent',
  '--ds-term-string',
  '--ds-term-keyword',
  '--ds-term-error',
];

export default {
  id: 'terminal',
  label: 'Terminal',
  description: 'Interactive developer terminal emulator themed with live --ds-term-* tokens, tabs, command history, and autocomplete.',

  mount(container, ctx = {}) {
    const theme = ctx.theme || {};
    const slug = theme.slug || 'design-ai';
    const name = theme.name || slug;
    const category = theme.category || 'Design System';
    const catalog = Array.isArray(ctx.catalog) ? ctx.catalog : [];
    const cssText = typeof ctx.cssText === 'string' ? ctx.cssText : '';

    let activeTab = 'zsh';
    let fontSize = 13;
    let logFilter = 'all';
    let lastOutputText = '';
    const history = [];
    let historyIndex = -1;
    const timers = new Set();

    const prodLogs = [
      { ts: '09:41:02.114', level: 'info', msg: `booting design-ai edge worker v2.8.0 (theme=${slug})` },
      { ts: '09:41:02.389', level: 'ok', msg: `loaded design-md/${slug}/design.css (${Math.max(1.2, (cssText.length / 1024)).toFixed(1)} KB)` },
      { ts: '09:41:02.502', level: 'info', msg: `verified 42 --ds-* semantic custom properties on :root, .ds-stage` },
      { ts: '09:41:03.018', level: 'ok', msg: `WCAG AA contrast check passed for --ds-text on --ds-bg & --ds-surface` },
      { ts: '09:41:03.441', level: 'warn', msg: `font preload hint: falling back cleanly if custom webfont unavailable` },
      { ts: '09:41:04.009', level: 'ok', msg: `showcase stage ready — 10 interactive apps mounted in 38ms` },
      { ts: '09:42:11.770', level: 'info', msg: `GET /design-md/${slug}/design.css 200 OK (4ms, HIT)` },
      { ts: '09:43:05.128', level: 'err', msg: `retryable timeout on mirror-eu-west-2 — served from local edge cache` },
      { ts: '09:43:05.141', level: 'ok', msg: `failover resolved in 13ms (0 dropped requests)` },
    ];

    const stageHost = container.closest('.ds-stage') || container;

    container.innerHTML = `
      <style>
        .app-term-wrap {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
          min-height: 0;
          padding: var(--ds-stage-pad-y) var(--ds-stage-pad-x);
          gap: var(--ds-space-3);
          color: var(--ds-text);
          font-family: var(--ds-font-sans);
        }
        .app-term-shell {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
          background: var(--ds-term-bg);
          color: var(--ds-term-text);
          border: var(--ds-border-width, 1px) solid var(--ds-term-border);
          border-radius: var(--ds-radius-lg);
          box-shadow: var(--ds-shadow-lg);
          overflow: hidden;
          min-height: clamp(460px, 68vh, 620px);
          --app-term-size: var(--ds-text-sm);
        }
        .app-term-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2) var(--ds-space-3);
          flex-wrap: wrap;
          padding: var(--ds-space-2) var(--ds-space-3);
          background: var(--ds-term-header);
          border-bottom: 1px solid color-mix(in srgb, var(--ds-term-border) 55%, transparent);
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          min-width: 0;
        }
        .app-term-bar-left {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
          min-width: 0;
        }
        .app-term-dots {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding-right: var(--ds-space-1);
          flex-shrink: 0;
        }
        .app-term-dots .app-term-dot {
          width: 11px;
          height: 11px;
          border-radius: var(--ds-radius-pill);
          display: inline-block;
          flex-shrink: 0;
        }
        .app-term-dots .app-term-dot--close { background: var(--ds-term-error); }
        .app-term-dots .app-term-dot--min { background: var(--ds-term-string); }
        .app-term-dots .app-term-dot--max { background: var(--ds-term-prompt); }
        .app-term-tabs {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          flex-wrap: wrap;
          min-width: 0;
        }
        .app-term-tabs::-webkit-scrollbar {
          display: none;
        }
        .app-term-tab {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--ds-term-muted);
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          line-height: 1.3;
          padding: calc(5px * var(--ds-density, 1)) var(--ds-space-3);
          border-radius: var(--ds-radius-sm);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          white-space: nowrap;
          flex-shrink: 0;
          transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
        }
        .app-term-tab:hover {
          color: var(--ds-term-text);
          background: color-mix(in srgb, var(--ds-term-text) 8%, transparent);
        }
        .app-term-tab.is-active {
          color: var(--ds-term-cmd);
          background: var(--ds-term-bg);
          border-color: color-mix(in srgb, var(--ds-term-border) 55%, transparent);
        }
        .app-term-tab-dot {
          width: 6px;
          height: 6px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-term-muted);
          flex-shrink: 0;
        }
        .app-term-tab.is-active .app-term-tab-dot {
          background: var(--ds-term-prompt);
        }
        .app-term-bar-right {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          flex-shrink: 0;
        }
        .app-term-theme-badge {
          max-width: 150px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .app-term-copy-btn {
          appearance: none;
          border: 1px solid color-mix(in srgb, var(--ds-term-border) 55%, transparent);
          background: var(--ds-term-bg);
          color: var(--ds-term-text);
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          line-height: 1.3;
          padding: calc(5px * var(--ds-density, 1)) var(--ds-space-2);
          border-radius: var(--ds-radius-sm);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          white-space: nowrap;
          transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
        }
        .app-term-copy-btn:hover {
          border-color: var(--ds-term-accent);
          color: var(--ds-term-accent);
          background: color-mix(in srgb, var(--ds-term-accent) 14%, transparent);
        }
        .app-term-copy-btn.is-copied {
          border-color: var(--ds-term-prompt);
          color: var(--ds-term-prompt);
        }
        .app-term-size-ctrl {
          display: inline-flex;
          align-items: center;
          border: 1px solid color-mix(in srgb, var(--ds-term-border) 55%, transparent);
          border-radius: var(--ds-radius-sm);
          overflow: hidden;
          background: var(--ds-term-bg);
          flex-shrink: 0;
        }
        .app-term-size-btn {
          appearance: none;
          border: none;
          background: transparent;
          color: var(--ds-term-text);
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          font-weight: 600;
          padding: calc(4px * var(--ds-density, 1)) var(--ds-space-2);
          min-width: 26px;
          cursor: pointer;
        }
        .app-term-size-btn:hover {
          background: color-mix(in srgb, var(--ds-term-accent) 18%, transparent);
          color: var(--ds-term-accent);
        }
        .app-term-size-val {
          padding: 0 var(--ds-space-2);
          font-size: var(--ds-text-2xs);
          font-variant-numeric: tabular-nums;
          color: var(--ds-term-muted);
          border-left: 1px solid color-mix(in srgb, var(--ds-term-border) 55%, transparent);
          border-right: 1px solid color-mix(in srgb, var(--ds-term-border) 55%, transparent);
          white-space: nowrap;
        }
        .app-term-body {
          flex: 1;
          min-width: 0;
          padding: var(--ds-panel-pad) clamp(12px, 2cqi, var(--ds-space-5));
          font-family: var(--ds-font-mono);
          font-size: var(--app-term-size);
          line-height: 1.62;
          overflow-y: auto;
          overflow-x: hidden;
          scroll-behavior: smooth;
          max-height: 540px;
          min-height: 380px;
          background: var(--ds-term-bg);
          color: var(--ds-term-text);
        }
        .app-term-output {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          min-width: 0;
        }
        .app-term-block {
          white-space: pre-wrap;
          overflow-wrap: anywhere;
          word-break: break-word;
          min-width: 0;
          max-width: 100%;
        }
        .app-term-pre {
          margin: var(--ds-space-1) 0 0;
          padding: 0;
          font-family: var(--ds-font-mono);
          font-size: inherit;
          line-height: 1.55;
          white-space: pre;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          max-width: 100%;
        }
        .app-term-neofetch {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          gap: var(--ds-space-4);
          align-items: start;
          padding: var(--ds-space-1) 0 var(--ds-space-2);
          min-width: 0;
        }
        .app-term-ascii {
          margin: 0;
          color: var(--ds-term-accent);
          line-height: 1.3;
          font-family: var(--ds-font-mono);
          font-size: inherit;
          overflow-x: auto;
          max-width: 100%;
        }
        .app-term-meta {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
          overflow-wrap: anywhere;
        }
        .app-term-kv-k {
          color: var(--ds-term-keyword);
          font-weight: 600;
        }
        .app-term-kv-v {
          color: var(--ds-term-text);
        }
        .app-term-swatches {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          margin-top: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .app-term-swatch {
          width: 24px;
          height: 14px;
          border-radius: 3px;
          border: 1px solid color-mix(in srgb, var(--ds-term-border) 55%, transparent);
          display: inline-block;
          flex-shrink: 0;
        }
        .app-term-c-prompt { color: var(--ds-term-prompt); font-weight: 600; }
        .app-term-c-cmd { color: var(--ds-term-cmd); font-weight: 600; }
        .app-term-c-accent { color: var(--ds-term-accent); }
        .app-term-c-string { color: var(--ds-term-string); }
        .app-term-c-keyword { color: var(--ds-term-keyword); }
        .app-term-c-error { color: var(--ds-term-error); }
        .app-term-c-muted { color: var(--ds-term-muted); }

        .app-term-prompt-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--ds-space-1) var(--ds-space-2);
          margin-top: var(--ds-space-3);
          padding-top: var(--ds-space-2);
          border-top: 1px dashed color-mix(in srgb, var(--ds-term-border) 70%, transparent);
          min-width: 0;
        }
        .app-term-prompt-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
          white-space: nowrap;
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .app-term-input {
          flex: 1 1 160px;
          min-width: 120px;
          background: transparent !important;
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
          color: var(--ds-term-cmd);
          font-family: var(--ds-font-mono);
          font-size: inherit;
          line-height: 1.5;
          padding: 2px 0;
          caret-color: var(--ds-term-accent);
        }
        .app-term-input::placeholder {
          color: var(--ds-term-muted);
          opacity: 0.7;
        }
        .app-term-hint {
          margin-top: var(--ds-space-1);
          font-size: var(--ds-text-2xs);
          line-height: 1.45;
          color: var(--ds-term-muted);
        }
        .app-term-palette-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
          gap: var(--ds-space-2) var(--ds-space-3);
          margin-top: var(--ds-space-1);
        }
        .app-term-palette-item {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
          font-variant-numeric: tabular-nums;
          overflow-wrap: anywhere;
        }
        .app-term-apps-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: var(--ds-space-2) var(--ds-space-3);
          margin-top: var(--ds-space-2);
        }
        .app-term-apps-row {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
          overflow-wrap: anywhere;
        }
        .app-term-chip-link {
          appearance: none;
          background: color-mix(in srgb, var(--ds-term-accent) 14%, transparent);
          color: var(--ds-term-accent);
          border: 1px solid color-mix(in srgb, var(--ds-term-accent) 35%, transparent);
          border-radius: var(--ds-radius-sm);
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          padding: 3px var(--ds-space-2);
          cursor: pointer;
          margin: 2px 4px 2px 0;
          flex-shrink: 0;
          transition: background 120ms ease, color 120ms ease;
        }
        .app-term-chip-link:hover {
          background: var(--ds-term-accent);
          color: var(--ds-term-bg);
        }
        .app-term-logs-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          margin-bottom: var(--ds-space-3);
          padding-bottom: var(--ds-space-2);
          border-bottom: 1px solid color-mix(in srgb, var(--ds-term-border) 55%, transparent);
        }
        .app-term-log-filters {
          display: inline-flex;
          gap: var(--ds-space-1);
          flex-wrap: wrap;
        }
        .app-term-log-line {
          display: grid;
          grid-template-columns: 98px 52px minmax(0, 1fr);
          gap: var(--ds-space-2);
          padding: var(--ds-space-1) 0;
          border-bottom: 1px solid color-mix(in srgb, var(--ds-term-border) 35%, transparent);
          align-items: baseline;
        }
        .app-term-log-ts {
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }
        .app-term-log-lvl {
          font-variant-numeric: tabular-nums;
          font-weight: 600;
          white-space: nowrap;
        }
        .app-term-log-msg {
          min-width: 0;
          overflow-wrap: anywhere;
        }
        .app-term-tokens-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: var(--ds-space-2);
        }
        .app-term-token-card {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          padding: var(--ds-space-2) var(--ds-space-3);
          border-radius: var(--ds-radius-sm);
          border: 1px solid color-mix(in srgb, var(--ds-term-border) 55%, transparent);
          background: var(--ds-term-header);
          min-width: 0;
        }
        .app-term-token-swatch {
          width: 24px;
          height: 24px;
          border-radius: var(--ds-radius-sm);
          border: 1px solid color-mix(in srgb, var(--ds-term-border) 55%, transparent);
          flex-shrink: 0;
        }
        .app-term-token-info {
          min-width: 0;
          overflow-wrap: anywhere;
        }
        .app-term-token-name {
          font-size: var(--ds-text-xs);
        }
        .app-term-token-val {
          font-size: var(--ds-text-2xs);
          font-variant-numeric: tabular-nums;
        }
        .app-term-status {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2) var(--ds-space-3);
          flex-wrap: wrap;
          padding: var(--ds-space-2) var(--ds-space-3);
          background: var(--ds-term-header);
          border-top: 1px solid color-mix(in srgb, var(--ds-term-border) 55%, transparent);
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-2xs);
          font-variant-numeric: tabular-nums;
          color: var(--ds-term-muted);
          min-width: 0;
        }
        .app-term-status-left,
        .app-term-status-right {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          min-width: 0;
        }
        .app-term-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 2px var(--ds-space-2);
          border-radius: var(--ds-radius-sm);
          background: var(--ds-term-bg);
          border: 1px solid color-mix(in srgb, var(--ds-term-border) 55%, transparent);
          color: var(--ds-term-text);
          white-space: nowrap;
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .app-term-quick-cmd {
          appearance: none;
          border: 1px solid color-mix(in srgb, var(--ds-term-border) 55%, transparent);
          background: var(--ds-term-bg);
          color: var(--ds-term-accent);
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-2xs);
          line-height: 1.25;
          padding: calc(4px * var(--ds-density, 1)) var(--ds-space-2);
          border-radius: var(--ds-radius-pill);
          cursor: pointer;
          white-space: nowrap;
          transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
        }
        .app-term-quick-cmd:hover {
          border-color: var(--ds-term-accent);
          background: color-mix(in srgb, var(--ds-term-accent) 18%, transparent);
          color: var(--ds-term-cmd);
        }

        /* Container-responsive tiers (Desktop -> Narrow Desktop -> Tablet -> Mobile) */
        @container ds-stage (max-width: 1020px) {
          .app-term-tokens-grid {
            grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
          }
          .app-term-apps-list {
            grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          }
        }

        @container ds-stage (max-width: 840px) {
          .app-term-shell {
            min-height: 480px;
          }
          .app-term-bar-left {
            flex: 1 1 auto;
            gap: var(--ds-space-2);
          }
          .app-term-tabs {
            flex-wrap: nowrap;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            max-width: 100%;
          }
          .app-term-body {
            min-height: 360px;
            max-height: 520px;
            padding: var(--ds-space-3) var(--ds-space-4);
          }
          .app-term-neofetch {
            gap: var(--ds-space-3);
          }
          .app-term-palette-list {
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          }
          .app-term-apps-list {
            grid-template-columns: 1fr;
          }
          .app-term-tokens-grid {
            grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
          }
        }

        @container ds-stage (max-width: 560px) {
          .app-term-shell {
            min-height: 440px;
            border-radius: var(--ds-radius-md);
            --app-term-size: clamp(11.5px, 3cqi, 12.5px);
          }
          .app-term-bar {
            flex-direction: column;
            align-items: stretch;
            gap: var(--ds-space-2);
            padding: var(--ds-space-2) var(--ds-space-3);
          }
          .app-term-bar-left {
            width: 100%;
            flex-wrap: nowrap;
            gap: var(--ds-space-2);
          }
          .app-term-tabs {
            flex: 1;
            flex-wrap: nowrap;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .app-term-tab {
            padding: 6px 10px;
            min-height: 32px;
          }
          .app-term-bar-right {
            width: 100%;
            justify-content: space-between;
            gap: var(--ds-space-2);
          }
          .app-term-theme-badge {
            display: none;
          }
          .app-term-copy-btn {
            min-height: 32px;
            padding: 5px 10px;
          }
          .app-term-size-btn {
            min-height: 30px;
            min-width: 30px;
          }
          .app-term-body {
            padding: var(--ds-space-3);
            min-height: 300px;
            max-height: 460px;
          }
          .app-term-neofetch {
            grid-template-columns: 1fr;
            gap: var(--ds-space-2);
          }
          .app-term-input {
            min-width: 100%;
            padding: 4px 0;
          }
          .app-term-log-line {
            grid-template-columns: auto auto;
            gap: 2px var(--ds-space-2);
            justify-content: start;
          }
          .app-term-log-msg {
            grid-column: 1 / -1;
          }
          .app-term-palette-list,
          .app-term-tokens-grid {
            grid-template-columns: 1fr;
          }
          .app-term-chip-link {
            min-height: 28px;
            padding: 4px 10px;
          }
          .app-term-status {
            flex-direction: column;
            align-items: stretch;
            gap: var(--ds-space-2);
            padding: var(--ds-space-2) var(--ds-space-3);
          }
          .app-term-status-secondary {
            display: none;
          }
          .app-term-status-right {
            gap: 6px;
          }
          .app-term-quick-cmd {
            min-height: 30px;
            padding: 5px 10px;
          }
        }
      </style>

      <div class="app-term-wrap">
        <div class="ds-terminal app-term-shell" data-term-shell>
          <div class="ds-terminal-bar app-term-bar">
            <div class="app-term-bar-left">
              <div class="ds-terminal-dots app-term-dots" aria-hidden="true">
                <span class="app-term-dot app-term-dot--close"></span>
                <span class="app-term-dot app-term-dot--min"></span>
                <span class="app-term-dot app-term-dot--max"></span>
              </div>
              <div class="app-term-tabs" role="tablist">
                <button type="button" class="app-term-tab is-active" data-tab="zsh" role="tab" aria-selected="true">
                  <span class="app-term-tab-dot"></span>zsh — design-ai
                </button>
                <button type="button" class="app-term-tab" data-tab="logs" role="tab" aria-selected="false">
                  <span class="app-term-tab-dot"></span>logs — prod
                </button>
                <button type="button" class="app-term-tab" data-tab="tokens" role="tab" aria-selected="false">
                  <span class="app-term-tab-dot"></span>tokens — css
                </button>
              </div>
            </div>
            <div class="app-term-bar-right">
              <button type="button" class="app-term-copy-btn" data-copy-output title="Copy last command output">
                ⧉ Copy Last Output
              </button>
              <span class="ds-badge ds-badge-accent app-term-theme-badge">${esc(name)}</span>
              <div class="app-term-size-ctrl" aria-label="Terminal font size">
                <button type="button" class="app-term-size-btn" data-font-dec title="Decrease font size">−</button>
                <span class="app-term-size-val" data-font-val>13px</span>
                <button type="button" class="app-term-size-btn" data-font-inc title="Increase font size">+</button>
              </div>
            </div>
          </div>

          <div class="ds-terminal-body app-term-body" data-term-body>
            <div data-pane="zsh">
              <div class="app-term-output" data-output></div>
              <div class="app-term-prompt-row">
                <span class="app-term-prompt-label">
                  <span class="app-term-c-prompt">sky@design-ai</span>
                  <span class="app-term-c-accent">~/design-md/${esc(slug)}</span>
                  <span class="app-term-c-keyword">❯</span>
                </span>
                <input
                  type="text"
                  class="ds-terminal-input app-term-input"
                  data-cmd-input
                  autocomplete="off"
                  autocorrect="off"
                  autocapitalize="off"
                  spellcheck="false"
                  placeholder="Type a command (try: help, apps, demo, tree, era 2010)..."
                  aria-label="Terminal command input"
                />
              </div>
              <div class="app-term-hint" data-hint>Tip: Use ↑/↓ for history, Tab to autocomplete commands/themes/apps, or click any quick-run chip below.</div>
            </div>

            <div data-pane="logs" hidden></div>
            <div data-pane="tokens" hidden></div>
          </div>

          <div class="ds-terminal-status app-term-status">
            <div class="app-term-status-left">
              <span class="app-term-status-pill"><span class="app-term-c-prompt">⎇</span> main</span>
              <span class="app-term-status-pill"><span class="app-term-c-accent">theme:</span> ${esc(slug)}</span>
              <span class="app-term-status-secondary">UTF-8</span>
              <span class="app-term-status-secondary">LF</span>
            </div>
            <div class="app-term-status-right">
              <span class="app-term-c-muted app-term-status-secondary">Quick run:</span>
              <button type="button" class="app-term-quick-cmd" data-quick="apps">apps</button>
              <button type="button" class="app-term-quick-cmd" data-quick="demo">demo</button>
              <button type="button" class="app-term-quick-cmd" data-quick="tree">tree</button>
              <button type="button" class="app-term-quick-cmd" data-quick="palette">palette</button>
              <button type="button" class="app-term-quick-cmd" data-quick="random">random</button>
              <button type="button" class="app-term-quick-cmd" data-quick="help">help</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const shellEl = container.querySelector('[data-term-shell]');
    const bodyEl = container.querySelector('[data-term-body]');
    const outputEl = container.querySelector('[data-output]');
    const inputEl = container.querySelector('[data-cmd-input]');
    const hintEl = container.querySelector('[data-hint]');
    const fontValEl = container.querySelector('[data-font-val]');
    const copyBtnEl = container.querySelector('[data-copy-output]');
    const paneZsh = container.querySelector('[data-pane="zsh"]');
    const paneLogs = container.querySelector('[data-pane="logs"]');
    const paneTokens = container.querySelector('[data-pane="tokens"]');

    function scheduleTimer(fn, delay) {
      const id = setTimeout(() => {
        timers.delete(id);
        fn();
      }, delay);
      timers.add(id);
      return id;
    }

    function scrollToBottom(instant = false) {
      if (typeof bodyEl.scrollTo === 'function') {
        bodyEl.scrollTo({ top: bodyEl.scrollHeight, behavior: instant ? 'auto' : 'smooth' });
      } else {
        bodyEl.scrollTop = bodyEl.scrollHeight;
      }
    }

    function appendHtml(html, { isCommandEcho = false } = {}) {
      const div = document.createElement('div');
      div.className = 'app-term-block';
      div.innerHTML = html;
      outputEl.appendChild(div);
      if (!isCommandEcho) {
        lastOutputText = (div.innerText || div.textContent || '').trim();
      }
      scrollToBottom();
      return div;
    }

    function appendEchoedCommand(cmd) {
      appendHtml(
        `<span class="app-term-c-prompt">sky@design-ai</span> ` +
        `<span class="app-term-c-accent">~/design-md/${esc(slug)}</span> ` +
        `<span class="app-term-c-keyword">❯</span> ` +
        `<span class="app-term-c-cmd">${esc(cmd)}</span>`,
        { isCommandEcho: true }
      );
    }

    function getCurrentEra() {
      const stage = document.getElementById('ds-stage') || stageHost;
      return stage?.getAttribute('data-era') === '2010' ? '2010' : 'modern';
    }

    function applyEra(targetEra) {
      const current = getCurrentEra();
      const desired = targetEra === 'toggle' ? (current === '2010' ? 'modern' : '2010') : targetEra;
      if (desired !== current) {
        const eraBtn = document.getElementById('btn-toggle-era');
        if (eraBtn) {
          eraBtn.click();
        } else {
          const stage = document.getElementById('ds-stage') || stageHost;
          if (stage) stage.setAttribute('data-era', desired);
        }
      }
      return getCurrentEra();
    }

    function renderNeofetchHtml() {
      const modeVal = theme.mode || readToken(stageHost, '--ds-mode') || 'light';
      const densityVal = theme.density || readToken(stageHost, '--ds-density') || '1';
      const eraVal = getCurrentEra();
      const primaryFont = (theme.font || theme.primaryFont || readToken(stageHost, '--ds-font-sans') || 'system-ui')
        .split(',')[0]
        .replace(/['"]/g, '')
        .trim();
      const accentHex = resolveColor(stageHost, '--ds-accent');
      const ascii = makeAsciiBanner(name).join('\n');
      const swatches = PALETTE_TOKENS.map(
        (tok) => `<span class="app-term-swatch" style="background: var(${tok});" title="${tok}"></span>`
      ).join('');

      return `
        <div class="app-term-neofetch">
          <pre class="app-term-ascii">${esc(ascii)}</pre>
          <div class="app-term-meta">
            <div><span class="app-term-c-prompt">design-ai</span><span class="app-term-c-muted">@</span><span class="app-term-c-accent">${esc(slug)}</span></div>
            <div class="app-term-c-muted">──────────────────────────────</div>
            <div><span class="app-term-kv-k">Theme:</span>    <span class="app-term-kv-v">${esc(name)}</span></div>
            <div><span class="app-term-kv-k">Category:</span> <span class="app-term-kv-v">${esc(category)}</span></div>
            <div><span class="app-term-kv-k">Mode:</span>     <span class="app-term-c-string">${esc(modeVal)}</span> <span class="app-term-c-muted">•</span> <span class="app-term-kv-k">Era:</span> <span class="app-term-kv-v">${esc(eraVal)}</span> <span class="app-term-c-muted">•</span> <span class="app-term-kv-k">Density:</span> <span class="app-term-kv-v">${esc(densityVal)}</span></div>
            <div><span class="app-term-kv-k">Font:</span>     <span class="app-term-kv-v">${esc(primaryFont)}</span></div>
            <div><span class="app-term-kv-k">Accent:</span>   <span class="app-term-c-accent">${esc(accentHex)}</span></div>
            <div><span class="app-term-kv-k">Catalog:</span>  <span class="app-term-kv-v">${catalog.length || 300} design systems • ${SHOWCASE_APPS.length} showcase apps</span></div>
            <div class="app-term-swatches" aria-label="Active theme palette">${swatches}</div>
          </div>
        </div>
      `;
    }

    function renderInitialSession() {
      outputEl.innerHTML = '';
      appendEchoedCommand('neofetch');
      appendHtml(renderNeofetchHtml());

      appendEchoedCommand('git status -sb');
      appendHtml(
        `<span class="app-term-c-prompt">## main...origin/main</span>\n` +
        ` <span class="app-term-c-string">M</span> design-md/${esc(slug)}/design.css\n` +
        ` <span class="app-term-c-accent">A</span> design-md/${esc(slug)}/DESIGN.md\n` +
        `<span class="app-term-c-muted">working tree clean on active showcase stage</span>`
      );

      appendEchoedCommand('bun run build');
      appendHtml(
        `<span class="app-term-c-muted">[09:41:02]</span> <span class="app-term-c-keyword">build</span> compiling theme tokens for <span class="app-term-c-string">${esc(name)}</span>...\n` +
        `<span class="app-term-c-muted">[09:41:02]</span> <span class="app-term-c-prompt">✓</span> design-md/${esc(slug)}/design.css  <span class="app-term-c-muted">${Math.max(1.4, cssText.length / 1024).toFixed(1)} kB</span>\n` +
        `<span class="app-term-c-muted">[09:41:03]</span> <span class="app-term-c-prompt">✓</span> ${SHOWCASE_APPS.length} showcase apps ready in <span class="app-term-c-accent">42ms</span>  <span class="app-term-c-string">(0 warnings)</span>`
      );
      scrollToBottom(true);
    }

    function runCommand(raw) {
      const cmdLine = raw.trim();
      if (!cmdLine) return;

      history.push(cmdLine);
      historyIndex = history.length;

      if (activeTab !== 'zsh') {
        switchTab('zsh');
      }

      appendEchoedCommand(cmdLine);

      const parts = cmdLine.split(/\s+/);
      const cmd = parts[0].toLowerCase();
      const args = parts.slice(1);
      const argStr = args.join(' ');

      switch (cmd) {
        case 'help': {
          appendHtml(
            `<span class="app-term-c-accent">Available commands:</span>\n` +
            `  <span class="app-term-c-prompt">neofetch</span>          Show active theme system info &amp; palette bar\n` +
            `  <span class="app-term-c-prompt">theme [slug]</span>      Show active theme or switch immediately (e.g. <span class="app-term-c-string">theme stripe</span>)\n` +
            `  <span class="app-term-c-prompt">random</span>            Switch to a random company design system\n` +
            `  <span class="app-term-c-prompt">search &lt;query&gt;</span>    Search all ${catalog.length || 300} themes by name, slug, or category\n` +
            `  <span class="app-term-c-prompt">apps</span>              List all ${SHOWCASE_APPS.length} showcase apps (clickable to launch)\n` +
            `  <span class="app-term-c-prompt">open &lt;app&gt;</span>        Switch app (${APP_IDS.join(', ')})\n` +
            `  <span class="app-term-c-prompt">era [2010|modern]</span> Toggle or inspect 2008–12 tactile texture layer\n` +
            `  <span class="app-term-c-prompt">tree</span>              Print colored directory tree of active theme &amp; apps\n` +
            `  <span class="app-term-c-prompt">demo</span>              Run animated multi-step build &amp; edge deploy stream\n` +
            `  <span class="app-term-c-prompt">palette</span>           Print computed --ds-* hex tokens with color swatches\n` +
            `  <span class="app-term-c-prompt">cat design.css</span>    Inspect the first 45 lines of active design.css\n` +
            `  <span class="app-term-c-prompt">ls</span>                List files in design-md/${esc(slug)}/ and site/apps/\n` +
            `  <span class="app-term-c-prompt">date</span> | <span class="app-term-c-prompt">whoami</span> | <span class="app-term-c-prompt">echo &lt;text&gt;</span> | <span class="app-term-c-prompt">clear</span>`
          );
          break;
        }

        case 'neofetch': {
          appendHtml(renderNeofetchHtml());
          break;
        }

        case 'apps': {
          const rows = SHOWCASE_APPS.map((app) => (
            `<div class="app-term-apps-row">` +
            `<button type="button" class="app-term-chip-link" data-open-app="${esc(app.id)}">${esc(app.id)}</button>` +
            `<span class="app-term-c-muted">${esc(app.desc)}</span>` +
            `</div>`
          )).join('');
          appendHtml(
            `<span class="app-term-c-accent">Showcase Apps (${SHOWCASE_APPS.length})</span> ` +
            `<span class="app-term-c-muted">— click any app or run</span> <span class="app-term-c-cmd">open &lt;app&gt;</span>:` +
            `<div class="app-term-apps-list">${rows}</div>`
          );
          break;
        }

        case 'era': {
          const current = getCurrentEra();
          const target = (args[0] || '').toLowerCase();
          if (!target) {
            const label = current === '2010' ? '2010 (2008–12 tactile texture layer ON)' : 'modern (clean layered surfaces)';
            appendHtml(
              `<span class="app-term-c-keyword">Active era:</span> <span class="app-term-c-accent">${esc(label)}</span>\n` +
              `<span class="app-term-c-muted">Run</span> <span class="app-term-c-cmd">era 2010</span> <span class="app-term-c-muted">or</span> <span class="app-term-c-cmd">era modern</span> <span class="app-term-c-muted">to switch.</span>`
            );
            break;
          }
          if (target !== '2010' && target !== 'modern' && target !== 'toggle') {
            appendHtml(
              `<span class="app-term-c-error">usage:</span> era [2010|modern]\n` +
              `<span class="app-term-c-muted">Example:</span> <span class="app-term-c-cmd">era 2010</span> <span class="app-term-c-muted">or</span> <span class="app-term-c-cmd">era modern</span>`
            );
            break;
          }
          const next = applyEra(target);
          appendHtml(
            `<span class="app-term-c-prompt">✓</span> Stage era set to ` +
            `<span class="app-term-c-accent">${esc(next)}</span> ` +
            `<span class="app-term-c-muted">(${next === '2010' ? '2008–12 glossy &amp; bevel texture overlay active' : 'modern design tokens active'})</span>`
          );
          break;
        }

        case 'tree': {
          const cssKb = Math.max(1.4, cssText.length / 1024).toFixed(1);
          const appTree = SHOWCASE_APPS.map((app, idx) => {
            const branch = idx === SHOWCASE_APPS.length - 1 ? '└──' : '├──';
            const fileCls = app.id === 'terminal' ? 'app-term-c-keyword' : 'app-term-c-text';
            const note = app.id === 'terminal' ? ' <span class="app-term-c-prompt">← active</span>' : '';
            return `    <span class="app-term-c-muted">${branch}</span> <span class="${fileCls}">${esc(app.id)}.js</span>${note}`;
          }).join('\n');

          appendHtml(
            `<span class="app-term-c-accent">.</span>\n` +
            `<span class="app-term-c-muted">├──</span> <span class="app-term-c-accent">design-md/${esc(slug)}/</span>\n` +
            `<span class="app-term-c-muted">│   ├──</span> <span class="app-term-c-string">DESIGN.md</span> <span class="app-term-c-muted">(9-section design spec)</span>\n` +
            `<span class="app-term-c-muted">│   └──</span> <span class="app-term-c-prompt">design.css</span> <span class="app-term-c-muted">(${cssKb} kB)</span>\n` +
            `<span class="app-term-c-muted">└──</span> <span class="app-term-c-accent">site/apps/</span> <span class="app-term-c-muted">(${SHOWCASE_APPS.length} interactive apps)</span>\n` +
            appTree
          );
          break;
        }

        case 'demo': {
          const streamBlock = appendHtml(
            `<span class="app-term-c-keyword">▶ pipeline</span> <span class="app-term-c-cmd">design-ai deploy --theme ${esc(slug)} --apps all</span>`
          );
          const lines = [
            {
              delay: 220,
              html: `<span class="app-term-c-muted">[1/4]</span> <span class="app-term-c-accent">tokens</span>   parsing <span class="app-term-c-string">design-md/${esc(slug)}/design.css</span> → 42 semantic tokens verified`,
            },
            {
              delay: 460,
              html: `<span class="app-term-c-muted">[2/4]</span> <span class="app-term-c-keyword">contrast</span> WCAG AA audit <span class="app-term-c-prompt">PASS</span>  <span class="app-term-c-string">[██████████████░░░░░░] 70%</span>`,
            },
            {
              delay: 700,
              html: `<span class="app-term-c-muted">[3/4]</span> <span class="app-term-c-accent">bundle</span>   hydrated <span class="app-term-c-cmd">${SHOWCASE_APPS.length} showcase apps</span> in <span class="app-term-c-string">34ms</span> (gzip 14.8 kB)`,
            },
            {
              delay: 920,
              html: `<span class="app-term-c-muted">[4/4]</span> <span class="app-term-c-prompt">✓ live</span>   deployed <span class="app-term-c-accent">${esc(name)}</span> to 38 edge PoPs <span class="app-term-c-prompt">[████████████████████] 100%</span>`,
            },
          ];

          lines.forEach((step) => {
            scheduleTimer(() => {
              const row = document.createElement('div');
              row.innerHTML = step.html;
              streamBlock.appendChild(row);
              lastOutputText = (streamBlock.innerText || streamBlock.textContent || '').trim();
              scrollToBottom();
            }, step.delay);
          });
          break;
        }

        case 'palette': {
          const items = PALETTE_TOKENS.concat([
            '--ds-border',
            '--ds-term-bg',
            '--ds-term-prompt',
            '--ds-term-accent',
            '--ds-term-string',
            '--ds-term-keyword',
          ]).map((tok) => {
            const hex = resolveColor(stageHost, tok);
            return (
              `<div class="app-term-palette-item">` +
              `<span class="app-term-swatch" style="background: var(${tok});"></span>` +
              `<span class="app-term-c-keyword">${esc(tok)}</span>` +
              `<span class="app-term-c-string">${esc(hex)}</span>` +
              `</div>`
            );
          }).join('');
          appendHtml(
            `<span class="app-term-c-accent">Computed palette for ${esc(name)}:</span>` +
            `<div class="app-term-palette-list">${items}</div>`
          );
          break;
        }

        case 'theme': {
          if (!argStr) {
            appendHtml(
              `<span class="app-term-c-keyword">Active theme:</span> <span class="app-term-c-accent">${esc(name)}</span> (<span class="app-term-c-string">${esc(slug)}</span>)\n` +
              `<span class="app-term-c-muted">Run</span> <span class="app-term-c-cmd">theme &lt;slug&gt;</span> <span class="app-term-c-muted">or</span> <span class="app-term-c-cmd">search &lt;query&gt;</span> <span class="app-term-c-muted">to switch.</span>`
            );
            break;
          }
          const q = argStr.toLowerCase();
          const exact = catalog.find((t) => (t.slug || '').toLowerCase() === q);
          const fuzzy = exact || catalog.find(
            (t) =>
              (t.slug || '').toLowerCase().includes(q) ||
              (t.name || '').toLowerCase().includes(q)
          );
          if (fuzzy) {
            appendHtml(
              `<span class="app-term-c-prompt">✓</span> Switching theme to <span class="app-term-c-accent">${esc(fuzzy.name || fuzzy.slug)}</span> (<span class="app-term-c-string">${esc(fuzzy.slug)}</span>)...`
            );
            if (typeof ctx.switchTheme === 'function') {
              ctx.switchTheme(fuzzy.slug);
            }
          } else {
            appendHtml(
              `<span class="app-term-c-error">theme not found:</span> ${esc(argStr)}\n` +
              `<span class="app-term-c-muted">Try</span> <span class="app-term-c-cmd">search ${esc(argStr.slice(0, 3))}</span> <span class="app-term-c-muted">or</span> <span class="app-term-c-cmd">random</span>.`
            );
          }
          break;
        }

        case 'random': {
          appendHtml(`<span class="app-term-c-prompt">↻</span> Rolling a random company design system...`);
          if (typeof ctx.randomTheme === 'function') {
            ctx.randomTheme();
          }
          break;
        }

        case 'search': {
          if (!argStr) {
            appendHtml(`<span class="app-term-c-error">usage:</span> search &lt;query&gt;  <span class="app-term-c-muted">(e.g. search dark, search fin, search ai)</span>`);
            break;
          }
          const q = argStr.toLowerCase();
          const matches = catalog.filter((t) => {
            const hay = `${t.slug || ''} ${t.name || ''} ${t.category || ''} ${t.mode || ''}`.toLowerCase();
            return hay.includes(q);
          });
          if (!matches.length) {
            appendHtml(`<span class="app-term-c-muted">No themes matched "${esc(argStr)}".</span>`);
            break;
          }
          const shown = matches.slice(0, 18);
          const buttons = shown.map(
            (m) => `<button type="button" class="app-term-chip-link" data-switch-slug="${esc(m.slug)}">${esc(m.slug)}</button>`
          ).join('');
          appendHtml(
            `<span class="app-term-c-prompt">Found ${matches.length} theme${matches.length === 1 ? '' : 's'}</span> ` +
            `<span class="app-term-c-muted">(click any slug to switch):</span>\n` +
            `<div style="margin-top:6px;">${buttons}</div>` +
            (matches.length > shown.length
              ? `<div class="app-term-c-muted" style="margin-top:4px;">...and ${matches.length - shown.length} more. Refine your query to narrow results.</div>`
              : '')
          );
          break;
        }

        case 'cat': {
          const target = (args[0] || 'design.css').toLowerCase();
          if (target === 'design.css' || target.endsWith('design.css')) {
            if (!cssText) {
              appendHtml(`<span class="app-term-c-muted">/* design.css is empty or not loaded yet */</span>`);
              break;
            }
            const lines = cssText.split('\n').slice(0, 45);
            const formatted = lines.map((line, i) => {
              const num = String(i + 1).padStart(2, ' ');
              let safe = esc(line);
              if (line.trim().startsWith('/*') || line.trim().startsWith('*')) {
                safe = `<span class="app-term-c-muted">${safe}</span>`;
              } else if (line.includes(':')) {
                const idx = line.indexOf(':');
                const prop = esc(line.slice(0, idx));
                const val = esc(line.slice(idx));
                safe = `<span class="app-term-c-keyword">${prop}</span><span class="app-term-c-string">${val}</span>`;
              }
              return `<span class="app-term-c-muted">${num} │</span> ${safe}`;
            }).join('\n');
            const totalLines = cssText.split('\n').length;
            appendHtml(
              `<span class="app-term-c-accent">── design-md/${esc(slug)}/design.css (first ${lines.length} of ${totalLines} lines) ──</span>` +
              `<pre class="app-term-pre">${formatted}</pre>`
            );
          } else {
            appendHtml(`<span class="app-term-c-error">cat: ${esc(args[0])}:</span> try <span class="app-term-c-cmd">cat design.css</span>`);
          }
          break;
        }

        case 'ls': {
          appendHtml(
            `<span class="app-term-c-accent">design-md/${esc(slug)}/</span>\n` +
            `  <span class="app-term-c-string">DESIGN.md</span>      <span class="app-term-c-prompt">design.css</span>\n\n` +
            `<span class="app-term-c-accent">site/apps/</span>\n` +
            `  website.js     blog.js        settings.js    <span class="app-term-c-keyword">terminal.js</span>    dashboard.js\n` +
            `  chat.js        music.js       mail.js        canvas.js      spec.js`
          );
          break;
        }

        case 'open': {
          const target = (args[0] || '').toLowerCase();
          if (!APP_IDS.includes(target)) {
            const buttons = APP_IDS.map(
              (a) => `<button type="button" class="app-term-chip-link" data-open-app="${esc(a)}">${esc(a)}</button>`
            ).join('');
            appendHtml(
              `<span class="app-term-c-error">usage:</span> open &lt;app&gt;\n` +
              `<span class="app-term-c-muted">Available apps (${APP_IDS.length}):</span>\n` +
              `<div style="margin-top:6px;">${buttons}</div>`
            );
            break;
          }
          appendHtml(`<span class="app-term-c-prompt">→</span> Opening <span class="app-term-c-accent">${esc(target)}</span>...`);
          if (typeof ctx.switchApp === 'function') {
            ctx.switchApp(target);
          }
          break;
        }

        case 'date': {
          appendHtml(`<span class="app-term-c-string">${esc(new Date().toString())}</span>`);
          break;
        }

        case 'whoami': {
          appendHtml(`<span class="app-term-c-prompt">sky</span> <span class="app-term-c-muted">(Design AI Studio — ${esc(name)} theme)</span>`);
          break;
        }

        case 'echo': {
          appendHtml(esc(argStr));
          break;
        }

        case 'clear': {
          outputEl.innerHTML = '';
          lastOutputText = '';
          break;
        }

        default: {
          appendHtml(
            `<span class="app-term-c-error">zsh: command not found: ${esc(cmd)}</span>\n` +
            `<span class="app-term-c-muted">Type</span> <span class="app-term-c-cmd">help</span> <span class="app-term-c-muted">to see available commands.</span>`
          );
        }
      }
    }

    function renderLogsPane() {
      const visible = logFilter === 'all' ? prodLogs : prodLogs.filter((l) => l.level === logFilter);
      const levelClass = {
        info: 'app-term-c-accent',
        ok: 'app-term-c-prompt',
        warn: 'app-term-c-string',
        err: 'app-term-c-error',
      };
      const rows = visible.map((l) => (
        `<div class="app-term-log-line">` +
        `<span class="app-term-c-muted app-term-log-ts">${esc(l.ts)}</span>` +
        `<span class="app-term-log-lvl ${levelClass[l.level] || ''}">${esc(l.level.toUpperCase())}</span>` +
        `<span class="app-term-log-msg">${esc(l.msg)}</span>` +
        `</div>`
      )).join('');

      paneLogs.innerHTML = `
        <div class="app-term-logs-bar">
          <div class="app-term-log-filters">
            ${['all', 'info', 'ok', 'warn', 'err'].map((lvl) => `
              <button type="button" class="app-term-quick-cmd" data-log-filter="${lvl}" style="${logFilter === lvl ? 'border-color: var(--ds-term-accent); color: var(--ds-term-cmd);' : ''}">
                ${lvl.toUpperCase()}
              </button>
            `).join('')}
          </div>
          <button type="button" class="app-term-quick-cmd" data-sim-deploy>▶ Simulate Deploy</button>
        </div>
        <div>${rows || '<span class="app-term-c-muted">No logs match this filter.</span>'}</div>
      `;
    }

    function renderTokensPane() {
      const cards = ALL_INSPECT_TOKENS.map((tok) => {
        const hex = resolveColor(stageHost, tok);
        return `
          <div class="app-term-token-card">
            <span class="app-term-token-swatch" style="background: var(${tok});"></span>
            <div class="app-term-token-info">
              <div class="app-term-c-keyword app-term-token-name">${esc(tok)}</div>
              <div class="app-term-c-string app-term-token-val">${esc(hex)}</div>
            </div>
          </div>
        `;
      }).join('');

      paneTokens.innerHTML = `
        <div class="app-term-logs-bar">
          <div>
            <span class="app-term-c-accent">Live Computed Tokens</span>
            <span class="app-term-c-muted"> — ${esc(name)} (${esc(slug)})</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="app-term-quick-cmd" data-run-cat>cat design.css</button>
            ${typeof ctx.openInspector === 'function' ? '<button type="button" class="app-term-quick-cmd" data-open-inspector>Open CSS Inspector</button>' : ''}
          </div>
        </div>
        <div class="app-term-tokens-grid">${cards}</div>
      `;
    }

    function switchTab(tabId) {
      activeTab = tabId;
      container.querySelectorAll('[data-tab]').forEach((btn) => {
        const isAct = btn.dataset.tab === tabId;
        btn.classList.toggle('is-active', isAct);
        btn.setAttribute('aria-selected', String(isAct));
      });
      paneZsh.hidden = tabId !== 'zsh';
      paneLogs.hidden = tabId !== 'logs';
      paneTokens.hidden = tabId !== 'tokens';

      if (tabId === 'logs') renderLogsPane();
      if (tabId === 'tokens') renderTokensPane();
      if (tabId === 'zsh') {
        inputEl.focus();
        scrollToBottom();
      }
    }

    function updateFontSize(next) {
      fontSize = Math.max(11, Math.min(18, next));
      shellEl.style.setProperty('--app-term-size', `${fontSize}px`);
      fontValEl.textContent = `${fontSize}px`;
    }

    function handleCopyOutput() {
      const textToCopy = lastOutputText || (outputEl.innerText || outputEl.textContent || '').trim();
      if (!textToCopy) {
        hintEl.textContent = 'Nothing to copy yet — run a command first.';
        return;
      }
      const finishFeedback = () => {
        copyBtnEl.classList.add('is-copied');
        copyBtnEl.textContent = '✓ Copied';
        scheduleTimer(() => {
          copyBtnEl.classList.remove('is-copied');
          copyBtnEl.textContent = '⧉ Copy Last Output';
        }, 1500);
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(textToCopy).then(finishFeedback).catch(finishFeedback);
      } else {
        const ta = document.createElement('textarea');
        ta.value = textToCopy;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch {}
        ta.remove();
        finishFeedback();
      }
    }

    // Event wiring
    container.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('[data-tab]');
      if (tabBtn) {
        switchTab(tabBtn.dataset.tab);
        return;
      }

      if (e.target.closest('[data-copy-output]')) {
        handleCopyOutput();
        return;
      }

      if (e.target.closest('[data-font-dec]')) {
        updateFontSize(fontSize - 1);
        return;
      }
      if (e.target.closest('[data-font-inc]')) {
        updateFontSize(fontSize + 1);
        return;
      }

      const quickBtn = e.target.closest('[data-quick]');
      if (quickBtn) {
        runCommand(quickBtn.dataset.quick);
        inputEl.focus();
        return;
      }

      const switchSlugBtn = e.target.closest('[data-switch-slug]');
      if (switchSlugBtn) {
        const targetSlug = switchSlugBtn.dataset.switchSlug;
        runCommand(`theme ${targetSlug}`);
        return;
      }

      const openAppBtn = e.target.closest('[data-open-app]');
      if (openAppBtn) {
        const targetApp = openAppBtn.dataset.openApp;
        runCommand(`open ${targetApp}`);
        return;
      }

      const filterBtn = e.target.closest('[data-log-filter]');
      if (filterBtn) {
        logFilter = filterBtn.dataset.logFilter;
        renderLogsPane();
        return;
      }

      if (e.target.closest('[data-sim-deploy]')) {
        const steps = [
          { delay: 0, level: 'info', msg: `starting incremental deploy for ${slug}...` },
          { delay: 350, level: 'ok', msg: `bundled design.css + verified --ds-* contract` },
          { delay: 750, level: 'ok', msg: `published to 38 global edge regions (0ms downtime)` },
        ];
        steps.forEach((step) => {
          scheduleTimer(() => {
            const now = new Date();
            const ts = now.toTimeString().slice(0, 8) + '.' + String(now.getMilliseconds()).padStart(3, '0');
            prodLogs.push({ ts, level: step.level, msg: step.msg });
            if (activeTab === 'logs') {
              renderLogsPane();
              scrollToBottom();
            }
          }, step.delay);
        });
        return;
      }

      if (e.target.closest('[data-run-cat]')) {
        runCommand('cat design.css');
        return;
      }

      if (e.target.closest('[data-open-inspector]')) {
        if (typeof ctx.openInspector === 'function') ctx.openInspector();
        return;
      }

      // Focus input when clicking empty space in zsh body
      if (activeTab === 'zsh' && e.target.closest('[data-term-body]') && !window.getSelection().toString()) {
        inputEl.focus();
      }
    });

    inputEl.addEventListener('keydown', (e) => {
      // Prevent studio-level shortcuts (r, 1-9, /, etc.) from hijacking terminal input
      e.stopPropagation();

      if (e.key === 'Enter') {
        e.preventDefault();
        const val = inputEl.value;
        inputEl.value = '';
        hintEl.textContent = 'Tip: Use ↑/↓ for history, Tab to autocomplete commands/themes/apps, or click any quick-run chip below.';
        runCommand(val);
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (history.length > 0) {
          historyIndex = Math.max(0, historyIndex - 1);
          inputEl.value = history[historyIndex] || '';
        }
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (history.length > 0) {
          historyIndex = Math.min(history.length, historyIndex + 1);
          inputEl.value = historyIndex === history.length ? '' : history[historyIndex];
        }
        return;
      }

      if (e.key === 'l' && e.ctrlKey) {
        e.preventDefault();
        outputEl.innerHTML = '';
        lastOutputText = '';
        return;
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        const val = inputEl.value;
        const hasTrailingSpace = /\s$/.test(val);
        const parts = val.trim().split(/\s+/).filter(Boolean);

        if (parts.length === 0) {
          hintEl.textContent = `Commands: ${COMMANDS.join('  ')}`;
          return;
        }

        if (parts.length === 1 && !hasTrailingSpace) {
          const prefix = parts[0].toLowerCase();
          const matches = COMMANDS.filter((c) => c.startsWith(prefix));
          if (matches.length === 1) {
            const needsArg = ['theme', 'search', 'open', 'cat', 'echo', 'era'].includes(matches[0]);
            inputEl.value = matches[0] + (needsArg ? ' ' : '');
          } else if (matches.length > 1) {
            const lcp = longestCommonPrefix(matches);
            if (lcp.length > prefix.length) inputEl.value = lcp;
            hintEl.textContent = `Commands: ${matches.join('  ')}`;
          }
          return;
        }

        const cmd = parts[0].toLowerCase();
        const partial = hasTrailingSpace ? '' : (parts[1] || '').toLowerCase();

        if (cmd === 'theme') {
          const slugs = catalog.map((t) => t.slug).filter(Boolean);
          const matches = slugs.filter((s) => s.toLowerCase().startsWith(partial));
          if (matches.length === 1) {
            inputEl.value = `theme ${matches[0]}`;
          } else if (matches.length > 1) {
            const lcp = longestCommonPrefix(matches);
            if (lcp.length > partial.length) inputEl.value = `theme ${lcp}`;
            hintEl.textContent = `Themes (${matches.length}): ${matches.slice(0, 10).join('  ')}`;
          }
        } else if (cmd === 'open') {
          const matches = APP_IDS.filter((a) => a.startsWith(partial));
          if (matches.length === 1) {
            inputEl.value = `open ${matches[0]}`;
          } else if (matches.length > 1) {
            const lcp = longestCommonPrefix(matches);
            if (lcp.length > partial.length) inputEl.value = `open ${lcp}`;
            hintEl.textContent = `Apps: ${matches.join('  ')}`;
          }
        } else if (cmd === 'era') {
          const opts = ['2010', 'modern'];
          const matches = opts.filter((o) => o.startsWith(partial));
          if (matches.length === 1) {
            inputEl.value = `era ${matches[0]}`;
          } else if (matches.length > 1) {
            hintEl.textContent = `Era modes: ${matches.join('  ')}`;
          }
        } else if (cmd === 'cat') {
          inputEl.value = 'cat design.css';
        }
      }
    });

    renderInitialSession();

    return () => {
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
    };
  },
};
