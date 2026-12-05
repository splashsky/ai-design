function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function copyText(text) {
  const value = String(text ?? '');
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    return true;
  } catch {
    return false;
  }
}

function parseRgbString(str) {
  if (!str) return null;
  const s = str.trim();
  // rgb(r, g, b) / rgba(r, g, b, a) / rgb(r g b / a)
  const rgbMatch = s.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (rgbMatch) {
    return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
  }
  // color(srgb r g b) where channels are 0..1
  const srgbMatch = s.match(/^color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/i);
  if (srgbMatch) {
    return [
      Math.round(Number(srgbMatch[1]) * 255),
      Math.round(Number(srgbMatch[2]) * 255),
      Math.round(Number(srgbMatch[3]) * 255),
    ];
  }
  return null;
}

function relativeLuminance([r, g, b]) {
  const toLinear = (c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(rgb1, rgb2) {
  if (!rgb1 || !rgb2) return null;
  const l1 = relativeLuminance(rgb1);
  const l2 = relativeLuminance(rgb2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function wcagGrade(ratio) {
  if (ratio == null) return { label: '—', badgeClass: '' };
  if (ratio >= 7) return { label: 'AAA', badgeClass: 'ds-badge-success' };
  if (ratio >= 4.5) return { label: 'AA', badgeClass: 'ds-badge-success' };
  if (ratio >= 3) return { label: 'AA Large', badgeClass: 'ds-badge-warning' };
  return { label: 'Low', badgeClass: 'ds-badge-danger' };
}

function formatWidgetLanguage(raw) {
  const cleaned = String(raw ?? '')
    .trim()
    .replace(/^['"]+|['"]+$/g, '')
    .trim();
  if (!cleaned) return 'Standard';
  return cleaned
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

const COLOR_TOKENS = [
  { token: '--ds-bg', role: 'Page Canvas' },
  { token: '--ds-bg-subtle', role: 'Subtle Canvas' },
  { token: '--ds-surface', role: 'Card Surface' },
  { token: '--ds-surface-elevated', role: 'Elevated Surface' },
  { token: '--ds-text', role: 'Primary Text' },
  { token: '--ds-text-secondary', role: 'Secondary Text' },
  { token: '--ds-text-muted', role: 'Muted Metadata' },
  { token: '--ds-accent', role: 'Primary Accent' },
  { token: '--ds-accent-hover', role: 'Accent Hover' },
  { token: '--ds-accent-secondary', role: 'Secondary Accent' },
  { token: '--ds-border', role: 'Default Border' },
  { token: '--ds-success', role: 'Status Success' },
  { token: '--ds-warning', role: 'Status Warning' },
  { token: '--ds-danger', role: 'Status Danger' },
  { token: '--ds-info', role: 'Status Info' },
];

const CONTRAST_PAIRS = [
  { key: 'text-bg', label: 'Text on BG', fg: '--ds-text', bg: '--ds-bg' },
  { key: 'text-surface', label: 'Text on Surface', fg: '--ds-text', bg: '--ds-surface' },
  { key: 'on-accent', label: 'On-Accent on Accent', fg: '--ds-text-on-accent', bg: '--ds-accent' },
];

const RADIUS_TOKENS = [
  { token: '--ds-radius-sm', label: 'Small' },
  { token: '--ds-radius-md', label: 'Medium' },
  { token: '--ds-radius-lg', label: 'Large' },
  { token: '--ds-radius-btn', label: 'Button' },
];

const SHADOW_TOKENS = [
  { token: '--ds-shadow-sm', label: 'Elevation SM' },
  { token: '--ds-shadow-md', label: 'Elevation MD' },
  { token: '--ds-shadow-lg', label: 'Elevation LG' },
];

const TYPE_SPECIMENS = [
  { key: 'display', label: 'Display', cls: 'ds-display', sample: 'Crafted for Scale', tag: 'div' },
  { key: 'h1', label: 'Heading 1', cls: 'ds-h1', sample: 'Semantic Design Systems', tag: 'div' },
  { key: 'h2', label: 'Heading 2', cls: 'ds-h2', sample: 'Component Hierarchy & Tokens', tag: 'div' },
  { key: 'h3', label: 'Heading 3', cls: 'ds-h3', sample: 'Interactive Surface Elevation', tag: 'div' },
  { key: 'lead', label: 'Lead', cls: 'ds-lead', sample: 'A unified visual contract across three hundred distinct brand identities.', tag: 'div' },
  { key: 'body', label: 'Body', cls: 'app-spec-sample-body', sample: 'Body copy balances legibility, rhythm, and contrast across dense dashboards and editorial essays.', tag: 'div' },
  { key: 'muted', label: 'Small / Muted', cls: 'app-spec-sample-muted', sample: 'Updated 2 minutes ago • WCAG AA verified contrast', tag: 'div' },
  { key: 'label', label: 'Label', cls: 'app-spec-sample-label', sample: 'SECTION METADATA • TOKEN ROLE', tag: 'div' },
  { key: 'mono', label: 'Monospace', cls: 'app-spec-sample-mono', sample: 'var(--ds-accent) /* 4.5:1 contrast */', tag: 'div' },
];

const TAB_PANELS = {
  overview: {
    title: 'Contract Compliance',
    body: 'All interactive components inherit surface, border, radius, typography, and motion tokens directly from .ds-stage without hardcoded brand hex values.',
  },
  tokens: {
    title: 'Semantic Mapping',
    body: 'Brand primitives map cleanly to standardized --ds-* roles so switching themes re-skins marketing sites, editorial blogs, and specs instantaneously.',
  },
  accessibility: {
    title: 'Accessibility Guardrails',
    body: 'Focus rings bind to --ds-focus-ring, interactive controls preserve keyboard navigation, and status indicators pair color with explicit text labels.',
  },
};

export default {
  id: 'spec',
  label: 'Spec & CSS',
  description: 'Interactive component playground, live computed color tokens, WCAG contrast checker, elevation & radius specimen, and raw design.css.',

  mount(container, ctx = {}) {
    const controller = new AbortController();
    const { signal } = controller;
    const theme = ctx.theme || {
      name: 'Active Theme',
      category: 'Design System',
      mode: 'light',
      tagline: 'Live computed design token specification and component specimen.',
    };
    const cssText = ctx.cssText || '/* No design.css loaded */';
    const cssLines = cssText.split('\n').length;
    const cssKb = (new Blob([cssText]).size / 1024).toFixed(1);

    let activeTab = 'overview';
    let isLoadingDemo = false;
    let buttonClicks = 0;
    let activeSegmented = 'Comfortable';
    let progressPct = 68;
    let rafId = null;

    const styles = `
      <style>
        .app-spec {
          background: var(--ds-bg);
          color: var(--ds-text);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-base);
          line-height: var(--ds-body-line-height);
          min-height: 100%;
          padding-bottom: var(--ds-space-12);
          overflow-x: clip;
        }
        .app-spec * { box-sizing: border-box; }
        .app-spec-wrap {
          width: 100%;
          max-width: 1140px;
          margin: 0 auto;
          padding-inline: var(--ds-stage-pad-x);
        }
        .app-spec-banner {
          padding-block: var(--ds-stage-pad-y);
          border-bottom: var(--ds-border-width) solid var(--ds-divider-soft);
          background: var(--ds-bg-subtle);
        }
        .app-spec-banner-card {
          padding: var(--ds-card-pad);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-grid-gap);
          flex-wrap: wrap;
        }
        .app-spec-banner-copy {
          flex: 1 1 320px;
          min-width: 0;
          max-width: 620px;
        }
        .app-spec-banner-badges {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          margin-bottom: var(--ds-space-3);
        }
        .app-spec-banner-title {
          margin: 0 0 var(--ds-space-2);
          overflow-wrap: break-word;
        }
        .app-spec-banner-sub {
          margin: 0;
          font-size: var(--ds-text-base);
          color: var(--ds-text-secondary);
          overflow-wrap: break-word;
        }
        .app-spec-banner-actions {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .app-spec-section {
          padding-top: var(--ds-section-gap);
        }
        .app-spec-sec-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
          margin-bottom: var(--ds-space-4);
        }
        .app-spec-sec-head > div {
          min-width: 0;
        }
        .app-spec-sec-title {
          margin: 0;
        }
        .app-spec-sec-sub {
          margin: var(--ds-space-1) 0 0;
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
          overflow-wrap: break-word;
        }
        .app-spec-raw-meta {
          font-variant-numeric: tabular-nums;
        }
        .app-spec-contrast-strip {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--ds-space-3);
          margin-bottom: var(--ds-space-4);
        }
        .app-spec-contrast-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          padding: var(--ds-panel-pad);
          min-width: 0;
        }
        .app-spec-contrast-left {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          min-width: 0;
        }
        .app-spec-contrast-info {
          min-width: 0;
        }
        .app-spec-contrast-label {
          font-size: var(--ds-text-sm);
          font-weight: 600;
          color: var(--ds-text);
          overflow-wrap: break-word;
        }
        .app-spec-contrast-ratio {
          font-size: var(--ds-text-xs);
          font-family: var(--ds-font-mono);
          font-variant-numeric: tabular-nums;
          color: var(--ds-text-muted);
        }
        .app-spec-contrast-chip {
          width: 36px;
          height: 36px;
          border-radius: var(--ds-radius-sm);
          border: var(--ds-border-width) solid var(--ds-hairline);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: var(--ds-text-sm);
          flex-shrink: 0;
        }
        .app-spec-swatch-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: var(--ds-space-3);
        }
        .app-spec-swatch {
          padding: 0;
          overflow: hidden;
          text-align: left;
          cursor: pointer;
          width: 100%;
          min-width: 0;
          font: inherit;
          color: var(--ds-text);
          display: flex;
          flex-direction: column;
          transition: transform 120ms ease, border-color 120ms ease;
        }
        .app-spec-swatch:hover {
          transform: translateY(-2px);
          border-color: var(--ds-accent);
        }
        .app-spec-swatch-color {
          height: calc(58px * var(--ds-density, 1));
          min-height: 48px;
          width: 100%;
          border-bottom: var(--ds-border-width) solid var(--ds-divider-soft);
          position: relative;
        }
        .app-spec-swatch-copied {
          position: absolute;
          right: var(--ds-space-2);
          top: var(--ds-space-2);
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          padding: 2px var(--ds-space-2);
          border-radius: var(--ds-radius-pill);
          background: var(--ds-surface);
          color: var(--ds-text);
          border: var(--ds-border-width) solid var(--ds-hairline);
        }
        .app-spec-swatch-meta {
          padding: var(--ds-space-3);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-1);
          min-width: 0;
        }
        .app-spec-token-name {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          font-weight: 600;
          color: var(--ds-text);
          overflow-wrap: anywhere;
          line-height: 1.3;
        }
        .app-spec-token-val {
          font-family: var(--ds-font-mono);
          font-variant-numeric: tabular-nums;
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-muted);
          overflow-wrap: break-word;
          line-height: 1.35;
        }
        .app-spec-token-role {
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-secondary);
          overflow-wrap: break-word;
        }
        .app-spec-shape-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--ds-grid-gap);
        }
        .app-spec-radius-row {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: var(--ds-space-3);
        }
        .app-spec-radius-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--ds-space-2);
          text-align: center;
          min-width: 0;
        }
        .app-spec-radius-box {
          width: 56px;
          height: 56px;
          background: var(--ds-accent-soft);
          border: 2px solid var(--ds-accent);
        }
        .app-spec-radius-label {
          font-size: var(--ds-text-xs);
          font-weight: 600;
          color: var(--ds-text);
        }
        .app-spec-shadow-row {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--ds-space-3);
        }
        .app-spec-shadow-box {
          padding: var(--ds-panel-pad);
          border-radius: var(--ds-radius-md);
          background: var(--ds-surface-elevated);
          border: var(--ds-border-width) solid var(--ds-hairline);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-1);
          min-height: 92px;
          min-width: 0;
          justify-content: center;
        }
        .app-spec-shadow-label {
          font-size: var(--ds-text-sm);
          color: var(--ds-text);
        }
        .app-spec-type-list {
          display: flex;
          flex-direction: column;
          overflow: hidden;
          padding: 0;
        }
        .app-spec-type-row {
          display: grid;
          grid-template-columns: 200px minmax(0, 1fr);
          gap: var(--ds-space-5);
          align-items: center;
          padding: var(--ds-card-pad);
          border-bottom: var(--ds-border-width) solid var(--ds-divider-soft);
        }
        .app-spec-type-row:last-child {
          border-bottom: none;
        }
        .app-spec-type-meta {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-1);
          min-width: 0;
          padding-right: var(--ds-space-3);
          border-right: var(--ds-border-width) solid var(--ds-divider-soft);
        }
        .app-spec-type-label {
          font-size: var(--ds-text-sm);
          font-weight: 600;
          color: var(--ds-text);
        }
        .app-spec-type-info {
          font-family: var(--ds-font-mono);
          font-variant-numeric: tabular-nums;
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-muted);
          overflow-wrap: break-word;
          line-height: 1.4;
        }
        .app-spec-type-preview {
          margin: 0;
          min-width: 0;
          overflow-wrap: break-word;
        }
        .app-spec-sample-body {
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-base);
          line-height: var(--ds-body-line-height);
        }
        .app-spec-sample-muted {
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
        }
        .app-spec-sample-label {
          font-size: var(--ds-text-xs);
          font-weight: 700;
          text-transform: var(--ds-label-transform);
          letter-spacing: var(--ds-label-tracking);
          color: var(--ds-text-secondary);
        }
        .app-spec-sample-mono {
          font-family: var(--ds-font-mono);
          font-variant-numeric: tabular-nums;
          font-size: var(--ds-text-sm);
          background: var(--ds-surface-inset);
          padding: var(--ds-space-2) var(--ds-space-3);
          border-radius: var(--ds-radius-sm);
          display: inline-block;
          max-width: 100%;
          overflow-wrap: anywhere;
        }
        .app-spec-gallery-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--ds-grid-gap);
        }
        .app-spec-panel {
          padding: var(--ds-card-pad);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-4);
          min-width: 0;
        }
        .app-spec-panel-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .app-spec-panel-actions {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .app-spec-mono-badge {
          font-family: var(--ds-font-mono);
          font-variant-numeric: tabular-nums;
        }
        .app-spec-reset-btn {
          min-height: 28px;
          padding: 0 var(--ds-space-2);
          font-size: var(--ds-text-xs);
        }
        .app-spec-subhead {
          margin: var(--ds-space-2) 0 0;
        }
        .app-spec-row {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .app-spec-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--ds-space-3);
        }
        .app-spec-field {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          min-width: 0;
        }
        .app-spec-field-label {
          font-size: var(--ds-text-xs);
          font-weight: 600;
          color: var(--ds-text-secondary);
        }
        .app-spec-textarea {
          min-height: 68px;
        }
        .app-spec-focused-demo {
          box-shadow: var(--ds-focus-ring);
          border-color: var(--ds-accent);
        }
        .app-spec-control-block {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          padding: var(--ds-panel-pad);
          border-radius: var(--ds-radius-md);
          border: var(--ds-border-width) solid var(--ds-hairline);
          background: var(--ds-bg-subtle);
          min-width: 0;
        }
        .app-spec-control-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .app-spec-control-block .ds-segmented {
          max-width: 100%;
          flex-wrap: wrap;
        }
        .app-spec-check-row {
          display: flex;
          align-items: center;
          gap: var(--ds-space-4);
          flex-wrap: wrap;
          font-size: var(--ds-text-sm);
        }
        .app-spec-check-label {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          cursor: pointer;
          color: var(--ds-text-secondary);
          user-select: none;
        }
        .app-spec-toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
        }
        .app-spec-toggle-item {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
        }
        .app-spec-toggle-label {
          font-size: var(--ds-text-sm);
          color: var(--ds-text-secondary);
        }
        .app-spec-tabs {
          max-width: 100%;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }
        .app-spec-tab-body {
          margin: var(--ds-space-2) 0 0;
          font-size: var(--ds-text-sm);
          color: var(--ds-text-secondary);
          overflow-wrap: break-word;
        }
        .app-spec-kbd-list {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
        }
        .app-spec-kbd-item {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          font-size: var(--ds-text-xs);
          color: var(--ds-text-secondary);
        }
        .app-spec-alerts {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
        }
        .app-spec-alert-info { border-left: 3px solid var(--ds-info); }
        .app-spec-alert-success { border-left: 3px solid var(--ds-success); }
        .app-spec-alert-warning { border-left: 3px solid var(--ds-warning); }
        .app-spec-alert-danger { border-left: 3px solid var(--ds-danger); }
        .app-spec-surface-card {
          padding: var(--ds-card-pad);
          min-width: 0;
        }
        .app-spec-surface-badge {
          margin-bottom: var(--ds-space-3);
        }
        .app-spec-surface-title {
          margin: 0 0 var(--ds-space-2);
        }
        .app-spec-surface-desc {
          margin: 0;
          font-size: var(--ds-text-sm);
          color: var(--ds-text-secondary);
          overflow-wrap: break-word;
        }
        .app-spec-table-card {
          padding: 0;
          overflow: hidden;
        }
        .app-spec-table-card .ds-table {
          min-width: 520px;
        }
        .app-spec-table-num {
          font-family: var(--ds-font-mono);
          font-variant-numeric: tabular-nums;
        }
        .app-spec-raw-box {
          margin: 0;
          max-height: 360px;
          max-width: 100%;
          overflow: auto;
          font-size: var(--ds-text-xs);
          line-height: 1.55;
        }
        @keyframes app-spec-spin {
          to { transform: rotate(360deg); }
        }
        .app-spec-spinner {
          width: 14px;
          height: 14px;
          border: 2px solid currentColor;
          border-right-color: transparent;
          border-radius: 999px;
          display: inline-block;
          animation: app-spec-spin 650ms linear infinite;
        }

        @container ds-stage (max-width: 1020px) {
          .app-spec-swatch-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
          .app-spec-type-row {
            grid-template-columns: 170px minmax(0, 1fr);
            gap: var(--ds-space-4);
          }
        }

        @container ds-stage (max-width: 840px) {
          .app-spec-swatch-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .app-spec-contrast-strip {
            grid-template-columns: 1fr;
          }
          .app-spec-shape-grid {
            grid-template-columns: 1fr;
          }
          .app-spec-gallery-grid {
            grid-template-columns: 1fr;
          }
          .app-spec-type-row {
            grid-template-columns: 150px minmax(0, 1fr);
            gap: var(--ds-space-4);
          }
        }

        @container ds-stage (max-width: 560px) {
          .app-spec-banner-actions {
            width: 100%;
          }
          .app-spec-banner-actions .ds-btn {
            flex: 1 1 auto;
          }
          .app-spec-swatch-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: var(--ds-space-2);
          }
          .app-spec-swatch-meta {
            padding: var(--ds-space-2);
          }
          .app-spec-radius-row {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .app-spec-shadow-row {
            grid-template-columns: 1fr;
          }
          .app-spec-type-row {
            grid-template-columns: 1fr;
            gap: var(--ds-space-2);
            padding: var(--ds-panel-pad);
          }
          .app-spec-type-meta {
            padding-right: 0;
            padding-bottom: var(--ds-space-2);
            border-right: none;
            border-bottom: var(--ds-border-width) solid var(--ds-divider-soft);
          }
          .app-spec-form-grid {
            grid-template-columns: 1fr;
          }
          .app-spec-toggle-row {
            flex-direction: column;
            align-items: flex-start;
          }
          .app-spec-contrast-card {
            flex-wrap: wrap;
          }
        }
      </style>
    `;

    container.innerHTML = `
      ${styles}
      <div class="app-spec">
        <header class="app-spec-banner">
          <div class="app-spec-wrap">
            <div class="ds-card ds-card-featured app-spec-banner-card">
              <div class="app-spec-banner-copy">
                <div class="app-spec-banner-badges">
                  ${theme.category ? `<span class="ds-badge">${esc(theme.category)}</span>` : ''}
                  <span class="ds-badge ds-badge-accent" data-mode-badge>${esc(theme.mode || 'light')} mode</span>
                  <span class="ds-badge" data-widget-lang-badge>Widget: Standard</span>
                </div>
                <h1 class="ds-h1 app-spec-banner-title">${esc(theme.name)} Design System</h1>
                <p class="app-spec-banner-sub">
                  ${esc(theme.tagline || 'Live computed tokens, typography scale, and semantic component specimen.')}
                </p>
              </div>
              <div class="app-spec-banner-actions">
                <button type="button" class="ds-btn ds-btn-secondary" data-action="inspector">Open Full Inspector</button>
                <button type="button" class="ds-btn ds-btn-ghost" data-action="random">Random Style</button>
                <button type="button" class="ds-btn ds-btn-primary" data-copy-css>Copy design.css</button>
              </div>
            </div>
          </div>
        </header>

        <div class="app-spec-wrap">
          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <div>
                <h2 class="ds-h2 app-spec-sec-title">Computed Color Palette &amp; WCAG Contrast</h2>
                <p class="app-spec-sec-sub">
                  Live values read from <code>.ds-stage</code> via <code>getComputedStyle</code>. Click any swatch to copy.
                </p>
              </div>
              <span class="ds-badge app-spec-mono-badge">${COLOR_TOKENS.length} Semantic Tokens</span>
            </div>

            <div class="app-spec-contrast-strip" aria-label="Live WCAG contrast ratios">
              ${CONTRAST_PAIRS.map(
                (pair) => `
                <div class="ds-card app-spec-contrast-card" data-contrast-card="${esc(pair.key)}">
                  <div class="app-spec-contrast-left">
                    <span class="app-spec-contrast-chip" style="background:var(${esc(pair.bg)});color:var(${esc(pair.fg)});">Aa</span>
                    <div class="app-spec-contrast-info">
                      <div class="app-spec-contrast-label">${esc(pair.label)}</div>
                      <div class="app-spec-contrast-ratio" data-contrast-ratio="${esc(pair.key)}">measuring…</div>
                    </div>
                  </div>
                  <span class="ds-badge" data-contrast-grade="${esc(pair.key)}">—</span>
                </div>`
              ).join('')}
            </div>

            <div class="app-spec-swatch-grid">
              ${COLOR_TOKENS.map(
                (item) => `
                <button type="button" class="ds-card app-spec-swatch" data-swatch-token="${esc(item.token)}" title="Click to copy ${esc(item.token)} value">
                  <div class="app-spec-swatch-color" style="background:var(${esc(item.token)});">
                    <span class="app-spec-swatch-copied" data-copied-badge hidden>Copied!</span>
                  </div>
                  <div class="app-spec-swatch-meta">
                    <span class="app-spec-token-name">${esc(item.token)}</span>
                    <span class="app-spec-token-val" data-token-val="${esc(item.token)}">computing…</span>
                    <span class="app-spec-token-role">${esc(item.role)}</span>
                  </div>
                </button>`
              ).join('')}
            </div>
          </section>

          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <div>
                <h2 class="ds-h2 app-spec-sec-title">Elevation &amp; Radius Specimen</h2>
                <p class="app-spec-sec-sub">
                  Resolved corner radii and shadow layers defining the brand's spatial feel.
                </p>
              </div>
            </div>

            <div class="app-spec-shape-grid">
              <div class="ds-card app-spec-panel">
                <div class="app-spec-panel-head">
                  <h3 class="ds-h3 app-spec-sec-title">Corner Radii</h3>
                  <span class="ds-badge app-spec-mono-badge">4 Tokens</span>
                </div>
                <div class="app-spec-radius-row">
                  ${RADIUS_TOKENS.map(
                    (r) => `
                    <div class="app-spec-radius-item">
                      <div class="app-spec-radius-box" style="border-radius:var(${esc(r.token)});" data-radius-box="${esc(r.token)}"></div>
                      <div class="app-spec-radius-label">${esc(r.label)}</div>
                      <div class="app-spec-token-val" data-radius-val="${esc(r.token)}">…</div>
                    </div>`
                  ).join('')}
                </div>
              </div>

              <div class="ds-card app-spec-panel">
                <div class="app-spec-panel-head">
                  <h3 class="ds-h3 app-spec-sec-title">Elevation Shadows</h3>
                  <span class="ds-badge app-spec-mono-badge">3 Layers</span>
                </div>
                <div class="app-spec-shadow-row">
                  ${SHADOW_TOKENS.map(
                    (s) => `
                    <div class="app-spec-shadow-box" style="box-shadow:var(${esc(s.token)});" data-shadow-box="${esc(s.token)}">
                      <strong class="app-spec-shadow-label">${esc(s.label)}</strong>
                      <span class="app-spec-token-val" data-shadow-val="${esc(s.token)}">…</span>
                    </div>`
                  ).join('')}
                </div>
              </div>
            </div>
          </section>

          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <div>
                <h2 class="ds-h2 app-spec-sec-title">Typography Scale Specimen</h2>
                <p class="app-spec-sec-sub">
                  Resolved computed <code>font-family</code> and <code>font-size</code> for every hierarchy level.
                </p>
              </div>
            </div>

            <div class="ds-card app-spec-type-list">
              ${TYPE_SPECIMENS.map(
                (spec) => `
                <div class="app-spec-type-row">
                  <div class="app-spec-type-meta">
                    <strong class="app-spec-type-label">${esc(spec.label)}</strong>
                    <span class="app-spec-type-info" data-type-meta="${esc(spec.key)}">measuring…</span>
                  </div>
                  <${spec.tag} class="${esc(spec.cls)} app-spec-type-preview" data-type-sample="${esc(spec.key)}">${esc(spec.sample)}</${spec.tag}>
                </div>`
              ).join('')}
            </div>
          </section>

          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <div>
                <h2 class="ds-h2 app-spec-sec-title">Interactive Component Gallery</h2>
                <p class="app-spec-sec-sub">
                  Every control below is interactive and styled purely through <code>.ds-*</code> contract classes.
                </p>
              </div>
            </div>

            <div class="app-spec-gallery-grid">
              <div class="ds-card app-spec-panel">
                <div class="app-spec-panel-head">
                  <h3 class="ds-h3 app-spec-sec-title">Button State Matrix</h3>
                  <div class="app-spec-panel-actions">
                    <span class="ds-badge ds-badge-accent app-spec-mono-badge" data-btn-clicks>Clicks: 0</span>
                    <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm app-spec-reset-btn" data-reset-clicks>Reset</button>
                  </div>
                </div>
                <div class="app-spec-row">
                  <button type="button" class="ds-btn ds-btn-primary" data-demo-click>Primary</button>
                  <button type="button" class="ds-btn ds-btn-secondary" data-demo-click>Secondary</button>
                  <button type="button" class="ds-btn ds-btn-ghost" data-demo-click>Ghost</button>
                  <button type="button" class="ds-btn ds-btn-danger" data-demo-click>Danger</button>
                </div>
                <div class="app-spec-row">
                  <button type="button" class="ds-btn ds-btn-primary ds-btn-sm" data-demo-click>Small</button>
                  <button type="button" class="ds-btn ds-btn-secondary" disabled>Disabled</button>
                  <button type="button" class="ds-btn ds-btn-primary" data-loading-demo>Loading State</button>
                </div>

                <h3 class="ds-h3 app-spec-subhead">Badges &amp; Pills</h3>
                <div class="app-spec-row">
                  <span class="ds-badge">Default</span>
                  <span class="ds-badge ds-badge-accent">Accent</span>
                  <span class="ds-badge ds-badge-success">Success</span>
                  <span class="ds-badge ds-badge-warning">Warning</span>
                  <span class="ds-badge ds-badge-danger">Danger</span>
                </div>

                <div class="app-spec-control-block">
                  <div class="app-spec-control-head">
                    <span class="app-spec-field-label">Segmented Control</span>
                    <span class="ds-badge" data-seg-val>${esc(activeSegmented)}</span>
                  </div>
                  <div class="ds-segmented" role="group" aria-label="Density mode">
                    <button type="button" class="${activeSegmented === 'Compact' ? 'is-active' : ''}" data-seg-opt="Compact">Compact</button>
                    <button type="button" class="${activeSegmented === 'Comfortable' ? 'is-active' : ''}" data-seg-opt="Comfortable">Comfortable</button>
                    <button type="button" class="${activeSegmented === 'Airy' ? 'is-active' : ''}" data-seg-opt="Airy">Airy</button>
                  </div>
                </div>
              </div>

              <div class="ds-card app-spec-panel">
                <div class="app-spec-panel-head">
                  <h3 class="ds-h3 app-spec-sec-title">Live Form Controls Sandbox</h3>
                  <span class="ds-badge">Interactive</span>
                </div>

                <div class="app-spec-form-grid">
                  <label class="app-spec-field">
                    <span class="app-spec-field-label">Text Input</span>
                    <input type="text" class="ds-input" placeholder="Enter workspace name" />
                  </label>
                  <label class="app-spec-field">
                    <span class="app-spec-field-label">Select Dropdown</span>
                    <select class="ds-select">
                      <option>Production (US-East)</option>
                      <option>Staging (EU-Central)</option>
                      <option>Edge Mesh (Global)</option>
                    </select>
                  </label>
                </div>

                <label class="app-spec-field">
                  <span class="app-spec-field-label">Textarea</span>
                  <textarea class="ds-textarea app-spec-textarea" rows="2" placeholder="Write release notes or token annotations..."></textarea>
                </label>

                <div class="app-spec-control-block">
                  <div class="app-spec-control-head">
                    <span class="app-spec-field-label">Checkboxes</span>
                    <span class="ds-badge ds-badge-accent app-spec-mono-badge" data-check-count>2 / 3 selected</span>
                  </div>
                  <div class="app-spec-check-row">
                    <label class="app-spec-check-label">
                      <input type="checkbox" class="ds-checkbox" data-demo-check checked />
                      <span>Semantic tokens</span>
                    </label>
                    <label class="app-spec-check-label">
                      <input type="checkbox" class="ds-checkbox" data-demo-check checked />
                      <span>Focus rings</span>
                    </label>
                    <label class="app-spec-check-label">
                      <input type="checkbox" class="ds-checkbox" data-demo-check />
                      <span>Reduced motion</span>
                    </label>
                  </div>
                </div>

                <div class="app-spec-control-block">
                  <div class="app-spec-control-head">
                    <span class="app-spec-field-label">Radio Group</span>
                    <span class="ds-badge" data-radio-val>Semantic</span>
                  </div>
                  <div class="app-spec-check-row" role="radiogroup" aria-label="Token strictness">
                    <label class="app-spec-check-label">
                      <input type="radio" class="ds-radio" name="spec-radio" value="Semantic" checked data-demo-radio />
                      <span>Semantic</span>
                    </label>
                    <label class="app-spec-check-label">
                      <input type="radio" class="ds-radio" name="spec-radio" value="Strict" data-demo-radio />
                      <span>Strict</span>
                    </label>
                    <label class="app-spec-check-label">
                      <input type="radio" class="ds-radio" name="spec-radio" value="Adaptive" data-demo-radio />
                      <span>Adaptive</span>
                    </label>
                  </div>
                </div>

                <div class="app-spec-control-block">
                  <div class="app-spec-toggle-row">
                    <div class="app-spec-toggle-item">
                      <button type="button" role="switch" class="ds-toggle is-on" aria-checked="true" aria-label="Auto-sync theme" data-demo-toggle="sync"></button>
                      <span class="app-spec-toggle-label">Auto-sync theme</span>
                      <span class="ds-badge ds-badge-success" data-toggle-status="sync">On</span>
                    </div>
                    <div class="app-spec-toggle-item">
                      <button type="button" role="switch" class="ds-toggle" aria-checked="false" aria-label="High contrast" data-demo-toggle="contrast"></button>
                      <span class="app-spec-toggle-label">High contrast</span>
                      <span class="ds-badge" data-toggle-status="contrast">Off</span>
                    </div>
                  </div>
                </div>

                <label class="app-spec-field">
                  <div class="app-spec-control-head">
                    <span class="app-spec-field-label">Range Slider</span>
                    <span class="ds-badge ds-badge-accent app-spec-mono-badge"><span data-range-val>100</span>%</span>
                  </div>
                  <input type="range" class="ds-slider" min="75" max="125" value="100" data-range-input />
                </label>
              </div>

              <div class="ds-card app-spec-panel">
                <h3 class="ds-h3 app-spec-sec-title">Interactive Tabs</h3>
                <div class="ds-tabs app-spec-tabs" role="tablist" aria-label="Specimen tabs">
                  <button type="button" class="ds-tab is-active" data-spec-tab="overview" role="tab" aria-selected="true">Overview</button>
                  <button type="button" class="ds-tab" data-spec-tab="tokens" role="tab" aria-selected="false">Tokens</button>
                  <button type="button" class="ds-tab" data-spec-tab="accessibility" role="tab" aria-selected="false">Accessibility</button>
                </div>
                <div class="ds-well" data-spec-tab-panel>
                  <strong>${esc(TAB_PANELS.overview.title)}</strong>
                  <p class="app-spec-tab-body">${esc(TAB_PANELS.overview.body)}</p>
                </div>

                <div class="app-spec-control-block">
                  <div class="app-spec-control-head">
                    <span class="app-spec-field-label">Progress Indicator</span>
                    <div class="app-spec-panel-actions">
                      <span class="ds-badge ds-badge-accent app-spec-mono-badge" data-progress-val>68%</span>
                      <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm app-spec-reset-btn" data-progress-step>Step +16%</button>
                    </div>
                  </div>
                  <div class="ds-progress" role="progressbar" aria-label="Token coverage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="68" data-demo-progress>
                    <span style="width:68%;transition:width 220ms ease;"></span>
                  </div>
                </div>

                <div class="app-spec-control-block">
                  <span class="app-spec-field-label">Keyboard Shortcuts</span>
                  <div class="app-spec-kbd-list">
                    <span class="app-spec-kbd-item"><kbd class="ds-kbd">⌘</kbd><kbd class="ds-kbd">K</kbd> <span>Search</span></span>
                    <span class="app-spec-kbd-item"><kbd class="ds-kbd">⇧</kbd><kbd class="ds-kbd">D</kbd> <span>Light / Dark</span></span>
                    <span class="app-spec-kbd-item"><kbd class="ds-kbd">R</kbd> <span>Random</span></span>
                  </div>
                </div>
              </div>

              <div class="ds-card app-spec-panel">
                <h3 class="ds-h3 app-spec-sec-title">Alerts &amp; Feedback</h3>
                <div class="app-spec-alerts">
                  <div class="ds-alert app-spec-alert-info"><strong>Info:</strong> Theme variables inherit from <code>.ds-stage</code>.</div>
                  <div class="ds-alert app-spec-alert-success"><strong>Success:</strong> All 15 semantic color tokens resolved.</div>
                  <div class="ds-alert app-spec-alert-warning"><strong>Warning:</strong> Custom overrides should stay scoped to <code>.ds-stage</code>.</div>
                  <div class="ds-alert app-spec-alert-danger"><strong>Danger:</strong> Never hardcode hex values inside showcase apps.</div>
                </div>
              </div>
            </div>
          </section>

          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <h2 class="ds-h2 app-spec-sec-title">Cards &amp; Surface Hierarchy</h2>
            </div>
            <div class="ds-grid-3">
              <div class="ds-card app-spec-surface-card">
                <span class="ds-badge app-spec-surface-badge">.ds-card</span>
                <h3 class="ds-h3 app-spec-surface-title">Standard Surface</h3>
                <p class="app-spec-surface-desc">Default container using <code>--ds-surface</code>, standard border width, and subtle elevation.</p>
              </div>
              <div class="ds-card ds-card-featured app-spec-surface-card">
                <span class="ds-badge ds-badge-accent app-spec-surface-badge">.ds-card-featured</span>
                <h3 class="ds-h3 app-spec-surface-title">Featured Elevation</h3>
                <p class="app-spec-surface-desc">Highlighted tier for primary CTAs, pricing plans, and focal preview panels.</p>
              </div>
              <div class="ds-well app-spec-surface-card">
                <span class="ds-badge app-spec-surface-badge">.ds-well</span>
                <h3 class="ds-h3 app-spec-surface-title">Inset Well</h3>
                <p class="app-spec-surface-desc">Recessed callout region using <code>--ds-surface-inset</code> for notes and secondary metadata.</p>
              </div>
            </div>
          </section>

          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <h2 class="ds-h2 app-spec-sec-title">Design System Metrics Table</h2>
            </div>
            <div class="ds-card app-spec-table-card">
              <div class="ds-table-wrap">
                <table class="ds-table">
                  <thead>
                    <tr>
                      <th>Token Group</th>
                      <th>Variables</th>
                      <th>Contract Target</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Surface &amp; Canvas</td>
                      <td class="app-spec-table-num">6</td>
                      <td>Layered elevation separation</td>
                      <td><span class="ds-badge ds-badge-success">Verified</span></td>
                    </tr>
                    <tr>
                      <td>Text Hierarchy</td>
                      <td class="app-spec-table-num">5</td>
                      <td>WCAG AA ≥ 4.5:1 contrast</td>
                      <td><span class="ds-badge ds-badge-success">Verified</span></td>
                    </tr>
                    <tr>
                      <td>Brand &amp; Semantic Accents</td>
                      <td class="app-spec-table-num">9</td>
                      <td>Accessible hover &amp; focus states</td>
                      <td><span class="ds-badge ds-badge-accent">Active</span></td>
                    </tr>
                    <tr>
                      <td>Typography &amp; Radii</td>
                      <td class="app-spec-table-num">15</td>
                      <td>Responsive scale &amp; shape language</td>
                      <td><span class="ds-badge ds-badge-success">Verified</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section class="app-spec-section">
            <div class="app-spec-sec-head">
              <div>
                <h2 class="ds-h2 app-spec-sec-title">Raw <code>design.css</code></h2>
                <p class="app-spec-sec-sub app-spec-raw-meta">
                  ${cssLines} lines • ${cssKb} KB
                </p>
              </div>
              <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-copy-css>Copy CSS</button>
            </div>
            <pre class="ds-code app-spec-raw-box"><code>${esc(cssText)}</code></pre>
          </section>
        </div>
      </div>
    `;

    const resolvedColors = new Map();
    const stageEl = container.closest('.ds-stage') || container;

    const measureLiveTokens = () => {
      const computed = getComputedStyle(stageEl);

      // Live Active Mode & Widget Design Language Badges
      const activeMode = (
        stageEl.getAttribute('data-design-mode') ||
        computed.getPropertyValue('--ds-mode').trim() ||
        theme.mode ||
        'light'
      ).toLowerCase();
      const nativeMode = (theme.mode || 'light').toLowerCase();
      const modeBadge = container.querySelector('[data-mode-badge]');
      if (modeBadge) {
        const modeLabel = activeMode.charAt(0).toUpperCase() + activeMode.slice(1);
        modeBadge.textContent = activeMode !== nativeMode ? `${modeLabel} Mode (Alt)` : `${modeLabel} Mode`;
      }
      const widgetLangRaw = computed.getPropertyValue('--ds-widget-language');
      const widgetBadge = container.querySelector('[data-widget-lang-badge]');
      if (widgetBadge) {
        widgetBadge.textContent = `Widget: ${formatWidgetLanguage(widgetLangRaw)}`;
      }

      COLOR_TOKENS.forEach(({ token }) => {
        const raw = computed.getPropertyValue(token).trim() || 'unset';
        resolvedColors.set(token, raw);
        const valEl = container.querySelector(`[data-token-val="${CSS.escape(token)}"]`);
        if (valEl) valEl.textContent = raw;
      });

      // Live WCAG Contrast Checker via getComputedStyle on probe elements
      const probe = document.createElement('span');
      probe.style.position = 'absolute';
      probe.style.visibility = 'hidden';
      probe.style.pointerEvents = 'none';
      container.appendChild(probe);

      const resolveTokenRgb = (token) => {
        probe.style.color = '';
        probe.style.color = `var(${token})`;
        return parseRgbString(getComputedStyle(probe).color);
      };

      CONTRAST_PAIRS.forEach((pair) => {
        const fgRgb = resolveTokenRgb(pair.fg);
        const bgRgb = resolveTokenRgb(pair.bg);
        const ratio = contrastRatio(fgRgb, bgRgb);
        const grade = wcagGrade(ratio);

        const ratioEl = container.querySelector(`[data-contrast-ratio="${CSS.escape(pair.key)}"]`);
        const gradeEl = container.querySelector(`[data-contrast-grade="${CSS.escape(pair.key)}"]`);
        if (ratioEl) {
          ratioEl.textContent = ratio != null ? `${ratio.toFixed(1)}:1` : 'n/a';
        }
        if (gradeEl) {
          gradeEl.textContent = grade.label;
          gradeEl.className = `ds-badge ${grade.badgeClass}`.trim();
        }
      });

      probe.remove();

      // Elevation & Radius Specimens
      RADIUS_TOKENS.forEach((r) => {
        const box = container.querySelector(`[data-radius-box="${CSS.escape(r.token)}"]`);
        const valEl = container.querySelector(`[data-radius-val="${CSS.escape(r.token)}"]`);
        if (valEl) {
          const raw = computed.getPropertyValue(r.token).trim();
          const resolved = box ? getComputedStyle(box).borderTopLeftRadius : raw;
          valEl.textContent = raw || resolved || '0px';
        }
      });

      SHADOW_TOKENS.forEach((s) => {
        const box = container.querySelector(`[data-shadow-box="${CSS.escape(s.token)}"]`);
        const valEl = container.querySelector(`[data-shadow-val="${CSS.escape(s.token)}"]`);
        if (valEl) {
          const raw = computed.getPropertyValue(s.token).trim();
          const resolved = box ? getComputedStyle(box).boxShadow : raw;
          const display = raw || resolved || 'none';
          valEl.textContent = display.length > 42 ? `${display.slice(0, 42)}…` : display;
          valEl.title = display;
        }
      });

      TYPE_SPECIMENS.forEach((spec) => {
        const sampleEl = container.querySelector(`[data-type-sample="${CSS.escape(spec.key)}"]`);
        const metaEl = container.querySelector(`[data-type-meta="${CSS.escape(spec.key)}"]`);
        if (sampleEl && metaEl) {
          const cs = getComputedStyle(sampleEl);
          const primaryFont = (cs.fontFamily || '').split(',')[0].replace(/['"]/g, '').trim();
          metaEl.textContent = `${primaryFont} • ${cs.fontSize} / ${cs.fontWeight}`;
        }
      });
    };

    measureLiveTokens();
    rafId = requestAnimationFrame(measureLiveTokens);

    stageEl.addEventListener(
      'ds:modechange',
      () => {
        measureLiveTokens();
        if (rafId !== null) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(measureLiveTokens);
      },
      { signal }
    );

    const rangeInput = container.querySelector('[data-range-input]');
    if (rangeInput) {
      rangeInput.addEventListener(
        'input',
        () => {
          const readout = container.querySelector('[data-range-val]');
          if (readout) readout.textContent = rangeInput.value;
        },
        { signal }
      );
    }

    container.addEventListener(
      'keydown',
      (e) => {
        if (e.target && e.target.closest('input, textarea, select')) {
          e.stopPropagation();
        }
      },
      { signal }
    );

    container.addEventListener(
      'change',
      (e) => {
        if (e.target.matches('[data-demo-check]')) {
          const checks = Array.from(container.querySelectorAll('[data-demo-check]'));
          const checked = checks.filter((c) => c.checked).length;
          const badge = container.querySelector('[data-check-count]');
          if (badge) badge.textContent = `${checked} / ${checks.length} selected`;
          return;
        }
        if (e.target.matches('[data-demo-radio]')) {
          const badge = container.querySelector('[data-radio-val]');
          if (badge) badge.textContent = e.target.value;
        }
      },
      { signal }
    );

    container.addEventListener(
      'click',
      async (e) => {
        const swatch = e.target.closest('[data-swatch-token]');
        if (swatch) {
          const token = swatch.dataset.swatchToken;
          const val = resolvedColors.get(token) || token;
          await copyText(val);
          const badge = swatch.querySelector('[data-copied-badge]');
          if (badge) {
            badge.hidden = false;
            setTimeout(() => {
              if (badge.isConnected) badge.hidden = true;
            }, 1200);
          }
          return;
        }

        const copyBtn = e.target.closest('[data-copy-css]');
        if (copyBtn) {
          const original = copyBtn.textContent;
          await copyText(cssText);
          copyBtn.textContent = '✓ Copied CSS';
          setTimeout(() => {
            if (copyBtn.isConnected) copyBtn.textContent = original;
          }, 1400);
          return;
        }

        const actionBtn = e.target.closest('[data-action]');
        if (actionBtn) {
          if (actionBtn.dataset.action === 'inspector') ctx.openInspector?.();
          if (actionBtn.dataset.action === 'random') ctx.randomTheme?.();
          return;
        }

        if (e.target.closest('[data-demo-click]')) {
          buttonClicks += 1;
          const counter = container.querySelector('[data-btn-clicks]');
          if (counter) counter.textContent = `Clicks: ${buttonClicks}`;
          return;
        }

        if (e.target.closest('[data-reset-clicks]')) {
          buttonClicks = 0;
          const counter = container.querySelector('[data-btn-clicks]');
          if (counter) counter.textContent = 'Clicks: 0';
          return;
        }

        const loadBtn = e.target.closest('[data-loading-demo]');
        if (loadBtn) {
          isLoadingDemo = !isLoadingDemo;
          buttonClicks += 1;
          const counter = container.querySelector('[data-btn-clicks]');
          if (counter) counter.textContent = `Clicks: ${buttonClicks}`;
          loadBtn.innerHTML = isLoadingDemo
            ? `<span class="app-spec-spinner" aria-hidden="true"></span> Loading…`
            : 'Loading State';
          return;
        }

        const segBtn = e.target.closest('[data-seg-opt]');
        if (segBtn) {
          activeSegmented = segBtn.dataset.segOpt;
          container.querySelectorAll('[data-seg-opt]').forEach((b) => {
            b.classList.toggle('is-active', b.dataset.segOpt === activeSegmented);
          });
          const readout = container.querySelector('[data-seg-val]');
          if (readout) readout.textContent = activeSegmented;
          return;
        }

        const toggleBtn = e.target.closest('[data-demo-toggle]');
        if (toggleBtn) {
          const key = toggleBtn.dataset.demoToggle;
          const next = toggleBtn.getAttribute('aria-checked') !== 'true';
          toggleBtn.setAttribute('aria-checked', String(next));
          toggleBtn.classList.toggle('is-on', next);
          const statusEl = container.querySelector(`[data-toggle-status="${CSS.escape(key)}"]`);
          if (statusEl) {
            statusEl.textContent = next ? 'On' : 'Off';
            statusEl.className = next ? 'ds-badge ds-badge-success' : 'ds-badge';
          }
          return;
        }

        if (e.target.closest('[data-progress-step]')) {
          progressPct = progressPct >= 100 ? 20 : Math.min(100, progressPct + 16);
          const bar = container.querySelector('[data-demo-progress]');
          const fill = bar?.querySelector('span');
          const readout = container.querySelector('[data-progress-val]');
          if (bar) bar.setAttribute('aria-valuenow', String(progressPct));
          if (fill) fill.style.width = `${progressPct}%`;
          if (readout) readout.textContent = `${progressPct}%`;
          return;
        }

        const tabBtn = e.target.closest('[data-spec-tab]');
        if (tabBtn) {
          activeTab = tabBtn.dataset.specTab;
          container.querySelectorAll('[data-spec-tab]').forEach((b) => {
            const active = b.dataset.specTab === activeTab;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', String(active));
          });
          const panel = container.querySelector('[data-spec-tab-panel]');
          const data = TAB_PANELS[activeTab] || TAB_PANELS.overview;
          if (panel) {
            panel.innerHTML = `
              <strong>${esc(data.title)}</strong>
              <p class="app-spec-tab-body">${esc(data.body)}</p>
            `;
          }
        }
      },
      { signal }
    );

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      controller.abort();
    };
  },
};
