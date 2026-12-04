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

const INITIAL_ISSUES = [
  { id: 'DS-418', title: 'Audit WCAG AA contrast across dark-mode theme tokens', tag: 'Design', priority: 'High', assignee: 'AR', assigneeName: 'Alex Rivera', status: 'In Progress', updated: '4m ago' },
  { id: 'DS-417', title: 'Zero-downtime edge cache invalidation for design.css bundles', tag: 'Infra', priority: 'High', assignee: 'MK', assigneeName: 'Maya Kim', status: 'In Review', updated: '22m ago' },
  { id: 'DS-416', title: 'Add keyboard focus-visible ring tokens to modal primitives', tag: 'Design', priority: 'Medium', assignee: 'JL', assigneeName: 'Jordan Lee', status: 'In Progress', updated: '1h ago' },
  { id: 'DS-415', title: 'Rate-limit token export endpoint for anonymous clients', tag: 'Security', priority: 'High', assignee: 'SP', assigneeName: 'Sam Patel', status: 'Blocked', updated: '2h ago' },
  { id: 'DS-414', title: 'Ship automated visual regression snapshots for 300 brands', tag: 'API', priority: 'Medium', assignee: 'EC', assigneeName: 'Elena Cruz', status: 'Done', updated: '3h ago' },
  { id: 'DS-413', title: 'Optimize tabular numerals & dense row height on data tables', tag: 'Design', priority: 'Low', assignee: 'AR', assigneeName: 'Alex Rivera', status: 'Done', updated: '5h ago' },
  { id: 'DS-412', title: 'Stream structured JSON build logs to terminal emulator tab', tag: 'Infra', priority: 'Medium', assignee: 'MK', assigneeName: 'Maya Kim', status: 'In Review', updated: '6h ago' },
];

const WEEKLY_THROUGHPUT = [
  { day: 'Mon', count: 18, pct: 58 },
  { day: 'Tue', count: 24, pct: 77 },
  { day: 'Wed', count: 21, pct: 68 },
  { day: 'Thu', count: 31, pct: 100 },
  { day: 'Fri', count: 27, pct: 87 },
  { day: 'Sat', count: 14, pct: 45 },
  { day: 'Sun', count: 19, pct: 61 },
];

const DEPLOYMENTS = [
  { env: 'Production — us-east-1', commit: 'a84c21f', status: 'Healthy', tone: 'success', progress: 100, time: '6m ago' },
  { env: 'Production — eu-west-1', commit: 'a84c21f', status: 'Healthy', tone: 'success', progress: 100, time: '7m ago' },
  { env: 'Canary — ap-northeast-1', commit: 'f19d04e', status: 'Rolling out', tone: 'accent', progress: 72, time: 'Just now' },
  { env: 'Staging — preview-300', commit: '9b2e77a', status: 'Verifying', tone: 'warning', progress: 48, time: '12m ago' },
];

function nextStatus(current) {
  if (current === 'In Progress') return 'In Review';
  if (current === 'In Review') return 'Done';
  if (current === 'Done') return 'In Progress';
  return 'In Progress'; // Blocked -> In Progress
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

export default {
  id: 'dashboard',
  label: 'Dashboard',
  description: 'High-signal SaaS operations workspace with live KPI cards, filterable issue tracker, quick-create bar, throughput chart, and deployment feed.',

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
    let issues = INITIAL_ISSUES.map((item) => ({ ...item }));

    container.innerHTML = `
      <style>
        .app-dash-stage {
          padding: calc(20px * var(--ds-density, 1));
        }
        .app-dash-shell {
          display: grid;
          grid-template-columns: 214px minmax(0, 1fr);
          background: var(--ds-bg);
          color: var(--ds-text);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          border-radius: var(--ds-radius-lg);
          box-shadow: var(--ds-shadow-lg);
          overflow: hidden;
          font-family: var(--ds-font-sans);
          font-size: var(--ds-body-size, 15px);
          min-height: 620px;
        }
        @media (max-width: 860px) {
          .app-dash-shell {
            grid-template-columns: 1fr;
          }
        }
        .app-dash-rail {
          border-right: var(--ds-border-width, 1px) solid var(--ds-border);
          padding: calc(16px * var(--ds-density, 1)) calc(12px * var(--ds-density, 1));
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: calc(16px * var(--ds-density, 1));
        }
        @media (max-width: 860px) {
          .app-dash-rail {
            border-right: none;
            border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          }
        }
        .app-dash-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 4px 6px 10px;
          border-bottom: 1px solid var(--ds-border);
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
          font-size: 13px;
          flex-shrink: 0;
        }
        .app-dash-rail-nav {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-top: 10px;
        }
        .app-dash-rail-item {
          appearance: none;
          width: 100%;
          text-align: left;
          border: 1px solid transparent;
          background: transparent;
          color: var(--ds-text-secondary);
          font-family: var(--ds-font-sans);
          font-size: 13.5px;
          font-weight: 500;
          padding: 8px 10px;
          border-radius: var(--ds-radius-md);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          transition: background 120ms ease, color 120ms ease;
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
          padding: 10px;
          border-radius: var(--ds-radius-md);
          background: var(--ds-surface-hover);
          color: var(--ds-text);
          border: 1px solid var(--ds-border);
          font-size: 12px;
        }
        .app-dash-main {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .app-dash-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: calc(12px * var(--ds-density, 1));
          flex-wrap: wrap;
          padding: calc(12px * var(--ds-density, 1)) calc(20px * var(--ds-density, 1));
          background: var(--ds-surface);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
        }
        .app-dash-topbar-left {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
          min-width: 200px;
        }
        .app-dash-search {
          width: 280px;
          max-width: 100%;
          padding: 7px 11px;
          font-size: 13px;
        }
        .app-dash-topbar-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .app-dash-bell {
          position: relative;
          appearance: none;
          width: 36px;
          height: 36px;
          border-radius: var(--ds-radius-btn);
          border: 1px solid var(--ds-border);
          background: var(--ds-surface);
          color: var(--ds-text);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
        }
        .app-dash-bell:hover {
          background: var(--ds-surface-hover);
        }
        .app-dash-bell-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          min-width: 17px;
          height: 17px;
          padding: 0 4px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-danger);
          color: var(--ds-text-on-accent);
          font-size: 10px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .app-dash-content {
          padding: calc(18px * var(--ds-density, 1)) calc(20px * var(--ds-density, 1)) calc(24px * var(--ds-density, 1));
          display: flex;
          flex-direction: column;
          gap: calc(16px * var(--ds-density, 1));
        }
        .app-dash-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: calc(12px * var(--ds-density, 1));
        }
        @media (max-width: 1020px) {
          .app-dash-kpi-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 520px) {
          .app-dash-kpi-grid {
            grid-template-columns: 1fr;
          }
        }
        .app-dash-kpi {
          display: flex;
          flex-direction: column;
          gap: calc(8px * var(--ds-density, 1));
        }
        .app-dash-kpi-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          font-size: 12px;
          color: var(--ds-text-muted);
          font-weight: 600;
        }
        .app-dash-kpi-val {
          font-family: var(--ds-font-display);
          font-size: 26px;
          font-weight: var(--ds-heading-weight, 700);
          letter-spacing: var(--ds-heading-tracking, -0.02em);
          line-height: 1.1;
          color: var(--ds-text);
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
          padding: 14px 16px;
          display: grid;
          grid-template-columns: minmax(180px, 2fr) auto auto auto auto;
          gap: 10px;
          align-items: center;
          border-color: var(--ds-accent);
        }
        @media (max-width: 760px) {
          .app-dash-create {
            grid-template-columns: 1fr;
          }
        }
        .app-dash-table-card {
          padding: 0;
          overflow: hidden;
        }
        .app-dash-table-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          padding: 12px 16px;
          border-bottom: 1px solid var(--ds-border);
        }
        .app-dash-tabs {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          flex-wrap: wrap;
        }
        .app-dash-tab {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--ds-text-muted);
          font-family: var(--ds-font-sans);
          font-size: 12.5px;
          font-weight: 600;
          padding: 5px 10px;
          border-radius: var(--ds-radius-sm);
          cursor: pointer;
        }
        .app-dash-tab:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }
        .app-dash-tab.is-active {
          background: var(--ds-accent-soft);
          color: var(--ds-accent);
        }
        .app-dash-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }
        .app-dash-table th {
          text-align: left;
          padding: 9px 14px;
          font-size: 11.5px;
          text-transform: uppercase;
          letter-spacing: var(--ds-label-tracking, 0.04em);
          color: var(--ds-text-muted);
          background: var(--ds-surface-inset);
          border-bottom: 1px solid var(--ds-border);
        }
        .app-dash-table td {
          padding: 10px 14px;
          border-bottom: 1px solid var(--ds-border);
          vertical-align: middle;
        }
        .app-dash-table tbody tr:hover {
          background: var(--ds-surface-hover);
        }
        .app-dash-status-btn {
          appearance: none;
          border: none;
          cursor: pointer;
          font-family: inherit;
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
          font-size: 11px;
          font-weight: 700;
        }
        .app-dash-bottom-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
          gap: calc(14px * var(--ds-density, 1));
        }
        @media (max-width: 780px) {
          .app-dash-bottom-grid {
            grid-template-columns: 1fr;
          }
        }
        .app-dash-panel {
          display: flex;
          flex-direction: column;
          gap: calc(14px * var(--ds-density, 1));
        }
        .app-dash-panel-title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          font-weight: 700;
          font-size: 14px;
        }
        .app-dash-chart {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          align-items: end;
          gap: 10px;
          height: 150px;
          padding-top: 24px;
        }
        .app-dash-bar-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          height: 100%;
          justify-content: flex-end;
          position: relative;
        }
        .app-dash-bar-track {
          width: 100%;
          max-width: 34px;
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
          font-size: 11px;
          font-weight: 600;
          padding: 2px 6px;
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
          gap: 12px;
        }
        .app-dash-deploy-item {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .app-dash-deploy-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          font-size: 13px;
        }
        .app-dash-dot {
          width: 8px;
          height: 8px;
          border-radius: var(--ds-radius-pill);
          display: inline-block;
          margin-right: 6px;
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
        }
      </style>

      <div class="app-dash-stage">
        <div class="app-dash-shell">
        <aside class="ds-sidebar app-dash-rail">
          <div>
            <div class="app-dash-brand">
              <span class="app-dash-logo">${esc((themeName[0] || 'D').toUpperCase())}</span>
              <div style="min-width:0;">
                <div style="font-weight:700;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(themeName)}</div>
                <div style="font-size:11.5px;color:var(--ds-text-muted);">Ops Workspace</div>
              </div>
            </div>
            <nav class="app-dash-rail-nav" data-rail-nav aria-label="Workspace sections"></nav>
          </div>
          <div class="app-dash-rail-foot">
            <div style="font-weight:600;margin-bottom:4px;">Cluster Health</div>
            <div style="display:flex;align-items:center;justify-content:space-between;color:var(--ds-text-muted);">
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
        </div>
      </div>
    `;

    const railNavEl = container.querySelector('[data-rail-nav]');
    const contentEl = container.querySelector('[data-dash-content]');
    const searchInput = container.querySelector('[data-dash-search]');
    const bellCountEl = container.querySelector('[data-bell-count]');

    function getOpenCount() {
      return issues.filter((i) => i.status !== 'Done').length;
    }

    function renderRail() {
      const openCount = getOpenCount();
      railNavEl.innerHTML = RAIL_ITEMS.map((item) => `
        <button type="button" class="ds-sidebar-item app-dash-rail-item ${activeRail === item.id ? 'is-active' : ''}" data-rail="${item.id}">
          <span><span style="margin-right:8px;" aria-hidden="true">${item.icon}</span>${esc(item.label)}</span>
          ${item.id === 'issues' ? `<span class="ds-badge ds-badge-accent" style="font-size:11px;">${openCount}</span>` : ''}
        </button>
      `).join('');
    }

    function renderSpark(values) {
      return `<div class="app-dash-spark" aria-hidden="true">${values.map((v) => `<span style="height:${v}%;"></span>`).join('')}</div>`;
    }

    function renderContent() {
      const openCount = getOpenCount();
      const doneCount = issues.filter((i) => i.status === 'Done').length;
      const blockedCount = issues.filter((i) => i.status === 'Blocked').length;

      const q = searchQuery.trim().toLowerCase();
      const filteredIssues = issues.filter((item) => {
        if (activeTab !== 'All' && item.status !== activeTab) return false;
        if (!q) return true;
        const hay = `${item.id} ${item.title} ${item.tag} ${item.priority} ${item.assigneeName} ${item.status}`.toLowerCase();
        return hay.includes(q);
      });

      const kpis = [
        { label: 'Active Deployments', value: '14', badge: '+2 today', badgeCls: 'ds-badge ds-badge-success', spark: [40, 55, 50, 70, 65, 85, 80, 100] },
        { label: 'Open Issues', value: String(openCount), badge: blockedCount ? `${blockedCount} blocked` : `${doneCount} resolved`, badgeCls: blockedCount ? 'ds-badge ds-badge-warning' : 'ds-badge ds-badge-success', spark: [90, 82, 75, 80, 68, 60, 55, Math.max(25, Math.min(100, openCount * 14))] },
        { label: 'Median Latency', value: '18.4ms', badge: '-12% p50', badgeCls: 'ds-badge ds-badge-accent', spark: [78, 70, 66, 60, 58, 52, 48, 42] },
        { label: 'Error Budget', value: '99.4%', badge: 'Healthy', badgeCls: 'ds-badge ds-badge-success', spark: [95, 92, 98, 96, 94, 99, 97, 99] },
      ];

      contentEl.innerHTML = `
        <div class="ds-grid-4 app-dash-kpi-grid">
          ${kpis.map((k) => `
            <div class="ds-card app-dash-kpi">
              <div class="app-dash-kpi-top">
                <span>${esc(k.label)}</span>
                <span class="${k.badgeCls}">${esc(k.badge)}</span>
              </div>
              <div class="app-dash-kpi-val">${esc(k.value)}</div>
              ${renderSpark(k.spark)}
            </div>
          `).join('')}
        </div>

        ${showCreateBar ? `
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
        ` : ''}

        <div class="ds-card app-dash-table-card">
          <div class="app-dash-table-head">
            <div class="ds-tabs app-dash-tabs" role="tablist">
              ${STATUS_TABS.map((tab) => {
                const count = tab === 'All' ? issues.length : issues.filter((i) => i.status === tab).length;
                return `
                  <button type="button" class="ds-tab app-dash-tab ${activeTab === tab ? 'is-active' : ''}" data-status-tab="${esc(tab)}" role="tab" aria-selected="${activeTab === tab}">
                    ${esc(tab)} <span style="opacity:0.7;margin-left:3px;">(${count})</span>
                  </button>
                `;
              }).join('')}
            </div>
            <span style="font-size:12px;color:var(--ds-text-muted);">Click any status pill to cycle state</span>
          </div>

          <div style="overflow-x:auto;">
            <table class="ds-table app-dash-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Issue &amp; Tag</th>
                  <th>Priority</th>
                  <th>Assignee</th>
                  <th>Status</th>
                  <th style="text-align:right;">Updated</th>
                </tr>
              </thead>
              <tbody>
                ${filteredIssues.length ? filteredIssues.map((item) => `
                  <tr>
                    <td class="ds-mono" style="font-weight:600;white-space:nowrap;">${esc(item.id)}</td>
                    <td>
                      <div style="font-weight:600;color:var(--ds-text);">${esc(item.title)}</div>
                      <span class="ds-badge" style="margin-top:4px;font-size:11px;">${esc(item.tag)}</span>
                    </td>
                    <td><span class="${priorityBadgeClass(item.priority)}">${esc(item.priority)}</span></td>
                    <td>
                      <div style="display:inline-flex;align-items:center;gap:7px;">
                        <span class="ds-avatar app-dash-avatar" title="${esc(item.assigneeName)}">${esc(item.assignee)}</span>
                        <span style="font-size:12.5px;color:var(--ds-text-secondary);">${esc(item.assigneeName)}</span>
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
                    <td style="text-align:right;color:var(--ds-text-muted);white-space:nowrap;font-size:12px;">${esc(item.updated)}</td>
                  </tr>
                `).join('') : `
                  <tr>
                    <td colspan="6" style="text-align:center;padding:24px;color:var(--ds-text-muted);">
                      No issues match your current filter.
                    </td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

        <div class="app-dash-bottom-grid">
          <div class="ds-card app-dash-panel">
            <div class="app-dash-panel-title">
              <span>Weekly Throughput</span>
              <span class="ds-badge ds-badge-accent">154 completed</span>
            </div>
            <div class="app-dash-chart" role="img" aria-label="Weekly issue throughput bar chart">
              ${WEEKLY_THROUGHPUT.map((d) => `
                <div class="app-dash-bar-col">
                  <div class="app-dash-bar-track">
                    <div class="app-dash-bar-fill" style="height:${d.pct}%;">
                      <span class="app-dash-bar-tip">${d.day}: ${d.count}</span>
                    </div>
                  </div>
                  <span style="font-size:11.5px;color:var(--ds-text-muted);">${d.day}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="ds-card app-dash-panel">
            <div class="app-dash-panel-title">
              <span>Deployment Health</span>
              <span class="ds-badge ds-badge-success">4 regions</span>
            </div>
            <div class="app-dash-deploy-list">
              ${DEPLOYMENTS.map((dep) => {
                const colorVar = dep.tone === 'success' ? '--ds-success' : dep.tone === 'warning' ? '--ds-warning' : '--ds-accent';
                return `
                  <div class="app-dash-deploy-item">
                    <div class="app-dash-deploy-row">
                      <span><span class="app-dash-dot" style="background:var(${colorVar});"></span><strong>${esc(dep.env)}</strong></span>
                      <span class="ds-mono" style="font-size:11.5px;color:var(--ds-text-muted);">${esc(dep.commit)} • ${esc(dep.time)}</span>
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

      const newTitleInput = contentEl.querySelector('[data-new-title]');
      if (newTitleInput) {
        newTitleInput.addEventListener('keydown', (e) => e.stopPropagation());
      }
    }

    function renderAll() {
      renderRail();
      renderContent();
    }

    searchInput.addEventListener('keydown', (e) => e.stopPropagation());
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderContent();
    });

    container.addEventListener('click', (e) => {
      const railBtn = e.target.closest('[data-rail]');
      if (railBtn) {
        activeRail = railBtn.dataset.rail;
        renderRail();
        return;
      }

      if (e.target.closest('[data-toggle-create]')) {
        showCreateBar = !showCreateBar;
        renderContent();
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

      const cycleBtn = e.target.closest('[data-cycle-id]');
      if (cycleBtn) {
        const id = cycleBtn.dataset.cycleId;
        const target = issues.find((i) => i.id === id);
        if (target) {
          target.status = nextStatus(target.status);
          target.updated = 'Just now';
          renderAll();
        }
      }
    });

    container.addEventListener('submit', (e) => {
      const form = e.target.closest('[data-create-form]');
      if (!form) return;
      e.preventDefault();
      const titleEl = form.querySelector('[data-new-title]');
      const prioEl = form.querySelector('[data-new-priority]');
      const tagEl = form.querySelector('[data-new-tag]');
      const title = (titleEl?.value || '').trim();
      if (!title) return;

      issues.unshift({
        id: `DS-${nextIssueNum++}`,
        title,
        tag: tagEl?.value || 'Design',
        priority: prioEl?.value || 'Medium',
        assignee: 'AR',
        assigneeName: 'Alex Rivera',
        status: 'In Progress',
        updated: 'Just now',
      });
      showCreateBar = false;
      activeTab = 'All';
      renderAll();
    });

    renderAll();

    return () => {};
  },
};
