// Creative Design Tool / Vector Canvas Studio Showcase App
// Uses only --ds-* tokens (and color-mix) + .ds-* semantic classes

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ARTBOARD_W = 480;
const ARTBOARD_H = 360;
const MIN_ZOOM = 75;
const MAX_ZOOM = 125;

const FILL_TOKENS = [
  { id: 'accent', label: 'Accent', token: '--ds-accent', bg: 'var(--ds-accent)', fg: 'var(--ds-text-on-accent)' },
  { id: 'secondary', label: 'Secondary', token: '--ds-accent-secondary', bg: 'var(--ds-accent-secondary)', fg: 'var(--ds-text-on-accent)' },
  { id: 'surface', label: 'Surface', token: '--ds-surface', bg: 'var(--ds-surface)', fg: 'var(--ds-text)' },
  { id: 'subtle', label: 'Subtle', token: '--ds-bg-subtle', bg: 'var(--ds-bg-subtle)', fg: 'var(--ds-text)' },
  { id: 'success', label: 'Success', token: '--ds-success', bg: 'var(--ds-success)', fg: 'var(--ds-text-on-accent)' },
  { id: 'warning', label: 'Warning', token: '--ds-warning', bg: 'var(--ds-warning)', fg: 'var(--ds-text)' },
  { id: 'danger', label: 'Danger', token: '--ds-danger', bg: 'var(--ds-danger)', fg: 'var(--ds-text-on-accent)' },
  { id: 'none', label: 'None', token: 'transparent', bg: 'transparent', fg: 'var(--ds-text)' },
];

const PANEL_TOKENS = [
  { id: 'accent', token: '--ds-accent', role: 'Primary brand fill' },
  { id: 'secondary', token: '--ds-accent-secondary', role: 'Secondary accent' },
  { id: 'surface', token: '--ds-surface', role: 'Elevated card surface' },
  { id: 'success', token: '--ds-success', role: 'Positive status fill' },
  { id: 'warning', token: '--ds-warning', role: 'Attention highlight' },
  { id: 'danger', token: '--ds-danger', role: 'Destructive / alert' },
];

const TOOLS = [
  {
    id: 'select',
    label: 'Select',
    shortcut: 'V',
    icon: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.2 2.2L12.6 7.8L8.3 9.1L6.7 13.4L3.2 2.2Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'frame',
    label: 'Frame',
    shortcut: 'F',
    icon: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 1.8V14.2M11 1.8V14.2M1.8 5H14.2M1.8 11H14.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'rect',
    label: 'Rectangle',
    shortcut: 'R',
    icon: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2.5" y="3.2" width="11" height="9.6" rx="1.8" stroke="currentColor" stroke-width="1.4"/></svg>`,
  },
  {
    id: 'text',
    label: 'Text',
    shortcut: 'T',
    icon: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 3.5H13M8 3.5V13M5.8 13H10.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'comment',
    label: 'Comment',
    shortcut: 'C',
    icon: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8A5 5 0 1 1 8 13H3.6L4.5 10.6A4.97 4.97 0 0 1 3 8Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
  },
];

const ICONS = {
  eyeOn: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z" stroke="currentColor" stroke-width="1.35"/><circle cx="8" cy="8" r="2" stroke="currentColor" stroke-width="1.35"/></svg>`,
  eyeOff: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.2 2.2L13.8 13.8M6.5 3.8A5.8 5.8 0 0 1 8 3.5C12 3.5 14.5 8 14.5 8a10.8 10.8 0 0 1-2.2 2.7M9.6 12.2A5.8 5.8 0 0 1 8 12.5C4 12.5 1.5 8 1.5 8a10.6 10.6 0 0 1 2.4-2.8" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>`,
  lockOn: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3.2" y="7" width="9.6" height="6.8" rx="1.6" stroke="currentColor" stroke-width="1.35"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>`,
  lockOff: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3.2" y="7" width="9.6" height="6.8" rx="1.6" stroke="currentColor" stroke-width="1.35"/><path d="M5.5 7V5a2.5 2.5 0 0 1 4.7-1.2" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>`,
  alignLeft: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.5 2.5V13.5M5 4.8H12.5M5 8H10M5 11.2H11.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  alignCenter: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2V14M4 4.8H12M5.5 8H10.5M3.5 11.2H12.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  alignRight: `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13.5 2.5V13.5M3.5 4.8H11M6 8H11M4.5 11.2H11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
};

function layerTypeGlyph(type) {
  if (type === 'frame') return '⌗';
  if (type === 'text') return 'T';
  if (type === 'cta') return '◰';
  if (type === 'badge') return '◈';
  return '◻';
}

function getFillDef(fillId) {
  return FILL_TOKENS.find((f) => f.id === fillId) || FILL_TOKENS[0];
}

function isTextLayer(layer) {
  return Boolean(layer && (layer.type === 'text' || layer.type === 'cta' || layer.type === 'badge'));
}

function createInitialLayers(themeName) {
  return [
    {
      id: 'hero-card',
      name: 'Hero Card',
      type: 'frame',
      x: 24,
      y: 24,
      w: 432,
      h: 312,
      radius: 16,
      opacity: 100,
      fill: 'surface',
      border: true,
      shadow: true,
      visible: true,
      locked: false,
      text: '',
      fontWeight: 600,
      fontSize: 14,
      align: 'left',
    },
    {
      id: 'hero-heading',
      name: 'Hero Heading',
      type: 'text',
      x: 48,
      y: 52,
      w: 286,
      h: 44,
      radius: 6,
      opacity: 100,
      fill: 'none',
      border: false,
      shadow: false,
      visible: true,
      locked: false,
      text: `${themeName} Kit`,
      fontWeight: 800,
      fontSize: 25,
      align: 'left',
    },
    {
      id: 'body-copy',
      name: 'Body Copy',
      type: 'text',
      x: 48,
      y: 104,
      w: 282,
      h: 64,
      radius: 6,
      opacity: 90,
      fill: 'none',
      border: false,
      shadow: false,
      visible: true,
      locked: false,
      text: 'Adaptive tokens, balanced spacing, and crisp surfaces built for modern teams.',
      fontWeight: 400,
      fontSize: 13,
      align: 'left',
    },
    {
      id: 'primary-cta',
      name: 'Primary CTA',
      type: 'cta',
      x: 48,
      y: 192,
      w: 152,
      h: 42,
      radius: 99,
      opacity: 100,
      fill: 'accent',
      border: false,
      shadow: true,
      visible: true,
      locked: false,
      text: 'Get Started →',
      fontWeight: 600,
      fontSize: 13,
      align: 'center',
    },
    {
      id: 'metric-tile',
      name: 'Metric Tile',
      type: 'badge',
      x: 48,
      y: 254,
      w: 196,
      h: 52,
      radius: 12,
      opacity: 100,
      fill: 'subtle',
      border: true,
      shadow: false,
      visible: true,
      locked: false,
      text: '99.9%  AA Contrast',
      fontWeight: 700,
      fontSize: 13,
      align: 'center',
    },
    {
      id: 'accent-shape',
      name: 'Accent Shape',
      type: 'shape',
      x: 356,
      y: 52,
      w: 74,
      h: 74,
      radius: 99,
      opacity: 95,
      fill: 'secondary',
      border: true,
      shadow: true,
      visible: true,
      locked: false,
      text: '',
      fontWeight: 700,
      fontSize: 13,
      align: 'center',
    },
  ];
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export default {
  id: 'canvas',
  label: 'Design Tool',
  description: 'Interactive vector & UI design studio with layer tree, draggable dot-grid artboard, and live properties inspector.',

  mount(container, ctx = {}) {
    const ac = new AbortController();
    const { signal } = ac;

    const theme = ctx.theme || {};
    const themeName = theme.name || theme.slug || 'Design AI';

    let activeTool = 'select';
    let leftTab = 'layers';
    let zoom = 100;
    let layers = createInitialLayers(themeName);
    let selectedId = 'primary-cta';
    let comments = [
      { id: 'c1', x: 392, y: 152, initials: 'AK', text: 'Check token contrast on hover' },
    ];
    let layerSeq = 1;
    let toastTimer = null;

    container.innerHTML = `
      <style>
        .app-cvs-stage {
          flex: 1;
          display: flex;
          flex-direction: column;
          width: 100%;
          min-width: 0;
          min-height: 100%;
          padding: var(--ds-stage-pad-y) var(--ds-stage-pad-x);
          font-family: var(--ds-font-sans);
          color: var(--ds-text);
        }

        .app-cvs-stage .ds-mono,
        .app-cvs-stage .ds-badge {
          font-variant-numeric: tabular-nums;
        }

        .app-cvs-window {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
          min-height: 616px;
          background: var(--ds-surface);
          position: relative;
        }

        /* ---------- Top Toolbar ---------- */
        .app-cvs-toolbar {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
          align-items: center;
          gap: var(--ds-space-2);
          padding: var(--ds-space-2) var(--ds-space-3);
          background: var(--ds-surface);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
        }

        .app-cvs-toolbar-left,
        .app-cvs-toolbar-center,
        .app-cvs-toolbar-right {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-cvs-toolbar-center {
          justify-content: center;
          gap: var(--ds-space-3);
        }

        .app-cvs-toolbar-right {
          justify-content: flex-end;
          gap: var(--ds-space-2);
        }

        .app-cvs-toolgroup {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          padding: 2px;
          border-radius: var(--ds-radius-md);
          background: var(--ds-surface-inset);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          flex-shrink: 0;
        }

        .app-cvs-toolbtn {
          appearance: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: calc(30px * var(--ds-density, 1));
          height: calc(28px * var(--ds-density, 1));
          min-width: 28px;
          min-height: 28px;
          border: 1px solid transparent;
          border-radius: var(--ds-radius-sm);
          background: transparent;
          color: var(--ds-text-secondary);
          cursor: pointer;
          transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
        }

        .app-cvs-toolbtn:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }

        .app-cvs-toolbtn.is-active {
          background: var(--ds-accent);
          color: var(--ds-text-on-accent);
          border-color: var(--ds-accent);
          box-shadow: var(--ds-shadow-sm);
        }

        .app-cvs-crumb {
          display: flex;
          align-items: center;
          gap: var(--ds-space-1);
          font-size: var(--ds-text-sm);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 230px;
          min-width: 0;
        }

        .app-cvs-crumb-muted {
          color: var(--ds-text-muted);
          flex-shrink: 0;
        }

        .app-cvs-crumb-title {
          font-weight: 600;
          color: var(--ds-text);
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-cvs-zoom {
          display: inline-flex;
          align-items: center;
          border-radius: var(--ds-radius-sm);
          background: var(--ds-surface-inset);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          overflow: hidden;
          flex-shrink: 0;
        }

        .app-cvs-zoom-btn {
          appearance: none;
          border: none;
          background: transparent;
          color: var(--ds-text);
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          height: calc(28px * var(--ds-density, 1));
          min-height: 26px;
          padding: 0 var(--ds-space-2);
          cursor: pointer;
          transition: background 120ms ease;
        }

        .app-cvs-zoom-btn:hover {
          background: var(--ds-surface-hover);
        }

        .app-cvs-zoom-val {
          min-width: 48px;
          text-align: center;
          border-left: var(--ds-border-width, 1px) solid var(--ds-border);
          border-right: var(--ds-border-width, 1px) solid var(--ds-border);
        }

        .app-cvs-avatars {
          display: inline-flex;
          align-items: center;
          margin-right: 2px;
          flex-shrink: 0;
        }

        .app-cvs-avatar {
          width: 28px;
          height: 28px;
          font-size: var(--ds-text-2xs);
          border: 2px solid var(--ds-surface);
          margin-left: -7px;
        }

        .app-cvs-avatar:first-child {
          margin-left: 0;
        }

        .app-cvs-avatar-b {
          background: color-mix(in srgb, var(--ds-accent-secondary) 18%, var(--ds-surface));
          color: var(--ds-accent-secondary);
        }

        .app-cvs-avatar-c {
          background: color-mix(in srgb, var(--ds-success) 18%, var(--ds-surface));
          color: var(--ds-success);
        }

        /* ---------- 3-Column Studio Body ---------- */
        .app-cvs-body {
          display: grid;
          grid-template-columns: 220px minmax(0, 1fr) 252px;
          flex: 1;
          min-height: 556px;
          min-width: 0;
        }

        /* ---------- Left Layers & Tokens Panel ---------- */
        .app-cvs-left {
          padding: 0;
          gap: 0;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .app-cvs-panel-tabs {
          padding: 0 var(--ds-space-2);
          gap: var(--ds-space-1);
          background: var(--ds-bg-subtle);
          flex-shrink: 0;
        }

        .app-cvs-panel-tab {
          padding: var(--ds-space-2) var(--ds-space-3);
          font-size: var(--ds-text-xs);
        }

        .app-cvs-left-scroll {
          padding: var(--ds-space-3) var(--ds-space-2);
          flex: 1;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-1);
        }

        .app-cvs-section-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--ds-space-1) var(--ds-space-2) var(--ds-space-2);
          font-size: var(--ds-text-2xs);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          letter-spacing: var(--ds-label-tracking, 0.04em);
          text-transform: uppercase;
          color: var(--ds-text-muted);
        }

        .app-cvs-layer-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          padding: calc(6px * var(--ds-density, 1)) var(--ds-space-2);
          border-radius: var(--ds-radius-sm);
          border: 1px solid transparent;
          color: var(--ds-text-secondary);
          font-size: var(--ds-text-sm);
          cursor: pointer;
          user-select: none;
          transition: background 110ms ease, color 110ms ease, border-color 110ms ease;
        }

        .app-cvs-layer-row:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }

        .app-cvs-layer-row.is-selected {
          background: var(--ds-accent-soft);
          color: var(--ds-accent);
          border-color: color-mix(in srgb, var(--ds-accent) 30%, transparent);
          font-weight: 600;
        }

        .app-cvs-layer-row.is-hidden {
          opacity: 0.48;
        }

        .app-cvs-layer-main {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
          flex: 1;
        }

        .app-cvs-layer-glyph {
          width: 20px;
          height: 20px;
          border-radius: 4px;
          background: var(--ds-surface-inset);
          color: var(--ds-text-muted);
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .app-cvs-layer-row.is-selected .app-cvs-layer-glyph {
          background: color-mix(in srgb, var(--ds-accent) 18%, transparent);
          color: var(--ds-accent);
        }

        .app-cvs-layer-name {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-cvs-layer-actions {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          flex-shrink: 0;
        }

        .app-cvs-icon-btn {
          appearance: none;
          width: 24px;
          height: 24px;
          border: none;
          border-radius: 4px;
          background: transparent;
          color: var(--ds-text-muted);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 110ms ease, color 110ms ease;
        }

        .app-cvs-icon-btn:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }

        .app-cvs-icon-btn.is-active {
          color: var(--ds-accent);
        }

        .app-cvs-token-list {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
        }

        .app-cvs-token-pill {
          appearance: none;
          width: 100%;
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          padding: var(--ds-space-2);
          border-radius: var(--ds-radius-sm);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
          color: var(--ds-text);
          text-align: left;
          cursor: pointer;
          transition: border-color 120ms ease, background 120ms ease, transform 100ms ease;
        }

        .app-cvs-token-pill:hover {
          background: var(--ds-surface-hover);
          border-color: var(--ds-border-strong);
        }

        .app-cvs-token-pill.is-active {
          border-color: var(--ds-accent);
          background: var(--ds-accent-soft);
        }

        .app-cvs-token-dot {
          width: 18px;
          height: 18px;
          border-radius: var(--ds-radius-pill);
          border: 1px solid color-mix(in srgb, var(--ds-text) 18%, transparent);
          flex-shrink: 0;
        }

        .app-cvs-token-name {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-2xs);
          font-weight: 600;
          color: var(--ds-text);
          line-height: 1.25;
        }

        .app-cvs-token-role {
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-muted);
          line-height: 1.3;
        }

        /* ---------- Center Dot-Grid Workspace ---------- */
        .app-cvs-workspace {
          position: relative;
          overflow: auto;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--ds-space-8) var(--ds-space-6) var(--ds-space-12);
          background-color: var(--ds-surface-inset);
          background-image: radial-gradient(
            circle,
            color-mix(in srgb, var(--ds-border-strong) 72%, transparent) 1.15px,
            transparent 1.15px
          );
          background-size: 18px 18px;
          min-width: 0;
        }

        .app-cvs-workspace.is-create-cursor {
          cursor: crosshair;
        }

        .app-cvs-artboard-scaler {
          position: relative;
          flex-shrink: 0;
          width: 480px;
          height: 392px;
        }

        .app-cvs-artboard-wrap {
          position: absolute;
          top: 0;
          left: 0;
          width: 480px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          transition: transform 140ms ease;
          transform-origin: top left;
        }

        .app-cvs-artboard-label {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 480px;
          margin-bottom: var(--ds-space-2);
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          color: var(--ds-text-muted);
          user-select: none;
        }

        .app-cvs-artboard-title {
          font-weight: 600;
          color: var(--ds-text-secondary);
        }

        .app-cvs-artboard {
          position: relative;
          width: 480px;
          height: 360px;
          background: var(--ds-bg);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          border-radius: var(--ds-radius-md);
          box-shadow: var(--ds-shadow-lg);
          overflow: visible;
          user-select: none;
        }

        .app-cvs-artboard-clip {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          overflow: hidden;
        }

        .app-cvs-el {
          position: absolute;
          display: flex;
          align-items: center;
          box-sizing: border-box;
          transition: box-shadow 120ms ease;
          touch-action: none;
        }

        .app-cvs-el.is-interactive {
          cursor: grab;
        }

        .app-cvs-el.is-dragging {
          cursor: grabbing;
        }

        .app-cvs-el.is-locked {
          cursor: default;
        }

        .app-cvs-el-text {
          width: 100%;
          line-height: 1.3;
          word-break: break-word;
          overflow: hidden;
        }

        .app-cvs-el-heading {
          font-family: var(--ds-font-display);
          letter-spacing: var(--ds-heading-tracking, -0.02em);
          line-height: 1.12;
        }

        .app-cvs-el-shape-ring {
          position: absolute;
          inset: 12px;
          border-radius: inherit;
          border: 2px solid color-mix(in srgb, var(--ds-text-on-accent) 42%, transparent);
          pointer-events: none;
        }

        /* Selection Bounding Box */
        .app-cvs-selbox {
          position: absolute;
          pointer-events: none;
          border: 1.5px solid var(--ds-accent);
          z-index: 40;
          box-sizing: border-box;
        }

        .app-cvs-selbox.is-locked {
          border-style: dashed;
        }

        .app-cvs-handle {
          position: absolute;
          width: 8px;
          height: 8px;
          background: var(--ds-surface);
          border: 1.5px solid var(--ds-accent);
          border-radius: 2px;
          box-shadow: var(--ds-shadow-sm);
        }

        .app-cvs-handle.nw { top: -4.5px; left: -4.5px; }
        .app-cvs-handle.ne { top: -4.5px; right: -4.5px; }
        .app-cvs-handle.sw { bottom: -4.5px; left: -4.5px; }
        .app-cvs-handle.se {
          bottom: -4.5px;
          right: -4.5px;
          pointer-events: auto;
          cursor: nwse-resize;
        }

        .app-cvs-dim-pill {
          position: absolute;
          left: 50%;
          bottom: -26px;
          transform: translateX(-50%);
          padding: 2px var(--ds-space-2);
          border-radius: var(--ds-radius-sm);
          background: var(--ds-accent);
          color: var(--ds-text-on-accent);
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
          box-shadow: var(--ds-shadow-sm);
        }

        /* Comment Pins */
        .app-cvs-pin {
          position: absolute;
          transform: translate(-50%, -100%);
          z-index: 45;
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          padding: 3px var(--ds-space-2) 3px var(--ds-space-1);
          border-radius: var(--ds-radius-pill);
          background: var(--ds-surface-elevated);
          border: 1.5px solid var(--ds-accent);
          color: var(--ds-text);
          font-size: var(--ds-text-2xs);
          font-weight: 600;
          box-shadow: var(--ds-shadow-md);
          white-space: nowrap;
          cursor: pointer;
        }

        .app-cvs-pin-dot {
          min-width: 20px;
          height: 20px;
          padding: 0 4px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-accent);
          color: var(--ds-text-on-accent);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          line-height: 1;
        }

        .app-cvs-status-bar {
          position: absolute;
          left: var(--ds-space-3);
          bottom: var(--ds-space-2);
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          padding: var(--ds-space-1) var(--ds-space-3);
          border-radius: var(--ds-radius-pill);
          background: var(--ds-surface);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          color: var(--ds-text-muted);
          font-size: var(--ds-text-2xs);
          font-variant-numeric: tabular-nums;
          box-shadow: var(--ds-shadow-sm);
          pointer-events: none;
          max-width: calc(100% - 24px);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        /* ---------- Right Properties Inspector ---------- */
        .app-cvs-right {
          background: var(--ds-bg-subtle);
          border-left: var(--ds-border-width, 1px) solid var(--ds-border);
          display: flex;
          flex-direction: column;
          min-width: 0;
          overflow-y: auto;
        }

        .app-cvs-insp-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          padding: var(--ds-space-3) var(--ds-panel-pad);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
        }

        .app-cvs-insp-name {
          font-size: var(--ds-text-sm);
          font-weight: 700;
          color: var(--ds-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-cvs-insp-sec {
          padding: var(--ds-space-3) var(--ds-panel-pad);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
        }

        .app-cvs-insp-title {
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: var(--ds-label-tracking, 0.04em);
          color: var(--ds-text-muted);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .app-cvs-grid-xy {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--ds-space-2);
        }

        .app-cvs-num-field {
          display: flex;
          align-items: center;
          gap: var(--ds-space-1);
          padding: 0 var(--ds-space-2);
          min-width: 0;
          border-radius: var(--ds-radius-input);
          border: var(--ds-border-width, 1px) solid var(--ds-border-strong);
          background: var(--ds-surface);
        }

        .app-cvs-num-field:focus-within {
          border-color: var(--ds-accent);
          box-shadow: var(--ds-focus-ring);
        }

        .app-cvs-num-prefix {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          color: var(--ds-text-muted);
          user-select: none;
          flex-shrink: 0;
        }

        .app-cvs-num-input {
          min-width: 0;
          min-height: calc(30px * var(--ds-density, 1)) !important;
          padding: 3px 2px !important;
          border: none !important;
          background: transparent !important;
          box-shadow: none !important;
          font-family: var(--ds-font-mono) !important;
          font-size: var(--ds-text-xs) !important;
          font-variant-numeric: tabular-nums;
          width: 100%;
        }

        .app-cvs-align-row {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--ds-space-1);
        }

        .app-cvs-align-btn {
          appearance: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: var(--ds-space-1);
          min-width: 0;
          height: calc(30px * var(--ds-density, 1));
          padding: 0 var(--ds-space-1);
          border-radius: var(--ds-radius-sm);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
          color: var(--ds-text-secondary);
          font-size: var(--ds-text-2xs);
          font-weight: 500;
          cursor: pointer;
          transition: background 110ms ease, color 110ms ease, border-color 110ms ease;
        }

        .app-cvs-align-btn:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
          border-color: var(--ds-border-strong);
        }

        .app-cvs-slider-row {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-1);
        }

        .app-cvs-slider-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: var(--ds-text-xs);
          color: var(--ds-text-secondary);
        }

        .app-cvs-slider-val {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          color: var(--ds-text);
        }

        .app-cvs-swatches {
          display: flex;
          flex-wrap: wrap;
          gap: var(--ds-space-1);
        }

        .app-cvs-swatch-pill {
          appearance: none;
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          padding: var(--ds-space-1) var(--ds-space-2);
          border-radius: var(--ds-radius-pill);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
          color: var(--ds-text-secondary);
          font-size: var(--ds-text-2xs);
          font-weight: 600;
          cursor: pointer;
          transition: border-color 110ms ease, background 110ms ease, color 110ms ease;
        }

        .app-cvs-swatch-pill:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }

        .app-cvs-swatch-pill.is-active {
          border-color: var(--ds-accent);
          background: var(--ds-accent-soft);
          color: var(--ds-accent);
        }

        .app-cvs-swatch-dot {
          width: 10px;
          height: 10px;
          border-radius: var(--ds-radius-pill);
          border: 1px solid color-mix(in srgb, var(--ds-text) 22%, transparent);
          flex-shrink: 0;
        }

        .app-cvs-toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-xs);
          color: var(--ds-text-secondary);
        }

        .app-cvs-compact-input {
          min-height: calc(34px * var(--ds-density, 1)) !important;
          padding: var(--ds-space-1) var(--ds-space-2) !important;
          font-size: var(--ds-text-sm) !important;
          font-variant-numeric: tabular-nums;
        }

        .app-cvs-actions-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--ds-space-2);
        }

        .app-cvs-empty {
          padding: var(--ds-space-6) var(--ds-panel-pad);
          text-align: center;
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          align-items: center;
        }

        /* Toast */
        .app-cvs-toast {
          position: absolute;
          left: 50%;
          bottom: var(--ds-space-4);
          transform: translate(-50%, 10px);
          opacity: 0;
          pointer-events: none;
          padding: var(--ds-space-2) var(--ds-space-4);
          border-radius: var(--ds-radius-pill);
          background: var(--ds-text);
          color: var(--ds-text-inverse);
          font-size: var(--ds-text-xs);
          font-weight: 600;
          box-shadow: var(--ds-shadow-md);
          transition: opacity 150ms ease, transform 150ms ease;
          z-index: 60;
          white-space: nowrap;
        }

        .app-cvs-toast.is-visible {
          opacity: 1;
          transform: translate(-50%, 0);
        }

        /* Container-Responsive Layout */
        @container ds-stage (max-width: 1020px) {
          .app-cvs-toolbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: var(--ds-space-2);
          }
          .app-cvs-toolbar-left {
            order: 1;
          }
          .app-cvs-toolbar-right {
            order: 2;
            flex-wrap: wrap;
          }
          .app-cvs-toolbar-center {
            order: 3;
            flex: 1 1 100%;
            justify-content: space-between;
            padding-top: var(--ds-space-2);
            border-top: var(--ds-border-width, 1px) solid var(--ds-border);
          }
          .app-cvs-crumb {
            max-width: none;
          }
          .app-cvs-body {
            grid-template-columns: 190px minmax(0, 1fr) 216px;
          }
          .app-cvs-workspace {
            padding: var(--ds-space-6) var(--ds-space-4) var(--ds-space-10);
          }
        }

        @container ds-stage (max-width: 840px) {
          .app-cvs-window {
            min-height: 0;
          }
          .app-cvs-body {
            grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
            grid-template-rows: auto auto;
            min-height: 0;
          }
          .app-cvs-workspace {
            grid-column: 1 / -1;
            grid-row: 1;
            min-height: 430px;
            padding: var(--ds-space-6) var(--ds-space-4) var(--ds-space-10);
            border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          }
          .app-cvs-left {
            grid-column: 1;
            grid-row: 2;
            max-height: 480px;
            border-right: var(--ds-border-width, 1px) solid var(--ds-border);
          }
          .app-cvs-right {
            grid-column: 2;
            grid-row: 2;
            max-height: 480px;
            border-left: none;
          }
        }

        @container ds-stage (max-width: 560px) {
          .app-cvs-toolbar {
            padding: var(--ds-space-2);
            gap: var(--ds-space-2);
          }
          .app-cvs-toolbar-left,
          .app-cvs-toolbar-center,
          .app-cvs-toolbar-right {
            width: 100%;
            justify-content: space-between;
            flex-wrap: wrap;
          }
          .app-cvs-avatars {
            display: none;
          }
          .app-cvs-toolgroup {
            flex: 1;
            justify-content: space-between;
          }
          .app-cvs-toolbtn {
            flex: 1;
            min-width: 36px;
            min-height: 36px;
          }
          .app-cvs-zoom-btn {
            min-height: 34px;
            padding: 0 var(--ds-space-3);
          }
          .app-cvs-toolbar-right .ds-btn {
            flex: 1;
            min-height: 36px;
          }
          .app-cvs-body {
            grid-template-columns: minmax(0, 1fr);
            grid-template-rows: auto auto auto;
          }
          .app-cvs-workspace {
            grid-column: 1;
            grid-row: 1;
            flex-direction: column;
            justify-content: flex-start;
            gap: var(--ds-space-3);
            min-height: 0;
            padding: var(--ds-space-4) var(--ds-space-3);
            overflow-x: hidden;
          }
          .app-cvs-status-bar {
            position: static;
            max-width: 100%;
          }
          .app-cvs-left {
            grid-column: 1;
            grid-row: 2;
            height: auto;
            max-height: none;
            border-right: none;
            border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          }
          .app-cvs-left-scroll {
            overflow-y: visible;
          }
          .app-cvs-right {
            grid-column: 1;
            grid-row: 3;
            height: auto;
            max-height: none;
            overflow-y: visible;
          }
          .app-cvs-layer-row {
            min-height: 40px;
            padding: var(--ds-space-2);
          }
          .app-cvs-icon-btn {
            width: 32px;
            height: 32px;
          }
          .app-cvs-num-input {
            min-height: 36px !important;
          }
          .app-cvs-align-btn {
            height: 36px;
          }
          .app-cvs-swatch-pill {
            min-height: 32px;
            padding: var(--ds-space-1) var(--ds-space-3);
          }
          .app-cvs-compact-input {
            min-height: 38px !important;
          }
          .app-cvs-toast {
            max-width: calc(100% - 24px);
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }

        /* ---- Soft surface refinements ---- */
        .app-cvs-artboard {
          border-color: var(--ds-hairline);
          box-shadow: var(--ds-shadow-lg), 0 0 0 1px color-mix(in srgb, var(--ds-border) 22%, transparent);
        }
        .app-cvs-toolbar { border-bottom-color: var(--ds-divider-soft); }
        .app-cvs-toolgroup,
        .app-cvs-zoom { border-color: var(--ds-hairline); }
        .app-cvs-zoom-val { border-left-color: var(--ds-divider-soft); border-right-color: var(--ds-divider-soft); }
        .app-cvs-right { border-left-color: var(--ds-hairline); }
        .app-cvs-insp-head,
        .app-cvs-insp-sec { border-bottom-color: var(--ds-divider-soft); }
        .app-cvs-num-field,
        .app-cvs-compact-input {
          border: var(--ds-border-width, 1px) solid var(--ds-hairline) !important;
          background: var(--ds-surface-inset, var(--ds-bg-subtle)) !important;
          box-shadow: none;
        }
        .app-cvs-num-field:focus-within,
        .app-cvs-compact-input:focus {
          border-color: var(--ds-accent) !important;
          box-shadow: var(--ds-focus-ring);
        }
        .app-cvs-align-btn { border-color: var(--ds-hairline); }
        .app-cvs-align-btn:hover { border-color: var(--ds-border-subtle); }
        .app-cvs-pin {
          border: 1px solid var(--ds-border-subtle);
          box-shadow: var(--ds-shadow-md), 0 0 0 1px color-mix(in srgb, var(--ds-accent) 30%, transparent);
        }
        .app-cvs-status-bar { border-color: var(--ds-hairline); }
        .app-cvs-dim-pill { box-shadow: var(--ds-shadow-sm); border: none; }
        .app-cvs-swatch-pill { border-color: var(--ds-hairline); }
      </style>

      <div class="app-cvs-stage">
        <div class="ds-window app-cvs-window">
          <header class="app-cvs-toolbar">
            <div class="app-cvs-toolbar-left">
              <div class="app-cvs-toolgroup" role="toolbar" aria-label="Canvas tools" data-toolgroup></div>
            </div>

            <div class="app-cvs-toolbar-center">
              <div class="app-cvs-crumb" title="Design Systems / ${esc(themeName)} Kit">
                <span class="app-cvs-crumb-muted">Design Systems /</span>
                <span class="app-cvs-crumb-title">${esc(themeName)} Kit</span>
              </div>
              <div class="app-cvs-zoom" role="group" aria-label="Zoom controls">
                <button type="button" class="app-cvs-zoom-btn" data-zoom="out" aria-label="Zoom out">−</button>
                <button type="button" class="app-cvs-zoom-btn app-cvs-zoom-val" data-zoom="reset" title="Reset zoom to 100%" data-zoom-label>100%</button>
                <button type="button" class="app-cvs-zoom-btn" data-zoom="in" aria-label="Zoom in">+</button>
              </div>
            </div>

            <div class="app-cvs-toolbar-right">
              <div class="app-cvs-avatars" aria-label="Active collaborators">
                <span class="ds-avatar app-cvs-avatar" title="Alex Kim — Editing">AK</span>
                <span class="ds-avatar app-cvs-avatar app-cvs-avatar-b" title="Maya Rivera — Viewing">MR</span>
                <span class="ds-avatar app-cvs-avatar app-cvs-avatar-c" title="Jordan Lee — Viewing">JL</span>
              </div>
              <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-add-layer>+ Add Layer</button>
              <button type="button" class="ds-btn ds-btn-primary ds-btn-sm" data-export-css>Export CSS</button>
            </div>
          </header>

          <div class="app-cvs-body">
            <aside class="ds-sidebar app-cvs-left" aria-label="Layers and tokens">
              <div class="ds-tabs app-cvs-panel-tabs" role="tablist">
                <button type="button" role="tab" class="ds-tab app-cvs-panel-tab is-active" aria-selected="true" data-left-tab="layers">Layers</button>
                <button type="button" role="tab" class="ds-tab app-cvs-panel-tab" aria-selected="false" data-left-tab="tokens">Tokens</button>
              </div>
              <div class="app-cvs-left-scroll" data-left-content></div>
            </aside>

            <main class="app-cvs-workspace" data-workspace aria-label="Interactive dot-grid artboard">
              <div class="app-cvs-artboard-scaler" data-artboard-scaler>
                <div class="app-cvs-artboard-wrap" data-artboard-wrap>
                  <div class="app-cvs-artboard-label">
                    <span class="app-cvs-artboard-title">Desktop / Hero Card • 480×360</span>
                    <span class="ds-mono" data-layer-count>6 layers</span>
                  </div>
                  <div class="app-cvs-artboard" data-artboard>
                    <div class="app-cvs-artboard-clip" data-artboard-layers></div>
                    <div data-artboard-overlay></div>
                  </div>
                </div>
              </div>
              <div class="app-cvs-status-bar" data-status-bar>
                Tool: Select • Drag unlocked layers to move
              </div>
            </main>

            <aside class="app-cvs-right" aria-label="Properties inspector" data-inspector></aside>
          </div>

          <div class="app-cvs-toast" role="status" aria-live="polite" data-toast></div>
        </div>
      </div>
    `;

    const toolGroupEl = container.querySelector('[data-toolgroup]');
    const zoomLabelEl = container.querySelector('[data-zoom-label]');
    const leftContentEl = container.querySelector('[data-left-content]');
    const workspaceEl = container.querySelector('[data-workspace]');
    const artboardScalerEl = container.querySelector('[data-artboard-scaler]');
    const artboardWrapEl = container.querySelector('[data-artboard-wrap]');
    const artboardEl = container.querySelector('[data-artboard]');
    const artboardLayersEl = container.querySelector('[data-artboard-layers]');
    const artboardOverlayEl = container.querySelector('[data-artboard-overlay]');
    const layerCountEl = container.querySelector('[data-layer-count]');
    const statusBarEl = container.querySelector('[data-status-bar]');
    const inspectorEl = container.querySelector('[data-inspector]');
    const toastEl = container.querySelector('[data-toast]');

    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.classList.remove('is-visible');
      }, 2100);
    }

    function getSelectedLayer() {
      return layers.find((l) => l.id === selectedId) || null;
    }

    function getEffectiveScale() {
      const rect = artboardEl.getBoundingClientRect();
      return rect.width > 0 ? rect.width / ARTBOARD_W : zoom / 100;
    }

    function updateArtboardScale() {
      if (!workspaceEl || !artboardWrapEl || !artboardScalerEl) return;
      const cs = getComputedStyle(workspaceEl);
      const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      const availW = workspaceEl.clientWidth - padX;
      const fitScale = availW > 40 ? clamp(availW / ARTBOARD_W, 0.45, 1) : 1;
      const totalScale = (zoom / 100) * fitScale;
      const naturalH = artboardWrapEl.offsetHeight || (ARTBOARD_H + 32);

      artboardWrapEl.style.transform = `scale(${totalScale})`;
      artboardScalerEl.style.width = `${Math.floor(ARTBOARD_W * totalScale)}px`;
      artboardScalerEl.style.height = `${Math.ceil(naturalH * totalScale)}px`;
    }

    function renderToolbar() {
      toolGroupEl.innerHTML = TOOLS.map((t) => `
        <button
          type="button"
          class="app-cvs-toolbtn ${activeTool === t.id ? 'is-active' : ''}"
          data-tool="${t.id}"
          title="${esc(t.label)} (${t.shortcut})"
          aria-label="${esc(t.label)}"
          aria-pressed="${activeTool === t.id}"
        >${t.icon}</button>
      `).join('');

      zoomLabelEl.textContent = `${zoom}%`;
      updateArtboardScale();
      workspaceEl.classList.toggle('is-create-cursor', activeTool !== 'select');

      const toolObj = TOOLS.find((t) => t.id === activeTool);
      if (activeTool === 'select') {
        statusBarEl.textContent = 'Select tool • Click or drag unlocked layers';
      } else if (activeTool === 'comment') {
        statusBarEl.textContent = 'Comment tool • Click artboard to drop a pin';
      } else {
        statusBarEl.textContent = `${toolObj ? toolObj.label : 'Create'} tool • Click artboard to place layer`;
      }
    }

    function renderLeftPanel() {
      container.querySelectorAll('[data-left-tab]').forEach((btn) => {
        const isOn = btn.dataset.leftTab === leftTab;
        btn.classList.toggle('is-active', isOn);
        btn.setAttribute('aria-selected', String(isOn));
      });

      const selected = getSelectedLayer();

      if (leftTab === 'layers') {
        const ordered = [...layers].reverse();
        leftContentEl.innerHTML = `
          <div class="app-cvs-section-meta">
            <span>Hero Card</span>
            <span class="ds-mono">${layers.length}</span>
          </div>
          ${ordered.map((layer) => `
            <div
              class="app-cvs-layer-row ${layer.id === selectedId ? 'is-selected' : ''} ${layer.visible ? '' : 'is-hidden'}"
              data-select-layer="${esc(layer.id)}"
              role="button"
              tabindex="0"
            >
              <div class="app-cvs-layer-main">
                <span class="app-cvs-layer-glyph" aria-hidden="true">${layerTypeGlyph(layer.type)}</span>
                <span class="app-cvs-layer-name">${esc(layer.name)}</span>
              </div>
              <div class="app-cvs-layer-actions">
                <button
                  type="button"
                  class="app-cvs-icon-btn ${layer.visible ? '' : 'is-active'}"
                  data-toggle-vis="${esc(layer.id)}"
                  title="${layer.visible ? 'Hide layer' : 'Show layer'}"
                  aria-label="${layer.visible ? 'Hide' : 'Show'} ${esc(layer.name)}"
                >${layer.visible ? ICONS.eyeOn : ICONS.eyeOff}</button>
                <button
                  type="button"
                  class="app-cvs-icon-btn ${layer.locked ? 'is-active' : ''}"
                  data-toggle-lock="${esc(layer.id)}"
                  title="${layer.locked ? 'Unlock layer' : 'Lock layer'}"
                  aria-label="${layer.locked ? 'Unlock' : 'Lock'} ${esc(layer.name)}"
                >${layer.locked ? ICONS.lockOn : ICONS.lockOff}</button>
              </div>
            </div>
          `).join('')}
        `;
      } else {
        leftContentEl.innerHTML = `
          <div class="app-cvs-section-meta">
            <span>Brand Fill Tokens</span>
            <span>Click to apply</span>
          </div>
          <div class="app-cvs-token-list">
            ${PANEL_TOKENS.map((tok) => {
              const isMatch = selected && selected.fill === tok.id;
              return `
                <button
                  type="button"
                  class="app-cvs-token-pill ${isMatch ? 'is-active' : ''}"
                  data-apply-token="${tok.id}"
                  title="Apply var(${tok.token}) to selected layer"
                >
                  <span class="app-cvs-token-dot" style="background: var(${tok.token});"></span>
                  <div style="min-width:0;">
                    <div class="app-cvs-token-name">${esc(tok.token)}</div>
                    <div class="app-cvs-token-role">${esc(tok.role)}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }
    }

    function computeLayerStyle(layer) {
      const fillDef = getFillDef(layer.fill);
      const isNone = layer.fill === 'none';
      const bg = isNone ? 'transparent' : fillDef.bg;
      const fg = isNone ? 'var(--ds-text)' : fillDef.fg;
      const border = layer.border
        ? `var(--ds-border-width, 1px) solid ${layer.fill === 'surface' || layer.fill === 'subtle' || isNone ? 'var(--ds-border-strong)' : 'color-mix(in srgb, var(--ds-text) 18%, transparent)'}`
        : 'none';
      const shadow = layer.shadow ? 'var(--ds-shadow-md)' : 'none';
      const pad = layer.type === 'cta' || layer.type === 'badge'
        ? '0 14px'
        : layer.type === 'text'
          ? '2px 4px'
          : '0';
      const justify = layer.align === 'center' ? 'center' : layer.align === 'right' ? 'flex-end' : 'flex-start';

      return [
        `left:${layer.x}px`,
        `top:${layer.y}px`,
        `width:${layer.w}px`,
        `height:${layer.h}px`,
        `border-radius:${layer.radius}px`,
        `opacity:${(layer.opacity / 100).toFixed(2)}`,
        `background:${bg}`,
        `color:${fg}`,
        `border:${border}`,
        `box-shadow:${shadow}`,
        `padding:${pad}`,
        `justify-content:${justify}`,
        `font-weight:${layer.fontWeight || 600}`,
        `font-size:${layer.fontSize || 13}px`,
        `text-align:${layer.align || 'left'}`,
      ].join(';');
    }

    function renderArtboard() {
      layerCountEl.textContent = `${layers.length} ${layers.length === 1 ? 'layer' : 'layers'}`;

      artboardLayersEl.innerHTML = layers.map((layer) => {
        if (!layer.visible) return '';
        const textHtml = isTextLayer(layer)
          ? `<span class="app-cvs-el-text ${layer.id === 'hero-heading' ? 'app-cvs-el-heading' : ''}">${esc(layer.text)}</span>`
          : layer.type === 'shape'
            ? `<span class="app-cvs-el-shape-ring"></span>`
            : '';

        return `
          <div
            class="app-cvs-el ${layer.locked ? 'is-locked' : 'is-interactive'}"
            data-canvas-layer="${esc(layer.id)}"
            style="${computeLayerStyle(layer)}"
            title="${esc(layer.name)}${layer.locked ? ' (Locked)' : ''}"
          >${textHtml}</div>
        `;
      }).join('');

      const selected = getSelectedLayer();
      let overlayHtml = '';

      if (selected && selected.visible) {
        overlayHtml += `
          <div
            class="app-cvs-selbox ${selected.locked ? 'is-locked' : ''}"
            data-selbox
            style="left:${selected.x}px;top:${selected.y}px;width:${selected.w}px;height:${selected.h}px;"
          >
            <span class="app-cvs-handle nw"></span>
            <span class="app-cvs-handle ne"></span>
            <span class="app-cvs-handle sw"></span>
            <span class="app-cvs-handle se" data-resize-se title="Drag to resize"></span>
            <span class="app-cvs-dim-pill" data-dim-pill>${Math.round(selected.w)} × ${Math.round(selected.h)}${selected.locked ? ' • Locked' : ''}</span>
          </div>
        `;
      }

      overlayHtml += comments.map((c) => `
        <button
          type="button"
          class="app-cvs-pin"
          data-comment-pin="${esc(c.id)}"
          style="left:${c.x}px;top:${c.y}px;"
          title="Click to resolve comment"
        >
          <span class="app-cvs-pin-dot">${esc(c.initials)}</span>
          <span>${esc(c.text)}</span>
        </button>
      `).join('');

      artboardOverlayEl.innerHTML = overlayHtml;
    }

    function syncLiveLayerDom(layer) {
      const el = artboardLayersEl.querySelector(`[data-canvas-layer="${CSS.escape(layer.id)}"]`);
      if (el) {
        el.setAttribute('style', computeLayerStyle(layer));
        const textSpan = el.querySelector('.app-cvs-el-text');
        if (textSpan && isTextLayer(layer)) {
          textSpan.textContent = layer.text;
        }
      }
      const selBox = artboardOverlayEl.querySelector('[data-selbox]');
      if (selBox && layer.id === selectedId) {
        selBox.style.left = `${layer.x}px`;
        selBox.style.top = `${layer.y}px`;
        selBox.style.width = `${layer.w}px`;
        selBox.style.height = `${layer.h}px`;
        const pill = selBox.querySelector('[data-dim-pill]');
        if (pill) {
          pill.textContent = `${Math.round(layer.w)} × ${Math.round(layer.h)}${layer.locked ? ' • Locked' : ''}`;
        }
      }
    }

    function syncInspectorCoords(layer) {
      ['x', 'y', 'w', 'h'].forEach((prop) => {
        const input = inspectorEl.querySelector(`[data-prop-num="${prop}"]`);
        if (input && document.activeElement !== input) {
          input.value = String(Math.round(layer[prop]));
        }
      });
    }

    function renderInspector() {
      const layer = getSelectedLayer();
      if (!layer) {
        inspectorEl.innerHTML = `
          <div class="app-cvs-insp-head">
            <span class="app-cvs-insp-name">Artboard</span>
            <span class="ds-badge">480×360</span>
          </div>
          <div class="app-cvs-empty">
            <div>Select any layer on the artboard or in the Layers tree to inspect and edit its live properties.</div>
            <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-add-layer>+ Add Layer</button>
          </div>
        `;
        return;
      }

      const showText = isTextLayer(layer);
      const swatchIds = ['accent', 'secondary', 'surface', 'subtle', 'success', 'warning', 'danger', 'none'];

      inspectorEl.innerHTML = `
        <div class="app-cvs-insp-head">
          <span class="app-cvs-insp-name">${esc(layer.name)}</span>
          <span class="ds-badge ds-badge-accent">${esc(layer.type)}</span>
        </div>

        <div class="app-cvs-insp-sec">
          <div class="app-cvs-insp-title">
            <span>Layout</span>
            <span class="ds-mono">${layer.locked ? 'Locked' : 'Unlocked'}</span>
          </div>
          <div class="app-cvs-grid-xy">
            ${[
              { key: 'x', label: 'X' },
              { key: 'y', label: 'Y' },
              { key: 'w', label: 'W' },
              { key: 'h', label: 'H' },
            ].map((f) => `
              <label class="app-cvs-num-field">
                <span class="app-cvs-num-prefix">${f.label}</span>
                <input
                  type="number"
                  class="ds-input app-cvs-num-input"
                  value="${Math.round(layer[f.key])}"
                  data-prop-num="${f.key}"
                  aria-label="${f.label} coordinate"
                  ${layer.locked ? 'disabled' : ''}
                />
              </label>
            `).join('')}
          </div>
          <div class="app-cvs-align-row" role="group" aria-label="Horizontal alignment">
            <button type="button" class="app-cvs-align-btn" data-align="left" title="Align left" ${layer.locked ? 'disabled' : ''}>${ICONS.alignLeft} Left</button>
            <button type="button" class="app-cvs-align-btn" data-align="center" title="Align center" ${layer.locked ? 'disabled' : ''}>${ICONS.alignCenter} Center</button>
            <button type="button" class="app-cvs-align-btn" data-align="right" title="Align right" ${layer.locked ? 'disabled' : ''}>${ICONS.alignRight} Right</button>
          </div>
        </div>

        <div class="app-cvs-insp-sec">
          <div class="app-cvs-insp-title"><span>Appearance</span></div>
          <div class="app-cvs-slider-row">
            <div class="app-cvs-slider-head">
              <span>Corner Radius</span>
              <span class="app-cvs-slider-val" data-readout="radius">${layer.radius}px</span>
            </div>
            <input
              type="range"
              class="ds-slider"
              min="0"
              max="99"
              step="1"
              value="${layer.radius}"
              data-prop-slider="radius"
              aria-label="Corner radius"
            />
          </div>
          <div class="app-cvs-slider-row">
            <div class="app-cvs-slider-head">
              <span>Opacity</span>
              <span class="app-cvs-slider-val" data-readout="opacity">${layer.opacity}%</span>
            </div>
            <input
              type="range"
              class="ds-slider"
              min="10"
              max="100"
              step="1"
              value="${layer.opacity}"
              data-prop-slider="opacity"
              aria-label="Opacity"
            />
          </div>
        </div>

        <div class="app-cvs-insp-sec">
          <div class="app-cvs-insp-title"><span>Fill &amp; Stroke</span></div>
          <div class="app-cvs-swatches">
            ${swatchIds.map((id) => {
              const def = getFillDef(id);
              const dotStyle = id === 'none'
                ? 'background: repeating-linear-gradient(45deg, var(--ds-surface-inset) 0 3px, var(--ds-border-strong) 3px 6px);'
                : `background: ${def.bg};`;
              return `
                <button
                  type="button"
                  class="app-cvs-swatch-pill ${layer.fill === id ? 'is-active' : ''}"
                  data-prop-fill="${id}"
                  title="Fill: ${esc(def.label)} (${esc(def.token)})"
                >
                  <span class="app-cvs-swatch-dot" style="${dotStyle}"></span>
                  <span>${esc(def.label)}</span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="app-cvs-toggle-row">
            <span>Show Border</span>
            <button
              type="button"
              role="switch"
              aria-checked="${layer.border}"
              class="ds-toggle ${layer.border ? 'is-on' : ''}"
              data-prop-toggle="border"
              aria-label="Show Border"
            ></button>
          </div>

          <div class="app-cvs-toggle-row">
            <span>Drop Shadow</span>
            <button
              type="button"
              role="switch"
              aria-checked="${layer.shadow}"
              class="ds-toggle ${layer.shadow ? 'is-on' : ''}"
              data-prop-toggle="shadow"
              aria-label="Drop Shadow"
            ></button>
          </div>
        </div>

        ${showText ? `
          <div class="app-cvs-insp-sec">
            <div class="app-cvs-insp-title"><span>Text</span></div>
            <input
              type="text"
              class="ds-input app-cvs-compact-input"
              value="${esc(layer.text)}"
              data-prop-text
              aria-label="Layer text content"
              placeholder="Enter text..."
            />
            <select class="ds-select app-cvs-compact-input" data-prop-weight aria-label="Font weight">
              ${[400, 500, 600, 700, 800].map((w) => `
                <option value="${w}" ${Number(layer.fontWeight) === w ? 'selected' : ''}>Weight ${w}</option>
              `).join('')}
            </select>
          </div>
        ` : ''}

        <div class="app-cvs-insp-sec" style="border-bottom:none;">
          <div class="app-cvs-insp-title"><span>Actions</span></div>
          <div class="app-cvs-actions-grid">
            <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-layer-duplicate>Duplicate</button>
            <button type="button" class="ds-btn ds-btn-danger ds-btn-sm" data-layer-delete>Delete</button>
          </div>
        </div>
      `;
    }

    function renderAll() {
      renderToolbar();
      renderLeftPanel();
      renderArtboard();
      renderInspector();
    }

    function addNewLayer(kind = 'rect', coords = null) {
      const idx = layerSeq++;
      const isText = kind === 'text';
      const isFrame = kind === 'frame';
      const w = isText ? 156 : isFrame ? 180 : 112;
      const h = isText ? 36 : isFrame ? 110 : 68;
      const x = coords
        ? clamp(Math.round(coords.x - w / 2), 8, ARTBOARD_W - w - 8)
        : clamp(64 + ((idx * 22) % 240), 16, ARTBOARD_W - w - 16);
      const y = coords
        ? clamp(Math.round(coords.y - h / 2), 8, ARTBOARD_H - h - 8)
        : clamp(64 + ((idx * 18) % 180), 16, ARTBOARD_H - h - 16);

      const newLayer = {
        id: `layer-${Date.now()}-${idx}`,
        name: isText ? `Text ${idx}` : isFrame ? `Frame ${idx}` : `Rectangle ${idx}`,
        type: isText ? 'text' : isFrame ? 'frame' : 'shape',
        x,
        y,
        w,
        h,
        radius: isText ? 6 : isFrame ? 14 : 12,
        opacity: 100,
        fill: isText ? 'none' : isFrame ? 'surface' : 'accent',
        border: isFrame,
        shadow: !isText,
        visible: true,
        locked: false,
        text: isText ? 'New Headline' : '',
        fontWeight: isText ? 700 : 600,
        fontSize: isText ? 18 : 13,
        align: isText ? 'left' : 'center',
      };

      layers.push(newLayer);
      selectedId = newLayer.id;
      activeTool = 'select';
      renderAll();
      showToast(`Added ${newLayer.name}`);
    }

    function duplicateSelected() {
      const layer = getSelectedLayer();
      if (!layer) return;
      const copy = {
        ...layer,
        id: `layer-${Date.now()}-${layerSeq++}`,
        name: `${layer.name} Copy`,
        x: clamp(layer.x + 16, 0, ARTBOARD_W - layer.w),
        y: clamp(layer.y + 16, 0, ARTBOARD_H - layer.h),
        locked: false,
      };
      layers.push(copy);
      selectedId = copy.id;
      renderAll();
      showToast(`Duplicated ${layer.name}`);
    }

    function deleteSelected() {
      const layer = getSelectedLayer();
      if (!layer) return;
      const name = layer.name;
      layers = layers.filter((l) => l.id !== layer.id);
      selectedId = layers.length ? layers[layers.length - 1].id : null;
      renderAll();
      showToast(`Deleted ${name}`);
    }

    /* ---------- Pointer Drag & Resize on Artboard ---------- */
    let dragState = null;

    artboardEl.addEventListener('pointerdown', (e) => {
      const resizeHandle = e.target.closest('[data-resize-se]');
      if (resizeHandle) {
        const layer = getSelectedLayer();
        if (!layer || layer.locked) return;
        e.preventDefault();
        e.stopPropagation();
        dragState = {
          mode: 'resize',
          layer,
          startX: e.clientX,
          startY: e.clientY,
          origW: layer.w,
          origH: layer.h,
        };
        return;
      }

      const pin = e.target.closest('[data-comment-pin]');
      if (pin) return;

      if (activeTool === 'rect' || activeTool === 'frame' || activeTool === 'text') {
        const rect = artboardEl.getBoundingClientRect();
        const scale = getEffectiveScale();
        const x = (e.clientX - rect.left) / scale;
        const y = (e.clientY - rect.top) / scale;
        addNewLayer(activeTool, { x, y });
        return;
      }

      if (activeTool === 'comment') {
        const rect = artboardEl.getBoundingClientRect();
        const scale = getEffectiveScale();
        const x = clamp(Math.round((e.clientX - rect.left) / scale), 28, ARTBOARD_W - 28);
        const y = clamp(Math.round((e.clientY - rect.top) / scale), 32, ARTBOARD_H - 12);
        comments.push({
          id: `c-${Date.now()}`,
          x,
          y,
          initials: 'YOU',
          text: `Note #${comments.length + 1}`,
        });
        activeTool = 'select';
        renderAll();
        showToast('Added comment pin');
        return;
      }

      const layerEl = e.target.closest('[data-canvas-layer]');
      if (!layerEl) {
        selectedId = null;
        renderLeftPanel();
        renderArtboard();
        renderInspector();
        return;
      }

      const id = layerEl.dataset.canvasLayer;
      const layer = layers.find((l) => l.id === id);
      if (!layer) return;

      if (selectedId !== id) {
        selectedId = id;
        renderLeftPanel();
        renderArtboard();
        renderInspector();
      }

      if (layer.locked) return;

      e.preventDefault();
      dragState = {
        mode: 'move',
        layer,
        startX: e.clientX,
        startY: e.clientY,
        origX: layer.x,
        origY: layer.y,
      };
      const liveEl = artboardLayersEl.querySelector(`[data-canvas-layer="${CSS.escape(layer.id)}"]`);
      if (liveEl) liveEl.classList.add('is-dragging');
    }, { signal });

    window.addEventListener('pointermove', (e) => {
      if (!dragState) return;
      const scale = getEffectiveScale();
      const dx = (e.clientX - dragState.startX) / scale;
      const dy = (e.clientY - dragState.startY) / scale;
      const { layer } = dragState;

      if (dragState.mode === 'move') {
        layer.x = clamp(Math.round(dragState.origX + dx), -layer.w + 24, ARTBOARD_W - 24);
        layer.y = clamp(Math.round(dragState.origY + dy), -layer.h + 24, ARTBOARD_H - 24);
      } else if (dragState.mode === 'resize') {
        layer.w = clamp(Math.round(dragState.origW + dx), 28, ARTBOARD_W);
        layer.h = clamp(Math.round(dragState.origH + dy), 24, ARTBOARD_H);
      }

      syncLiveLayerDom(layer);
      syncInspectorCoords(layer);
    }, { signal });

    window.addEventListener('pointerup', () => {
      if (!dragState) return;
      const liveEl = artboardLayersEl.querySelector(`[data-canvas-layer="${CSS.escape(dragState.layer.id)}"]`);
      if (liveEl) liveEl.classList.remove('is-dragging');
      dragState = null;
    }, { signal });

    /* ---------- Click Delegation ---------- */
    container.addEventListener('click', (e) => {
      const toolBtn = e.target.closest('[data-tool]');
      if (toolBtn) {
        activeTool = toolBtn.dataset.tool;
        renderToolbar();
        return;
      }

      const zoomBtn = e.target.closest('[data-zoom]');
      if (zoomBtn) {
        const dir = zoomBtn.dataset.zoom;
        if (dir === 'in') zoom = clamp(zoom + 10, MIN_ZOOM, MAX_ZOOM);
        else if (dir === 'out') zoom = clamp(zoom - 10, MIN_ZOOM, MAX_ZOOM);
        else zoom = 100;
        renderToolbar();
        return;
      }

      if (e.target.closest('[data-add-layer]')) {
        addNewLayer(activeTool === 'text' ? 'text' : activeTool === 'frame' ? 'frame' : 'rect');
        return;
      }

      if (e.target.closest('[data-export-css]')) {
        if (typeof ctx.openInspector === 'function') {
          ctx.openInspector();
          showToast(`Opened ${themeName} CSS Inspector`);
        } else {
          showToast(`Exported ${layers.length} layers for ${themeName}`);
        }
        return;
      }

      const tabBtn = e.target.closest('[data-left-tab]');
      if (tabBtn) {
        leftTab = tabBtn.dataset.leftTab;
        renderLeftPanel();
        return;
      }

      const visBtn = e.target.closest('[data-toggle-vis]');
      if (visBtn) {
        e.stopPropagation();
        const layer = layers.find((l) => l.id === visBtn.dataset.toggleVis);
        if (layer) {
          layer.visible = !layer.visible;
          renderLeftPanel();
          renderArtboard();
        }
        return;
      }

      const lockBtn = e.target.closest('[data-toggle-lock]');
      if (lockBtn) {
        e.stopPropagation();
        const layer = layers.find((l) => l.id === lockBtn.dataset.toggleLock);
        if (layer) {
          layer.locked = !layer.locked;
          renderLeftPanel();
          renderArtboard();
          if (layer.id === selectedId) renderInspector();
        }
        return;
      }

      const layerRow = e.target.closest('[data-select-layer]');
      if (layerRow) {
        selectedId = layerRow.dataset.selectLayer;
        renderLeftPanel();
        renderArtboard();
        renderInspector();
        return;
      }

      const tokenBtn = e.target.closest('[data-apply-token]');
      if (tokenBtn) {
        const layer = getSelectedLayer();
        if (!layer) {
          showToast('Select a layer first');
          return;
        }
        layer.fill = tokenBtn.dataset.applyToken;
        syncLiveLayerDom(layer);
        renderLeftPanel();
        renderInspector();
        showToast(`Applied ${getFillDef(layer.fill).token} to ${layer.name}`);
        return;
      }

      const pinBtn = e.target.closest('[data-comment-pin]');
      if (pinBtn) {
        const cid = pinBtn.dataset.commentPin;
        comments = comments.filter((c) => c.id !== cid);
        renderArtboard();
        showToast('Resolved comment pin');
        return;
      }

      const alignBtn = e.target.closest('[data-align]');
      if (alignBtn) {
        const layer = getSelectedLayer();
        if (!layer || layer.locked) return;
        const mode = alignBtn.dataset.align;
        if (mode === 'left') layer.x = 24;
        else if (mode === 'center') layer.x = Math.round((ARTBOARD_W - layer.w) / 2);
        else if (mode === 'right') layer.x = ARTBOARD_W - 24 - layer.w;
        syncLiveLayerDom(layer);
        syncInspectorCoords(layer);
        return;
      }

      const fillBtn = e.target.closest('[data-prop-fill]');
      if (fillBtn) {
        const layer = getSelectedLayer();
        if (!layer) return;
        layer.fill = fillBtn.dataset.propFill;
        syncLiveLayerDom(layer);
        renderLeftPanel();
        renderInspector();
        return;
      }

      const toggleBtn = e.target.closest('[data-prop-toggle]');
      if (toggleBtn) {
        const layer = getSelectedLayer();
        if (!layer) return;
        const prop = toggleBtn.dataset.propToggle;
        layer[prop] = !layer[prop];
        syncLiveLayerDom(layer);
        renderInspector();
        return;
      }

      if (e.target.closest('[data-layer-duplicate]')) {
        duplicateSelected();
        return;
      }

      if (e.target.closest('[data-layer-delete]')) {
        deleteSelected();
      }
    }, { signal });

    /* ---------- Live Input & Slider Binding ---------- */
    container.addEventListener('input', (e) => {
      const layer = getSelectedLayer();
      if (!layer) return;

      const numInput = e.target.closest('[data-prop-num]');
      if (numInput) {
        const prop = numInput.dataset.propNum;
        const parsed = Number(numInput.value);
        if (!Number.isFinite(parsed)) return;
        if (prop === 'w') layer.w = clamp(parsed, 24, ARTBOARD_W);
        else if (prop === 'h') layer.h = clamp(parsed, 20, ARTBOARD_H);
        else if (prop === 'x') layer.x = clamp(parsed, -ARTBOARD_W, ARTBOARD_W);
        else if (prop === 'y') layer.y = clamp(parsed, -ARTBOARD_H, ARTBOARD_H);
        syncLiveLayerDom(layer);
        return;
      }

      const slider = e.target.closest('[data-prop-slider]');
      if (slider) {
        const prop = slider.dataset.propSlider;
        const val = Number(slider.value);
        layer[prop] = val;
        const readout = inspectorEl.querySelector(`[data-readout="${prop}"]`);
        if (readout) {
          readout.textContent = prop === 'radius' ? `${val}px` : `${val}%`;
        }
        syncLiveLayerDom(layer);
        return;
      }

      const textInput = e.target.closest('[data-prop-text]');
      if (textInput) {
        layer.text = textInput.value;
        syncLiveLayerDom(layer);
      }
    }, { signal });

    container.addEventListener('change', (e) => {
      const layer = getSelectedLayer();
      if (!layer) return;

      const weightSelect = e.target.closest('[data-prop-weight]');
      if (weightSelect) {
        layer.fontWeight = Number(weightSelect.value) || 600;
        syncLiveLayerDom(layer);
      }
    }, { signal });

    /* ---------- Isolate Keystrokes inside Inputs/Selects ---------- */
    container.addEventListener('keydown', (e) => {
      if (e.target.matches('input, select, textarea')) {
        e.stopPropagation();
      }
    }, { signal });

    let workspaceRO = null;
    if (typeof ResizeObserver === 'function' && workspaceEl) {
      workspaceRO = new ResizeObserver(() => {
        updateArtboardScale();
      });
      workspaceRO.observe(workspaceEl);
    }

    renderAll();

    return () => {
      clearTimeout(toastTimer);
      if (workspaceRO) workspaceRO.disconnect();
      ac.abort();
    };
  },
};
