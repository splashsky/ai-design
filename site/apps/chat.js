// Team Messaging & DM Workspace Showcase App
// Uses strictly --ds-* semantic tokens and .ds-* component primitives

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMessageText(raw) {
  let safe = esc(raw);
  // Inline code: `snippet`
  safe = safe.replace(/`([^`]+)`/g, '<code class="app-chat-inline-code">$1</code>');
  // Bold: **text**
  safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // @mentions
  safe = safe.replace(/(^|\s)(@[a-zA-Z0-9._-]+)/g, '$1<span class="app-chat-mention">$2</span>');
  return safe;
}

function nowTimeLabel() {
  const d = new Date();
  let h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${m} ${ampm}`;
}

const QUICK_EMOJIS = ['🔥', '👀', '✅', '🚀', '❤️', '🎉'];

const USERS = {
  alex: { id: 'alex', name: 'Alex Rivera', handle: 'alex', initials: 'AR', role: 'Staff Design Engineer', presence: 'online', tone: 'accent' },
  maya: { id: 'maya', name: 'Maya Lin', handle: 'maya', initials: 'ML', role: 'Design Systems Lead', presence: 'online', tone: 'secondary' },
  devon: { id: 'devon', name: 'Devon Park', handle: 'devon', initials: 'DP', role: 'Principal Frontend', presence: 'away', tone: 'info' },
  sora: { id: 'sora', name: 'Sora Sato', handle: 'sora', initials: 'SS', role: 'Platform Architect', presence: 'online', tone: 'success' },
  jordan: { id: 'jordan', name: 'Jordan Wu', handle: 'jordan', initials: 'JW', role: 'Product Designer', presence: 'dnd', tone: 'warning' },
};

const USER_STATUSES = [
  { id: 'Active', dot: 'online', label: 'Active' },
  { id: 'In a meeting', dot: 'away', label: 'In a meeting' },
  { id: 'Focus mode', dot: 'dnd', label: 'Focus mode' },
];

const SIMULATED_REPLIES = {
  'design-systems': [
    { author: 'maya', text: 'Love that direction @alex! Let\'s keep `--ds-border` crisp and verify contrast in both light and dark modes.' },
    { author: 'devon', text: 'Just tested that on the live stage — spacing rhythm and elevation look super clean. Shipping it 🚀' },
    { author: 'sora', text: 'Confirmed zero hardcoded colors in the diff. Ready to merge whenever you are @alex.' },
  ],
  'dm-maya': [
    { author: 'maya', text: 'Totally agree — let\'s sync right after standup and lock the final token table.' },
    { author: 'maya', text: 'Awesome, I\'ll drop the updated Figma link here in two minutes!' },
  ],
  'dm-devon': [
    { author: 'devon', text: 'On it! I\'ll benchmark the bundle size and post the numbers in `#engineering`.' },
    { author: 'devon', text: 'Good catch — pushed a quick fix to the preview branch.' },
  ],
  'dm-sora': [
    { author: 'sora', text: 'Canary metrics look rock-solid. p99 latency stayed flat at 14ms.' },
    { author: 'sora', text: 'Sounds good! Let me know if you want me to kick off the staging build.' },
  ],
  'dm-jordan': [
    { author: 'jordan', text: 'Thanks @alex! I\'m heads-down in focus mode for 20m, will review right after.' },
    { author: 'jordan', text: 'Looks super sharp — especially the thread panel hierarchy.' },
  ],
};

function createInitialData() {
  return {
    channels: [
      {
        id: 'design-systems',
        type: 'channel',
        name: 'design-systems',
        topic: 'Token parity, WCAG contrast audits, and component craft across 300 themes',
        unread: 0,
        members: ['maya', 'devon', 'sora', 'jordan', 'alex'],
        messages: [
          {
            id: 'm-ds-sys-1',
            day: 'Yesterday',
            kind: 'system',
            text: 'Maya Lin set the channel topic: Token parity, WCAG contrast audits, and component craft',
            time: '4:02 PM',
          },
          {
            id: 'm-ds-1',
            day: 'Yesterday',
            author: 'maya',
            time: '4:18 PM',
            pinned: true,
            bookmarked: false,
            text: 'Hey @devon @alex — just opened the elevation & contrast polish PR. We tightened `--ds-surface-elevated` and `--ds-accent-soft` so dark themes hold AA contrast everywhere.',
            attachment: {
              kind: 'pr',
              title: 'PR #482 · Token Contrast & Elevation Scale',
              meta: 'design-ai/tokens · +148 −32 · 6 checks passed',
              badge: 'Ready for review',
              badgeTone: 'success',
              actionLabel: 'Approve PR',
              actedLabel: 'Approved',
              acted: false,
            },
            reactions: [
              { emoji: '🔥', count: 4, reacted: true },
              { emoji: '👀', count: 2, reacted: false },
              { emoji: '✅', count: 3, reacted: false },
            ],
            replies: [
              { id: 'r-1', author: 'devon', time: '4:24 PM', text: 'Checked the dark-mode surfaces — the hairline contrast on `.ds-card` is night and day better.' },
              { id: 'r-2', author: 'sora', time: '4:31 PM', text: 'Validated all 300 stylesheets against the token contract. Zero regressions.' },
              { id: 'r-3', author: 'maya', time: '4:35 PM', text: 'Amazing, merging once @alex gives the final stamp!' },
            ],
          },
          {
            id: 'm-ds-2',
            day: 'Yesterday',
            author: 'sora',
            time: '5:04 PM',
            pinned: false,
            bookmarked: true,
            text: 'Quick tip for anyone styling subtle tint surfaces — use `color-mix()` against semantic tokens instead of fixed RGBA overlays:',
            codeBlock: `.pill-active {\n  background: color-mix(in srgb, var(--ds-accent) 14%, transparent);\n  border: 1px solid color-mix(in srgb, var(--ds-accent) 34%, var(--ds-border));\n}`,
            reactions: [
              { emoji: '🚀', count: 3, reacted: false },
              { emoji: '❤️', count: 2, reacted: true },
            ],
            replies: [],
          },
          {
            id: 'm-ds-3',
            day: 'Today',
            author: 'devon',
            time: '9:42 AM',
            pinned: false,
            bookmarked: false,
            text: 'Tested the **2008–12** tactile material layer against `.ds-window` and `.ds-sidebar` — the matte paper tooth and brushed chrome look genuinely physical without hurting legibility.',
            attachment: {
              kind: 'file',
              title: 'tactile-material-audit.fig',
              meta: 'Figma Spec · 4.2 MB · Updated 18m ago',
              badge: 'Figma',
              badgeTone: 'accent',
              actionLabel: 'Inspect Spec',
              actedLabel: 'Opened',
              acted: false,
            },
            reactions: [
              { emoji: '🔥', count: 5, reacted: false },
              { emoji: '👀', count: 4, reacted: true },
            ],
            replies: [
              { id: 'r-4', author: 'jordan', time: '9:50 AM', text: 'The subtle debossed wells on inputs feel so good in dark mode too.' },
              { id: 'r-5', author: 'alex', time: '9:54 AM', text: 'Agreed — keeping everything strictly on `--ds-*` tokens made it effortless.' },
            ],
          },
          {
            id: 'm-ds-sys-2',
            day: 'Today',
            kind: 'system',
            text: 'Release Bot pinned PR #482 to #design-systems',
            time: '10:05 AM',
          },
          {
            id: 'm-ds-4',
            day: 'Today',
            author: 'jordan',
            time: '10:19 AM',
            pinned: false,
            bookmarked: false,
            text: '@alex mind dropping a quick note here once the new Team Chat 3-pane workspace is ready for our 3:00 PM design critique?',
            reactions: [
              { emoji: '✅', count: 2, reacted: false },
            ],
            replies: [],
          },
        ],
      },
      {
        id: 'engineering',
        type: 'channel',
        name: 'engineering',
        topic: 'Architecture, build performance, runtime isolation, and edge caching',
        unread: 3,
        members: ['sora', 'devon', 'alex', 'maya'],
        messages: [
          {
            id: 'm-eng-1',
            day: 'Yesterday',
            author: 'sora',
            time: '3:15 PM',
            pinned: true,
            bookmarked: false,
            text: 'Switched the theme loader to abort stale fetches on rapid keyboard navigation. Switching across 300 brands is now sub-16ms with zero race conditions.',
            codeBlock: `const controller = new AbortController();\nawait fetch(cssUrl, { signal: controller.signal });`,
            reactions: [
              { emoji: '🚀', count: 6, reacted: false },
              { emoji: '🔥', count: 3, reacted: false },
            ],
            replies: [
              { id: 'r-eng-1', author: 'devon', time: '3:28 PM', text: 'Huge win. Rapid arrow-key cycling feels completely instant now.' },
            ],
          },
          {
            id: 'm-eng-2',
            day: 'Today',
            author: 'devon',
            time: '9:12 AM',
            pinned: false,
            bookmarked: false,
            text: 'Heads up @channel — remember to call `e.stopPropagation()` on `keydown` inside interactive `<input>` and `<textarea>` controls so global studio shortcuts never hijack typing.',
            attachment: {
              kind: 'pr',
              title: 'PR #509 · Keyboard Shortcut Guardrails',
              meta: 'site/apps · +42 −8 · Merged',
              badge: 'Merged',
              badgeTone: 'accent',
              actionLabel: 'View Diff',
              actedLabel: 'Viewed',
              acted: false,
            },
            reactions: [
              { emoji: '✅', count: 5, reacted: true },
              { emoji: '👀', count: 2, reacted: false },
            ],
            replies: [],
          },
        ],
      },
      {
        id: 'releases',
        type: 'channel',
        name: 'releases',
        topic: 'Production rollouts, changelogs, and canary health checks',
        unread: 2,
        members: ['sora', 'maya', 'devon', 'jordan', 'alex'],
        messages: [
          {
            id: 'm-rel-sys-1',
            day: 'Today',
            kind: 'system',
            text: 'Deploy Bot promoted v2.14.0 to production (us-east-1, eu-west-1, ap-northeast-1)',
            time: '8:30 AM',
          },
          {
            id: 'm-rel-1',
            day: 'Today',
            author: 'sora',
            time: '8:36 AM',
            pinned: true,
            bookmarked: false,
            text: '**Release v2.14.0** is live! Includes all 300 design system stylesheets, container-query responsive breakpoints, and tactile 2008–12 material mode.',
            attachment: {
              kind: 'file',
              title: 'v2.14.0-release-notes.md',
              meta: 'Production · 100% healthy · 0 rollbacks',
              badge: 'Live',
              badgeTone: 'success',
              actionLabel: 'Read Notes',
              actedLabel: 'Opened',
              acted: false,
            },
            reactions: [
              { emoji: '🎉', count: 8, reacted: true },
              { emoji: '🚀', count: 5, reacted: false },
            ],
            replies: [
              { id: 'r-rel-1', author: 'maya', time: '8:44 AM', text: 'Smoothest release this quarter. Congrats everyone!' },
            ],
          },
        ],
      },
      {
        id: 'general',
        type: 'channel',
        name: 'general',
        topic: 'Company announcements, design critiques, and Friday demos',
        unread: 1,
        members: ['maya', 'devon', 'sora', 'jordan', 'alex'],
        messages: [
          {
            id: 'm-gen-1',
            day: 'Today',
            author: 'jordan',
            time: '9:00 AM',
            pinned: false,
            bookmarked: false,
            text: 'Good morning @channel! Friday demo sign-ups are open — drop your topic in the thread if you want a 5-minute slot to show off what you built this week.',
            reactions: [
              { emoji: '🎉', count: 4, reacted: false },
              { emoji: '❤️', count: 3, reacted: false },
            ],
            replies: [
              { id: 'r-gen-1', author: 'maya', time: '9:08 AM', text: 'Signing up to demo the new dark-mode contrast inspector!' },
            ],
          },
        ],
      },
    ],
    dms: [
      {
        id: 'dm-maya',
        type: 'dm',
        userId: 'maya',
        unread: 1,
        messages: [
          {
            id: 'm-dm-maya-1',
            day: 'Today',
            author: 'maya',
            time: '10:02 AM',
            pinned: false,
            bookmarked: false,
            text: 'Hey @alex! Quick question — should our badge pills stay `--ds-radius-pill` in brutalist themes or follow `--ds-badge-radius`?',
            reactions: [{ emoji: '👀', count: 1, reacted: false }],
            replies: [],
          },
        ],
      },
      {
        id: 'dm-devon',
        type: 'dm',
        userId: 'devon',
        unread: 0,
        messages: [
          {
            id: 'm-dm-devon-1',
            day: 'Yesterday',
            author: 'devon',
            time: '6:14 PM',
            pinned: false,
            bookmarked: false,
            text: 'Thanks for the review on the virtualized list PR! Saved ~40% scripting time on mobile.',
            reactions: [{ emoji: '🔥', count: 2, reacted: true }],
            replies: [],
          },
        ],
      },
      {
        id: 'dm-sora',
        type: 'dm',
        userId: 'sora',
        unread: 2,
        messages: [
          {
            id: 'm-dm-sora-1',
            day: 'Today',
            author: 'sora',
            time: '9:20 AM',
            pinned: false,
            bookmarked: false,
            text: 'Edge cache hit ratio just crossed 99.4% after the CSS bundle split. Want me to share the Grafana snapshot in `#releases`?',
            reactions: [{ emoji: '🚀', count: 1, reacted: false }],
            replies: [],
          },
        ],
      },
      {
        id: 'dm-jordan',
        type: 'dm',
        userId: 'jordan',
        unread: 0,
        messages: [
          {
            id: 'm-dm-jordan-1',
            day: 'Yesterday',
            author: 'jordan',
            time: '2:45 PM',
            pinned: false,
            bookmarked: false,
            text: 'Sent over the updated icon grid and spacing tokens for the 3-pane messaging spec!',
            reactions: [{ emoji: '✅', count: 1, reacted: true }],
            replies: [],
          },
        ],
      },
    ],
  };
}

export default {
  id: 'chat',
  label: 'Team Chat',
  description: '3-pane team messaging workspace with channels, DMs, live composer, emoji reactions, and threads.',

  mount(container, ctx = {}) {
    const ac = new AbortController();
    const { signal } = ac;
    const timers = new Set();

    const data = createInitialData();
    let activeId = 'design-systems';
    let searchQuery = '';
    let pinnedOnly = false;
    let rightPanelOpen = true;
    let activeThreadMsgId = 'm-ds-1';
    let mobileSidebarOpen = false;
    let currentUserStatus = USER_STATUSES[0];
    let statusMenuOpen = false;
    let emojiPickerMsgId = null;
    let pendingAttachment = null;
    let typingUser = null;
    let replyCursor = 0;
    let msgCounter = 100;
    let toastTimer = null;

    function getAllConversations() {
      return [...data.channels, ...data.dms];
    }

    function getActiveConversation() {
      return getAllConversations().find((c) => c.id === activeId) || data.channels[0];
    }

    function getMessageById(conv, msgId) {
      return (conv?.messages || []).find((m) => m.id === msgId) || null;
    }

    function getConversationTitle(conv) {
      if (conv.type === 'channel') return `#${conv.name}`;
      const u = USERS[conv.userId];
      return u ? u.name : conv.id;
    }

    function showToast(msg) {
      const el = container.querySelector('[data-chat-toast]');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('is-visible');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.remove('is-visible');
      }, 2100);
      timers.add(toastTimer);
    }

    function avatarStyleForTone(tone) {
      if (tone === 'secondary') {
        return 'background: color-mix(in srgb, var(--ds-accent-secondary) 16%, transparent); color: var(--ds-accent-secondary);';
      }
      if (tone === 'success') {
        return 'background: color-mix(in srgb, var(--ds-success) 16%, transparent); color: var(--ds-success);';
      }
      if (tone === 'warning') {
        return 'background: color-mix(in srgb, var(--ds-warning) 20%, transparent); color: var(--ds-warning);';
      }
      if (tone === 'info') {
        return 'background: color-mix(in srgb, var(--ds-info) 16%, transparent); color: var(--ds-info);';
      }
      return '';
    }

    function presenceColorVar(presence) {
      if (presence === 'away') return 'var(--ds-warning)';
      if (presence === 'dnd') return 'var(--ds-danger)';
      return 'var(--ds-success)';
    }

    function renderSidebarLists() {
      const q = searchQuery.trim().toLowerCase();

      const filteredChannels = data.channels.filter((ch) => {
        if (!q) return true;
        if (ch.name.toLowerCase().includes(q) || ch.topic.toLowerCase().includes(q)) return true;
        return ch.messages.some((m) => (m.text || '').toLowerCase().includes(q));
      });

      const filteredDms = data.dms.filter((dm) => {
        const u = USERS[dm.userId];
        if (!q) return true;
        if (u && u.name.toLowerCase().includes(q)) return true;
        return dm.messages.some((m) => (m.text || '').toLowerCase().includes(q));
      });

      return `
        <div class="app-chat-nav-section">
          <div class="app-chat-section-label">Channels</div>
          <div class="app-chat-nav-list" role="list">
            ${filteredChannels.length ? filteredChannels.map((ch) => {
              const isActive = ch.id === activeId;
              return `
                <button
                  type="button"
                  class="ds-sidebar-item app-chat-nav-item ${isActive ? 'is-active' : ''} ${ch.unread > 0 ? 'has-unread' : ''}"
                  data-select-conv="${esc(ch.id)}"
                  aria-current="${isActive ? 'page' : 'false'}"
                >
                  <span class="app-chat-hash" aria-hidden="true">#</span>
                  <span class="app-chat-nav-name">${esc(ch.name)}</span>
                  ${ch.unread > 0 ? `<span class="ds-badge ds-badge-accent app-chat-unread">${ch.unread}</span>` : ''}
                </button>
              `;
            }).join('') : `<div class="app-chat-nav-empty">No matching channels</div>`}
          </div>
        </div>

        <div class="app-chat-nav-section">
          <div class="app-chat-section-label">Direct Messages</div>
          <div class="app-chat-nav-list" role="list">
            ${filteredDms.length ? filteredDms.map((dm) => {
              const u = USERS[dm.userId];
              const isActive = dm.id === activeId;
              return `
                <button
                  type="button"
                  class="ds-sidebar-item app-chat-nav-item ${isActive ? 'is-active' : ''} ${dm.unread > 0 ? 'has-unread' : ''}"
                  data-select-conv="${esc(dm.id)}"
                  aria-current="${isActive ? 'page' : 'false'}"
                >
                  <span class="app-chat-dm-avatar-wrap">
                    <span class="ds-avatar app-chat-avatar-xs" style="${avatarStyleForTone(u.tone)}">${esc(u.initials)}</span>
                    <span class="app-chat-presence-dot" style="background: ${presenceColorVar(u.presence)};" title="${esc(u.presence)}"></span>
                  </span>
                  <span class="app-chat-nav-name">${esc(u.name)}</span>
                  ${dm.unread > 0 ? `<span class="ds-badge ds-badge-accent app-chat-unread">${dm.unread}</span>` : ''}
                </button>
              `;
            }).join('') : `<div class="app-chat-nav-empty">No matching people</div>`}
          </div>
        </div>
      `;
    }

    function renderUserFooter() {
      const me = USERS.alex;
      return `
        <div class="app-chat-user-footer">
          <div class="app-chat-user-row">
            <span class="app-chat-dm-avatar-wrap">
              <span class="ds-avatar app-chat-avatar-sm">${esc(me.initials)}</span>
              <span class="app-chat-presence-dot" style="background: ${presenceColorVar(currentUserStatus.dot)};"></span>
            </span>
            <div class="app-chat-user-meta">
              <div class="app-chat-user-name">${esc(me.name)}</div>
              <button
                type="button"
                class="app-chat-status-trigger"
                data-toggle-status-menu
                aria-expanded="${statusMenuOpen}"
              >
                <span class="app-chat-status-text">${esc(currentUserStatus.label)}</span>
                <span aria-hidden="true">▾</span>
              </button>
            </div>
          </div>
          ${statusMenuOpen ? `
            <div class="app-chat-status-menu" role="menu">
              ${USER_STATUSES.map((st) => `
                <button
                  type="button"
                  role="menuitem"
                  class="app-chat-status-opt ${st.id === currentUserStatus.id ? 'is-selected' : ''}"
                  data-set-status="${esc(st.id)}"
                >
                  <span class="app-chat-status-dot" style="background: ${presenceColorVar(st.dot)};"></span>
                  <span>${esc(st.label)}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }

    function renderHeader() {
      const conv = getActiveConversation();
      const isChannel = conv.type === 'channel';
      const partner = isChannel ? null : USERS[conv.userId];
      const members = isChannel
        ? conv.members.map((id) => USERS[id]).filter(Boolean)
        : [partner, USERS.alex].filter(Boolean);
      const pinnedCount = conv.messages.filter((m) => m.pinned).length;

      return `
        <div class="app-chat-header-left">
          <button
            type="button"
            class="ds-btn ds-btn-ghost ds-btn-sm app-chat-mobile-menu-btn"
            data-toggle-mobile-sidebar
            aria-label="Toggle channels sidebar"
          >☰</button>
          <div class="app-chat-title-block">
            <div class="app-chat-title-row">
              ${isChannel
                ? `<span class="app-chat-title-hash">#</span><h2 class="app-chat-title">${esc(conv.name)}</h2>`
                : `<span class="app-chat-status-dot" style="background:${presenceColorVar(partner.presence)};"></span><h2 class="app-chat-title">${esc(partner.name)}</h2><span class="ds-badge app-chat-role-pill">${esc(partner.role)}</span>`
              }
            </div>
            <p class="app-chat-topic">${esc(isChannel ? conv.topic : `Direct message with @${partner.handle}`)}</p>
          </div>
        </div>

        <div class="app-chat-header-right">
          <div class="app-chat-avatar-stack" title="${members.length} members">
            ${members.slice(0, 4).map((u) => `
              <span class="ds-avatar app-chat-stack-item" style="${avatarStyleForTone(u.tone)}" title="${esc(u.name)}">${esc(u.initials)}</span>
            `).join('')}
            <span class="app-chat-member-count">${members.length}</span>
          </div>

          <button
            type="button"
            class="ds-btn ds-btn-ghost ds-btn-sm app-chat-icon-action"
            data-focus-search
            title="Search messages"
            aria-label="Search messages"
          >⌕</button>

          <button
            type="button"
            class="ds-btn ds-btn-ghost ds-btn-sm app-chat-icon-action ${pinnedOnly ? 'is-active' : ''}"
            data-toggle-pinned
            title="Filter pinned messages (${pinnedCount})"
            aria-pressed="${pinnedOnly}"
          >📌 <span>${pinnedCount}</span></button>

          <button
            type="button"
            class="ds-btn ds-btn-secondary ds-btn-sm app-chat-thread-toggle ${rightPanelOpen ? 'is-active' : ''}"
            data-toggle-right-panel
            aria-pressed="${rightPanelOpen}"
          >Threads</button>
        </div>
      `;
    }

    function renderAttachment(msg) {
      const att = msg.attachment;
      if (!att) return '';
      const badgeClass =
        att.badgeTone === 'success'
          ? 'ds-badge ds-badge-success'
          : att.badgeTone === 'warning'
            ? 'ds-badge ds-badge-warning'
            : 'ds-badge ds-badge-accent';

      return `
        <div class="ds-card app-chat-attachment">
          <div class="app-chat-attachment-main">
            <div class="app-chat-attachment-top">
              <span class="app-chat-attachment-icon" aria-hidden="true">${att.kind === 'pr' ? '⎇' : '◫'}</span>
              <span class="app-chat-attachment-title">${esc(att.title)}</span>
              <span class="${badgeClass}">${esc(att.badge)}</span>
            </div>
            <div class="app-chat-attachment-meta">${esc(att.meta)}</div>
          </div>
          <button
            type="button"
            class="ds-btn ${att.acted ? 'ds-btn-primary' : 'ds-btn-secondary'} ds-btn-sm app-chat-attachment-btn"
            data-attachment-action="${esc(msg.id)}"
          >${esc(att.acted ? att.actedLabel : att.actionLabel)}</button>
        </div>
      `;
    }

    function renderMessageRow(msg) {
      if (msg.kind === 'system') {
        return `
          <div class="app-chat-system-line" data-msg-id="${esc(msg.id)}">
            <span class="app-chat-system-dot" aria-hidden="true"></span>
            <span class="app-chat-system-text">${esc(msg.text)}</span>
            <span class="app-chat-system-time">${esc(msg.time)}</span>
          </div>
        `;
      }

      const u = USERS[msg.author] || USERS.alex;
      const replyCount = (msg.replies || []).length;
      const isThreadSelected = rightPanelOpen && activeThreadMsgId === msg.id;
      const showPicker = emojiPickerMsgId === msg.id;

      return `
        <article class="app-chat-msg ${isThreadSelected ? 'is-thread-selected' : ''} ${msg.bookmarked ? 'is-bookmarked' : ''}" data-msg-id="${esc(msg.id)}">
          <div class="app-chat-msg-actions" role="toolbar" aria-label="Message actions">
            <button type="button" class="app-chat-action-btn" data-open-picker="${esc(msg.id)}" title="Add reaction">☺ React</button>
            <button type="button" class="app-chat-action-btn" data-open-thread="${esc(msg.id)}" title="Reply in thread">↩ Thread</button>
            <button type="button" class="app-chat-action-btn ${msg.bookmarked ? 'is-on' : ''}" data-toggle-bookmark="${esc(msg.id)}" title="Bookmark message">${msg.bookmarked ? '★ Saved' : '☆ Save'}</button>
          </div>

          <span class="ds-avatar app-chat-msg-avatar" style="${avatarStyleForTone(u.tone)}">${esc(u.initials)}</span>

          <div class="app-chat-msg-body">
            <div class="app-chat-msg-head">
              <span class="app-chat-msg-author">${esc(u.name)}</span>
              <span class="app-chat-msg-time">${esc(msg.time)}</span>
              ${msg.pinned ? '<span class="ds-badge app-chat-mini-flag">Pinned</span>' : ''}
              ${msg.bookmarked ? '<span class="ds-badge ds-badge-accent app-chat-mini-flag">Saved</span>' : ''}
            </div>

            <div class="app-chat-msg-text">${formatMessageText(msg.text)}</div>

            ${msg.codeBlock ? `<pre class="ds-code app-chat-code-block"><code>${esc(msg.codeBlock)}</code></pre>` : ''}

            ${renderAttachment(msg)}

            <div class="app-chat-msg-footer">
              <div class="app-chat-reactions">
                ${(msg.reactions || []).map((r) => `
                  <button
                    type="button"
                    class="app-chat-react-pill ${r.reacted ? 'is-reacted' : ''}"
                    data-toggle-reaction="${esc(msg.id)}"
                    data-emoji="${esc(r.emoji)}"
                    aria-pressed="${r.reacted}"
                  >
                    <span>${esc(r.emoji)}</span>
                    <span class="app-chat-react-count">${r.count}</span>
                  </button>
                `).join('')}
                <button
                  type="button"
                  class="app-chat-react-pill app-chat-react-add"
                  data-open-picker="${esc(msg.id)}"
                  title="Quick react"
                  aria-label="Add reaction"
                >+</button>
              </div>

              ${replyCount > 0 ? `
                <button type="button" class="app-chat-thread-link" data-open-thread="${esc(msg.id)}">
                  <span class="app-chat-thread-avatars">
                    ${msg.replies.slice(0, 2).map((rep) => {
                      const ru = USERS[rep.author] || USERS.alex;
                      return `<span class="ds-avatar app-chat-avatar-2xs" style="${avatarStyleForTone(ru.tone)}">${esc(ru.initials)}</span>`;
                    }).join('')}
                  </span>
                  <span>${replyCount} ${replyCount === 1 ? 'reply' : 'replies'}</span>
                  <span class="app-chat-thread-chevron" aria-hidden="true">→</span>
                </button>
              ` : ''}
            </div>

            ${showPicker ? `
              <div class="app-chat-emoji-bar" role="group" aria-label="Quick reactions">
                ${QUICK_EMOJIS.map((em) => `
                  <button
                    type="button"
                    class="app-chat-emoji-choice"
                    data-toggle-reaction="${esc(msg.id)}"
                    data-emoji="${esc(em)}"
                  >${esc(em)}</button>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </article>
      `;
    }

    function renderMessageStream() {
      const conv = getActiveConversation();
      const q = searchQuery.trim().toLowerCase();

      const filtered = conv.messages.filter((m) => {
        if (pinnedOnly && !m.pinned) return false;
        if (!q) return true;
        const authorName = m.author && USERS[m.author] ? USERS[m.author].name.toLowerCase() : '';
        const attTitle = m.attachment ? m.attachment.title.toLowerCase() : '';
        return (
          (m.text || '').toLowerCase().includes(q) ||
          (m.codeBlock || '').toLowerCase().includes(q) ||
          authorName.includes(q) ||
          attTitle.includes(q)
        );
      });

      if (!filtered.length) {
        return `
          <div class="app-chat-empty-stream">
            <div class="app-chat-empty-title">${pinnedOnly ? 'No pinned messages' : 'No matching messages'}</div>
            <p class="app-chat-empty-sub">
              ${pinnedOnly
                ? 'Toggle the pin filter off to view the full conversation.'
                : `Nothing matched "${esc(searchQuery)}" in ${esc(getConversationTitle(conv))}.`}
            </p>
            ${pinnedOnly ? `<button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-toggle-pinned>Show all messages</button>` : ''}
          </div>
        `;
      }

      let lastDay = null;
      return filtered.map((m) => {
        const divider = m.day && m.day !== lastDay
          ? `<div class="app-chat-day-divider"><span>${esc(m.day)}</span></div>`
          : '';
        lastDay = m.day || lastDay;
        return divider + renderMessageRow(m);
      }).join('');
    }

    function renderTypingIndicator() {
      if (!typingUser) {
        return `<span class="app-chat-typing-idle">Press <kbd class="ds-kbd">Enter</kbd> to send · <kbd class="ds-kbd">Shift + Enter</kbd> for newline</span>`;
      }
      return `
        <span class="app-chat-typing-active">
          <span class="app-chat-typing-dots" aria-hidden="true"><span></span><span></span><span></span></span>
          <span><strong>${esc(typingUser.name)}</strong> is typing…</span>
        </span>
      `;
    }

    function renderPendingAttachment() {
      if (!pendingAttachment) return '';
      return `
        <div class="app-chat-pending-att">
          <span class="ds-badge ds-badge-accent">◫ ${esc(pendingAttachment.title)}</span>
          <button type="button" class="app-chat-pending-remove" data-clear-pending-att aria-label="Remove attachment">✕</button>
        </div>
      `;
    }

    function renderRightPanel() {
      const conv = getActiveConversation();
      const parentMsg = activeThreadMsgId ? getMessageById(conv, activeThreadMsgId) : null;

      if (parentMsg && parentMsg.kind !== 'system') {
        const pu = USERS[parentMsg.author] || USERS.alex;
        const replies = parentMsg.replies || [];

        return `
          <div class="app-chat-panel-head">
            <div>
              <div class="app-chat-panel-title">Thread</div>
              <div class="app-chat-panel-sub">${esc(getConversationTitle(conv))} · ${replies.length} ${replies.length === 1 ? 'reply' : 'replies'}</div>
            </div>
            <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm app-chat-close-panel" data-close-right-panel aria-label="Close thread panel">✕</button>
          </div>

          <div class="app-chat-thread-scroll" data-thread-scroll>
            <div class="app-chat-thread-parent">
              <div class="app-chat-thread-row-head">
                <span class="ds-avatar app-chat-avatar-sm" style="${avatarStyleForTone(pu.tone)}">${esc(pu.initials)}</span>
                <div>
                  <div class="app-chat-msg-author">${esc(pu.name)}</div>
                  <div class="app-chat-msg-time">${esc(parentMsg.time)}</div>
                </div>
              </div>
              <div class="app-chat-msg-text">${formatMessageText(parentMsg.text)}</div>
            </div>

            <div class="app-chat-thread-divider">
              <span>${replies.length} ${replies.length === 1 ? 'reply' : 'replies'}</span>
            </div>

            <div class="app-chat-thread-replies">
              ${replies.length ? replies.map((rep) => {
                const ru = USERS[rep.author] || USERS.alex;
                return `
                  <div class="app-chat-thread-reply">
                    <span class="ds-avatar app-chat-avatar-xs" style="${avatarStyleForTone(ru.tone)}">${esc(ru.initials)}</span>
                    <div class="app-chat-thread-reply-body">
                      <div class="app-chat-msg-head">
                        <span class="app-chat-msg-author">${esc(ru.name)}</span>
                        <span class="app-chat-msg-time">${esc(rep.time)}</span>
                      </div>
                      <div class="app-chat-msg-text">${formatMessageText(rep.text)}</div>
                    </div>
                  </div>
                `;
              }).join('') : `<div class="app-chat-thread-empty">No replies yet. Start the thread below.</div>`}
            </div>
          </div>

          <form class="app-chat-thread-composer" data-thread-form>
            <input
              type="text"
              class="ds-input app-chat-thread-input"
              data-thread-input
              placeholder="Reply in thread…"
              aria-label="Reply in thread"
              autocomplete="off"
            />
            <button type="submit" class="ds-btn ds-btn-primary ds-btn-sm">Reply</button>
          </form>
        `;
      }

      // Channel / DM Details fallback when no thread is focused
      const isChannel = conv.type === 'channel';
      const members = isChannel
        ? conv.members.map((id) => USERS[id]).filter(Boolean)
        : [USERS[conv.userId], USERS.alex].filter(Boolean);
      const threadedMsgs = conv.messages.filter((m) => (m.replies || []).length > 0);
      const pinnedMsgs = conv.messages.filter((m) => m.pinned);

      return `
        <div class="app-chat-panel-head">
          <div>
            <div class="app-chat-panel-title">Details</div>
            <div class="app-chat-panel-sub">${esc(getConversationTitle(conv))}</div>
          </div>
          <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm app-chat-close-panel" data-close-right-panel aria-label="Close details panel">✕</button>
        </div>

        <div class="app-chat-thread-scroll">
          <div class="app-chat-detail-block">
            <div class="app-chat-section-label">About</div>
            <p class="app-chat-detail-copy">${esc(isChannel ? conv.topic : 'Encrypted direct message channel.')}</p>
          </div>

          <div class="app-chat-detail-block">
            <div class="app-chat-section-label">Active Threads (${threadedMsgs.length})</div>
            ${threadedMsgs.length ? threadedMsgs.map((tm) => {
              const tu = USERS[tm.author] || USERS.alex;
              return `
                <button type="button" class="app-chat-detail-thread-card" data-open-thread="${esc(tm.id)}">
                  <div class="app-chat-detail-thread-top">
                    <strong>${esc(tu.name)}</strong>
                    <span class="ds-badge ds-badge-accent">${tm.replies.length} ${tm.replies.length === 1 ? 'reply' : 'replies'}</span>
                  </div>
                  <div class="app-chat-detail-thread-preview">${esc(tm.text)}</div>
                </button>
              `;
            }).join('') : `<div class="app-chat-detail-copy">Click “Reply in Thread” on any message to start a thread.</div>`}
          </div>

          <div class="app-chat-detail-block">
            <div class="app-chat-section-label">Members (${members.length})</div>
            <div class="app-chat-detail-members">
              ${members.map((m) => `
                <div class="app-chat-detail-member">
                  <span class="app-chat-dm-avatar-wrap">
                    <span class="ds-avatar app-chat-avatar-xs" style="${avatarStyleForTone(m.tone)}">${esc(m.initials)}</span>
                    <span class="app-chat-presence-dot" style="background: ${presenceColorVar(m.presence)};"></span>
                  </span>
                  <div class="app-chat-detail-member-meta">
                    <div class="app-chat-detail-member-name">${esc(m.name)}</div>
                    <div class="app-chat-detail-member-role">${esc(m.role)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          ${pinnedMsgs.length ? `
            <div class="app-chat-detail-block">
              <div class="app-chat-section-label">Pinned (${pinnedMsgs.length})</div>
              ${pinnedMsgs.map((pm) => `
                <div class="app-chat-detail-pin">${esc(pm.text)}</div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }

    function updateShellState() {
      const win = container.querySelector('[data-chat-window]');
      if (!win) return;
      win.classList.toggle('has-right-panel', rightPanelOpen);
      win.classList.toggle('is-mobile-nav-open', mobileSidebarOpen);

      const navHost = container.querySelector('[data-chat-nav]');
      if (navHost) navHost.innerHTML = renderSidebarLists();

      const footerHost = container.querySelector('[data-chat-user-footer]');
      if (footerHost) footerHost.innerHTML = renderUserFooter();

      const headerHost = container.querySelector('[data-chat-header]');
      if (headerHost) headerHost.innerHTML = renderHeader();

      const streamHost = container.querySelector('[data-chat-stream]');
      if (streamHost) streamHost.innerHTML = renderMessageStream();

      const typingHost = container.querySelector('[data-chat-typing]');
      if (typingHost) typingHost.innerHTML = renderTypingIndicator();

      const pendingAttHost = container.querySelector('[data-chat-pending-att]');
      if (pendingAttHost) pendingAttHost.innerHTML = renderPendingAttachment();

      const rightHost = container.querySelector('[data-chat-right-panel]');
      if (rightHost) rightHost.innerHTML = renderRightPanel();

      const composerInput = container.querySelector('[data-composer-input]');
      if (composerInput) {
        const conv = getActiveConversation();
        composerInput.placeholder = `Message ${getConversationTitle(conv)}…`;
      }
    }

    function scrollStreamToBottom() {
      const streamHost = container.querySelector('[data-chat-stream]');
      if (streamHost) {
        streamHost.scrollTop = streamHost.scrollHeight;
      }
    }

    function scrollThreadToBottom() {
      const threadHost = container.querySelector('[data-thread-scroll]');
      if (threadHost) {
        threadHost.scrollTop = threadHost.scrollHeight;
      }
    }

    function selectConversation(convId) {
      const conv = getAllConversations().find((c) => c.id === convId);
      if (!conv) return;
      activeId = convId;
      conv.unread = 0;
      pinnedOnly = false;
      emojiPickerMsgId = null;
      mobileSidebarOpen = false;
      typingUser = null;

      // Focus first threaded message if right panel is open, else show channel details
      const firstThreaded = conv.messages.find((m) => (m.replies || []).length > 0);
      activeThreadMsgId = firstThreaded ? firstThreaded.id : null;

      updateShellState();
      scrollStreamToBottom();
    }

    function toggleReaction(msgId, emoji) {
      const conv = getActiveConversation();
      const msg = getMessageById(conv, msgId);
      if (!msg) return;
      if (!msg.reactions) msg.reactions = [];
      const existing = msg.reactions.find((r) => r.emoji === emoji);
      if (existing) {
        if (existing.reacted) {
          existing.reacted = false;
          existing.count -= 1;
          if (existing.count <= 0) {
            msg.reactions = msg.reactions.filter((r) => r.emoji !== emoji);
          }
        } else {
          existing.reacted = true;
          existing.count += 1;
        }
      } else {
        msg.reactions.push({ emoji, count: 1, reacted: true });
      }
      emojiPickerMsgId = null;
      updateShellState();
    }

    function scheduleSimulatedReply(targetConvId) {
      const pool = SIMULATED_REPLIES[targetConvId];
      if (!pool || !pool.length) return;
      const picked = pool[replyCursor % pool.length];
      replyCursor += 1;

      const responder = USERS[picked.author] || USERS.maya;
      typingUser = responder;
      const typingHost = container.querySelector('[data-chat-typing]');
      if (typingHost) typingHost.innerHTML = renderTypingIndicator();

      const t = setTimeout(() => {
        timers.delete(t);
        const conv = getAllConversations().find((c) => c.id === targetConvId);
        if (!conv) return;
        msgCounter += 1;
        conv.messages.push({
          id: `m-sim-${msgCounter}`,
          day: 'Today',
          author: picked.author,
          time: nowTimeLabel(),
          pinned: false,
          bookmarked: false,
          text: picked.text,
          reactions: [],
          replies: [],
        });
        if (activeId !== targetConvId) {
          conv.unread += 1;
        }
        typingUser = null;
        updateShellState();
        if (activeId === targetConvId) {
          scrollStreamToBottom();
        }
      }, 1100);
      timers.add(t);
    }

    function sendMainMessage() {
      const input = container.querySelector('[data-composer-input]');
      if (!input) return;
      const raw = input.value.trim();
      if (!raw && !pendingAttachment) return;

      const conv = getActiveConversation();
      msgCounter += 1;
      const newMsg = {
        id: `m-user-${msgCounter}`,
        day: 'Today',
        author: 'alex',
        time: nowTimeLabel(),
        pinned: false,
        bookmarked: false,
        text: raw || 'Shared a file attachment.',
        attachment: pendingAttachment ? { ...pendingAttachment } : null,
        reactions: [],
        replies: [],
      };
      conv.messages.push(newMsg);
      input.value = '';
      pendingAttachment = null;
      pinnedOnly = false;
      updateShellState();
      scrollStreamToBottom();

      // Trigger realistic simulated reply in #design-systems or any DM
      if (conv.id === 'design-systems' || conv.type === 'dm') {
        scheduleSimulatedReply(conv.id);
      }
    }

    function sendThreadReply(text) {
      const raw = text.trim();
      if (!raw || !activeThreadMsgId) return;
      const conv = getActiveConversation();
      const parentMsg = getMessageById(conv, activeThreadMsgId);
      if (!parentMsg) return;
      if (!parentMsg.replies) parentMsg.replies = [];
      msgCounter += 1;
      parentMsg.replies.push({
        id: `r-user-${msgCounter}`,
        author: 'alex',
        time: nowTimeLabel(),
        text: raw,
      });
      updateShellState();
      scrollThreadToBottom();
      const threadInput = container.querySelector('[data-thread-input]');
      if (threadInput) threadInput.focus();
    }

    function wrapComposerSelection(prefix, suffix, placeholder) {
      const input = container.querySelector('[data-composer-input]');
      if (!input) return;
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      const selected = input.value.slice(start, end) || placeholder;
      input.value = input.value.slice(0, start) + prefix + selected + suffix + input.value.slice(end);
      input.focus();
      input.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
    }

    // Initial mount markup
    container.innerHTML = `
      <style>
        .app-chat-stage {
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

        .app-chat-window {
          position: relative;
          display: grid;
          grid-template-columns: 236px minmax(0, 1fr);
          width: 100%;
          max-width: 100%;
          min-width: 0;
          height: clamp(560px, 76vh, 760px);
          min-height: 520px;
          background: var(--ds-surface);
          color: var(--ds-text);
          overflow: hidden;
        }

        .app-chat-window.has-right-panel {
          grid-template-columns: 236px minmax(0, 1fr) 316px;
        }

        /* ---- Left Sidebar ---- */
        .app-chat-sidebar {
          padding: 0;
          gap: 0;
          min-width: 0;
          min-height: 0;
          display: flex;
          flex-direction: column;
          background: var(--ds-bg-subtle);
          border-right: var(--ds-border-width, 1px) solid var(--ds-border);
        }

        .app-chat-ws-head {
          padding: var(--ds-panel-pad);
          padding-bottom: var(--ds-space-3);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-chat-ws-brand {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-chat-ws-brand-left {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-chat-ws-brand-right {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-shrink: 0;
        }

        .app-chat-sidebar-close {
          display: none;
          min-width: 30px;
          min-height: 30px;
          padding: 0 var(--ds-space-2);
        }

        .app-chat-ws-badge {
          width: 28px;
          height: 28px;
          border-radius: var(--ds-radius-sm);
          background: var(--ds-accent-gradient, var(--ds-accent));
          color: var(--ds-text-on-accent);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--ds-font-display);
          font-weight: 800;
          font-size: var(--ds-text-sm);
          flex-shrink: 0;
          box-shadow: var(--ds-shadow-sm);
        }

        .app-chat-ws-name {
          font-family: var(--ds-font-display);
          font-weight: var(--ds-heading-weight, 700);
          font-size: var(--ds-text-base);
          letter-spacing: var(--ds-heading-tracking, -0.02em);
          color: var(--ds-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-chat-ws-online {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          font-size: var(--ds-text-2xs);
          font-weight: 600;
          color: var(--ds-text-muted);
          flex-shrink: 0;
        }

        .app-chat-ws-online-dot {
          width: 8px;
          height: 8px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-success);
          box-shadow: 0 0 0 2px color-mix(in srgb, var(--ds-success) 24%, transparent);
        }

        .app-chat-search-wrap {
          position: relative;
          min-width: 0;
        }

        .app-chat-search-input {
          width: 100%;
          min-width: 0;
          min-height: 34px !important;
          padding: var(--ds-space-1) var(--ds-space-2) var(--ds-space-1) calc(28px * var(--ds-density, 1)) !important;
          font-size: var(--ds-text-sm) !important;
          background: var(--ds-surface);
        }

        .app-chat-search-icon {
          position: absolute;
          left: var(--ds-space-2);
          top: 50%;
          transform: translateY(-50%);
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
          pointer-events: none;
        }

        .app-chat-nav-scroll {
          flex: 1;
          min-height: 0;
          min-width: 0;
          overflow-y: auto;
          padding: var(--ds-space-3) var(--ds-space-2);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-4);
        }

        .app-chat-section-label {
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--ds-text-muted);
          padding: 0 var(--ds-space-2) var(--ds-space-1);
        }

        .app-chat-nav-list {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .app-chat-nav-item {
          padding: calc(7px * var(--ds-density, 1)) var(--ds-space-2);
          font-size: var(--ds-text-sm);
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-chat-nav-item.has-unread:not(.is-active) {
          color: var(--ds-text);
          font-weight: 600;
        }

        .app-chat-hash {
          font-family: var(--ds-font-mono);
          font-weight: 700;
          opacity: 0.65;
          width: 14px;
          text-align: center;
          flex-shrink: 0;
        }

        .app-chat-nav-name {
          flex: 1;
          min-width: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-chat-unread {
          padding: 1px var(--ds-space-2);
          font-size: var(--ds-text-2xs);
          font-variant-numeric: tabular-nums;
          min-width: 20px;
          justify-content: center;
          flex-shrink: 0;
        }

        .app-chat-nav-empty {
          padding: var(--ds-space-2);
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
        }

        .app-chat-dm-avatar-wrap {
          position: relative;
          display: inline-flex;
          flex-shrink: 0;
        }

        .app-chat-avatar-xs {
          width: 24px;
          height: 24px;
          font-size: var(--ds-text-2xs);
        }

        .app-chat-avatar-2xs {
          width: 20px;
          height: 20px;
          font-size: var(--ds-text-2xs);
        }

        .app-chat-avatar-sm {
          width: 30px;
          height: 30px;
          font-size: var(--ds-text-xs);
        }

        .app-chat-presence-dot {
          position: absolute;
          right: -1px;
          bottom: -1px;
          width: 9px;
          height: 9px;
          border-radius: var(--ds-radius-pill);
          border: 2px solid var(--ds-bg-subtle);
        }

        /* User Footer */
        .app-chat-user-footer {
          position: relative;
          padding: var(--ds-space-2) var(--ds-space-3);
          border-top: var(--ds-border-width, 1px) solid var(--ds-divider-soft);
          background: color-mix(in srgb, var(--ds-text) 6%, transparent);
        }

        .app-chat-user-row {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-chat-user-meta {
          min-width: 0;
          flex: 1;
        }

        .app-chat-user-name {
          font-size: var(--ds-text-sm);
          font-weight: 600;
          color: var(--ds-text);
          line-height: 1.25;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-chat-status-trigger {
          appearance: none;
          border: none;
          background: transparent;
          padding: 0;
          margin-top: 2px;
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          cursor: pointer;
        }

        .app-chat-status-trigger:hover {
          color: var(--ds-text);
        }

        .app-chat-status-menu {
          position: absolute;
          left: var(--ds-space-2);
          right: var(--ds-space-2);
          bottom: calc(100% + var(--ds-space-1));
          background: var(--ds-surface-elevated);
          border: var(--ds-border-width, 1px) solid var(--ds-border-strong);
          border-radius: var(--ds-radius-md);
          box-shadow: var(--ds-shadow-md);
          padding: var(--ds-space-1);
          z-index: 20;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .app-chat-status-opt {
          appearance: none;
          border: none;
          background: transparent;
          color: var(--ds-text);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-sm);
          padding: var(--ds-space-2) var(--ds-space-2);
          border-radius: var(--ds-radius-sm);
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          cursor: pointer;
          text-align: left;
        }

        .app-chat-status-opt:hover {
          background: var(--ds-surface-hover);
        }

        .app-chat-status-opt.is-selected {
          background: var(--ds-accent-soft);
          color: var(--ds-accent);
          font-weight: 600;
        }

        .app-chat-status-dot {
          width: 8px;
          height: 8px;
          border-radius: var(--ds-radius-pill);
          flex-shrink: 0;
        }

        /* ---- Center Pane ---- */
        .app-chat-center {
          display: flex;
          flex-direction: column;
          min-width: 0;
          min-height: 0;
          background: var(--ds-surface);
        }

        .app-chat-header {
          padding: var(--ds-space-3) var(--ds-panel-pad);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          min-width: 0;
          flex-shrink: 0;
        }

        .app-chat-header-left {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex: 1;
          min-width: 0;
        }

        .app-chat-mobile-menu-btn {
          display: none;
          padding: 0 var(--ds-space-2);
          flex-shrink: 0;
        }

        .app-chat-title-block {
          flex: 1;
          min-width: 0;
        }

        .app-chat-title-row {
          display: flex;
          align-items: center;
          gap: var(--ds-space-1);
          min-width: 0;
          flex-wrap: wrap;
        }

        .app-chat-title-hash {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-md);
          font-weight: 700;
          color: var(--ds-text-muted);
          flex-shrink: 0;
        }

        .app-chat-title {
          margin: 0;
          font-family: var(--ds-font-display);
          font-size: var(--ds-text-md);
          font-weight: var(--ds-heading-weight, 700);
          letter-spacing: var(--ds-heading-tracking, -0.02em);
          color: var(--ds-text);
          line-height: 1.25;
          min-width: 0;
          overflow-wrap: break-word;
        }

        .app-chat-role-pill {
          font-size: var(--ds-text-2xs);
          padding: 2px var(--ds-space-2);
        }

        .app-chat-topic {
          margin: 2px 0 0;
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
        }

        .app-chat-header-right {
          display: flex;
          align-items: center;
          gap: var(--ds-space-1);
          flex-shrink: 0;
        }

        .app-chat-avatar-stack {
          display: inline-flex;
          align-items: center;
          padding: 3px var(--ds-space-2) 3px var(--ds-space-1);
          border-radius: var(--ds-radius-pill);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-bg-subtle);
        }

        .app-chat-stack-item {
          width: 22px;
          height: 22px;
          font-size: var(--ds-text-2xs);
          border: 2px solid var(--ds-bg-subtle);
          margin-left: -6px;
        }

        .app-chat-stack-item:first-child {
          margin-left: 0;
        }

        .app-chat-member-count {
          margin-left: var(--ds-space-1);
          font-size: var(--ds-text-xs);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          color: var(--ds-text-muted);
        }

        .app-chat-icon-action {
          font-variant-numeric: tabular-nums;
        }

        .app-chat-icon-action.is-active,
        .app-chat-thread-toggle.is-active {
          background: var(--ds-accent-soft);
          border-color: color-mix(in srgb, var(--ds-accent) 36%, var(--ds-border));
          color: var(--ds-accent);
        }

        /* Message Stream */
        .app-chat-stream {
          flex: 1;
          min-width: 0;
          min-height: 0;
          overflow-y: auto;
          overflow-x: hidden;
          padding: var(--ds-panel-pad);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
        }

        .app-chat-day-divider {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          margin: var(--ds-space-2) 0 var(--ds-space-1);
          color: var(--ds-text-muted);
          font-size: var(--ds-text-2xs);
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .app-chat-day-divider::before,
        .app-chat-day-divider::after {
          content: '';
          flex: 1;
          height: var(--ds-border-width, 1px);
          background: var(--ds-border);
        }

        .app-chat-system-line {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          padding: var(--ds-space-1) var(--ds-space-3);
          margin: 2px 0;
          border-radius: var(--ds-radius-sm);
          background: var(--ds-bg-subtle);
          color: var(--ds-text-muted);
          font-size: var(--ds-text-xs);
          min-width: 0;
        }

        .app-chat-system-dot {
          width: 6px;
          height: 6px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-accent);
          flex-shrink: 0;
        }

        .app-chat-system-text {
          flex: 1;
          min-width: 0;
          overflow-wrap: break-word;
        }

        .app-chat-system-time {
          font-size: var(--ds-text-2xs);
          font-variant-numeric: tabular-nums;
          opacity: 0.8;
          flex-shrink: 0;
        }

        .app-chat-msg {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: var(--ds-space-3);
          padding: var(--ds-space-2) var(--ds-space-3);
          border-radius: var(--ds-radius-md);
          border: 1px solid transparent;
          min-width: 0;
          transition: background 120ms ease, border-color 120ms ease;
        }

        .app-chat-msg:hover {
          background: var(--ds-surface-hover);
        }

        .app-chat-msg.is-thread-selected {
          background: color-mix(in srgb, var(--ds-accent) 7%, var(--ds-surface));
          border-color: color-mix(in srgb, var(--ds-accent) 28%, var(--ds-border));
        }

        .app-chat-msg.is-bookmarked {
          border-left: 3px solid var(--ds-accent);
        }

        .app-chat-msg-actions {
          position: absolute;
          top: -12px;
          right: var(--ds-space-2);
          display: inline-flex;
          align-items: center;
          gap: 2px;
          padding: 3px;
          border-radius: var(--ds-radius-sm);
          background: var(--ds-surface-elevated);
          border: var(--ds-border-width, 1px) solid var(--ds-border-strong);
          box-shadow: var(--ds-shadow-sm);
          opacity: 0;
          pointer-events: none;
          transform: translateY(2px);
          transition: opacity 120ms ease, transform 120ms ease;
          z-index: 5;
          max-width: calc(100% - var(--ds-space-4));
        }

        .app-chat-msg:hover .app-chat-msg-actions,
        .app-chat-msg:focus-within .app-chat-msg-actions {
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0);
        }

        .app-chat-action-btn {
          appearance: none;
          border: none;
          background: transparent;
          color: var(--ds-text-secondary);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-xs);
          font-weight: 600;
          padding: var(--ds-space-1) var(--ds-space-2);
          border-radius: var(--ds-radius-sm);
          cursor: pointer;
          white-space: nowrap;
        }

        .app-chat-action-btn:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }

        .app-chat-action-btn.is-on {
          color: var(--ds-accent);
          background: var(--ds-accent-soft);
        }

        .app-chat-msg-avatar {
          width: 34px;
          height: 34px;
          font-size: var(--ds-text-sm);
          margin-top: 2px;
          flex-shrink: 0;
        }

        .app-chat-msg-body {
          flex: 1;
          min-width: 0;
          overflow-wrap: break-word;
        }

        .app-chat-msg-head {
          display: flex;
          align-items: baseline;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          min-width: 0;
        }

        .app-chat-msg-author {
          font-weight: 700;
          font-size: var(--ds-text-sm);
          color: var(--ds-text);
        }

        .app-chat-msg-time {
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          color: var(--ds-text-muted);
        }

        .app-chat-mini-flag {
          font-size: var(--ds-text-2xs);
          padding: 1px var(--ds-space-2);
        }

        .app-chat-msg-text {
          margin-top: var(--ds-space-1);
          font-size: var(--ds-text-base);
          line-height: 1.5;
          color: var(--ds-text-secondary);
          min-width: 0;
          overflow-wrap: break-word;
          word-break: break-word;
        }

        .app-chat-mention {
          display: inline-block;
          padding: 0 var(--ds-space-1);
          border-radius: var(--ds-radius-sm);
          background: var(--ds-accent-soft);
          color: var(--ds-accent);
          font-weight: 600;
        }

        .app-chat-inline-code {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          padding: 1px var(--ds-space-1);
          border-radius: var(--ds-radius-sm);
          background: var(--ds-surface-inset);
          border: 1px solid var(--ds-border);
          color: var(--ds-text);
          overflow-wrap: anywhere;
        }

        .app-chat-code-block {
          margin-top: var(--ds-space-2);
          padding: var(--ds-space-3) !important;
          font-size: var(--ds-text-xs) !important;
          max-width: 100%;
          min-width: 0;
          overflow-x: auto;
          overflow-wrap: normal;
        }

        /* Attachment Card */
        .app-chat-attachment {
          margin-top: var(--ds-space-2);
          padding: var(--ds-space-3) !important;
          border-radius: var(--ds-radius-md) !important;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
          min-width: 0;
          max-width: 100%;
          background: var(--ds-surface-elevated);
        }

        .app-chat-attachment-main {
          min-width: 0;
          flex: 1 1 200px;
          overflow-wrap: break-word;
        }

        .app-chat-attachment-top {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          min-width: 0;
        }

        .app-chat-attachment-icon {
          color: var(--ds-accent);
          font-weight: 700;
          flex-shrink: 0;
        }

        .app-chat-attachment-title {
          font-weight: 600;
          font-size: var(--ds-text-sm);
          color: var(--ds-text);
          min-width: 0;
          overflow-wrap: break-word;
        }

        .app-chat-attachment-meta {
          margin-top: var(--ds-space-1);
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          font-family: var(--ds-font-mono);
          overflow-wrap: break-word;
        }

        .app-chat-attachment-btn {
          flex-shrink: 0;
        }

        /* Reactions & Thread Link */
        .app-chat-msg-footer {
          margin-top: var(--ds-space-2);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          min-width: 0;
        }

        .app-chat-reactions {
          display: flex;
          align-items: center;
          gap: var(--ds-space-1);
          flex-wrap: wrap;
          min-width: 0;
        }

        .app-chat-react-pill {
          appearance: none;
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          padding: 3px var(--ds-space-2);
          border-radius: var(--ds-radius-pill);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-bg-subtle);
          color: var(--ds-text-secondary);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-xs);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          cursor: pointer;
          transition: background 120ms ease, border-color 120ms ease, color 120ms ease;
        }

        .app-chat-react-pill:hover {
          background: var(--ds-surface-hover);
          border-color: var(--ds-border-strong);
        }

        .app-chat-react-pill.is-reacted {
          background: var(--ds-accent-soft);
          border-color: color-mix(in srgb, var(--ds-accent) 42%, var(--ds-border));
          color: var(--ds-accent);
        }

        .app-chat-react-count {
          font-variant-numeric: tabular-nums;
        }

        .app-chat-react-add {
          padding: 3px var(--ds-space-2);
          color: var(--ds-text-muted);
        }

        .app-chat-emoji-bar {
          margin-top: var(--ds-space-2);
          display: inline-flex;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--ds-space-1);
          padding: var(--ds-space-1) var(--ds-space-2);
          border-radius: var(--ds-radius-md);
          background: var(--ds-surface-elevated);
          border: var(--ds-border-width, 1px) solid var(--ds-border-strong);
          box-shadow: var(--ds-shadow-sm);
          max-width: 100%;
        }

        .app-chat-emoji-choice {
          appearance: none;
          border: none;
          background: transparent;
          font-size: var(--ds-text-base);
          padding: var(--ds-space-1);
          border-radius: var(--ds-radius-sm);
          cursor: pointer;
        }

        .app-chat-emoji-choice:hover {
          background: var(--ds-surface-hover);
        }

        .app-chat-thread-link {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--ds-accent);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-xs);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          padding: var(--ds-space-1) var(--ds-space-2);
          border-radius: var(--ds-radius-sm);
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          cursor: pointer;
        }

        .app-chat-thread-link:hover {
          background: var(--ds-accent-soft);
        }

        .app-chat-thread-avatars {
          display: inline-flex;
          align-items: center;
        }

        .app-chat-thread-avatars .app-chat-avatar-2xs + .app-chat-avatar-2xs {
          margin-left: -5px;
        }

        .app-chat-empty-stream {
          margin: auto;
          text-align: center;
          padding: var(--ds-space-8) var(--ds-space-4);
          max-width: 340px;
        }

        .app-chat-empty-title {
          font-size: var(--ds-text-base);
          font-weight: 700;
          color: var(--ds-text);
          margin-bottom: var(--ds-space-2);
        }

        .app-chat-empty-sub {
          margin: 0 0 var(--ds-space-3);
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
        }

        /* ---- Composer ---- */
        .app-chat-composer-wrap {
          padding: var(--ds-space-2) var(--ds-panel-pad) var(--ds-panel-pad);
          border-top: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
          min-width: 0;
          flex-shrink: 0;
        }

        .app-chat-typing-bar {
          min-height: 20px;
          margin-bottom: var(--ds-space-1);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          min-width: 0;
        }

        .app-chat-typing-active {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          color: var(--ds-accent);
        }

        .app-chat-typing-dots {
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }

        .app-chat-typing-dots span {
          width: 5px;
          height: 5px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-accent);
          animation: app-chat-pulse 1.1s infinite ease-in-out;
        }

        .app-chat-typing-dots span:nth-child(2) { animation-delay: 0.16s; }
        .app-chat-typing-dots span:nth-child(3) { animation-delay: 0.32s; }

        @keyframes app-chat-pulse {
          0%, 80%, 100% { opacity: 0.25; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1.1); }
        }

        .app-chat-composer-box {
          border: var(--ds-border-width, 1px) solid var(--ds-border-strong);
          border-radius: var(--ds-radius-md);
          background: var(--ds-bg);
          overflow: hidden;
          min-width: 0;
          transition: border-color 140ms ease, box-shadow 140ms ease;
        }

        .app-chat-composer-box:focus-within {
          border-color: var(--ds-accent);
          box-shadow: var(--ds-focus-ring);
        }

        .app-chat-composer-toolbar {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--ds-space-1);
          padding: var(--ds-space-1) var(--ds-space-2);
          background: var(--ds-bg-subtle);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
        }

        .app-chat-fmt-btn {
          appearance: none;
          border: 1px solid transparent;
          background: transparent;
          color: var(--ds-text-secondary);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-xs);
          font-weight: 600;
          padding: var(--ds-space-1) var(--ds-space-2);
          border-radius: var(--ds-radius-sm);
          cursor: pointer;
        }

        .app-chat-fmt-btn:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }

        .app-chat-pending-att {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--ds-space-2);
          padding: var(--ds-space-2) var(--ds-space-3) 0;
          min-width: 0;
        }

        .app-chat-pending-remove {
          appearance: none;
          border: none;
          background: transparent;
          color: var(--ds-text-muted);
          cursor: pointer;
          font-size: var(--ds-text-xs);
          padding: 2px var(--ds-space-1);
        }

        .app-chat-composer-row {
          display: flex;
          align-items: flex-end;
          gap: var(--ds-space-2);
          padding: var(--ds-space-2) var(--ds-space-3);
          min-width: 0;
        }

        .app-chat-composer-input {
          flex: 1;
          min-width: 0;
          min-height: 36px;
          max-height: 110px;
          resize: none;
          border: none;
          background: transparent;
          color: var(--ds-text);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-base);
          line-height: 1.45;
          outline: none;
          padding: var(--ds-space-1) 2px;
          overflow-wrap: break-word;
        }

        .app-chat-composer-input::placeholder {
          color: var(--ds-text-muted);
        }

        /* ---- Right Thread / Details Panel ---- */
        .app-chat-right-panel {
          display: none;
          flex-direction: column;
          min-width: 0;
          min-height: 0;
          background: var(--ds-bg-subtle);
          border-left: var(--ds-border-width, 1px) solid var(--ds-border);
        }

        .app-chat-window.has-right-panel .app-chat-right-panel {
          display: flex;
        }

        .app-chat-panel-head {
          padding: var(--ds-space-3) var(--ds-panel-pad);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          min-width: 0;
          flex-shrink: 0;
        }

        .app-chat-panel-head > div {
          min-width: 0;
        }

        .app-chat-panel-title {
          font-family: var(--ds-font-display);
          font-weight: var(--ds-heading-weight, 700);
          font-size: var(--ds-text-base);
          color: var(--ds-text);
        }

        .app-chat-panel-sub {
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          color: var(--ds-text-muted);
          margin-top: 1px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-chat-thread-scroll {
          flex: 1;
          min-width: 0;
          min-height: 0;
          overflow-y: auto;
          overflow-x: hidden;
          padding: var(--ds-panel-pad);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
        }

        .app-chat-thread-parent {
          padding: var(--ds-space-3);
          border-radius: var(--ds-radius-md);
          background: var(--ds-surface);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          min-width: 0;
          overflow-wrap: break-word;
        }

        .app-chat-thread-row-head {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          margin-bottom: var(--ds-space-2);
          min-width: 0;
        }

        .app-chat-thread-divider {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-2xs);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          color: var(--ds-text-muted);
        }

        .app-chat-thread-divider::after {
          content: '';
          flex: 1;
          height: var(--ds-border-width, 1px);
          background: var(--ds-border);
        }

        .app-chat-thread-replies {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          min-width: 0;
        }

        .app-chat-thread-reply {
          display: flex;
          align-items: flex-start;
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-chat-thread-reply-body {
          flex: 1;
          min-width: 0;
          overflow-wrap: break-word;
        }

        .app-chat-thread-empty {
          font-size: var(--ds-text-sm);
          color: var(--ds-text-muted);
          padding: var(--ds-space-2) 2px;
        }

        .app-chat-thread-composer {
          padding: var(--ds-space-2) var(--ds-space-3);
          border-top: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
          flex-shrink: 0;
        }

        .app-chat-thread-input {
          flex: 1;
          min-width: 0;
          min-height: 36px !important;
          padding: var(--ds-space-1) var(--ds-space-2) !important;
          font-size: var(--ds-text-sm) !important;
        }

        /* Details fallback blocks */
        .app-chat-detail-block {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-chat-detail-copy {
          margin: 0;
          font-size: var(--ds-text-sm);
          color: var(--ds-text-secondary);
          line-height: 1.45;
          padding: 0 var(--ds-space-2);
          overflow-wrap: break-word;
        }

        .app-chat-detail-thread-card {
          appearance: none;
          text-align: left;
          width: 100%;
          min-width: 0;
          padding: var(--ds-space-2) var(--ds-space-3);
          border-radius: var(--ds-radius-md);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
          color: var(--ds-text);
          font-family: var(--ds-font-sans);
          cursor: pointer;
          transition: border-color 120ms ease, background 120ms ease;
        }

        .app-chat-detail-thread-card:hover {
          border-color: var(--ds-accent);
          background: var(--ds-surface-hover);
        }

        .app-chat-detail-thread-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-sm);
          font-variant-numeric: tabular-nums;
          margin-bottom: var(--ds-space-1);
        }

        .app-chat-detail-thread-preview {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          overflow-wrap: break-word;
        }

        .app-chat-detail-members {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          padding: 0 var(--ds-space-1);
        }

        .app-chat-detail-member {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-chat-detail-member-meta {
          min-width: 0;
          flex: 1;
        }

        .app-chat-detail-member-name {
          font-size: var(--ds-text-sm);
          font-weight: 600;
          color: var(--ds-text);
          line-height: 1.25;
          overflow-wrap: break-word;
        }

        .app-chat-detail-member-role {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          overflow-wrap: break-word;
        }

        .app-chat-detail-pin {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-secondary);
          padding: var(--ds-space-2) var(--ds-space-3);
          border-radius: var(--ds-radius-sm);
          background: var(--ds-surface);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          overflow-wrap: break-word;
        }

        /* Toast */
        .app-chat-toast {
          position: absolute;
          bottom: var(--ds-space-4);
          left: 50%;
          transform: translateX(-50%) translateY(10px);
          max-width: calc(100% - var(--ds-space-6));
          padding: var(--ds-space-2) var(--ds-space-4);
          border-radius: var(--ds-radius-pill);
          background: var(--ds-text);
          color: var(--ds-text-inverse);
          font-size: var(--ds-text-xs);
          font-weight: 600;
          text-align: center;
          box-shadow: var(--ds-shadow-md);
          opacity: 0;
          pointer-events: none;
          transition: opacity 160ms ease, transform 160ms ease;
          z-index: 40;
        }

        .app-chat-toast.is-visible {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }

        /* ---- Container-Responsive Breakpoints (Narrow Desktop / Tablet / Mobile) ---- */
        @container ds-stage (max-width: 1020px) {
          .app-chat-window,
          .app-chat-window.has-right-panel {
            grid-template-columns: 212px minmax(0, 1fr);
          }

          .app-chat-window.has-right-panel .app-chat-right-panel {
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            width: min(320px, 86%);
            z-index: 25;
            box-shadow: var(--ds-shadow-lg);
          }
        }

        @container ds-stage (max-width: 840px) {
          .app-chat-window,
          .app-chat-window.has-right-panel {
            grid-template-columns: minmax(0, 1fr);
            height: clamp(540px, 78vh, 720px);
            min-height: 500px;
          }

          .app-chat-mobile-menu-btn,
          .app-chat-sidebar-close {
            display: inline-flex;
          }

          .app-chat-sidebar {
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            width: min(268px, 84%);
            z-index: 30;
            transform: translateX(-104%);
            transition: transform 180ms ease;
            box-shadow: var(--ds-shadow-lg);
          }

          .app-chat-window.is-mobile-nav-open .app-chat-sidebar {
            transform: translateX(0);
          }

          .app-chat-avatar-stack {
            display: none;
          }
        }

        @container ds-stage (max-width: 560px) {
          .app-chat-window,
          .app-chat-window.has-right-panel {
            height: clamp(500px, 80vh, 660px);
            min-height: 460px;
          }

          .app-chat-sidebar {
            width: min(296px, 90%);
          }

          .app-chat-window.has-right-panel .app-chat-right-panel {
            width: 100%;
            border-left: none;
          }

          .app-chat-header {
            padding: var(--ds-space-2) var(--ds-space-3);
            gap: var(--ds-space-2);
          }

          .app-chat-topic,
          .app-chat-role-pill {
            display: none;
          }

          .app-chat-header-right {
            gap: var(--ds-space-1);
          }

          .app-chat-icon-action,
          .app-chat-thread-toggle,
          .app-chat-mobile-menu-btn {
            min-height: 36px;
            padding: 0 var(--ds-space-2);
          }

          .app-chat-stream {
            padding: var(--ds-space-3);
            gap: var(--ds-space-2);
          }

          .app-chat-msg {
            gap: var(--ds-space-2);
            padding: var(--ds-space-2);
          }

          .app-chat-msg-avatar {
            width: 28px;
            height: 28px;
          }

          .app-chat-msg-actions {
            right: var(--ds-space-1);
            top: -10px;
          }

          .app-chat-attachment {
            flex-direction: column;
            align-items: stretch;
            gap: var(--ds-space-2);
          }

          .app-chat-attachment-main {
            flex: 1 1 auto;
          }

          .app-chat-attachment-btn {
            align-self: flex-start;
          }

          .app-chat-react-pill {
            min-height: 28px;
          }

          .app-chat-composer-wrap {
            padding: var(--ds-space-2) var(--ds-space-3) var(--ds-space-3);
          }

          .app-chat-typing-idle {
            display: none;
          }

          .app-chat-fmt-btn {
            min-height: 32px;
            padding: var(--ds-space-1) var(--ds-space-2);
          }

          .app-chat-composer-row {
            gap: var(--ds-space-2);
            padding: var(--ds-space-2);
          }

          .app-chat-thread-composer {
            padding: var(--ds-space-2) var(--ds-space-3);
          }
        }

        /* ---- Soft surface refinements ---- */
        .app-chat-sidebar { border-right-color: var(--ds-hairline); }
        .app-chat-right-panel { border-left-color: var(--ds-hairline); }
        .app-chat-ws-head,
        .app-chat-header,
        .app-chat-panel-head { border-bottom-color: var(--ds-divider-soft); }
        .app-chat-thread-composer { border-top-color: var(--ds-divider-soft); }
        .app-chat-sidebar .ds-badge:empty,
        .app-chat-unread:empty { display: none; }
        .app-chat-unread {
          border: none !important;
          background: var(--ds-accent) !important;
          color: var(--ds-text-on-accent, #fff) !important;
          font-weight: 700;
          box-shadow: none !important;
        }
        .app-chat-search-input {
          background: color-mix(in srgb, var(--ds-text) 8%, transparent) !important;
          border-color: var(--ds-divider-soft) !important;
          box-shadow: none !important;
        }
        .app-chat-search-input:focus {
          border-color: color-mix(in srgb, var(--ds-accent) 55%, var(--ds-border)) !important;
        }
        .app-chat-icon-action,
        .app-chat-thread-toggle,
        .app-chat-close-panel,
        .app-chat-mobile-menu-btn {
          border-color: transparent !important;
          background: transparent !important;
          box-shadow: none !important;
        }
        .app-chat-icon-action:hover,
        .app-chat-thread-toggle:hover,
        .app-chat-close-panel:hover,
        .app-chat-mobile-menu-btn:hover,
        .app-chat-icon-action.is-active,
        .app-chat-thread-toggle.is-active {
          background: var(--ds-surface-hover) !important;
        }
        .app-chat-composer-box { border-color: var(--ds-hairline); }
        .app-chat-composer-box:focus-within { border-color: var(--ds-accent); }
        .app-chat-composer-toolbar { border-bottom-color: var(--ds-divider-soft); }
        .app-chat-day-divider::before,
        .app-chat-day-divider::after { background: var(--ds-divider-soft); }
        .app-chat-attachment,
        .app-chat-code-block { border-color: var(--ds-hairline) !important; }
        .app-chat-inline-code { border-color: var(--ds-divider-soft); }
        .app-chat-thread-parent,
        .app-chat-detail-pin,
        .app-chat-avatar-stack,
        .app-chat-react-pill { border-color: var(--ds-hairline); }
        .app-chat-react-pill.is-reacted { border-color: color-mix(in srgb, var(--ds-accent) 32%, transparent); }
        .app-chat-status-menu,
        .app-chat-emoji-bar { border-color: var(--ds-border-subtle); }
      </style>

      <div class="app-chat-stage">
        <div class="ds-window app-chat-window has-right-panel" data-chat-window>
          <!-- Left Workspace & Channel Sidebar -->
          <aside class="ds-sidebar app-chat-sidebar" aria-label="Workspace navigation">
            <div class="app-chat-ws-head">
              <div class="app-chat-ws-brand">
                <div class="app-chat-ws-brand-left">
                  <span class="app-chat-ws-badge" aria-hidden="true">A</span>
                  <span class="app-chat-ws-name">Acme HQ</span>
                </div>
                <div class="app-chat-ws-brand-right">
                  <span class="app-chat-ws-online">
                    <span class="app-chat-ws-online-dot" aria-hidden="true"></span>
                    <span>Online</span>
                  </span>
                  <button
                    type="button"
                    class="ds-btn ds-btn-ghost ds-btn-sm app-chat-sidebar-close"
                    data-toggle-mobile-sidebar
                    aria-label="Close channels sidebar"
                  >✕</button>
                </div>
              </div>

              <div class="app-chat-search-wrap">
                <span class="app-chat-search-icon" aria-hidden="true">⌕</span>
                <input
                  type="search"
                  class="ds-input app-chat-search-input"
                  data-chat-search
                  placeholder="Filter channels & messages…"
                  aria-label="Filter channels and messages"
                />
              </div>
            </div>

            <nav class="app-chat-nav-scroll" data-chat-nav aria-label="Channels and direct messages"></nav>

            <div data-chat-user-footer></div>
          </aside>

          <!-- Center Message Stream -->
          <section class="app-chat-center" aria-label="Conversation">
            <header class="app-chat-header" data-chat-header></header>

            <div class="app-chat-stream" data-chat-stream role="log" aria-live="polite"></div>

            <div class="app-chat-composer-wrap">
              <div class="app-chat-typing-bar" data-chat-typing></div>
              <div class="app-chat-composer-box">
                <div class="app-chat-composer-toolbar" role="toolbar" aria-label="Message formatting">
                  <button type="button" class="app-chat-fmt-btn" data-fmt="bold" title="Bold (**text**)"><strong>B</strong></button>
                  <button type="button" class="app-chat-fmt-btn" data-fmt="code" title="Inline code (\`code\`)"><code>&lt;/&gt;</code></button>
                  <button type="button" class="app-chat-fmt-btn" data-fmt="attach" title="Attach design spec card">◫ Attach</button>
                </div>
                <div data-chat-pending-att></div>
                <div class="app-chat-composer-row">
                  <textarea
                    rows="1"
                    class="app-chat-composer-input"
                    data-composer-input
                    placeholder="Message #design-systems…"
                    aria-label="Message composer"
                  ></textarea>
                  <button type="button" class="ds-btn ds-btn-primary ds-btn-sm" data-send-btn>Send</button>
                </div>
              </div>
            </div>
          </section>

          <!-- Collapsible Right Thread / Details Panel -->
          <aside class="app-chat-right-panel" data-chat-right-panel aria-label="Thread and details"></aside>

          <div class="app-chat-toast" data-chat-toast role="status" aria-live="polite"></div>
        </div>
      </div>
    `;

    // Render dynamic regions initially
    updateShellState();
    scrollStreamToBottom();

    // ---- Event Listeners (all bound with AbortController signal) ----

    // Guard all text inputs against global studio shortcuts
    container.addEventListener('keydown', (e) => {
      const target = e.target;
      if (target && (target.matches('input, textarea') || target.isContentEditable)) {
        e.stopPropagation();
        if (target.matches('[data-composer-input]') && e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendMainMessage();
        }
      }
    }, { signal });

    // Live search input
    const searchEl = container.querySelector('[data-chat-search]');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        const navHost = container.querySelector('[data-chat-nav]');
        if (navHost) navHost.innerHTML = renderSidebarLists();
        const streamHost = container.querySelector('[data-chat-stream]');
        if (streamHost) streamHost.innerHTML = renderMessageStream();
      }, { signal });
    }

    // Delegated form submit (Thread reply)
    container.addEventListener('submit', (e) => {
      const threadForm = e.target.closest('[data-thread-form]');
      if (threadForm) {
        e.preventDefault();
        const input = threadForm.querySelector('[data-thread-input]');
        if (input && input.value.trim()) {
          sendThreadReply(input.value);
        }
      }
    }, { signal });

    // Delegated clicks
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) {
        if (statusMenuOpen || emojiPickerMsgId) {
          statusMenuOpen = false;
          emojiPickerMsgId = null;
          updateShellState();
        }
        return;
      }

      if (btn.hasAttribute('data-select-conv')) {
        selectConversation(btn.getAttribute('data-select-conv'));
        return;
      }

      if (btn.hasAttribute('data-toggle-status-menu')) {
        statusMenuOpen = !statusMenuOpen;
        updateShellState();
        return;
      }

      if (btn.hasAttribute('data-set-status')) {
        const nextId = btn.getAttribute('data-set-status');
        const found = USER_STATUSES.find((s) => s.id === nextId);
        if (found) {
          currentUserStatus = found;
          statusMenuOpen = false;
          updateShellState();
          showToast(`Status set to ${found.label}`);
        }
        return;
      }

      if (btn.hasAttribute('data-toggle-mobile-sidebar')) {
        mobileSidebarOpen = !mobileSidebarOpen;
        if (mobileSidebarOpen) rightPanelOpen = false;
        updateShellState();
        return;
      }

      if (btn.hasAttribute('data-focus-search')) {
        if (container.clientWidth <= 840 && !mobileSidebarOpen) {
          mobileSidebarOpen = true;
          rightPanelOpen = false;
          updateShellState();
        }
        if (searchEl) {
          searchEl.focus();
          searchEl.select();
        }
        return;
      }

      if (btn.hasAttribute('data-toggle-pinned')) {
        pinnedOnly = !pinnedOnly;
        updateShellState();
        return;
      }

      if (btn.hasAttribute('data-toggle-right-panel')) {
        rightPanelOpen = !rightPanelOpen;
        if (rightPanelOpen) mobileSidebarOpen = false;
        updateShellState();
        return;
      }

      if (btn.hasAttribute('data-close-right-panel')) {
        rightPanelOpen = false;
        updateShellState();
        return;
      }

      if (btn.hasAttribute('data-open-thread')) {
        activeThreadMsgId = btn.getAttribute('data-open-thread');
        rightPanelOpen = true;
        mobileSidebarOpen = false;
        emojiPickerMsgId = null;
        updateShellState();
        scrollThreadToBottom();
        const threadInput = container.querySelector('[data-thread-input]');
        if (threadInput) threadInput.focus();
        return;
      }

      if (btn.hasAttribute('data-open-picker')) {
        const msgId = btn.getAttribute('data-open-picker');
        emojiPickerMsgId = emojiPickerMsgId === msgId ? null : msgId;
        updateShellState();
        return;
      }

      if (btn.hasAttribute('data-toggle-reaction')) {
        toggleReaction(btn.getAttribute('data-toggle-reaction'), btn.getAttribute('data-emoji'));
        return;
      }

      if (btn.hasAttribute('data-toggle-bookmark')) {
        const msgId = btn.getAttribute('data-toggle-bookmark');
        const msg = getMessageById(getActiveConversation(), msgId);
        if (msg) {
          msg.bookmarked = !msg.bookmarked;
          updateShellState();
          showToast(msg.bookmarked ? 'Message saved to bookmarks' : 'Removed from bookmarks');
        }
        return;
      }

      if (btn.hasAttribute('data-attachment-action')) {
        const msgId = btn.getAttribute('data-attachment-action');
        const msg = getMessageById(getActiveConversation(), msgId);
        if (msg && msg.attachment) {
          msg.attachment.acted = !msg.attachment.acted;
          updateShellState();
          showToast(`${msg.attachment.title}: ${msg.attachment.acted ? msg.attachment.actedLabel : msg.attachment.actionLabel}`);
        }
        return;
      }

      if (btn.hasAttribute('data-fmt')) {
        const kind = btn.getAttribute('data-fmt');
        if (kind === 'bold') {
          wrapComposerSelection('**', '**', 'bold text');
        } else if (kind === 'code') {
          wrapComposerSelection('`', '`', '--ds-accent');
        } else if (kind === 'attach') {
          pendingAttachment = pendingAttachment
            ? null
            : {
                kind: 'file',
                title: 'token-handoff-v3.fig',
                meta: 'Figma Frame · 2.8 MB · Attached now',
                badge: 'Spec',
                badgeTone: 'accent',
                actionLabel: 'Preview',
                actedLabel: 'Opened',
                acted: false,
              };
          const pendingHost = container.querySelector('[data-chat-pending-att]');
          if (pendingHost) pendingHost.innerHTML = renderPendingAttachment();
        }
        return;
      }

      if (btn.hasAttribute('data-clear-pending-att')) {
        pendingAttachment = null;
        const pendingHost = container.querySelector('[data-chat-pending-att]');
        if (pendingHost) pendingHost.innerHTML = '';
        return;
      }

      if (btn.hasAttribute('data-send-btn')) {
        sendMainMessage();
        return;
      }
    }, { signal });

    return () => {
      ac.abort();
      for (const t of timers) {
        clearTimeout(t);
      }
      timers.clear();
      container.innerHTML = '';
    };
  },
};
