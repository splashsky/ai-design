// Workspace / SaaS Operations Dashboard Showcase App
// Uses only --ds-* tokens and .ds-* semantic classes

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const RAIL_ITEMS = [
  { id: 'overview', label: 'Overview', icon: '◫' },
  { id: 'issues', label: 'Issues', icon: '◈' },
  { id: 'deployments', label: 'Deployments', icon: '▲' },
  { id: 'analytics', label: 'Analytics', icon: '▥' },
  { id: 'team', label: 'Team', icon: '◎' },
];

const STATUS_TABS = ['All', 'In Progress', 'In Review', 'Done', 'Blocked'];
const STATUS_OPTIONS = ['In Progress', 'In Review', 'Done', 'Blocked'];

const PRIORITY_RANK = { High: 3, Medium: 2, Low: 1 };
const STATUS_RANK = { Blocked: 4, 'In Progress': 3, 'In Review': 2, Done: 1 };

const INITIAL_ISSUES = [
  {
    id: 'DS-418',
    title: 'Audit WCAG AA contrast across dark-mode theme tokens',
    tag: 'Design',
    priority: 'High',
    assignee: 'AR',
    assigneeName: 'Alex Rivera',
    status: 'In Progress',
    updated: '4m ago',
    updatedMins: 4,
    description: 'Verify foreground/background contrast ratios for --ds-text, --ds-text-muted, and --ds-text-on-accent across all dark-mode themes in the 300-company catalog.',
    subtasks: [
      { id: 'st-1', text: 'Run automated contrast audit on dark themes', done: true },
      { id: 'st-2', text: 'Fix --ds-text-on-accent for bright yellow/lime brands', done: true },
      { id: 'st-3', text: 'Verify focus ring visibility on surface-inset', done: false },
    ],
    comments: [
      { author: 'Maya Kim', initials: 'MK', time: '18m ago', text: 'Flagged 4 neon accent themes where button labels should switch to dark ink.' },
    ],
  },
  {
    id: 'DS-417',
    title: 'Zero-downtime edge cache invalidation for design.css bundles',
    tag: 'Infra',
    priority: 'High',
    assignee: 'MK',
    assigneeName: 'Maya Kim',
    status: 'In Review',
    updated: '22m ago',
    updatedMins: 22,
    description: 'Introduce surrogate-key purging on CDN edge nodes so updated design.css files propagate globally within 250ms without cold-cache spikes.',
    subtasks: [
      { id: 'st-1', text: 'Attach theme slug surrogate keys to CSS responses', done: true },
      { id: 'st-2', text: 'Benchmark p99 purge latency across 38 PoPs', done: true },
      { id: 'st-3', text: 'Sign off canary soak test in ap-northeast-1', done: false },
    ],
    comments: [
      { author: 'Sam Patel', initials: 'SP', time: '35m ago', text: 'Canary hit 0.00% 5xx over the last 10k requests. Ready for final review.' },
    ],
  },
  {
    id: 'DS-416',
    title: 'Add keyboard focus-visible ring tokens to modal primitives',
    tag: 'Design',
    priority: 'Medium',
    assignee: 'JL',
    assigneeName: 'Jordan Lee',
    status: 'In Progress',
    updated: '1h ago',
    updatedMins: 60,
    description: 'Standardize --ds-focus-ring across drawers, dialogs, segmented controls, and icon buttons so keyboard navigation feels crisp across all brands.',
    subtasks: [
      { id: 'st-1', text: 'Audit focus-visible states in stage-base.css', done: true },
      { id: 'st-2', text: 'Add Escape key trap & focus return to drawers', done: false },
    ],
    comments: [],
  },
  {
    id: 'DS-415',
    title: 'Rate-limit token export endpoint for anonymous clients',
    tag: 'Security',
    priority: 'High',
    assignee: 'SP',
    assigneeName: 'Sam Patel',
    status: 'Blocked',
    updated: '2h ago',
    updatedMins: 120,
    description: 'Apply sliding-window token bucket limits (120 req/min) on /api/export while keeping authenticated studio sessions unrestricted.',
    subtasks: [
      { id: 'st-1', text: 'Configure Redis edge counters', done: true },
      { id: 'st-2', text: 'Await security sign-off on Retry-After headers', done: false },
    ],
    comments: [
      { author: 'Elena Cruz', initials: 'EC', time: '1h ago', text: 'Blocked pending legal review on burst headers for enterprise proxies.' },
    ],
  },
  {
    id: 'DS-414',
    title: 'Ship automated visual regression snapshots for 300 brands',
    tag: 'API',
    priority: 'Medium',
    assignee: 'EC',
    assigneeName: 'Elena Cruz',
    status: 'Done',
    updated: '3h ago',
    updatedMins: 180,
    description: 'Capture headless Playwright screenshots for light/dark and desktop/mobile viewports on every PR touching design-md/ stylesheets.',
    subtasks: [
      { id: 'st-1', text: 'Parallelize snapshot workers across 8 shards', done: true },
      { id: 'st-2', text: 'Upload perceptual diff report to PR checks', done: true },
    ],
    comments: [
      { author: 'Alex Rivera', initials: 'AR', time: '3h ago', text: 'All 300 themes rendered cleanly in 48 seconds!' },
    ],
  },
  {
    id: 'DS-413',
    title: 'Optimize tabular numerals & dense row height on data tables',
    tag: 'Design',
    priority: 'Low',
    assignee: 'AR',
    assigneeName: 'Alex Rivera',
    status: 'Done',
    updated: '5h ago',
    updatedMins: 300,
    description: 'Ensure numeric columns use font-variant-numeric: tabular-nums and scale smoothly with --ds-density.',
    subtasks: [
      { id: 'st-1', text: 'Apply tabular-nums to KPI and table IDs', done: true },
      { id: 'st-2', text: 'Verify compact density (0.85) row alignment', done: true },
    ],
    comments: [],
  },
  {
    id: 'DS-412',
    title: 'Stream structured JSON build logs to terminal emulator tab',
    tag: 'Infra',
    priority: 'Medium',
    assignee: 'MK',
    assigneeName: 'Maya Kim',
    status: 'In Review',
    updated: '6h ago',
    updatedMins: 360,
    description: 'Emit timestamped INFO/OK/WARN/ERR frames from the edge build worker so the Terminal showcase app renders live deploy streams.',
    subtasks: [
      { id: 'st-1', text: 'Define log frame schema', done: true },
      { id: 'st-2', text: 'Wire filter chips for severity levels', done: true },
      { id: 'st-3', text: 'Add animated demo stream command', done: false },
    ],
    comments: [],
  },
];

const ANALYTICS_DATA = {
  '7D': {
    total: 154,
    avgDaily: '22.0 / day',
    cycleTime: '1.8 days',
    sla: '99.4%',
    bars: [
      { label: 'Mon', count: 18, pct: 58 },
      { label: 'Tue', count: 24, pct: 77 },
      { label: 'Wed', count: 21, pct: 68 },
      { label: 'Thu', count: 31, pct: 100 },
      { label: 'Fri', count: 27, pct: 87 },
      { label: 'Sat', count: 14, pct: 45 },
      { label: 'Sun', count: 19, pct: 61 },
    ],
  },
  '30D': {
    total: 642,
    avgDaily: '21.4 / day',
    cycleTime: '2.1 days',
    sla: '98.9%',
    bars: [
      { label: 'W1', count: 148, pct: 78 },
      { label: 'W2', count: 162, pct: 86 },
      { label: 'W3', count: 143, pct: 76 },
      { label: 'W4', count: 189, pct: 100 },
    ],
  },
  '90D': {
    total: 1890,
    avgDaily: '21.0 / day',
    cycleTime: '2.3 days',
    sla: '99.1%',
    bars: [
      { label: 'Oct', count: 590, pct: 84 },
      { label: 'Nov', count: 602, pct: 86 },
      { label: 'Dec', count: 698, pct: 100 },
    ],
  },
};

const INITIAL_DEPLOYMENTS = [
  { id: 'dep-us', env: 'Production — us-east-1', commit: 'a84c21f', prevCommit: '971b08c', status: 'Healthy', tone: 'success', progress: 100, time: '6m ago', traffic: '100%' },
  { id: 'dep-eu', env: 'Production — eu-west-1', commit: 'a84c21f', prevCommit: '971b08c', status: 'Healthy', tone: 'success', progress: 100, time: '7m ago', traffic: '100%' },
  { id: 'dep-canary', env: 'Canary — ap-northeast-1', commit: 'f19d04e', prevCommit: 'a84c21f', status: 'Rolling out', tone: 'accent', progress: 72, time: 'Just now', traffic: '25%' },
  { id: 'dep-stage', env: 'Staging — preview-300', commit: '9b2e77a', prevCommit: 'f19d04e', status: 'Verifying', tone: 'warning', progress: 48, time: '12m ago', traffic: 'Internal' },
];

const INITIAL_TEAM = [
  { id: 'tm-ar', initials: 'AR', name: 'Alex Rivera', role: 'Design Systems Lead', tz: 'PST (UTC-8)', online: true, focus: 'Token contrast & typography' },
  { id: 'tm-mk', initials: 'MK', name: 'Maya Kim', role: 'Staff Infra Engineer', tz: 'EST (UTC-5)', online: true, focus: 'Edge CDN & zero-downtime deploys' },
  { id: 'tm-jl', initials: 'JL', name: 'Jordan Lee', role: 'Frontend Architect', tz: 'CST (UTC-6)', online: true, focus: 'Accessibility & keyboard primitives' },
  { id: 'tm-sp', initials: 'SP', name: 'Sam Patel', role: 'Security Engineer', tz: 'GMT (UTC+0)', online: false, focus: 'API rate limiting & auth' },
  { id: 'tm-ec', initials: 'EC', name: 'Elena Cruz', role: 'QA Automation Lead', tz: 'CET (UTC+1)', online: true, focus: 'Visual regression & CI shards' },
  { id: 'tm-pn', initials: 'PN', name: 'Priya Nair', role: 'Product Designer', tz: 'IST (UTC+5:30)', online: false, focus: 'Mobile density & responsive grids' },
];

function nextStatus(current) {
  if (current === 'In Progress') return 'In Review';
  if (current === 'In Review') return 'Done';
  if (current === 'Done') return 'In Progress';
  return 'In Progress';
}

function statusBadgeClass(status) {
  if (status === 'Done') return 'ds-badge ds-badge-success';
  if (status === 'In Review') return 'ds-badge ds-badge-accent';
  if (status === 'Blocked') return 'ds-badge ds-badge-danger';
  return 'ds-badge ds-badge-warning';
}

function priorityBadgeClass(priority) {
  if (priority === 'High') return 'ds-badge ds-badge-danger';
  if (priority === 'Medium') return 'ds-badge ds-badge-warning';
  return 'ds-badge';
}

function parseIssueNum(id) {
  const m = String(id || '').match(/\d+/);
  return m ? Number(m[0]) : 0;
}

export default {
  id: 'dashboard',
  label: 'Dashboard',
  description: 'High-signal SaaS operations workspace with live KPI cards, sortable & bulk-selectable issue tracker, slide-over detail drawer, deployment controls, analytics, and team roster.',

  mount(container, ctx = {}) {
    const theme = ctx.theme || {};
    const themeName = theme.name || theme.slug || 'Design AI';
    const themeSlug = theme.slug || 'workspace';

    let activeRail = 'overview';
    let activeTab = 'All';
    let searchQuery = '';
    let showCreateBar = false;
    let unreadNotifications = 3;
    let nextIssueNum = 419;
    let sortCol = 'id';
    let sortDir = 'desc';
    let selectedIssueId = null;
    let analyticsRange = '7D';
    let deployNotice = '';
    const selectedIds = new Set();

    let issues = INITIAL_ISSUES.map((item) => ({
      ...item,
      subtasks: item.subtasks.map((s) => ({ ...s })),
      comments: item.comments.map((c) => ({ ...c })),
    }));
    let deployments = INITIAL_DEPLOYMENTS.map((d) => ({ ...d }));
    let teamMembers = INITIAL_TEAM.map((m) => ({ ...m }));

    container.innerHTML = `
      <style>
        .app-dash-stage {
          padding: var(--ds-stage-pad-y) var(--ds-stage-pad-x);
          width: 100%;
          max-width: 100%;
          min-width: 0;
        }
        .app-dash-shell {
          position: relative;
          display: grid;
          grid-template-columns: 214px minmax(0, 1fr);
          background: var(--ds-bg);
          color: var(--ds-text);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          border-radius: var(--ds-radius-lg);
          box-shadow: var(--ds-shadow-lg);
          overflow: hidden;
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-base);
          min-height: 640px;
          min-width: 0;
          width: 100%;
          max-width: 100%;
        }
        .app-dash-rail {
          border-right: var(--ds-border-width, 1px) solid var(--ds-hairline);
          padding: var(--ds-space-4) var(--ds-space-3);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: var(--ds-space-4);
          min-width: 0;
        }
        .app-dash-rail-top {
          min-width: 0;
        }
        .app-dash-brand {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          padding: var(--ds-space-1) var(--ds-space-1) var(--ds-space-3);
          border-bottom: 1px solid var(--ds-hairline);
          min-width: 0;
        }
        .app-dash-brand-meta {
          min-width: 0;
          flex: 1;
        }
        .app-dash-brand-name {
          font-weight: 700;
          font-size: var(--ds-text-sm);
          line-height: 1.25;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .app-dash-brand-sub {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .app-dash-logo {
          width: 30px;
          height: 30px;
          border-radius: var(--ds-radius-sm);
          background: var(--ds-accent-gradient, var(--ds-accent));
          color: var(--ds-text-on-accent);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: var(--ds-text-sm);
          flex-shrink: 0;
        }
        .app-dash-rail-nav {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-1);
          margin-top: var(--ds-space-3);
          min-width: 0;
        }
        .app-dash-rail-item {
          appearance: none;
          width: 100%;
          text-align: left;
          border: 1px solid transparent;
          background: transparent;
          color: var(--ds-text-secondary);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-sm);
          font-weight: 500;
          padding: var(--ds-space-2) var(--ds-space-3);
          border-radius: var(--ds-radius-md);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          min-width: 0;
          transition: background 120ms ease, color 120ms ease;
        }
        .app-dash-rail-item-label {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .app-dash-rail-badge {
          font-size: var(--ds-text-2xs);
          font-variant-numeric: tabular-nums;
          flex-shrink: 0;
        }
        .app-dash-rail-item:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }
        .app-dash-rail-item.is-active {
          background: var(--ds-accent-soft);
          color: var(--ds-accent);
          font-weight: 600;
          border-color: color-mix(in srgb, var(--ds-accent) 28%, transparent);
        }
        .app-dash-rail-foot {
          padding: var(--ds-space-3);
          border-radius: var(--ds-radius-md);
          background: var(--ds-surface-hover);
          color: var(--ds-text);
          border: 1px solid var(--ds-border-subtle);
          font-size: var(--ds-text-xs);
          min-width: 0;
        }
        .app-dash-rail-foot-title {
          font-weight: 600;
          margin-bottom: var(--ds-space-1);
        }
        .app-dash-rail-foot-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          color: var(--ds-text-muted);
          font-variant-numeric: tabular-nums;
          flex-wrap: wrap;
        }
        .app-dash-main {
          display: flex;
          flex-direction: column;
          min-width: 0;
          position: relative;
        }
        .app-dash-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
          padding: var(--ds-space-3) var(--ds-space-5);
          background: var(--ds-surface);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-hairline);
          min-width: 0;
        }
        .app-dash-topbar-left {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex: 1 1 200px;
          min-width: 0;
        }
        .app-dash-search {
          width: min(300px, 100%);
          max-width: 100%;
          padding: var(--ds-space-2) var(--ds-space-3);
          font-size: var(--ds-text-sm);
        }
        .app-dash-topbar-right {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-shrink: 0;
        }
        .app-dash-bell {
          position: relative;
          appearance: none;
          width: 36px;
          height: 36px;
          border-radius: var(--ds-radius-btn);
          border: 1px solid var(--ds-border-subtle);
          background: var(--ds-surface);
          color: var(--ds-text);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: var(--ds-text-base);
          flex-shrink: 0;
        }
        .app-dash-bell:hover {
          background: var(--ds-surface-hover);
        }
        .app-dash-bell-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          min-width: 18px;
          height: 18px;
          padding: 0 var(--ds-space-1);
          border-radius: var(--ds-radius-pill);
          background: var(--ds-danger);
          color: var(--ds-text-on-accent);
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .app-dash-content {
          padding: var(--ds-panel-pad) var(--ds-space-5) var(--ds-space-6);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-4);
          min-width: 0;
        }
        .app-dash-view-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
          min-width: 0;
        }
        .app-dash-view-head > div {
          min-width: 0;
        }
        .app-dash-view-title {
          font-family: var(--ds-font-display);
          font-size: var(--ds-text-lg);
          font-weight: var(--ds-heading-weight, 700);
          letter-spacing: var(--ds-heading-tracking, -0.02em);
          color: var(--ds-text);
          line-height: 1.2;
          overflow-wrap: break-word;
        }
        .app-dash-view-sub {
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
          margin-top: 2px;
          font-variant-numeric: tabular-nums;
        }
        .app-dash-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: var(--ds-grid-gap);
        }
        .app-dash-kpi {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          padding: var(--ds-card-pad);
          min-width: 0;
        }
        .app-dash-kpi-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          font-weight: 600;
          min-width: 0;
        }
        .app-dash-kpi-label {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .app-dash-kpi-top .ds-badge {
          flex-shrink: 0;
          font-variant-numeric: tabular-nums;
        }
        .app-dash-kpi-val {
          font-family: var(--ds-font-display);
          font-size: clamp(1.25rem, 2.2cqi, 1.7rem);
          font-weight: var(--ds-heading-weight, 700);
          letter-spacing: var(--ds-heading-tracking, -0.02em);
          line-height: 1.15;
          color: var(--ds-text);
          font-variant-numeric: tabular-nums;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .app-dash-spark {
          display: grid;
          grid-template-columns: repeat(8, 1fr);
          align-items: end;
          gap: 3px;
          height: 22px;
          padding-top: 2px;
        }
        .app-dash-spark span {
          display: block;
          border-radius: 2px;
          background: var(--ds-surface-inset);
          position: relative;
          overflow: hidden;
        }
        .app-dash-spark span::after {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--ds-accent);
          opacity: 0.78;
        }
        .app-dash-spark span:last-child::after {
          opacity: 1;
        }
        .app-dash-create {
          padding: var(--ds-panel-pad);
          display: grid;
          grid-template-columns: minmax(180px, 2fr) auto auto auto auto;
          gap: var(--ds-space-2);
          align-items: center;
          border-color: var(--ds-accent);
        }
        .app-dash-table-card {
          padding: 0;
          overflow: hidden;
          min-width: 0;
        }
        .app-dash-table-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
          padding: var(--ds-space-3) var(--ds-space-4);
          border-bottom: 1px solid var(--ds-divider-soft);
          min-width: 0;
        }
        .app-dash-table-hint {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
        }
        .app-dash-tabs {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          flex-wrap: wrap;
          min-width: 0;
          max-width: 100%;
        }
        .app-dash-tab {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--ds-text-muted);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-sm);
          font-weight: 600;
          padding: var(--ds-space-1) var(--ds-space-3);
          border-radius: var(--ds-radius-sm);
          cursor: pointer;
          white-space: nowrap;
        }
        .app-dash-tab-count {
          opacity: 0.72;
          margin-left: 3px;
          font-variant-numeric: tabular-nums;
        }
        .app-dash-tab:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }
        .app-dash-tab.is-active {
          background: var(--ds-accent-soft);
          color: var(--ds-accent);
        }
        .app-dash-bulk-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          padding: var(--ds-space-2) var(--ds-space-4);
          background: var(--ds-accent-soft);
          border-bottom: 1px solid color-mix(in srgb, var(--ds-accent) 30%, transparent);
          font-size: var(--ds-text-sm);
          font-variant-numeric: tabular-nums;
          color: var(--ds-text);
        }
        .app-dash-bulk-actions {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .app-dash-btn-sm {
          min-height: 30px;
          height: auto;
          padding: var(--ds-space-1) var(--ds-space-3);
          font-size: var(--ds-text-xs);
        }
        .app-dash-table-wrap {
          width: 100%;
          max-width: 100%;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }
        .app-dash-table {
          width: 100%;
          min-width: 640px;
          border-collapse: collapse;
          font-size: var(--ds-text-sm);
        }
        .app-dash-table th {
          text-align: left;
          padding: var(--ds-space-2) var(--ds-space-3);
          font-size: var(--ds-text-xs);
          text-transform: uppercase;
          letter-spacing: var(--ds-label-tracking, 0.04em);
          color: var(--ds-text-muted);
          background: var(--ds-surface-inset);
          border-bottom: 1px solid var(--ds-divider-soft);
          white-space: nowrap;
        }
        .app-dash-sort-btn {
          appearance: none;
          border: none;
          background: transparent;
          color: inherit;
          font: inherit;
          text-transform: inherit;
          letter-spacing: inherit;
          cursor: pointer;
          padding: 0;
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
        }
        .app-dash-sort-btn:hover {
          color: var(--ds-text);
        }
        .app-dash-sort-arrow {
          font-size: var(--ds-text-2xs);
          opacity: 0.45;
        }
        .app-dash-sort-btn.is-sorted {
          color: var(--ds-accent);
        }
        .app-dash-sort-btn.is-sorted .app-dash-sort-arrow {
          opacity: 1;
        }
        .app-dash-table td {
          padding: var(--ds-space-3);
          border-bottom: 1px solid var(--ds-divider-soft);
          vertical-align: middle;
        }
        .app-dash-table tbody tr[data-issue-row] {
          cursor: pointer;
          transition: background 100ms ease;
        }
        .app-dash-table tbody tr[data-issue-row]:hover {
          background: var(--ds-surface-hover);
        }
        .app-dash-table tbody tr.is-selected-row {
          background: color-mix(in srgb, var(--ds-accent-soft) 65%, transparent);
        }
        .app-dash-id-cell {
          font-weight: 600;
          white-space: nowrap;
          font-variant-numeric: tabular-nums;
        }
        .app-dash-issue-title {
          font-weight: 600;
          color: var(--ds-text);
          line-height: 1.35;
        }
        .app-dash-tag-badge {
          margin-top: var(--ds-space-1);
          font-size: var(--ds-text-2xs);
        }
        .app-dash-assignee-cell {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          white-space: nowrap;
        }
        .app-dash-assignee-name {
          font-size: var(--ds-text-sm);
          color: var(--ds-text-secondary);
        }
        .app-dash-updated-cell {
          text-align: right;
          color: var(--ds-text-muted);
          white-space: nowrap;
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
        }
        .app-dash-empty-cell {
          text-align: center;
          padding: var(--ds-space-6);
          color: var(--ds-text-muted);
          font-size: var(--ds-text-sm);
        }
        .app-dash-status-btn {
          appearance: none;
          border: none;
          cursor: pointer;
          font-family: inherit;
          white-space: nowrap;
          transition: transform 100ms ease, filter 120ms ease;
        }
        .app-dash-status-btn:hover {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }
        .app-dash-avatar {
          width: 26px;
          height: 26px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-accent-soft);
          color: var(--ds-accent);
          border: 1px solid color-mix(in srgb, var(--ds-accent) 30%, transparent);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          flex-shrink: 0;
        }
        .app-dash-avatar--lg {
          width: 36px;
          height: 36px;
          font-size: var(--ds-text-sm);
        }
        .app-dash-avatar--sm {
          width: 22px;
          height: 22px;
          font-size: var(--ds-text-2xs);
        }
        .app-dash-bottom-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
          gap: var(--ds-grid-gap);
        }
        .app-dash-panel {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          padding: var(--ds-card-pad);
          min-width: 0;
        }
        .app-dash-panel-title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          font-weight: 700;
          font-size: var(--ds-text-base);
          min-width: 0;
        }
        .app-dash-panel-title .ds-badge {
          font-variant-numeric: tabular-nums;
        }
        .app-dash-chart {
          display: grid;
          align-items: end;
          gap: var(--ds-space-2);
          height: 160px;
          padding-top: var(--ds-space-6);
          min-width: 0;
        }
        .app-dash-chart--tall {
          height: 210px;
        }
        .app-dash-bar-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--ds-space-2);
          height: 100%;
          justify-content: flex-end;
          position: relative;
          min-width: 0;
        }
        .app-dash-bar-label {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }
        .app-dash-bar-track {
          width: 100%;
          max-width: 44px;
          height: 100%;
          background: var(--ds-surface-inset);
          border-radius: var(--ds-radius-sm);
          display: flex;
          align-items: flex-end;
          overflow: visible;
          position: relative;
        }
        .app-dash-bar-fill {
          width: 100%;
          background: var(--ds-accent);
          border-radius: var(--ds-radius-sm);
          transition: height 200ms ease, filter 120ms ease;
          position: relative;
        }
        .app-dash-bar-col:hover .app-dash-bar-fill {
          filter: brightness(1.12);
        }
        .app-dash-bar-tip {
          position: absolute;
          bottom: calc(100% + 6px);
          left: 50%;
          transform: translateX(-50%);
          background: var(--ds-text);
          color: var(--ds-text-inverse);
          font-size: var(--ds-text-2xs);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          padding: 2px var(--ds-space-2);
          border-radius: var(--ds-radius-sm);
          white-space: nowrap;
          opacity: 0;
          pointer-events: none;
          transition: opacity 120ms ease;
          z-index: 2;
        }
        .app-dash-bar-col:hover .app-dash-bar-tip {
          opacity: 1;
        }
        .app-dash-deploy-list {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          min-width: 0;
        }
        .app-dash-deploy-item {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          min-width: 0;
        }
        .app-dash-deploy-card {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          padding: var(--ds-card-pad);
          min-width: 0;
        }
        .app-dash-deploy-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          font-size: var(--ds-text-sm);
          min-width: 0;
        }
        .app-dash-deploy-env {
          font-size: var(--ds-text-base);
        }
        .app-dash-deploy-meta {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          font-variant-numeric: tabular-nums;
        }
        .app-dash-meta-mono {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          font-variant-numeric: tabular-nums;
        }
        .app-dash-deploy-actions {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }
        .app-dash-dot {
          width: 8px;
          height: 8px;
          border-radius: var(--ds-radius-pill);
          display: inline-block;
          margin-right: 6px;
          flex-shrink: 0;
        }
        .app-dash-progress {
          height: 6px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-surface-inset);
          overflow: hidden;
        }
        .app-dash-progress-fill {
          height: 100%;
          border-radius: var(--ds-radius-pill);
          transition: width 220ms ease;
        }
        .app-dash-team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr));
          gap: var(--ds-grid-gap);
        }
        .app-dash-member-card {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          padding: var(--ds-card-pad);
          min-width: 0;
        }
        .app-dash-member-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          min-width: 0;
        }
        .app-dash-member-id {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          min-width: 0;
          flex: 1;
        }
        .app-dash-member-name {
          font-weight: 700;
          font-size: var(--ds-text-base);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .app-dash-member-role {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .app-dash-member-focus {
          font-size: var(--ds-text-sm);
          color: var(--ds-text-secondary);
        }
        .app-dash-member-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          color: var(--ds-text-muted);
          padding-top: var(--ds-space-2);
          border-top: 1px solid var(--ds-divider-soft);
        }
        .app-dash-notice {
          padding: var(--ds-space-3) var(--ds-space-4);
          border-radius: var(--ds-radius-md);
          background: var(--ds-accent-soft);
          border: 1px solid color-mix(in srgb, var(--ds-accent) 30%, transparent);
          color: var(--ds-text);
          font-size: var(--ds-text-sm);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
        }

        /* Slide-over Issue Detail Drawer */
        .app-dash-drawer-backdrop {
          position: absolute;
          inset: 0;
          background: color-mix(in srgb, var(--ds-text) 24%, transparent);
          z-index: 20;
          display: flex;
          justify-content: flex-end;
        }
        .app-dash-drawer {
          width: min(420px, 100%);
          max-width: 100%;
          height: 100%;
          background: var(--ds-surface-elevated, var(--ds-surface));
          color: var(--ds-text);
          border-left: var(--ds-border-width, 1px) solid var(--ds-hairline);
          box-shadow: var(--ds-shadow-lg);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: appDashSlideIn 160ms ease-out;
        }
        @keyframes appDashSlideIn {
          from { transform: translateX(28px); opacity: 0.4; }
          to { transform: translateX(0); opacity: 1; }
        }
        .app-dash-drawer-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          padding: var(--ds-space-3) var(--ds-space-4);
          border-bottom: 1px solid var(--ds-divider-soft);
          background: var(--ds-surface);
        }
        .app-dash-drawer-close {
          appearance: none;
          width: 32px;
          height: 32px;
          border-radius: var(--ds-radius-sm);
          border: 1px solid var(--ds-divider-soft);
          background: var(--ds-surface);
          color: var(--ds-text);
          font-size: var(--ds-text-md);
          line-height: 1;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .app-dash-drawer-close:hover {
          background: var(--ds-surface-hover);
        }
        .app-dash-drawer-body {
          flex: 1;
          overflow-y: auto;
          padding: var(--ds-space-4) var(--ds-space-4) var(--ds-space-5);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-4);
          min-width: 0;
        }
        .app-dash-drawer-meta-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--ds-space-3);
          align-items: end;
        }
        .app-dash-drawer-assignee {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-height: 38px;
          min-width: 0;
        }
        .app-dash-drawer-assignee-name {
          font-size: var(--ds-text-sm);
          font-weight: 600;
          line-height: 1.2;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .app-dash-drawer-assignee-sub {
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-muted);
          font-variant-numeric: tabular-nums;
        }
        .app-dash-drawer-status-group {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
        .app-dash-drawer-status-group > button {
          font-size: var(--ds-text-xs);
          padding: var(--ds-space-2) var(--ds-space-1);
        }
        .app-dash-drawer-desc {
          margin: 0;
          font-size: var(--ds-text-sm);
          line-height: 1.55;
          color: var(--ds-text-secondary);
        }
        .app-dash-field-label {
          display: block;
          font-size: var(--ds-text-xs);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: var(--ds-label-tracking, 0.04em);
          color: var(--ds-text-muted);
          margin-bottom: var(--ds-space-2);
        }
        .app-dash-subtask-list {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          margin-top: var(--ds-space-2);
        }
        .app-dash-subtask-item {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-sm);
          cursor: pointer;
        }
        .app-dash-subtask-item.is-done {
          color: var(--ds-text-muted);
          text-decoration: line-through;
        }
        .app-dash-comment-list {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          margin-bottom: var(--ds-space-3);
        }
        .app-dash-comment {
          padding: var(--ds-space-3);
          border-radius: var(--ds-radius-md);
          background: var(--ds-bg-subtle, var(--ds-surface-inset));
          border: 1px solid var(--ds-divider-soft);
          font-size: var(--ds-text-sm);
        }
        .app-dash-comment-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          margin-bottom: var(--ds-space-1);
        }
        .app-dash-comment-author {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          font-weight: 600;
          font-size: var(--ds-text-sm);
        }
        .app-dash-comment-time {
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-muted);
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }
        .app-dash-empty-note {
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
        }
        .app-dash-comment-input {
          width: 100%;
          font-size: var(--ds-text-sm);
        }

        /* Container-Responsive Breakpoints */
        @container ds-stage (max-width: 1020px) {
          .app-dash-shell {
            grid-template-columns: 192px minmax(0, 1fr);
          }
          .app-dash-kpi-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .app-dash-create {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .app-dash-create > [data-new-title] {
            grid-column: 1 / -1;
          }
        }

        @container ds-stage (max-width: 840px) {
          .app-dash-shell {
            grid-template-columns: 1fr;
            min-height: 0;
          }
          .app-dash-rail {
            border-right: none;
            border-bottom: var(--ds-border-width, 1px) solid var(--ds-hairline);
            padding: var(--ds-space-3) var(--ds-space-4);
            gap: var(--ds-space-2);
          }
          .app-dash-brand {
            border-bottom: none;
            padding: 0;
          }
          .app-dash-rail-nav {
            flex-direction: row;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: thin;
            margin-top: var(--ds-space-2);
            padding-bottom: 2px;
            gap: var(--ds-space-1);
          }
          .app-dash-rail-item {
            width: auto;
            flex: 0 0 auto;
            white-space: nowrap;
            padding: var(--ds-space-2) var(--ds-space-3);
          }
          .app-dash-rail-foot {
            display: none;
          }
          .app-dash-topbar {
            padding: var(--ds-space-3) var(--ds-space-4);
          }
          .app-dash-search {
            width: 100%;
          }
          .app-dash-content {
            padding: var(--ds-space-4);
          }
          .app-dash-kpi-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .app-dash-bottom-grid {
            grid-template-columns: 1fr;
          }
          .app-dash-create {
            grid-template-columns: 1fr;
          }
        }

        @container ds-stage (max-width: 560px) {
          .app-dash-stage {
            padding: var(--ds-space-2);
          }
          .app-dash-shell {
            border-radius: var(--ds-radius-md);
          }
          .app-dash-rail {
            padding: var(--ds-space-2) var(--ds-space-3);
          }
          .app-dash-topbar {
            padding: var(--ds-space-2) var(--ds-space-3);
            gap: var(--ds-space-2);
          }
          .app-dash-topbar-left {
            flex: 1 1 100%;
          }
          .app-dash-topbar-right {
            width: 100%;
            justify-content: space-between;
          }
          .app-dash-content {
            padding: var(--ds-space-3);
            gap: var(--ds-space-3);
          }
          .app-dash-kpi-grid {
            grid-template-columns: 1fr;
          }
          .app-dash-table-head {
            padding: var(--ds-space-2) var(--ds-space-3);
          }
          .app-dash-table-hint {
            display: none;
          }
          .app-dash-tabs {
            flex-wrap: nowrap;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 2px;
          }
          .app-dash-tab {
            flex: 0 0 auto;
          }
          .app-dash-chart {
            gap: var(--ds-space-1);
          }
          .app-dash-drawer-meta-grid {
            grid-template-columns: 1fr;
          }
          .app-dash-drawer-status-group {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      </style>

      <div class="app-dash-stage">
        <div class="app-dash-shell">
          <aside class="ds-sidebar app-dash-rail">
            <div class="app-dash-rail-top">
              <div class="app-dash-brand">
                <span class="app-dash-logo">${esc((themeName[0] || 'D').toUpperCase())}</span>
                <div class="app-dash-brand-meta">
                  <div class="app-dash-brand-name">${esc(themeName)}</div>
                  <div class="app-dash-brand-sub">Ops Workspace</div>
                </div>
              </div>
              <nav class="app-dash-rail-nav" data-rail-nav aria-label="Workspace sections"></nav>
            </div>
            <div class="app-dash-rail-foot">
              <div class="app-dash-rail-foot-title">Cluster Health</div>
              <div class="app-dash-rail-foot-row">
                <span><span class="app-dash-dot" style="background:var(--ds-success);"></span>99.98% uptime</span>
                <span class="ds-mono">${esc(themeSlug)}</span>
              </div>
            </div>
          </aside>

          <div class="app-dash-main">
            <header class="app-dash-topbar">
              <div class="app-dash-topbar-left">
                <input
                  type="search"
                  class="ds-input app-dash-search"
                  data-dash-search
                  placeholder="Filter issues by ID, title, tag, or owner..."
                  aria-label="Filter issues"
                />
              </div>
              <div class="app-dash-topbar-right">
                <button type="button" class="app-dash-bell" data-bell title="Notifications" aria-label="Notifications">
                  🔔
                  <span class="app-dash-bell-badge" data-bell-count>${unreadNotifications}</span>
                </button>
                <button type="button" class="ds-btn ds-btn-primary" data-toggle-create>+ New Issue</button>
              </div>
            </header>

            <div class="app-dash-content" data-dash-content></div>
          </div>

          <div data-drawer-host></div>
        </div>
      </div>
    `;

    const railNavEl = container.querySelector('[data-rail-nav]');
    const contentEl = container.querySelector('[data-dash-content]');
    const drawerHostEl = container.querySelector('[data-drawer-host]');
    const searchInput = container.querySelector('[data-dash-search]');
    const bellCountEl = container.querySelector('[data-bell-count]');

    function getOpenCount() {
      return issues.filter((i) => i.status !== 'Done').length;
    }

    function getFilteredSortedIssues() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = issues.filter((item) => {
        if (activeTab !== 'All' && item.status !== activeTab) return false;
        if (!q) return true;
        const hay = `${item.id} ${item.title} ${item.tag} ${item.priority} ${item.assigneeName} ${item.status}`.toLowerCase();
        return hay.includes(q);
      });

      const dir = sortDir === 'asc' ? 1 : -1;
      return filtered.slice().sort((a, b) => {
        if (sortCol === 'id') return (parseIssueNum(a.id) - parseIssueNum(b.id)) * dir;
        if (sortCol === 'priority') return ((PRIORITY_RANK[a.priority] || 0) - (PRIORITY_RANK[b.priority] || 0)) * dir;
        if (sortCol === 'status') return ((STATUS_RANK[a.status] || 0) - (STATUS_RANK[b.status] || 0)) * dir;
        if (sortCol === 'updated') return ((a.updatedMins ?? 0) - (b.updatedMins ?? 0)) * dir;
        return 0;
      });
    }

    function renderRail() {
      const openCount = getOpenCount();
      const onlineCount = teamMembers.filter((m) => m.online).length;
      railNavEl.innerHTML = RAIL_ITEMS.map((item) => `
        <button type="button" class="ds-sidebar-item app-dash-rail-item ${activeRail === item.id ? 'is-active' : ''}" data-rail="${item.id}">
          <span class="app-dash-rail-item-label"><span aria-hidden="true">${item.icon}</span>${esc(item.label)}</span>
          ${item.id === 'issues' ? `<span class="ds-badge ds-badge-accent app-dash-rail-badge">${openCount}</span>` : ''}
          ${item.id === 'team' ? `<span class="ds-badge ds-badge-success app-dash-rail-badge">${onlineCount}</span>` : ''}
        </button>
      `).join('');
    }

    function renderSpark(values) {
      return `<div class="app-dash-spark" aria-hidden="true">${values.map((v) => `<span style="height:${v}%;"></span>`).join('')}</div>`;
    }

    function renderCreateBarHtml() {
      if (!showCreateBar) return '';
      return `
        <form class="ds-card app-dash-create" data-create-form>
          <input type="text" class="ds-input" data-new-title placeholder="Issue title (e.g. Refine focus ring contrast on buttons)..." required />
          <select class="ds-select" data-new-priority aria-label="Priority">
            <option value="High">High</option>
            <option value="Medium" selected>Medium</option>
            <option value="Low">Low</option>
          </select>
          <select class="ds-select" data-new-tag aria-label="Tag">
            <option value="Design">Design</option>
            <option value="Infra">Infra</option>
            <option value="API">API</option>
            <option value="Security">Security</option>
          </select>
          <button type="submit" class="ds-btn ds-btn-primary">Create Issue</button>
          <button type="button" class="ds-btn ds-btn-ghost" data-cancel-create>Cancel</button>
        </form>
      `;
    }

    function renderSortHeader(col, label, alignRight = false) {
      const isSorted = sortCol === col;
      const arrow = isSorted ? (sortDir === 'asc' ? '↑' : '↓') : '↕';
      return `
        <th style="${alignRight ? 'text-align:right;' : ''}">
          <button type="button" class="app-dash-sort-btn ${isSorted ? 'is-sorted' : ''}" data-sort-col="${col}" title="Sort by ${label}">
            ${esc(label)} <span class="app-dash-sort-arrow" aria-hidden="true">${arrow}</span>
          </button>
        </th>
      `;
    }

    function renderIssuesTableHtml() {
      const filteredIssues = getFilteredSortedIssues();
      const visibleIds = filteredIssues.map((i) => i.id);
      const selectedVisibleCount = visibleIds.filter((id) => selectedIds.has(id)).length;
      const allVisibleSelected = visibleIds.length > 0 && selectedVisibleCount === visibleIds.length;

      return `
        <div class="ds-card app-dash-table-card">
          <div class="app-dash-table-head">
            <div class="ds-tabs app-dash-tabs" role="tablist">
              ${STATUS_TABS.map((tab) => {
                const count = tab === 'All' ? issues.length : issues.filter((i) => i.status === tab).length;
                return `
                  <button type="button" class="ds-tab app-dash-tab ${activeTab === tab ? 'is-active' : ''}" data-status-tab="${esc(tab)}" role="tab" aria-selected="${activeTab === tab}">
                    ${esc(tab)} <span class="app-dash-tab-count">(${count})</span>
                  </button>
                `;
              }).join('')}
            </div>
            <span class="app-dash-table-hint">Click any row for details • click status pill to cycle</span>
          </div>

          ${selectedIds.size > 0 ? `
            <div class="app-dash-bulk-bar" role="region" aria-label="Bulk selection actions">
              <span><strong>${selectedIds.size} selected</strong></span>
              <div class="app-dash-bulk-actions">
                <button type="button" class="ds-btn ds-btn-primary app-dash-btn-sm" data-bulk-action="done">✓ Mark Done</button>
                <button type="button" class="ds-btn ds-btn-secondary app-dash-btn-sm" data-bulk-action="archive">Archive</button>
                <button type="button" class="ds-btn ds-btn-ghost app-dash-btn-sm" data-bulk-action="clear">Clear</button>
              </div>
            </div>
          ` : ''}

          <div class="ds-table-wrap app-dash-table-wrap">
            <table class="ds-table app-dash-table">
              <thead>
                <tr>
                  <th style="width:36px;">
                    <input type="checkbox" class="ds-checkbox" data-select-all aria-label="Select all visible issues" ${allVisibleSelected ? 'checked' : ''} />
                  </th>
                  ${renderSortHeader('id', 'ID')}
                  <th>Issue &amp; Tag</th>
                  ${renderSortHeader('priority', 'Priority')}
                  <th>Assignee</th>
                  ${renderSortHeader('status', 'Status')}
                  ${renderSortHeader('updated', 'Updated', true)}
                </tr>
              </thead>
              <tbody>
                ${filteredIssues.length ? filteredIssues.map((item) => {
                  const isChecked = selectedIds.has(item.id);
                  const isActiveRow = selectedIssueId === item.id;
                  return `
                    <tr data-issue-row="${esc(item.id)}" class="${isChecked || isActiveRow ? 'is-selected-row' : ''}">
                      <td data-checkbox-cell>
                        <input type="checkbox" class="ds-checkbox" data-select-id="${esc(item.id)}" aria-label="Select ${esc(item.id)}" ${isChecked ? 'checked' : ''} />
                      </td>
                      <td class="ds-mono app-dash-id-cell">${esc(item.id)}</td>
                      <td>
                        <div class="app-dash-issue-title">${esc(item.title)}</div>
                        <span class="ds-badge app-dash-tag-badge">${esc(item.tag)}</span>
                      </td>
                      <td><span class="${priorityBadgeClass(item.priority)}">${esc(item.priority)}</span></td>
                      <td>
                        <div class="app-dash-assignee-cell">
                          <span class="ds-avatar app-dash-avatar" title="${esc(item.assigneeName)}">${esc(item.assignee)}</span>
                          <span class="app-dash-assignee-name">${esc(item.assigneeName)}</span>
                        </div>
                      </td>
                      <td>
                        <button
                          type="button"
                          class="app-dash-status-btn ${statusBadgeClass(item.status)}"
                          data-cycle-id="${esc(item.id)}"
                          title="Click to cycle status"
                        >
                          ${esc(item.status)}
                        </button>
                      </td>
                      <td class="app-dash-updated-cell">${esc(item.updated)}</td>
                    </tr>
                  `;
                }).join('') : `
                  <tr>
                    <td colspan="7" class="app-dash-empty-cell">
                      No issues match your current filter.
                    </td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function renderOverviewView() {
      const openCount = getOpenCount();
      const doneCount = issues.filter((i) => i.status === 'Done').length;
      const blockedCount = issues.filter((i) => i.status === 'Blocked').length;
      const healthyDeps = deployments.filter((d) => d.tone === 'success').length;
      const weekly = ANALYTICS_DATA['7D'];

      const kpis = [
        { label: 'Active Deployments', value: String(deployments.length), badge: `${healthyDeps} healthy`, badgeCls: 'ds-badge ds-badge-success', spark: [40, 55, 50, 70, 65, 85, 80, 100] },
        { label: 'Open Issues', value: String(openCount), badge: blockedCount ? `${blockedCount} blocked` : `${doneCount} resolved`, badgeCls: blockedCount ? 'ds-badge ds-badge-warning' : 'ds-badge ds-badge-success', spark: [90, 82, 75, 80, 68, 60, 55, Math.max(25, Math.min(100, openCount * 14))] },
        { label: 'Median Latency', value: '18.4ms', badge: '-12% p50', badgeCls: 'ds-badge ds-badge-accent', spark: [78, 70, 66, 60, 58, 52, 48, 42] },
        { label: 'Error Budget', value: '99.4%', badge: 'Healthy', badgeCls: 'ds-badge ds-badge-success', spark: [95, 92, 98, 96, 94, 99, 97, 99] },
      ];

      return `
        <div class="ds-grid-4 app-dash-kpi-grid">
          ${kpis.map((k) => `
            <div class="ds-card app-dash-kpi">
              <div class="app-dash-kpi-top">
                <span class="app-dash-kpi-label">${esc(k.label)}</span>
                <span class="${k.badgeCls}">${esc(k.badge)}</span>
              </div>
              <div class="app-dash-kpi-val">${esc(k.value)}</div>
              ${renderSpark(k.spark)}
            </div>
          `).join('')}
        </div>

        ${renderCreateBarHtml()}
        ${renderIssuesTableHtml()}

        <div class="app-dash-bottom-grid">
          <div class="ds-card app-dash-panel">
            <div class="app-dash-panel-title">
              <span>Weekly Throughput</span>
              <span class="ds-badge ds-badge-accent">${weekly.total} completed</span>
            </div>
            <div class="app-dash-chart" style="grid-template-columns:repeat(${weekly.bars.length}, minmax(0, 1fr));" role="img" aria-label="Weekly issue throughput bar chart">
              ${weekly.bars.map((d) => `
                <div class="app-dash-bar-col">
                  <div class="app-dash-bar-track">
                    <div class="app-dash-bar-fill" style="height:${d.pct}%;">
                      <span class="app-dash-bar-tip">${esc(d.label)}: ${d.count}</span>
                    </div>
                  </div>
                  <span class="app-dash-bar-label">${esc(d.label)}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="ds-card app-dash-panel">
            <div class="app-dash-panel-title">
              <span>Deployment Health</span>
              <span class="ds-badge ds-badge-success">${deployments.length} regions</span>
            </div>
            <div class="app-dash-deploy-list">
              ${deployments.map((dep) => {
                const colorVar = dep.tone === 'success' ? '--ds-success' : dep.tone === 'warning' ? '--ds-warning' : dep.tone === 'danger' ? '--ds-danger' : '--ds-accent';
                return `
                  <div class="app-dash-deploy-item">
                    <div class="app-dash-deploy-row">
                      <span><span class="app-dash-dot" style="background:var(${colorVar});"></span><strong>${esc(dep.env)}</strong></span>
                      <span class="ds-mono app-dash-meta-mono">${esc(dep.commit)} • ${esc(dep.time)}</span>
                    </div>
                    <div class="ds-progress app-dash-progress">
                      <div class="app-dash-progress-fill" style="width:${dep.progress}%;background:var(${colorVar});"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function renderIssuesView() {
      const openCount = getOpenCount();
      const doneCount = issues.filter((i) => i.status === 'Done').length;
      return `
        <div class="app-dash-view-head">
          <div>
            <div class="app-dash-view-title">Issue Tracker</div>
            <div class="app-dash-view-sub">${openCount} open • ${doneCount} completed across ${issues.length} total issues</div>
          </div>
          <span class="ds-badge ds-badge-accent">Sorted by ${esc(sortCol.toUpperCase())} (${sortDir})</span>
        </div>
        ${renderCreateBarHtml()}
        ${renderIssuesTableHtml()}
      `;
    }

    function renderDeploymentsView() {
      return `
        <div class="app-dash-view-head">
          <div>
            <div class="app-dash-view-title">Deployment Pipelines</div>
            <div class="app-dash-view-sub">Manage multi-region edge rollouts, canary promotion, and instant rollbacks</div>
          </div>
          <div class="app-dash-deploy-actions">
            <button type="button" class="ds-btn ds-btn-primary" data-promote-canary>▲ Promote Canary</button>
            <button type="button" class="ds-btn ds-btn-danger" data-trigger-rollback>↺ Trigger Rollback</button>
          </div>
        </div>

        ${deployNotice ? `
          <div class="app-dash-notice">
            <span>${esc(deployNotice)}</span>
            <button type="button" class="ds-btn ds-btn-ghost app-dash-btn-sm" data-dismiss-notice>Dismiss</button>
          </div>
        ` : ''}

        <div class="app-dash-deploy-list">
          ${deployments.map((dep) => {
            const colorVar = dep.tone === 'success' ? '--ds-success' : dep.tone === 'warning' ? '--ds-warning' : dep.tone === 'danger' ? '--ds-danger' : '--ds-accent';
            const badgeCls = dep.tone === 'success' ? 'ds-badge-success' : dep.tone === 'warning' ? 'ds-badge-warning' : dep.tone === 'danger' ? 'ds-badge-danger' : 'ds-badge-accent';
            return `
              <div class="ds-card app-dash-deploy-card">
                <div class="app-dash-deploy-row">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="app-dash-dot" style="background:var(${colorVar});margin-right:0;"></span>
                    <strong class="app-dash-deploy-env">${esc(dep.env)}</strong>
                    <span class="ds-badge ${badgeCls}">${esc(dep.status)}</span>
                  </div>
                  <span class="ds-mono app-dash-meta-mono">commit ${esc(dep.commit)} • traffic ${esc(dep.traffic)} • ${esc(dep.time)}</span>
                </div>
                <div class="ds-progress app-dash-progress">
                  <div class="app-dash-progress-fill" style="width:${dep.progress}%;background:var(${colorVar});"></div>
                </div>
                <div class="app-dash-deploy-row app-dash-deploy-meta">
                  <span>Rollout progress: <strong style="color:var(--ds-text);">${dep.progress}%</strong></span>
                  <div class="app-dash-deploy-actions">
                    <button type="button" class="ds-btn ds-btn-secondary app-dash-btn-sm" data-dep-promote="${esc(dep.id)}">Promote</button>
                    <button type="button" class="ds-btn ds-btn-ghost app-dash-btn-sm" data-dep-rollback="${esc(dep.id)}">Rollback to ${esc(dep.prevCommit)}</button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    function renderAnalyticsView() {
      const data = ANALYTICS_DATA[analyticsRange] || ANALYTICS_DATA['7D'];
      const tagCounts = ['Design', 'Infra', 'API', 'Security'].map((tag) => ({
        tag,
        count: issues.filter((i) => i.tag === tag).length,
      }));
      const maxTag = Math.max(1, ...tagCounts.map((t) => t.count));

      return `
        <div class="app-dash-view-head">
          <div>
            <div class="app-dash-view-title">Throughput &amp; Velocity Analytics</div>
            <div class="app-dash-view-sub">Live operational metrics for ${esc(themeName)} workspace</div>
          </div>
          <div class="ds-segmented" role="group" aria-label="Analytics timeframe">
            ${['7D', '30D', '90D'].map((rng) => `
              <button type="button" class="${analyticsRange === rng ? 'is-active' : ''}" data-analytics-range="${rng}">${rng}</button>
            `).join('')}
          </div>
        </div>

        <div class="ds-grid-4 app-dash-kpi-grid">
          <div class="ds-card app-dash-kpi">
            <div class="app-dash-kpi-top"><span class="app-dash-kpi-label">Completed (${analyticsRange})</span><span class="ds-badge ds-badge-success">+14%</span></div>
            <div class="app-dash-kpi-val">${data.total}</div>
          </div>
          <div class="ds-card app-dash-kpi">
            <div class="app-dash-kpi-top"><span class="app-dash-kpi-label">Avg Velocity</span><span class="ds-badge ds-badge-accent">Steady</span></div>
            <div class="app-dash-kpi-val">${esc(data.avgDaily)}</div>
          </div>
          <div class="ds-card app-dash-kpi">
            <div class="app-dash-kpi-top"><span class="app-dash-kpi-label">Median Cycle Time</span><span class="ds-badge ds-badge-success">-8%</span></div>
            <div class="app-dash-kpi-val">${esc(data.cycleTime)}</div>
          </div>
          <div class="ds-card app-dash-kpi">
            <div class="app-dash-kpi-top"><span class="app-dash-kpi-label">SLA Adherence</span><span class="ds-badge ds-badge-success">Target 99%</span></div>
            <div class="app-dash-kpi-val">${esc(data.sla)}</div>
          </div>
        </div>

        <div class="app-dash-bottom-grid">
          <div class="ds-card app-dash-panel">
            <div class="app-dash-panel-title">
              <span>Issue Throughput (${analyticsRange})</span>
              <span class="ds-badge ds-badge-accent">${data.total} resolved</span>
            </div>
            <div class="app-dash-chart app-dash-chart--tall" style="grid-template-columns:repeat(${data.bars.length}, minmax(0, 1fr));" role="img" aria-label="Throughput chart for ${analyticsRange}">
              ${data.bars.map((d) => `
                <div class="app-dash-bar-col">
                  <div class="app-dash-bar-track">
                    <div class="app-dash-bar-fill" style="height:${d.pct}%;">
                      <span class="app-dash-bar-tip">${esc(d.label)}: ${d.count}</span>
                    </div>
                  </div>
                  <span class="app-dash-bar-label">${esc(d.label)}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="ds-card app-dash-panel">
            <div class="app-dash-panel-title">
              <span>Active Workload by Domain</span>
              <span class="ds-badge">${issues.length} issues</span>
            </div>
            <div class="app-dash-deploy-list">
              ${tagCounts.map((t) => {
                const pct = Math.round((t.count / maxTag) * 100);
                return `
                  <div class="app-dash-deploy-item">
                    <div class="app-dash-deploy-row">
                      <strong>${esc(t.tag)}</strong>
                      <span class="ds-mono app-dash-meta-mono">${t.count} issue${t.count === 1 ? '' : 's'}</span>
                    </div>
                    <div class="ds-progress app-dash-progress">
                      <div class="app-dash-progress-fill" style="width:${pct}%;background:var(--ds-accent);"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function renderTeamView() {
      const onlineCount = teamMembers.filter((m) => m.online).length;
      return `
        <div class="app-dash-view-head">
          <div>
            <div class="app-dash-view-title">Team Roster</div>
            <div class="app-dash-view-sub">${onlineCount} of ${teamMembers.length} members currently online • toggle presence live</div>
          </div>
          <span class="ds-badge ds-badge-success">${onlineCount} Online</span>
        </div>

        <div class="app-dash-team-grid">
          ${teamMembers.map((m) => {
            const assignedOpen = issues.filter((i) => i.assignee === m.initials && i.status !== 'Done').length;
            return `
              <div class="ds-card app-dash-member-card">
                <div class="app-dash-member-head">
                  <div class="app-dash-member-id">
                    <span class="ds-avatar app-dash-avatar app-dash-avatar--lg">${esc(m.initials)}</span>
                    <div style="min-width:0;">
                      <div class="app-dash-member-name">${esc(m.name)}</div>
                      <div class="app-dash-member-role">${esc(m.role)}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    class="ds-toggle ${m.online ? 'is-on' : ''}"
                    data-toggle-member="${esc(m.id)}"
                    role="switch"
                    aria-checked="${m.online}"
                    title="Toggle ${esc(m.name)} online status"
                  ></button>
                </div>
                <div class="app-dash-member-focus">${esc(m.focus)}</div>
                <div class="app-dash-member-foot">
                  <span>
                    <span class="app-dash-dot" style="background:var(${m.online ? '--ds-success' : '--ds-text-muted'});"></span>
                    ${m.online ? 'Online' : 'Offline'} • ${esc(m.tz)}
                  </span>
                  <span class="ds-badge">${assignedOpen} open</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    function renderContent() {
      if (activeRail === 'issues') {
        contentEl.innerHTML = renderIssuesView();
      } else if (activeRail === 'deployments') {
        contentEl.innerHTML = renderDeploymentsView();
      } else if (activeRail === 'analytics') {
        contentEl.innerHTML = renderAnalyticsView();
      } else if (activeRail === 'team') {
        contentEl.innerHTML = renderTeamView();
      } else {
        contentEl.innerHTML = renderOverviewView();
      }

      // Indeterminate state for select-all checkbox
      const selectAllEl = contentEl.querySelector('[data-select-all]');
      if (selectAllEl) {
        const visibleIds = getFilteredSortedIssues().map((i) => i.id);
        const count = visibleIds.filter((id) => selectedIds.has(id)).length;
        selectAllEl.indeterminate = count > 0 && count < visibleIds.length;
      }

      const newTitleInput = contentEl.querySelector('[data-new-title]');
      if (newTitleInput) {
        newTitleInput.addEventListener('keydown', (e) => e.stopPropagation());
      }
    }

    function renderDrawer() {
      if (!selectedIssueId) {
        drawerHostEl.innerHTML = '';
        return;
      }
      const issue = issues.find((i) => i.id === selectedIssueId);
      if (!issue) {
        selectedIssueId = null;
        drawerHostEl.innerHTML = '';
        return;
      }

      const totalSub = issue.subtasks.length;
      const doneSub = issue.subtasks.filter((s) => s.done).length;
      const pctSub = totalSub ? Math.round((doneSub / totalSub) * 100) : 0;

      drawerHostEl.innerHTML = `
        <div class="app-dash-drawer-backdrop" data-drawer-backdrop>
          <aside class="app-dash-drawer" role="dialog" aria-modal="true" aria-label="Issue ${esc(issue.id)} details">
            <div class="app-dash-drawer-head">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span class="ds-mono app-dash-id-cell" style="font-weight:700;color:var(--ds-accent);">${esc(issue.id)}</span>
                <span class="ds-badge">${esc(issue.tag)}</span>
              </div>
              <button type="button" class="app-dash-drawer-close" data-close-drawer aria-label="Close detail drawer" title="Close (Esc)">×</button>
            </div>

            <div class="app-dash-drawer-body">
              <div>
                <label class="app-dash-field-label" for="dash-drawer-title-input">Title</label>
                <input id="dash-drawer-title-input" type="text" class="ds-input" data-drawer-title value="${esc(issue.title)}" style="width:100%;" />
              </div>

              <div class="app-dash-drawer-meta-grid">
                <div>
                  <label class="app-dash-field-label" for="dash-drawer-priority">Priority</label>
                  <select id="dash-drawer-priority" class="ds-select" data-drawer-priority style="width:100%;">
                    ${['High', 'Medium', 'Low'].map((p) => `<option value="${p}" ${issue.priority === p ? 'selected' : ''}>${p}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <span class="app-dash-field-label">Assignee</span>
                  <div class="app-dash-drawer-assignee">
                    <span class="ds-avatar app-dash-avatar">${esc(issue.assignee)}</span>
                    <div style="min-width:0;">
                      <div class="app-dash-drawer-assignee-name">${esc(issue.assigneeName)}</div>
                      <div class="app-dash-drawer-assignee-sub">Updated ${esc(issue.updated)}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <span class="app-dash-field-label">Status</span>
                <div class="ds-segmented app-dash-drawer-status-group" role="group" aria-label="Issue status">
                  ${STATUS_OPTIONS.map((st) => `
                    <button type="button" class="${issue.status === st ? 'is-active' : ''}" data-drawer-status="${esc(st)}">
                      ${esc(st)}
                    </button>
                  `).join('')}
                </div>
              </div>

              <div>
                <span class="app-dash-field-label">Description</span>
                <p class="app-dash-drawer-desc">${esc(issue.description || 'No description provided.')}</p>
              </div>

              <div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                  <span class="app-dash-field-label" style="margin:0;">Checklist Sub-tasks</span>
                  <span class="ds-mono app-dash-meta-mono">${doneSub}/${totalSub} (${pctSub}%)</span>
                </div>
                <div class="ds-progress" aria-label="Sub-task completion ${pctSub}%">
                  <span style="width:${pctSub}%;"></span>
                </div>
                <div class="app-dash-subtask-list">
                  ${issue.subtasks.map((st) => `
                    <label class="app-dash-subtask-item ${st.done ? 'is-done' : ''}">
                      <input type="checkbox" class="ds-checkbox" data-subtask-id="${esc(st.id)}" ${st.done ? 'checked' : ''} />
                      <span>${esc(st.text)}</span>
                    </label>
                  `).join('')}
                </div>
              </div>

              <div>
                <span class="app-dash-field-label">Activity &amp; Comments (${issue.comments.length})</span>
                <div class="app-dash-comment-list">
                  ${issue.comments.length ? issue.comments.map((c) => `
                    <div class="app-dash-comment">
                      <div class="app-dash-comment-head">
                        <span class="app-dash-comment-author">
                          <span class="ds-avatar app-dash-avatar app-dash-avatar--sm">${esc(c.initials)}</span>
                          ${esc(c.author)}
                        </span>
                        <span class="app-dash-comment-time">${esc(c.time)}</span>
                      </div>
                      <div style="color:var(--ds-text-secondary);line-height:1.45;">${esc(c.text)}</div>
                    </div>
                  `).join('') : `<div class="app-dash-empty-note">No comments yet. Add a note below.</div>`}
                </div>
                <form data-comment-form style="display:flex;flex-direction:column;gap:8px;">
                  <textarea class="ds-textarea app-dash-comment-input" data-comment-input rows="2" placeholder="Write a comment or update..."></textarea>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="submit" class="ds-btn ds-btn-primary app-dash-btn-sm">Post Comment</button>
                  </div>
                </form>
              </div>
            </div>
          </aside>
        </div>
      `;

      // Stop global keydown shortcuts inside drawer form controls (allow Escape to close drawer)
      drawerHostEl.querySelectorAll('input, textarea, select').forEach((el) => {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            e.stopPropagation();
            selectedIssueId = null;
            renderDrawer();
            renderContent();
            return;
          }
          e.stopPropagation();
        });
      });
    }

    function renderAll() {
      renderRail();
      renderContent();
    }

    // Search input wiring
    searchInput.addEventListener('keydown', (e) => e.stopPropagation());
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderContent();
    });

    // Live input / change handlers inside drawer & table checkboxes
    container.addEventListener('input', (e) => {
      const titleInput = e.target.closest('[data-drawer-title]');
      if (titleInput && selectedIssueId) {
        const issue = issues.find((i) => i.id === selectedIssueId);
        if (issue) {
          issue.title = titleInput.value;
          issue.updated = 'Just now';
          issue.updatedMins = 0;
          renderContent();
        }
      }
    });

    container.addEventListener('change', (e) => {
      const selectAll = e.target.closest('[data-select-all]');
      if (selectAll) {
        const visibleIds = getFilteredSortedIssues().map((i) => i.id);
        if (selectAll.checked) {
          visibleIds.forEach((id) => selectedIds.add(id));
        } else {
          visibleIds.forEach((id) => selectedIds.delete(id));
        }
        renderContent();
        return;
      }

      const rowCheck = e.target.closest('[data-select-id]');
      if (rowCheck) {
        const id = rowCheck.dataset.selectId;
        if (rowCheck.checked) selectedIds.add(id);
        else selectedIds.delete(id);
        renderContent();
        return;
      }

      const prioSelect = e.target.closest('[data-drawer-priority]');
      if (prioSelect && selectedIssueId) {
        const issue = issues.find((i) => i.id === selectedIssueId);
        if (issue) {
          issue.priority = prioSelect.value;
          issue.updated = 'Just now';
          issue.updatedMins = 0;
          renderAll();
        }
        return;
      }

      const subCheck = e.target.closest('[data-subtask-id]');
      if (subCheck && selectedIssueId) {
        const issue = issues.find((i) => i.id === selectedIssueId);
        if (issue) {
          const st = issue.subtasks.find((s) => s.id === subCheck.dataset.subtaskId);
          if (st) {
            st.done = subCheck.checked;
            renderDrawer();
          }
        }
      }
    });

    container.addEventListener('click', (e) => {
      // Close drawer via backdrop or X button
      if (e.target.closest('[data-close-drawer]') || e.target.matches('[data-drawer-backdrop]')) {
        selectedIssueId = null;
        renderDrawer();
        renderContent();
        return;
      }

      // Drawer status segmented control
      const drawerStatusBtn = e.target.closest('[data-drawer-status]');
      if (drawerStatusBtn && selectedIssueId) {
        const issue = issues.find((i) => i.id === selectedIssueId);
        if (issue) {
          issue.status = drawerStatusBtn.dataset.drawerStatus;
          issue.updated = 'Just now';
          issue.updatedMins = 0;
          renderAll();
          renderDrawer();
        }
        return;
      }

      // Rail navigation
      const railBtn = e.target.closest('[data-rail]');
      if (railBtn) {
        activeRail = railBtn.dataset.rail;
        renderAll();
        return;
      }

      if (e.target.closest('[data-toggle-create]')) {
        showCreateBar = !showCreateBar;
        if (activeRail !== 'overview' && activeRail !== 'issues') {
          activeRail = 'issues';
        }
        renderAll();
        if (showCreateBar) {
          const input = container.querySelector('[data-new-title]');
          if (input) input.focus();
        }
        return;
      }

      if (e.target.closest('[data-cancel-create]')) {
        showCreateBar = false;
        renderContent();
        return;
      }

      if (e.target.closest('[data-bell]')) {
        unreadNotifications = unreadNotifications > 0 ? 0 : 3;
        bellCountEl.textContent = String(unreadNotifications);
        bellCountEl.style.display = unreadNotifications > 0 ? 'inline-flex' : 'none';
        return;
      }

      const tabBtn = e.target.closest('[data-status-tab]');
      if (tabBtn) {
        activeTab = tabBtn.dataset.statusTab;
        renderContent();
        return;
      }

      // Column sorting
      const sortBtn = e.target.closest('[data-sort-col]');
      if (sortBtn) {
        const col = sortBtn.dataset.sortCol;
        if (sortCol === col) {
          sortDir = sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          sortCol = col;
          sortDir = col === 'updated' ? 'asc' : 'desc';
        }
        renderContent();
        return;
      }

      // Bulk actions
      const bulkBtn = e.target.closest('[data-bulk-action]');
      if (bulkBtn) {
        const action = bulkBtn.dataset.bulkAction;
        if (action === 'done') {
          issues.forEach((item) => {
            if (selectedIds.has(item.id)) {
              item.status = 'Done';
              item.updated = 'Just now';
              item.updatedMins = 0;
            }
          });
          selectedIds.clear();
          renderAll();
          if (selectedIssueId) renderDrawer();
        } else if (action === 'archive') {
          issues = issues.filter((item) => !selectedIds.has(item.id));
          if (selectedIssueId && selectedIds.has(selectedIssueId)) {
            selectedIssueId = null;
            renderDrawer();
          }
          selectedIds.clear();
          renderAll();
        } else if (action === 'clear') {
          selectedIds.clear();
          renderContent();
        }
        return;
      }

      // Analytics timeframe
      const rangeBtn = e.target.closest('[data-analytics-range]');
      if (rangeBtn) {
        analyticsRange = rangeBtn.dataset.analyticsRange;
        renderContent();
        return;
      }

      // Deployment global actions
      if (e.target.closest('[data-promote-canary]')) {
        const canary = deployments.find((d) => d.id === 'dep-canary');
        if (canary) {
          canary.progress = 100;
          canary.status = 'Healthy';
          canary.tone = 'success';
          canary.traffic = '100%';
          canary.time = 'Just now';
          deployNotice = `Promoted canary ${canary.commit} to 100% traffic in ap-northeast-1.`;
          renderContent();
        }
        return;
      }

      if (e.target.closest('[data-trigger-rollback]')) {
        deployments.forEach((d) => {
          if (d.env.startsWith('Production')) {
            const current = d.commit;
            d.commit = d.prevCommit;
            d.prevCommit = current;
            d.status = 'Rolled back';
            d.tone = 'warning';
            d.progress = 100;
            d.time = 'Just now';
          }
        });
        deployNotice = 'Triggered instant rollback on Production clusters to previous verified commit.';
        renderContent();
        return;
      }

      const depPromoteBtn = e.target.closest('[data-dep-promote]');
      if (depPromoteBtn) {
        const dep = deployments.find((d) => d.id === depPromoteBtn.dataset.depPromote);
        if (dep) {
          dep.progress = 100;
          dep.status = 'Healthy';
          dep.tone = 'success';
          dep.traffic = '100%';
          dep.time = 'Just now';
          deployNotice = `Promoted ${dep.env} (${dep.commit}) to 100% Healthy.`;
          renderContent();
        }
        return;
      }

      const depRollbackBtn = e.target.closest('[data-dep-rollback]');
      if (depRollbackBtn) {
        const dep = deployments.find((d) => d.id === depRollbackBtn.dataset.depRollback);
        if (dep) {
          const old = dep.commit;
          dep.commit = dep.prevCommit;
          dep.prevCommit = old;
          dep.status = 'Rolled back';
          dep.tone = 'warning';
          dep.progress = 100;
          dep.time = 'Just now';
          deployNotice = `Rolled back ${dep.env} to commit ${dep.commit}.`;
          renderContent();
        }
        return;
      }

      if (e.target.closest('[data-dismiss-notice]')) {
        deployNotice = '';
        renderContent();
        return;
      }

      // Team online toggle
      const memberToggle = e.target.closest('[data-toggle-member]');
      if (memberToggle) {
        const member = teamMembers.find((m) => m.id === memberToggle.dataset.toggleMember);
        if (member) {
          member.online = !member.online;
          renderAll();
        }
        return;
      }

      // Status cycle pill inside table (do not open drawer)
      const cycleBtn = e.target.closest('[data-cycle-id]');
      if (cycleBtn) {
        const id = cycleBtn.dataset.cycleId;
        const target = issues.find((i) => i.id === id);
        if (target) {
          target.status = nextStatus(target.status);
          target.updated = 'Just now';
          target.updatedMins = 0;
          renderAll();
          if (selectedIssueId === id) renderDrawer();
        }
        return;
      }

      // Ignore clicks on checkbox cells so they don't open the drawer
      if (e.target.closest('[data-checkbox-cell]')) {
        return;
      }

      // Open Slide-Over Issue Detail Drawer on row click
      const issueRow = e.target.closest('[data-issue-row]');
      if (issueRow) {
        selectedIssueId = issueRow.dataset.issueRow;
        renderContent();
        renderDrawer();
      }
    });

    container.addEventListener('submit', (e) => {
      const createForm = e.target.closest('[data-create-form]');
      if (createForm) {
        e.preventDefault();
        const titleEl = createForm.querySelector('[data-new-title]');
        const prioEl = createForm.querySelector('[data-new-priority]');
        const tagEl = createForm.querySelector('[data-new-tag]');
        const title = (titleEl?.value || '').trim();
        if (!title) return;

        const newId = `DS-${nextIssueNum++}`;
        issues.unshift({
          id: newId,
          title,
          tag: tagEl?.value || 'Design',
          priority: prioEl?.value || 'Medium',
          assignee: 'AR',
          assigneeName: 'Alex Rivera',
          status: 'In Progress',
          updated: 'Just now',
          updatedMins: 0,
          description: 'Newly created workspace issue. Update subtasks, priority, or status from this detail drawer.',
          subtasks: [
            { id: 'st-1', text: 'Define acceptance criteria', done: false },
            { id: 'st-2', text: 'Verify across light and dark themes', done: false },
          ],
          comments: [],
        });
        showCreateBar = false;
        activeTab = 'All';
        renderAll();
        return;
      }

      const commentForm = e.target.closest('[data-comment-form]');
      if (commentForm && selectedIssueId) {
        e.preventDefault();
        const input = commentForm.querySelector('[data-comment-input]');
        const text = (input?.value || '').trim();
        if (!text) return;
        const issue = issues.find((i) => i.id === selectedIssueId);
        if (issue) {
          issue.comments.push({
            author: 'You',
            initials: 'YO',
            time: 'Just now',
            text,
          });
          issue.updated = 'Just now';
          issue.updatedMins = 0;
          renderContent();
          renderDrawer();
        }
      }
    });

    function onDocKeydown(e) {
      if (e.key === 'Escape' && selectedIssueId) {
        selectedIssueId = null;
        renderDrawer();
        renderContent();
      }
    }
    document.addEventListener('keydown', onDocKeydown);

    renderAll();

    return () => {
      document.removeEventListener('keydown', onDocKeydown);
    };
  },
};
