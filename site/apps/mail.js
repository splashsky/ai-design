// Split-Pane Desktop Mail Client Showcase App
// Uses only --ds-* tokens (and color-mix) and .ds-* semantic classes

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const FOLDERS = [
  { id: 'inbox', label: 'Inbox', icon: '📥' },
  { id: 'starred', label: 'Starred', icon: '★' },
  { id: 'sent', label: 'Sent', icon: '↗' },
  { id: 'drafts', label: 'Drafts', icon: '✎' },
  { id: 'archive', label: 'Archive', icon: '▤' },
  { id: 'trash', label: 'Trash', icon: '⌫' },
];

const LABELS = [
  { id: 'design', name: 'Design', token: '--ds-accent' },
  { id: 'engineering', name: 'Engineering', token: '--ds-info' },
  { id: 'invoices', name: 'Invoices', token: '--ds-success' },
  { id: 'vip', name: 'VIP', token: '--ds-warning' },
];

const LABEL_MAP = Object.fromEntries(LABELS.map((l) => [l.id, l]));

function createInitialEmails(brandName) {
  const safeBrand = brandName || 'Design AI';
  const domain = safeBrand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'studio';
  return [
    {
      id: 'm1',
      folder: 'inbox',
      unread: true,
      starred: true,
      from: 'Maya Lin',
      initials: 'ML',
      email: 'maya.lin@atelier.design',
      to: `you@${domain}.design, design-systems@${domain}.design`,
      time: '10:42 AM',
      fullTime: 'Today, 10:42 AM',
      subject: 'Design review feedback: Token v4 elevation & contrast audit',
      snippet: 'Wrapped up the WCAG AA pass across all dark-mode surfaces. Two subtle border adjustments needed on inset wells before Friday freeze.',
      labels: ['design', 'vip'],
      body: [
        'Hi team,',
        'I finished walking through the v4 semantic token set across both light and dark canvases. Overall the hierarchy reads super crisply — the new surface-elevated contrast step makes split-pane chrome feel effortless.',
        'Before we lock the Friday release branch, could you take a quick look at the two notes below? Everything else is signed off from Design Systems.',
      ],
      callout: {
        title: 'Audit Summary — v4.2 Token Pass',
        tone: 'accent',
        items: [
          { k: 'Contrast Pass', v: '98.4% AA / AAA' },
          { k: 'Surface Steps', v: '5 tiers verified' },
          { k: 'Action Item', v: 'Boost inset well border +4%' },
        ],
      },
      quoted: {
        author: 'Alex Rivera',
        time: 'Yesterday, 6:18 PM',
        text: 'Pushed the updated semantic radii and focus ring tokens to the staging branch. Let me know if the tactile borders hold up on compact density.',
      },
      attachments: [
        { name: 'design-tokens-v4.fig', size: '4.2 MB', kind: 'FIG' },
        { name: 'Q4-Metrics.pdf', size: '1.8 MB', kind: 'PDF' },
      ],
      replies: [],
    },
    {
      id: 'm2',
      folder: 'inbox',
      unread: true,
      starred: false,
      from: 'Deploy Bot',
      initials: 'DB',
      email: 'releases@infra.cloud',
      to: `eng-oncall@${domain}.design`,
      time: '9:15 AM',
      fullTime: 'Today, 9:15 AM',
      subject: '[Prod] Edge bundle v2.19.4 deployed — 0 regressions in canary',
      snippet: 'Production rollout completed across us-east-1, eu-west-1, and ap-northeast-1. P95 cold start dropped 28ms after CSS tree-shaking.',
      labels: ['engineering'],
      body: [
        'Automated deployment pipeline completed cleanly for commit a84c21f.',
        'Canary verification ran for 15 minutes at 10% traffic with zero 5xx responses and a measurable drop in first-contentful-paint across all three edge regions.',
      ],
      callout: {
        title: 'Production Rollout Telemetry',
        tone: 'info',
        items: [
          { k: 'Build Commit', v: 'a84c21f (main)' },
          { k: 'P95 Latency', v: '41ms (-28ms)' },
          { k: 'Error Rate', v: '0.000%' },
        ],
      },
      quoted: null,
      attachments: [
        { name: 'canary-trace-2194.json', size: '640 KB', kind: 'JSON' },
      ],
      replies: [],
    },
    {
      id: 'm3',
      folder: 'inbox',
      unread: true,
      starred: false,
      from: 'Stripe Billing',
      initials: 'SB',
      email: 'receipts@stripe.com',
      to: `billing@${domain}.design`,
      time: 'Yesterday',
      fullTime: 'Yesterday, 4:05 PM',
      subject: 'Invoice #INV-2026-1142 paid — Cloud Compute & CDN ($1,480.00)',
      snippet: 'Your automatic payment of $1,480.00 for the November billing cycle succeeded. A PDF receipt is attached for your accounting records.',
      labels: ['invoices'],
      body: [
        'Thank you for your payment. Your November infrastructure statement has been settled automatically via Corporate Visa ending in 4242.',
        'No further action is required. You can download the itemized tax invoice below or forward it directly to Finance.',
      ],
      callout: {
        title: 'Payment Receipt — #INV-2026-1142',
        tone: 'success',
        items: [
          { k: 'Amount Paid', v: '$1,480.00 USD' },
          { k: 'Billing Period', v: 'Nov 1 – Nov 30, 2026' },
          { k: 'Status', v: 'Settled' },
        ],
      },
      quoted: null,
      attachments: [
        { name: 'invoice-2026-1142.pdf', size: '318 KB', kind: 'PDF' },
      ],
      replies: [],
    },
    {
      id: 'm4',
      folder: 'inbox',
      unread: false,
      starred: true,
      from: 'Elena Vance',
      initials: 'EV',
      email: 'elena@interfacecraft.fm',
      to: `you@${domain}.design`,
      time: 'Yesterday',
      fullTime: 'Yesterday, 1:20 PM',
      subject: 'Podcast invite: Craft & Systems — Episode 84 recording slots',
      snippet: 'We loved your deep-dive on multi-theme token architecture. Would you be open to joining us for a 40-minute episode next Thursday?',
      labels: ['vip', 'design'],
      body: [
        'Hey there,',
        'Our listeners have been asking for an episode dedicated to building resilient, theme-agnostic UI primitives that scale across hundreds of brand personalities without sacrificing craft.',
        'We have recording windows open next Thursday at 11:00 AM PT or Friday at 2:00 PM PT. No heavy prep required — just a relaxed conversation with two fellow design engineers.',
      ],
      callout: null,
      quoted: null,
      attachments: [
        { name: 'ep84-run-of-show.pdf', size: '412 KB', kind: 'PDF' },
      ],
      replies: [],
    },
    {
      id: 'm5',
      folder: 'inbox',
      unread: false,
      starred: false,
      from: 'Marcus Chen',
      initials: 'MC',
      email: 'm.chen@foundry.io',
      to: `leadership@${domain}.design`,
      time: 'Dec 2',
      fullTime: 'Dec 2, 11:08 AM',
      subject: 'Q1 2027 Product Roadmap — Final priorities & staffing notes',
      snippet: 'Attached is the consolidated Q1 roadmap deck following Tuesday’s planning offsite. Key focus: workspace speed, offline sync, and plugin API.',
      labels: ['vip', 'engineering'],
      body: [
        'Team,',
        'Thanks for the sharp discussion during Tuesday’s planning session. I folded everyone’s feedback into the Q1 execution doc and trimmed two lower-leverage bets so we can ship offline sync cleanly.',
        'Please leave any final comments inline before Monday standup so we can lock squad allocations.',
      ],
      callout: {
        title: 'Q1 2027 Top 3 Initiatives',
        tone: 'warning',
        items: [
          { k: 'P0 — Speed', v: 'Sub-16ms list virtualization' },
          { k: 'P0 — Sync', v: 'Local-first draft persistence' },
          { k: 'P1 — Ecosystem', v: 'Public theme extension SDK' },
        ],
      },
      quoted: {
        author: 'Sora Takahashi',
        time: 'Dec 1, 5:44 PM',
        text: 'Strongly favor keeping the extension SDK scoped to read-only token inspection in Q1, then opening write hooks in Q2.',
      },
      attachments: [
        { name: 'Q1-2027-Roadmap.key', size: '6.4 MB', kind: 'KEY' },
      ],
      replies: [],
    },
    {
      id: 'm6',
      folder: 'inbox',
      unread: true,
      starred: false,
      from: 'Security Operations',
      initials: 'SO',
      email: 'security@sentinel.dev',
      to: `you@${domain}.design`,
      time: 'Dec 1',
      fullTime: 'Dec 1, 8:50 PM',
      subject: 'Security notice: New passkey registered on MacBook Pro 16"',
      snippet: 'A hardware-backed WebAuthn passkey was added to your workspace account from San Francisco, US. Review active sessions if unexpected.',
      labels: ['engineering'],
      body: [
        'We detected a new passkey credential registered to your primary workspace account.',
        'If this was you setting up Touch ID on your new workstation, no action is needed. If you do not recognize this activity, revoke the session immediately from OS Settings → Privacy & Security.',
      ],
      callout: {
        title: 'Credential Event Details',
        tone: 'danger',
        items: [
          { k: 'Device', v: 'MacBook Pro 16" (macOS)' },
          { k: 'Location', v: 'San Francisco, CA (US)' },
          { k: 'Auth Method', v: 'Hardware Passkey (FIDO2)' },
        ],
      },
      quoted: null,
      attachments: [],
      replies: [],
    },
    {
      id: 'm7',
      folder: 'inbox',
      unread: false,
      starred: false,
      from: 'Clara Osei',
      initials: 'CO',
      email: 'clara@monolith.press',
      to: `you@${domain}.design`,
      time: 'Nov 29',
      fullTime: 'Nov 29, 3:32 PM',
      subject: 'Type specimen proofs — Display serif optical sizing',
      snippet: 'Updated the 36pt–72pt display cuts with slightly tighter negative tracking and cleaner ink traps. Ready to test in the editorial app.',
      labels: ['design'],
      body: [
        'Hello!',
        'Just uploaded the revised variable font build with optical sizing tuned specifically for large display headlines on high-DPI displays.',
        'Let me know how the italics sit next to your monospace metadata — we can nudge the slant angle by half a degree if needed.',
      ],
      callout: null,
      quoted: null,
      attachments: [
        { name: 'specimen-optical-v3.woff2', size: '248 KB', kind: 'FONT' },
        { name: 'kerning-notes.pdf', size: '910 KB', kind: 'PDF' },
      ],
      replies: [],
    },
    {
      id: 'm8',
      folder: 'inbox',
      unread: false,
      starred: false,
      from: 'Figma Enterprise',
      initials: 'FE',
      email: 'billing@figma.com',
      to: `finance@${domain}.design`,
      time: 'Nov 27',
      fullTime: 'Nov 27, 9:00 AM',
      subject: 'Annual seat renewal summary — 18 Design & Dev Mode seats',
      snippet: 'Your organization’s annual seat true-up is scheduled for Dec 15. Review active editors before the invoice locks.',
      labels: ['invoices', 'design'],
      body: [
        'Hi Workspace Admin,',
        'This is a courtesy reminder that your annual seat renewal will process on December 15, 2026. You currently have 12 Full Design seats and 6 Dev Mode seats assigned.',
        'Any seat downgrades made before Dec 14 at 11:59 PM UTC will automatically reflect on your upcoming statement.',
      ],
      callout: null,
      quoted: null,
      attachments: [
        { name: 'seat-audit-nov2026.csv', size: '44 KB', kind: 'CSV' },
      ],
      replies: [],
    },
    {
      id: 'm9',
      folder: 'sent',
      unread: false,
      starred: false,
      from: 'You',
      initials: 'YO',
      email: `you@${domain}.design`,
      to: 'maya.lin@atelier.design',
      time: 'Nov 28',
      fullTime: 'Nov 28, 5:12 PM',
      subject: 'Re: Tactile 2008–12 material overlay spec',
      snippet: 'Looks phenomenal — keeping the paper grain subtle at ~4% opacity preserves every brand’s palette while adding real physical depth.',
      labels: ['design'],
      body: [
        'Hey Maya,',
        'Looks phenomenal — keeping the paper grain subtle at ~4% opacity preserves every brand’s palette while adding real physical depth.',
        'Let’s ship this with the mail client showcase.',
      ],
      callout: null,
      quoted: null,
      attachments: [],
      replies: [],
    },
    {
      id: 'm10',
      folder: 'drafts',
      unread: false,
      starred: false,
      from: 'You (Draft)',
      initials: 'YO',
      email: `you@${domain}.design`,
      to: 'elena@interfacecraft.fm',
      time: 'Draft',
      fullTime: 'Saved today, 10:05 AM',
      subject: 'Re: Podcast invite: Craft & Systems — Episode 84',
      snippet: 'Thursday at 11:00 AM PT works great on my end! Happy to walk through how we structure semantic CSS custom properties...',
      labels: ['vip'],
      body: [
        'Hi Elena,',
        'Thursday at 11:00 AM PT works great on my end! Happy to walk through how we structure semantic CSS custom properties so one component tree adapts cleanly across 300+ design languages.',
      ],
      callout: null,
      quoted: null,
      attachments: [],
      replies: [],
    },
    {
      id: 'm11',
      folder: 'archive',
      unread: false,
      starred: false,
      from: 'GitHub Actions',
      initials: 'GA',
      email: 'notifications@github.com',
      to: `eng@${domain}.design`,
      time: 'Nov 24',
      fullTime: 'Nov 24, 2:19 PM',
      subject: 'All 300 visual snapshot tests passed on main (#1842)',
      snippet: 'Workflow "Design System Regression" completed in 2m 14s with zero pixel diffs above threshold.',
      labels: ['engineering'],
      body: [
        'All 300 design system visual regression snapshots passed cleanly against the baseline.',
        'Artifact bundle has been archived for 30 days.',
      ],
      callout: null,
      quoted: null,
      attachments: [],
      replies: [],
    },
  ];
}

export default {
  id: 'mail',
  label: 'Mail Client',
  description: '3-column desktop email client with folders, labels, live search, star/archive actions, quick reply, and compose.',

  mount(container, ctx = {}) {
    const ac = new AbortController();
    const { signal } = ac;

    const theme = ctx.theme || {};
    const themeName = theme.name || theme.slug || 'Design AI';
    const domain = themeName.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'studio';
    const userEmail = `you@${domain}.design`;

    let emails = createInitialEmails(themeName);
    let activeFolder = 'inbox'; // inbox | starred | sent | drafts | archive | trash
    let activeLabel = null; // null | 'design' | 'engineering' | 'invoices' | 'vip'
    let listFilter = 'all'; // all | unread | starred
    let searchQuery = '';
    let selectedId = 'm1';
    let composeOpen = false;
    let composeDraft = { to: '', subject: '', body: '' };
    let nextId = 100;
    let toastTimer = null;

    container.innerHTML = `
      <style>
        .app-mail-stage {
          flex: 1;
          display: flex;
          flex-direction: column;
          width: 100%;
          min-width: 0;
          padding: var(--ds-stage-pad-y) var(--ds-stage-pad-x);
        }
        .app-mail-window {
          position: relative;
          flex: 1;
          display: flex;
          flex-direction: column;
          width: 100%;
          min-width: 0;
          min-height: 660px;
          max-height: 820px;
          background: var(--ds-surface);
          color: var(--ds-text);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-base);
          overflow: hidden;
        }
        .app-mail-titlebar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          padding: var(--ds-space-2) var(--ds-space-4);
          background: var(--ds-bg-subtle);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          flex-shrink: 0;
          min-width: 0;
        }
        .app-mail-titlebar-left {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          min-width: 0;
        }
        .app-mail-dots {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          flex-shrink: 0;
        }
        .app-mail-dot {
          width: 11px;
          height: 11px;
          border-radius: var(--ds-radius-pill);
          display: inline-block;
        }
        .app-mail-dot--close { background: var(--ds-danger); }
        .app-mail-dot--min { background: var(--ds-warning); }
        .app-mail-dot--max { background: var(--ds-success); }
        .app-mail-brand {
          font-family: var(--ds-font-display);
          font-weight: var(--ds-heading-weight, 700);
          font-size: var(--ds-text-sm);
          letter-spacing: var(--ds-heading-tracking, -0.02em);
          color: var(--ds-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          min-width: 0;
        }
        .app-mail-titlebar-right {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
          flex-shrink: 1;
        }
        .app-mail-account-pill {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          max-width: 100%;
          min-width: 0;
          padding: var(--ds-space-1) var(--ds-space-3);
          border-radius: var(--ds-radius-pill);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
          color: var(--ds-text-muted);
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
        }
        .app-mail-account-email {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .app-mail-sync-dot {
          width: 7px;
          height: 7px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-success);
          flex-shrink: 0;
        }

        /* 3-Column Split Layout */
        .app-mail-body {
          display: grid;
          grid-template-columns: 208px 310px minmax(0, 1fr);
          flex: 1;
          min-height: 0;
          min-width: 0;
          overflow: hidden;
        }

        /* Column 1: Left Mailbox Rail */
        .app-mail-rail {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: var(--ds-space-3);
          overflow-y: auto;
          padding: var(--ds-panel-pad) var(--ds-space-3);
          min-height: 0;
          min-width: 0;
        }
        .app-mail-rail-top {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          min-width: 0;
        }
        .app-mail-compose-btn {
          width: 100%;
          justify-content: center;
          box-shadow: var(--ds-shadow-sm);
        }
        .app-mail-nav-group {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }
        .app-mail-nav-heading {
          padding: var(--ds-space-1) var(--ds-space-2);
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: var(--ds-label-tracking, 0.06em);
          color: var(--ds-text-muted);
        }
        .app-mail-folder-btn {
          justify-content: space-between;
          padding: calc(7px * var(--ds-density, 1)) var(--ds-space-2);
          font-size: var(--ds-text-sm);
          min-width: 0;
        }
        .app-mail-folder-left {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
        }
        .app-mail-folder-left > span:last-child {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .app-mail-folder-icon {
          width: 16px;
          text-align: center;
          font-size: var(--ds-text-sm);
          opacity: 0.85;
          flex-shrink: 0;
        }
        .app-mail-folder-count {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          padding: 1px 6px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-surface-inset);
          color: var(--ds-text-muted);
          flex-shrink: 0;
        }
        .ds-sidebar-item.is-active .app-mail-folder-count {
          background: color-mix(in srgb, var(--ds-accent) 18%, transparent);
          color: var(--ds-accent);
        }
        .app-mail-label-dot {
          width: 9px;
          height: 9px;
          border-radius: var(--ds-radius-pill);
          flex-shrink: 0;
        }
        .app-mail-storage {
          padding: var(--ds-space-3);
          border-radius: var(--ds-radius-md);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          min-width: 0;
        }
        .app-mail-storage-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          color: var(--ds-text-muted);
        }
        .app-mail-storage-row strong {
          color: var(--ds-text);
          font-weight: 600;
        }

        /* Column 2: Middle Message List Pane */
        .app-mail-list-pane {
          display: flex;
          flex-direction: column;
          border-right: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-bg);
          min-height: 0;
          min-width: 0;
          overflow: hidden;
        }
        .app-mail-list-header {
          padding: var(--ds-space-3);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          flex-shrink: 0;
          min-width: 0;
        }
        .app-mail-list-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          min-width: 0;
        }
        .app-mail-list-title {
          font-family: var(--ds-font-display);
          font-weight: var(--ds-heading-weight, 700);
          font-size: var(--ds-text-md);
          color: var(--ds-text);
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .app-mail-list-count {
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .app-mail-search-wrap {
          position: relative;
          display: flex;
          align-items: center;
          min-width: 0;
        }
        .app-mail-search-input {
          min-height: calc(34px * var(--ds-density, 1)) !important;
          padding: var(--ds-space-1) 30px var(--ds-space-1) var(--ds-space-3) !important;
          font-size: var(--ds-text-sm) !important;
        }
        .app-mail-search-clear {
          position: absolute;
          right: 6px;
          width: 22px;
          height: 22px;
          border: none;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-surface-inset);
          color: var(--ds-text-muted);
          font-size: var(--ds-text-xs);
          line-height: 1;
          cursor: pointer;
          display: none;
          align-items: center;
          justify-content: center;
        }
        .app-mail-search-clear.is-visible {
          display: inline-flex;
        }
        .app-mail-search-clear:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }
        .app-mail-segmented {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
        .app-mail-segmented > button {
          padding: calc(5px * var(--ds-density, 1)) var(--ds-space-2);
          font-size: var(--ds-text-xs);
          text-align: center;
          min-width: 0;
        }
        .app-mail-list-scroll {
          flex: 1;
          overflow-y: auto;
          min-height: 0;
        }
        .app-mail-row {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-1);
          padding: var(--ds-space-3);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-surface);
          cursor: pointer;
          position: relative;
          min-width: 0;
          transition: background 120ms ease, border-color 120ms ease;
        }
        .app-mail-row:hover {
          background: var(--ds-surface-hover);
        }
        .app-mail-row.is-selected {
          background: color-mix(in srgb, var(--ds-accent) 10%, var(--ds-surface));
          box-shadow: inset 3px 0 0 var(--ds-accent);
        }
        .app-mail-row-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          min-width: 0;
        }
        .app-mail-row-sender-wrap {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
          flex: 1;
        }
        .app-mail-unread-dot {
          width: 8px;
          height: 8px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-accent);
          flex-shrink: 0;
        }
        .app-mail-row-sender {
          font-size: var(--ds-text-sm);
          font-weight: 500;
          color: var(--ds-text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          min-width: 0;
        }
        .app-mail-row.is-unread .app-mail-row-sender {
          font-weight: 700;
          color: var(--ds-text);
        }
        .app-mail-row-meta {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          flex-shrink: 0;
        }
        .app-mail-row-time {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          color: var(--ds-text-muted);
          white-space: nowrap;
        }
        .app-mail-star-btn {
          appearance: none;
          border: none;
          background: transparent;
          color: var(--ds-text-muted);
          font-size: var(--ds-text-md);
          line-height: 1;
          padding: 2px;
          border-radius: var(--ds-radius-sm);
          cursor: pointer;
          transition: color 120ms ease, transform 120ms ease;
        }
        .app-mail-star-btn:hover {
          color: var(--ds-warning);
          transform: scale(1.12);
        }
        .app-mail-star-btn.is-starred {
          color: var(--ds-warning);
        }
        .app-mail-row-subject {
          font-size: var(--ds-text-sm);
          font-weight: 500;
          color: var(--ds-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          min-width: 0;
        }
        .app-mail-row.is-unread .app-mail-row-subject {
          font-weight: 700;
        }
        .app-mail-row-snippet {
          font-size: var(--ds-text-xs);
          line-height: 1.45;
          color: var(--ds-text-muted);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          overflow-wrap: break-word;
        }
        .app-mail-row-chips {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--ds-space-1);
          margin-top: 2px;
          min-width: 0;
        }
        .app-mail-chip {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-1);
          padding: 2px var(--ds-space-2);
          border-radius: var(--ds-badge-radius, 9999px);
          font-size: var(--ds-text-2xs);
          font-weight: 600;
          letter-spacing: var(--ds-label-tracking, 0.02em);
          text-transform: var(--ds-label-transform, none);
          line-height: 1.35;
        }
        .app-mail-chip--design {
          background: color-mix(in srgb, var(--ds-accent) 14%, transparent);
          color: var(--ds-accent);
        }
        .app-mail-chip--engineering {
          background: color-mix(in srgb, var(--ds-info) 14%, transparent);
          color: var(--ds-info);
        }
        .app-mail-chip--invoices {
          background: color-mix(in srgb, var(--ds-success) 14%, transparent);
          color: var(--ds-success);
        }
        .app-mail-chip--vip {
          background: color-mix(in srgb, var(--ds-warning) 18%, transparent);
          color: var(--ds-warning);
        }
        .app-mail-list-empty {
          padding: var(--ds-space-8) var(--ds-space-5);
          text-align: center;
          color: var(--ds-text-muted);
          font-size: var(--ds-text-sm);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--ds-space-2);
        }
        .app-mail-empty-icon {
          font-size: var(--ds-text-lg);
          line-height: 1;
        }
        .app-mail-empty-icon--lg {
          font-size: var(--ds-text-xl);
          line-height: 1;
        }
        .app-mail-empty-title {
          font-size: var(--ds-text-base);
          font-weight: 600;
          color: var(--ds-text);
        }
        .app-mail-empty-desc {
          font-size: var(--ds-text-sm);
          max-width: 34ch;
        }

        /* Column 3: Right Email Reader & Quick Reply Pane */
        .app-mail-reader-pane {
          display: flex;
          flex-direction: column;
          background: var(--ds-surface);
          min-height: 0;
          min-width: 0;
          overflow: hidden;
        }
        .app-mail-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--ds-space-2);
          padding: var(--ds-space-2) var(--ds-panel-pad);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-bg-subtle);
          flex-shrink: 0;
          min-width: 0;
        }
        .app-mail-toolbar-group {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--ds-space-1);
          min-width: 0;
        }
        .app-mail-tool-btn {
          min-height: calc(30px * var(--ds-density, 1)) !important;
          padding: 0 var(--ds-space-3) !important;
          font-size: var(--ds-text-xs) !important;
          gap: var(--ds-space-1) !important;
          white-space: nowrap;
        }
        .app-mail-tool-btn.is-starred {
          color: var(--ds-warning);
          border-color: color-mix(in srgb, var(--ds-warning) 45%, var(--ds-border));
          background: color-mix(in srgb, var(--ds-warning) 12%, var(--ds-surface));
        }
        .app-mail-reader-scroll {
          flex: 1;
          overflow-y: auto;
          padding: var(--ds-card-pad) var(--ds-space-6);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-5);
          min-height: 0;
          min-width: 0;
        }
        .app-mail-subject-block {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          padding-bottom: var(--ds-space-4);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          min-width: 0;
        }
        .app-mail-subject-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
          min-width: 0;
        }
        .app-mail-subject-top .ds-h2 {
          flex: 1 1 220px;
          min-width: 0;
          overflow-wrap: break-word;
        }
        .app-mail-sender-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
          min-width: 0;
        }
        .app-mail-sender-info {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          min-width: 0;
          flex: 1 1 200px;
        }
        .app-mail-sender-info .ds-avatar {
          flex-shrink: 0;
        }
        .app-mail-sender-meta {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
          flex: 1;
        }
        .app-mail-sender-line {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-base);
          min-width: 0;
        }
        .app-mail-sender-line strong {
          color: var(--ds-text);
          font-weight: 700;
          overflow-wrap: break-word;
        }
        .app-mail-sender-addr {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          overflow-wrap: anywhere;
          min-width: 0;
        }
        .app-mail-recipients {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          overflow-wrap: anywhere;
          min-width: 0;
        }
        .app-mail-timestamp {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          color: var(--ds-text-muted);
          white-space: nowrap;
          flex-shrink: 0;
        }
        .app-mail-message-body {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          max-width: 68ch;
          color: var(--ds-text-secondary);
          font-size: var(--ds-text-base);
          line-height: 1.64;
          overflow-wrap: break-word;
          min-width: 0;
        }
        .app-mail-message-body p {
          margin: 0;
        }
        .app-mail-callout {
          border-radius: var(--ds-radius-md);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-bg-subtle);
          padding: var(--ds-panel-pad);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          min-width: 0;
        }
        .app-mail-callout--accent { border-left: 3px solid var(--ds-accent); }
        .app-mail-callout--info { border-left: 3px solid var(--ds-info); }
        .app-mail-callout--success { border-left: 3px solid var(--ds-success); }
        .app-mail-callout--warning { border-left: 3px solid var(--ds-warning); }
        .app-mail-callout--danger { border-left: 3px solid var(--ds-danger); }
        .app-mail-callout-title {
          font-size: var(--ds-text-xs);
          font-weight: 700;
          text-transform: var(--ds-label-transform, uppercase);
          letter-spacing: var(--ds-label-tracking, 0.04em);
          color: var(--ds-text);
          overflow-wrap: break-word;
        }
        .app-mail-callout-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--ds-space-3);
        }
        .app-mail-callout-item {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }
        .app-mail-callout-k {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
        }
        .app-mail-callout-v {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-sm);
          font-variant-numeric: tabular-nums;
          font-weight: 600;
          color: var(--ds-text);
          overflow-wrap: break-word;
        }
        .app-mail-quoted {
          border-left: 2px solid var(--ds-border-strong);
          padding: var(--ds-space-2) var(--ds-space-4);
          background: var(--ds-surface-inset);
          border-radius: 0 var(--ds-radius-sm) var(--ds-radius-sm) 0;
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-1);
          min-width: 0;
        }
        .app-mail-quoted-meta {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          font-weight: 600;
          overflow-wrap: break-word;
        }
        .app-mail-quoted-text {
          font-size: var(--ds-text-sm);
          line-height: 1.55;
          color: var(--ds-text-secondary);
          margin: 0;
          overflow-wrap: break-word;
        }
        .app-mail-attachments {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          min-width: 0;
        }
        .app-mail-attachments-label {
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: var(--ds-label-tracking, 0.04em);
          color: var(--ds-text-muted);
        }
        .app-mail-attachments-list {
          display: flex;
          flex-wrap: wrap;
          gap: var(--ds-space-2);
          min-width: 0;
        }
        .app-mail-attach-chip {
          display: inline-flex;
          align-items: center;
          gap: var(--ds-space-2);
          max-width: 100%;
          min-width: 0;
          padding: var(--ds-space-2) var(--ds-space-3);
          border-radius: var(--ds-radius-md);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-bg-subtle);
          color: var(--ds-text);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-text-sm);
          cursor: pointer;
          transition: background 120ms ease, border-color 120ms ease, transform 100ms ease;
        }
        .app-mail-attach-chip:hover {
          background: var(--ds-surface-hover);
          border-color: var(--ds-accent);
          transform: translateY(-1px);
        }
        .app-mail-attach-kind {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          padding: 2px 6px;
          border-radius: var(--ds-radius-sm);
          background: var(--ds-accent-soft);
          color: var(--ds-accent);
          flex-shrink: 0;
        }
        .app-mail-attach-name {
          min-width: 0;
          overflow-wrap: anywhere;
          text-align: left;
        }
        .app-mail-attach-size {
          font-family: var(--ds-font-mono);
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          color: var(--ds-text-muted);
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* Live Thread Replies */
        .app-mail-thread-replies {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          padding-top: var(--ds-space-2);
          min-width: 0;
        }
        .app-mail-reply-card {
          border-radius: var(--ds-radius-md);
          border: var(--ds-border-width, 1px) solid color-mix(in srgb, var(--ds-accent) 28%, var(--ds-border));
          background: color-mix(in srgb, var(--ds-accent) 5%, var(--ds-surface));
          padding: var(--ds-panel-pad);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          min-width: 0;
        }
        .app-mail-reply-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-sm);
          min-width: 0;
        }
        .app-mail-reply-head strong {
          color: var(--ds-text);
          min-width: 0;
          overflow-wrap: anywhere;
        }
        .app-mail-reply-text {
          margin: 0;
          font-size: var(--ds-text-sm);
          line-height: 1.62;
          color: var(--ds-text-secondary);
          white-space: pre-wrap;
          overflow-wrap: break-word;
        }

        /* Quick Reply Box */
        .app-mail-quick-reply {
          border-top: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-bg-subtle);
          padding: var(--ds-space-3) var(--ds-space-5);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          flex-shrink: 0;
          min-width: 0;
        }
        .app-mail-quick-reply-label {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          min-width: 0;
        }
        .app-mail-quick-textarea {
          min-height: 68px !important;
          max-height: 140px;
          font-size: var(--ds-text-sm) !important;
        }
        .app-mail-quick-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
        }
        .app-mail-quick-hint {
          font-size: var(--ds-text-xs);
        }
        .app-mail-reader-empty {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--ds-space-3);
          padding: var(--ds-space-10) var(--ds-space-6);
          text-align: center;
          color: var(--ds-text-muted);
        }

        /* Compose Overlay (inside .ds-window) */
        .app-mail-compose-backdrop {
          position: absolute;
          inset: 0;
          z-index: 25;
          background: color-mix(in srgb, var(--ds-bg) 58%, transparent);
          backdrop-filter: blur(4px);
          display: none;
          align-items: center;
          justify-content: center;
          padding: var(--ds-space-5);
        }
        .app-mail-compose-backdrop.is-open {
          display: flex;
        }
        .app-mail-compose-sheet {
          width: 100%;
          max-width: 540px;
          background: var(--ds-surface-elevated);
          border: var(--ds-border-width, 1px) solid var(--ds-border-strong);
          border-radius: var(--ds-radius-lg);
          box-shadow: var(--ds-shadow-lg);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .app-mail-compose-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          padding: var(--ds-space-3) var(--ds-space-4);
          background: var(--ds-bg-subtle);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
        }
        .app-mail-compose-title {
          font-family: var(--ds-font-display);
          font-weight: var(--ds-heading-weight, 700);
          font-size: var(--ds-text-base);
          color: var(--ds-text);
        }
        .app-mail-compose-form {
          padding: var(--ds-card-pad);
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-3);
          min-width: 0;
        }
        .app-mail-field {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-1);
          min-width: 0;
        }
        .app-mail-field label {
          font-size: var(--ds-text-xs);
          font-weight: 600;
          text-transform: var(--ds-label-transform, none);
          letter-spacing: var(--ds-label-tracking, 0.02em);
          color: var(--ds-text-muted);
        }
        .app-mail-compose-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: var(--ds-space-3);
          padding: var(--ds-space-3) var(--ds-space-4);
          background: var(--ds-bg-subtle);
          border-top: var(--ds-border-width, 1px) solid var(--ds-border);
        }
        .app-mail-compose-from {
          font-size: var(--ds-text-xs);
          overflow-wrap: anywhere;
          min-width: 0;
        }
        .app-mail-compose-btns {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-shrink: 0;
        }

        /* Toast Notification */
        .app-mail-toast {
          position: absolute;
          bottom: var(--ds-space-4);
          right: var(--ds-space-4);
          z-index: 30;
          padding: var(--ds-space-2) var(--ds-space-4);
          border-radius: var(--ds-radius-md);
          background: var(--ds-text);
          color: var(--ds-bg);
          font-size: var(--ds-text-sm);
          font-weight: 600;
          box-shadow: var(--ds-shadow-md);
          opacity: 0;
          transform: translateY(8px);
          pointer-events: none;
          transition: opacity 150ms ease, transform 150ms ease;
        }
        .app-mail-toast.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Container-Responsive Adaptation (Desktop -> Narrow Desktop -> Tablet -> Mobile) */
        @container ds-stage (max-width: 1020px) {
          .app-mail-body {
            grid-template-columns: 184px 264px minmax(0, 1fr);
          }
          .app-mail-reader-scroll {
            padding: var(--ds-panel-pad) var(--ds-card-pad);
          }
          .app-mail-quick-reply {
            padding: var(--ds-space-3) var(--ds-card-pad);
          }
          .app-mail-callout-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @container ds-stage (max-width: 840px) {
          .app-mail-window {
            min-height: 0;
            max-height: none;
          }
          .app-mail-body {
            grid-template-columns: minmax(220px, 265px) minmax(0, 1fr);
            grid-template-rows: auto minmax(540px, 660px);
          }
          .app-mail-rail {
            grid-column: 1 / -1;
            flex-direction: row;
            align-items: center;
            justify-content: flex-start;
            gap: var(--ds-space-2);
            padding: var(--ds-space-2) var(--ds-space-3);
            border-right: none;
            border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
            overflow-x: auto;
            overflow-y: hidden;
            -webkit-overflow-scrolling: touch;
          }
          .app-mail-rail-top {
            flex-direction: row;
            align-items: center;
            flex-wrap: nowrap;
            gap: var(--ds-space-2);
            min-width: max-content;
          }
          .app-mail-compose-btn {
            width: auto;
            flex-shrink: 0;
            white-space: nowrap;
          }
          .app-mail-nav-group {
            flex-direction: row;
            align-items: center;
            gap: var(--ds-space-1);
            flex-shrink: 0;
          }
          .app-mail-nav-group[data-rail-labels] {
            padding-left: var(--ds-space-2);
            border-left: var(--ds-border-width, 1px) solid var(--ds-border);
          }
          .app-mail-nav-heading,
          .app-mail-storage {
            display: none;
          }
          .app-mail-folder-btn {
            width: auto;
            flex-shrink: 0;
            white-space: nowrap;
            gap: var(--ds-space-2);
            padding: var(--ds-space-1) var(--ds-space-3);
          }
          .app-mail-callout-grid {
            grid-template-columns: 1fr;
          }
          .app-mail-toolbar {
            padding: var(--ds-space-2) var(--ds-space-3);
          }
          .app-mail-reader-scroll {
            padding: var(--ds-panel-pad);
          }
          .app-mail-quick-reply {
            padding: var(--ds-space-3);
          }
        }

        @container ds-stage (max-width: 560px) {
          .app-mail-titlebar {
            flex-wrap: wrap;
            gap: var(--ds-space-2);
            padding: var(--ds-space-2) var(--ds-space-3);
          }
          .app-mail-titlebar-right {
            max-width: 100%;
          }
          .app-mail-body {
            grid-template-columns: minmax(0, 1fr);
            grid-template-rows: auto auto auto;
            overflow: visible;
          }
          .app-mail-list-pane {
            border-right: none;
            border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
            max-height: 290px;
          }
          .app-mail-reader-pane {
            overflow: visible;
          }
          .app-mail-reader-scroll {
            overflow-y: visible;
            padding: var(--ds-card-pad);
            gap: var(--ds-space-4);
          }
          .app-mail-toolbar {
            gap: var(--ds-space-2);
          }
          .app-mail-tool-btn {
            min-height: 34px !important;
            padding: 0 var(--ds-space-2) !important;
          }
          .app-mail-sender-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--ds-space-2);
          }
          .app-mail-timestamp {
            white-space: normal;
          }
          .app-mail-attach-chip {
            width: 100%;
            justify-content: flex-start;
          }
          .app-mail-quick-actions {
            flex-direction: column;
            align-items: stretch;
            gap: var(--ds-space-2);
          }
          .app-mail-compose-backdrop {
            padding: var(--ds-space-2);
            align-items: flex-start;
            overflow-y: auto;
          }
          .app-mail-compose-sheet {
            width: calc(100% - 16px);
            max-width: none;
            margin: var(--ds-space-2) auto;
          }
          .app-mail-compose-foot {
            flex-direction: column;
            align-items: stretch;
            gap: var(--ds-space-2);
          }
          .app-mail-compose-btns {
            justify-content: flex-end;
          }
          .app-mail-toast {
            left: var(--ds-space-3);
            right: var(--ds-space-3);
            bottom: var(--ds-space-3);
            text-align: center;
          }
        }

        /* ---- Soft surface refinements ---- */
        .app-mail-rail { border-right-color: var(--ds-hairline) !important; }
        .app-mail-list-pane { border-right-color: var(--ds-hairline); }
        .app-mail-titlebar,
        .app-mail-list-header,
        .app-mail-toolbar,
        .app-mail-subject-block,
        .app-mail-compose-head { border-bottom-color: var(--ds-divider-soft); }
        .app-mail-row { border-bottom-color: var(--ds-divider-soft); }
        .app-mail-quick-reply,
        .app-mail-compose-foot { border-top-color: var(--ds-divider-soft); }
        .app-mail-search-input {
          border-color: var(--ds-hairline) !important;
          background: color-mix(in srgb, var(--ds-text) 5%, var(--ds-surface)) !important;
        }
        .app-mail-search-input:focus { border-color: var(--ds-accent) !important; }
        .app-mail-toolbar .ds-btn-secondary,
        .app-mail-list-header .ds-btn-secondary { border-color: var(--ds-hairline); }
        .app-mail-account-pill,
        .app-mail-storage,
        .app-mail-callout,
        .app-mail-attach-chip { border-color: var(--ds-hairline); }
        .app-mail-attach-chip:hover { border-color: color-mix(in srgb, var(--ds-accent) 45%, var(--ds-border)); }
        .app-mail-reply-card { border-color: color-mix(in srgb, var(--ds-accent) 22%, var(--ds-hairline)); }
        .app-mail-compose-sheet { border-color: var(--ds-border-subtle); }
        .app-mail-quoted { border-left: 2px solid color-mix(in srgb, var(--ds-accent) 45%, var(--ds-border)); }
      </style>

      <div class="app-mail-stage">
        <div class="ds-window app-mail-window">
          <div class="app-mail-titlebar">
            <div class="app-mail-titlebar-left">
              <div class="app-mail-dots" aria-hidden="true">
                <span class="app-mail-dot app-mail-dot--close"></span>
                <span class="app-mail-dot app-mail-dot--min"></span>
                <span class="app-mail-dot app-mail-dot--max"></span>
              </div>
              <span class="app-mail-brand">${esc(themeName)} Mail</span>
            </div>
            <div class="app-mail-titlebar-right">
              <span class="app-mail-account-pill">
                <span class="app-mail-sync-dot" aria-hidden="true"></span>
                <span class="app-mail-account-email">${esc(userEmail)}</span>
              </span>
            </div>
          </div>

          <div class="app-mail-body">
            <!-- Column 1: Left Mailbox Rail -->
            <aside class="ds-sidebar app-mail-rail" aria-label="Mailboxes and labels">
              <div class="app-mail-rail-top">
                <button type="button" class="ds-btn ds-btn-primary ds-btn-sm app-mail-compose-btn" data-action="open-compose">
                  <span aria-hidden="true">✎</span>
                  <span>Compose</span>
                </button>

                <div class="app-mail-nav-group" data-rail-folders></div>

                <div class="app-mail-nav-group" data-rail-labels></div>
              </div>

              <div class="app-mail-storage">
                <div class="app-mail-storage-row">
                  <strong>Storage</strong>
                  <span class="ds-mono">4.8 / 15 GB</span>
                </div>
                <div class="ds-progress" role="progressbar" aria-valuenow="32" aria-valuemin="0" aria-valuemax="100">
                  <span style="width: 32%;"></span>
                </div>
                <div class="app-mail-storage-row">
                  <span>32% used</span>
                  <span>Encrypted</span>
                </div>
              </div>
            </aside>

            <!-- Column 2: Middle Message List Pane -->
            <section class="app-mail-list-pane" aria-label="Message list">
              <div class="app-mail-list-header">
                <div class="app-mail-list-title-row">
                  <div class="app-mail-list-title" data-list-heading>Inbox</div>
                  <span class="ds-muted ds-mono app-mail-list-count" data-list-count></span>
                </div>
                <div class="app-mail-search-wrap">
                  <input
                    type="search"
                    class="ds-input app-mail-search-input"
                    placeholder="Search sender, subject, body…"
                    aria-label="Search messages"
                    data-search-input
                  />
                  <button type="button" class="app-mail-search-clear" title="Clear search" aria-label="Clear search" data-search-clear>×</button>
                </div>
                <div class="ds-segmented app-mail-segmented" role="tablist" aria-label="Filter messages" data-list-segmented></div>
              </div>
              <div class="app-mail-list-scroll" data-list-items></div>
            </section>

            <!-- Column 3: Right Email Reader & Quick Reply Pane -->
            <section class="app-mail-reader-pane" aria-label="Message reader" data-reader></section>
          </div>

          <!-- Interactive Compose Overlay -->
          <div class="app-mail-compose-backdrop" data-compose-backdrop role="dialog" aria-modal="true" aria-label="Compose message">
            <div class="app-mail-compose-sheet">
              <div class="app-mail-compose-head">
                <span class="app-mail-compose-title" data-compose-title>New Message</span>
                <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm" data-action="close-compose" aria-label="Close compose">✕</button>
              </div>
              <div class="app-mail-compose-form">
                <div class="app-mail-field">
                  <label for="mail-compose-to">To</label>
                  <input id="mail-compose-to" type="text" class="ds-input" placeholder="recipient@company.com" data-compose-to />
                </div>
                <div class="app-mail-field">
                  <label for="mail-compose-subject">Subject</label>
                  <input id="mail-compose-subject" type="text" class="ds-input" placeholder="Write a concise subject…" data-compose-subject />
                </div>
                <div class="app-mail-field">
                  <label for="mail-compose-body">Message</label>
                  <textarea id="mail-compose-body" class="ds-textarea" style="min-height: 150px;" placeholder="Write your message…" data-compose-body></textarea>
                </div>
              </div>
              <div class="app-mail-compose-foot">
                <span class="ds-muted app-mail-compose-from">From: <span class="ds-mono">${esc(userEmail)}</span></span>
                <div class="app-mail-compose-btns">
                  <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-action="save-draft">Save Draft</button>
                  <button type="button" class="ds-btn ds-btn-primary ds-btn-sm" data-action="send-compose">Send</button>
                </div>
              </div>
            </div>
          </div>

          <div class="app-mail-toast" role="status" aria-live="polite" data-toast></div>
        </div>
      </div>
    `;

    const railFoldersEl = container.querySelector('[data-rail-folders]');
    const railLabelsEl = container.querySelector('[data-rail-labels]');
    const listHeadingEl = container.querySelector('[data-list-heading]');
    const listCountEl = container.querySelector('[data-list-count]');
    const searchInputEl = container.querySelector('[data-search-input]');
    const searchClearEl = container.querySelector('[data-search-clear]');
    const segmentedEl = container.querySelector('[data-list-segmented]');
    const listItemsEl = container.querySelector('[data-list-items]');
    const readerEl = container.querySelector('[data-reader]');
    const composeBackdropEl = container.querySelector('[data-compose-backdrop]');
    const composeTitleEl = container.querySelector('[data-compose-title]');
    const composeToEl = container.querySelector('[data-compose-to]');
    const composeSubjectEl = container.querySelector('[data-compose-subject]');
    const composeBodyEl = container.querySelector('[data-compose-body]');
    const toastEl = container.querySelector('[data-toast]');

    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.classList.remove('is-visible');
      }, 2400);
    }

    function getFolderCount(folderId) {
      if (folderId === 'inbox') {
        const unread = emails.filter((m) => m.folder === 'inbox' && m.unread).length;
        return unread > 0 ? unread : emails.filter((m) => m.folder === 'inbox').length;
      }
      if (folderId === 'starred') {
        return emails.filter((m) => m.starred && m.folder !== 'trash').length;
      }
      return emails.filter((m) => m.folder === folderId).length;
    }

    function getLabelCount(labelId) {
      return emails.filter((m) => m.folder !== 'trash' && m.labels.includes(labelId)).length;
    }

    function getFilteredEmails() {
      let list = emails.filter((m) => {
        if (activeLabel) {
          return m.folder !== 'trash' && m.labels.includes(activeLabel);
        }
        if (activeFolder === 'starred') {
          return m.starred && m.folder !== 'trash';
        }
        return m.folder === activeFolder;
      });

      if (listFilter === 'unread') {
        list = list.filter((m) => m.unread);
      } else if (listFilter === 'starred') {
        list = list.filter((m) => m.starred);
      }

      const q = searchQuery.trim().toLowerCase();
      if (q) {
        list = list.filter((m) => {
          const hay = [
            m.from,
            m.email,
            m.subject,
            m.snippet,
            ...m.body,
            ...m.labels,
          ].join(' ').toLowerCase();
          return hay.includes(q);
        });
      }

      return list;
    }

    function renderRail() {
      const folderHtml = [
        '<div class="app-mail-nav-heading">Mailboxes</div>',
        ...FOLDERS.map((f) => {
          const isActive = !activeLabel && activeFolder === f.id;
          const count = getFolderCount(f.id);
          return `
            <button
              type="button"
              class="ds-sidebar-item app-mail-folder-btn${isActive ? ' is-active' : ''}"
              data-folder="${esc(f.id)}"
            >
              <span class="app-mail-folder-left">
                <span class="app-mail-folder-icon" aria-hidden="true">${esc(f.icon)}</span>
                <span>${esc(f.label)}</span>
              </span>
              ${count > 0 ? `<span class="app-mail-folder-count">${count}</span>` : ''}
            </button>
          `;
        }),
      ].join('');
      railFoldersEl.innerHTML = folderHtml;

      const labelHtml = [
        '<div class="app-mail-nav-heading">Labels</div>',
        ...LABELS.map((l) => {
          const isActive = activeLabel === l.id;
          const count = getLabelCount(l.id);
          return `
            <button
              type="button"
              class="ds-sidebar-item app-mail-folder-btn${isActive ? ' is-active' : ''}"
              data-label="${esc(l.id)}"
            >
              <span class="app-mail-folder-left">
                <span class="app-mail-label-dot" style="background: var(${esc(l.token)});" aria-hidden="true"></span>
                <span>${esc(l.name)}</span>
              </span>
              ${count > 0 ? `<span class="app-mail-folder-count">${count}</span>` : ''}
            </button>
          `;
        }),
      ].join('');
      railLabelsEl.innerHTML = labelHtml;
    }

    function renderSegmented() {
      const filters = [
        { id: 'all', label: 'All' },
        { id: 'unread', label: 'Unread' },
        { id: 'starred', label: 'Starred' },
      ];
      segmentedEl.innerHTML = filters
        .map(
          (f) => `
          <button
            type="button"
            role="tab"
            aria-selected="${listFilter === f.id ? 'true' : 'false'}"
            class="${listFilter === f.id ? 'is-active' : ''}"
            data-filter="${esc(f.id)}"
          >${esc(f.label)}</button>
        `
        )
        .join('');
    }

    function renderList() {
      const filtered = getFilteredEmails();

      if (activeLabel && LABEL_MAP[activeLabel]) {
        const lbl = LABEL_MAP[activeLabel];
        listHeadingEl.innerHTML = `
          <span class="app-mail-label-dot" style="background: var(${esc(lbl.token)});"></span>
          <span>${esc(lbl.name)}</span>
        `;
      } else {
        const folderObj = FOLDERS.find((f) => f.id === activeFolder);
        listHeadingEl.textContent = folderObj ? folderObj.label : 'Inbox';
      }

      listCountEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'msg' : 'msgs'}`;
      searchClearEl.classList.toggle('is-visible', searchQuery.length > 0);

      if (filtered.length === 0) {
        listItemsEl.innerHTML = `
          <div class="app-mail-list-empty">
            <div class="app-mail-empty-icon" aria-hidden="true">✉</div>
            <div>No messages match this view.</div>
            ${
              searchQuery || listFilter !== 'all'
                ? '<button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-action="reset-filters">Clear filters</button>'
                : ''
            }
          </div>
        `;
        return;
      }

      listItemsEl.innerHTML = filtered
        .map((m) => {
          const isSelected = m.id === selectedId;
          const chipsHtml = m.labels
            .map((lid) => {
              const info = LABEL_MAP[lid];
              if (!info) return '';
              return `<span class="app-mail-chip app-mail-chip--${esc(lid)}">${esc(info.name)}</span>`;
            })
            .join('');

          return `
            <div
              class="app-mail-row${m.unread ? ' is-unread' : ''}${isSelected ? ' is-selected' : ''}"
              data-select-email="${esc(m.id)}"
              role="button"
              tabindex="0"
            >
              <div class="app-mail-row-top">
                <div class="app-mail-row-sender-wrap">
                  ${m.unread ? '<span class="app-mail-unread-dot" aria-label="Unread"></span>' : ''}
                  <span class="app-mail-row-sender">${esc(m.from)}</span>
                </div>
                <div class="app-mail-row-meta">
                  <span class="app-mail-row-time">${esc(m.time)}</span>
                  <button
                    type="button"
                    class="app-mail-star-btn${m.starred ? ' is-starred' : ''}"
                    data-toggle-star="${esc(m.id)}"
                    title="${m.starred ? 'Remove star' : 'Star message'}"
                    aria-label="${m.starred ? 'Remove star' : 'Star message'}"
                  >${m.starred ? '★' : '☆'}</button>
                </div>
              </div>
              <div class="app-mail-row-subject">${esc(m.subject)}</div>
              <div class="app-mail-row-snippet">${esc(m.snippet)}</div>
              ${chipsHtml ? `<div class="app-mail-row-chips">${chipsHtml}</div>` : ''}
            </div>
          `;
        })
        .join('');
    }

    function renderReader() {
      const email = emails.find((m) => m.id === selectedId);
      if (!email) {
        readerEl.innerHTML = `
          <div class="app-mail-reader-empty">
            <div class="app-mail-empty-icon--lg" aria-hidden="true">📭</div>
            <div class="app-mail-empty-title">No message selected</div>
            <div class="app-mail-empty-desc">Pick a conversation from the list or compose a new email.</div>
            <button type="button" class="ds-btn ds-btn-primary ds-btn-sm" data-action="open-compose">Compose Message</button>
          </div>
        `;
        return;
      }

      const labelBadges = email.labels
        .map((lid) => {
          const info = LABEL_MAP[lid];
          if (!info) return '';
          return `<span class="app-mail-chip app-mail-chip--${esc(lid)}">${esc(info.name)}</span>`;
        })
        .join('');

      const calloutHtml = email.callout
        ? `
          <div class="app-mail-callout app-mail-callout--${esc(email.callout.tone || 'accent')}">
            <div class="app-mail-callout-title">${esc(email.callout.title)}</div>
            <div class="app-mail-callout-grid">
              ${email.callout.items
                .map(
                  (it) => `
                  <div class="app-mail-callout-item">
                    <span class="app-mail-callout-k">${esc(it.k)}</span>
                    <span class="app-mail-callout-v">${esc(it.v)}</span>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        `
        : '';

      const quotedHtml = email.quoted
        ? `
          <div class="app-mail-quoted">
            <div class="app-mail-quoted-meta">On ${esc(email.quoted.time)}, ${esc(email.quoted.author)} wrote:</div>
            <p class="app-mail-quoted-text">${esc(email.quoted.text)}</p>
          </div>
        `
        : '';

      const attachmentsHtml =
        email.attachments && email.attachments.length > 0
          ? `
            <div class="app-mail-attachments">
              <div class="app-mail-attachments-label">Attachments (${email.attachments.length})</div>
              <div class="app-mail-attachments-list">
                ${email.attachments
                  .map(
                    (att) => `
                    <button
                      type="button"
                      class="app-mail-attach-chip"
                      data-download-name="${esc(att.name)}"
                      data-download-size="${esc(att.size)}"
                    >
                      <span class="app-mail-attach-kind">${esc(att.kind)}</span>
                      <span class="app-mail-attach-name">${esc(att.name)}</span>
                      <span class="app-mail-attach-size">• ${esc(att.size)}</span>
                    </button>
                  `
                  )
                  .join('')}
              </div>
            </div>
          `
          : '';

      const repliesHtml =
        email.replies && email.replies.length > 0
          ? `
            <div class="app-mail-thread-replies">
              ${email.replies
                .map(
                  (r) => `
                  <div class="app-mail-reply-card">
                    <div class="app-mail-reply-head">
                      <strong>You <span class="app-mail-sender-addr">&lt;${esc(userEmail)}&gt;</span></strong>
                      <span class="app-mail-timestamp">${esc(r.time)}</span>
                    </div>
                    <p class="app-mail-reply-text">${esc(r.text)}</p>
                  </div>
                `
                )
                .join('')}
            </div>
          `
          : '';

      const isArchivedOrTrash = email.folder === 'archive' || email.folder === 'trash';

      readerEl.innerHTML = `
        <div class="app-mail-toolbar">
          <div class="app-mail-toolbar-group">
            <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm app-mail-tool-btn" data-action="focus-reply">↩ Reply</button>
            <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm app-mail-tool-btn" data-action="forward">↪ Forward</button>
            <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm app-mail-tool-btn${email.starred ? ' is-starred' : ''}" data-action="reader-star">
              ${email.starred ? '★ Starred' : '☆ Star'}
            </button>
            <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm app-mail-tool-btn" data-action="toggle-unread">
              ${email.unread ? '● Mark Read' : '○ Mark Unread'}
            </button>
          </div>
          <div class="app-mail-toolbar-group">
            <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm app-mail-tool-btn" data-action="archive">
              ${isArchivedOrTrash ? '📥 Move to Inbox' : '▤ Archive'}
            </button>
            <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm app-mail-tool-btn" style="color: var(--ds-danger);" data-action="delete">
              ${email.folder === 'trash' ? '✕ Delete Forever' : '⌫ Delete'}
            </button>
          </div>
        </div>

        <div class="app-mail-reader-scroll" data-reader-scroll>
          <div class="app-mail-subject-block">
            <div class="app-mail-subject-top">
              <h2 class="ds-h2">${esc(email.subject)}</h2>
              ${labelBadges ? `<div class="app-mail-row-chips">${labelBadges}</div>` : ''}
            </div>
            <div class="app-mail-sender-bar">
              <div class="app-mail-sender-info">
                <div class="ds-avatar" aria-hidden="true">${esc(email.initials)}</div>
                <div class="app-mail-sender-meta">
                  <div class="app-mail-sender-line">
                    <strong>${esc(email.from)}</strong>
                    <span class="app-mail-sender-addr">&lt;${esc(email.email)}&gt;</span>
                  </div>
                  <div class="app-mail-recipients">to ${esc(email.to)}</div>
                </div>
              </div>
              <span class="app-mail-timestamp">${esc(email.fullTime)}</span>
            </div>
          </div>

          <div class="app-mail-message-body">
            ${email.body.map((para) => `<p>${esc(para)}</p>`).join('')}
          </div>

          ${calloutHtml}
          ${quotedHtml}
          ${attachmentsHtml}
          ${repliesHtml}
        </div>

        <div class="app-mail-quick-reply">
          <div class="app-mail-quick-reply-label">
            <span>Quick reply to <strong>${esc(email.from)}</strong></span>
            <span class="ds-kbd">⌘↵</span>
          </div>
          <textarea
            class="ds-textarea app-mail-quick-textarea"
            placeholder="Write a quick reply…"
            aria-label="Quick reply"
            data-quick-reply-input
          ></textarea>
          <div class="app-mail-quick-actions">
            <span class="ds-muted app-mail-quick-hint">Appends live to thread & saves copy in Sent</span>
            <button type="button" class="ds-btn ds-btn-primary ds-btn-sm" data-action="send-quick-reply">Send Reply</button>
          </div>
        </div>
      `;

      const quickInput = readerEl.querySelector('[data-quick-reply-input]');
      if (quickInput) {
        quickInput.addEventListener(
          'keydown',
          (e) => {
            e.stopPropagation();
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
              e.preventDefault();
              handleSendQuickReply();
            }
          },
          { signal }
        );
      }
    }

    function openCompose(opts = {}) {
      composeOpen = true;
      composeDraft = {
        to: opts.to || '',
        subject: opts.subject || '',
        body: opts.body || '',
      };
      composeTitleEl.textContent = opts.title || 'New Message';
      composeToEl.value = composeDraft.to;
      composeSubjectEl.value = composeDraft.subject;
      composeBodyEl.value = composeDraft.body;
      composeBackdropEl.classList.add('is-open');
      (opts.to ? composeBodyEl : composeToEl).focus();
    }

    function closeCompose() {
      composeOpen = false;
      composeBackdropEl.classList.remove('is-open');
    }

    function handleSendQuickReply() {
      const email = emails.find((m) => m.id === selectedId);
      const quickInput = readerEl.querySelector('[data-quick-reply-input]');
      if (!email || !quickInput) return;
      const text = quickInput.value.trim();
      if (!text) {
        showToast('Type a reply before sending.');
        quickInput.focus();
        return;
      }

      email.replies.push({
        time: 'Just now',
        text,
      });

      const sentCopy = {
        id: `m${++nextId}`,
        folder: 'sent',
        unread: false,
        starred: false,
        from: 'You',
        initials: 'YO',
        email: userEmail,
        to: email.email,
        time: 'Just now',
        fullTime: 'Today, Just now',
        subject: email.subject.startsWith('Re:') ? email.subject : `Re: ${email.subject}`,
        snippet: text,
        labels: [...email.labels],
        body: text.split('\n').filter(Boolean),
        callout: null,
        quoted: {
          author: email.from,
          time: email.fullTime,
          text: email.snippet,
        },
        attachments: [],
        replies: [],
      };
      emails.unshift(sentCopy);

      renderAll();
      const scrollBox = readerEl.querySelector('[data-reader-scroll]');
      if (scrollBox) scrollBox.scrollTop = scrollBox.scrollHeight;
      showToast(`Reply sent to ${email.from} — copy saved in Sent`);
    }

    function handleComposeSubmit(asDraft) {
      const to = composeToEl.value.trim();
      const subject = composeSubjectEl.value.trim();
      const bodyText = composeBodyEl.value.trim();

      if (!asDraft && (!to || !subject)) {
        showToast('Please enter a recipient and subject.');
        (!to ? composeToEl : composeSubjectEl).focus();
        return;
      }

      const newMsg = {
        id: `m${++nextId}`,
        folder: asDraft ? 'drafts' : 'sent',
        unread: false,
        starred: false,
        from: asDraft ? 'You (Draft)' : 'You',
        initials: 'YO',
        email: userEmail,
        to: to || '(No recipient)',
        time: asDraft ? 'Draft' : 'Just now',
        fullTime: asDraft ? 'Saved just now' : 'Today, Just now',
        subject: subject || '(No subject)',
        snippet: bodyText || '(Empty message)',
        labels: [],
        body: bodyText ? bodyText.split('\n').filter(Boolean) : ['(No content)'],
        callout: null,
        quoted: null,
        attachments: [],
        replies: [],
      };

      emails.unshift(newMsg);
      closeCompose();
      renderAll();
      showToast(asDraft ? 'Saved to Drafts' : `Message sent to ${newMsg.to}`);
    }

    function selectFallbackEmail() {
      const visible = getFilteredEmails();
      selectedId = visible.length > 0 ? visible[0].id : null;
    }

    function renderAll() {
      renderRail();
      renderSegmented();
      renderList();
      renderReader();
    }

    // Search input events
    searchInputEl.addEventListener(
      'keydown',
      (e) => {
        e.stopPropagation();
        if (e.key === 'Escape' && searchQuery) {
          searchQuery = '';
          searchInputEl.value = '';
          renderList();
        }
      },
      { signal }
    );

    searchInputEl.addEventListener(
      'input',
      () => {
        searchQuery = searchInputEl.value;
        renderList();
      },
      { signal }
    );

    searchClearEl.addEventListener(
      'click',
      () => {
        searchQuery = '';
        searchInputEl.value = '';
        searchInputEl.focus();
        renderList();
      },
      { signal }
    );

    // Stop keydown propagation in compose inputs
    [composeToEl, composeSubjectEl, composeBodyEl].forEach((el) => {
      el.addEventListener(
        'keydown',
        (e) => {
          e.stopPropagation();
          if (e.key === 'Escape') {
            closeCompose();
          } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault();
            handleComposeSubmit(false);
          }
        },
        { signal }
      );
    });

    // Backdrop click closes compose
    composeBackdropEl.addEventListener(
      'click',
      (e) => {
        if (e.target === composeBackdropEl) closeCompose();
      },
      { signal }
    );

    // Delegated click handler across the mail window
    container.addEventListener(
      'click',
      (e) => {
        // Star toggle in list row
        const starBtn = e.target.closest('[data-toggle-star]');
        if (starBtn) {
          e.stopPropagation();
          const id = starBtn.getAttribute('data-toggle-star');
          const msg = emails.find((m) => m.id === id);
          if (msg) {
            msg.starred = !msg.starred;
            renderAll();
            showToast(msg.starred ? 'Starred message' : 'Removed star');
          }
          return;
        }

        // Select email in list
        const rowEl = e.target.closest('[data-select-email]');
        if (rowEl) {
          const id = rowEl.getAttribute('data-select-email');
          const msg = emails.find((m) => m.id === id);
          if (msg) {
            selectedId = msg.id;
            if (msg.unread) msg.unread = false;
            renderAll();
          }
          return;
        }

        // Folder navigation
        const folderBtn = e.target.closest('[data-folder]');
        if (folderBtn) {
          activeFolder = folderBtn.getAttribute('data-folder');
          activeLabel = null;
          selectFallbackEmail();
          renderAll();
          return;
        }

        // Label filtering
        const labelBtn = e.target.closest('[data-label]');
        if (labelBtn) {
          const clickedLabel = labelBtn.getAttribute('data-label');
          activeLabel = activeLabel === clickedLabel ? null : clickedLabel;
          selectFallbackEmail();
          renderAll();
          return;
        }

        // Segmented filter
        const filterBtn = e.target.closest('[data-filter]');
        if (filterBtn) {
          listFilter = filterBtn.getAttribute('data-filter');
          renderSegmented();
          renderList();
          return;
        }

        // Attachment chip download toast
        const attBtn = e.target.closest('[data-download-name]');
        if (attBtn) {
          const name = attBtn.getAttribute('data-download-name');
          const size = attBtn.getAttribute('data-download-size');
          showToast(`Downloading ${name} (${size})…`);
          return;
        }

        // Named actions
        const actionBtn = e.target.closest('[data-action]');
        if (!actionBtn) return;
        const action = actionBtn.getAttribute('data-action');
        const current = emails.find((m) => m.id === selectedId);

        if (action === 'open-compose') {
          openCompose();
        } else if (action === 'close-compose') {
          closeCompose();
        } else if (action === 'save-draft') {
          handleComposeSubmit(true);
        } else if (action === 'send-compose') {
          handleComposeSubmit(false);
        } else if (action === 'reset-filters') {
          searchQuery = '';
          searchInputEl.value = '';
          listFilter = 'all';
          renderSegmented();
          renderList();
        } else if (action === 'focus-reply') {
          const input = readerEl.querySelector('[data-quick-reply-input]');
          if (input) {
            input.focus();
            input.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        } else if (action === 'forward' && current) {
          openCompose({
            title: 'Forward Message',
            subject: current.subject.startsWith('Fwd:') ? current.subject : `Fwd: ${current.subject}`,
            body: `\n\n---------- Forwarded message ----------\nFrom: ${current.from} <${current.email}>\nDate: ${current.fullTime}\nSubject: ${current.subject}\n\n${current.body.join('\n\n')}`,
          });
        } else if (action === 'reader-star' && current) {
          current.starred = !current.starred;
          renderAll();
          showToast(current.starred ? 'Starred message' : 'Removed star');
        } else if (action === 'toggle-unread' && current) {
          current.unread = !current.unread;
          renderAll();
          showToast(current.unread ? 'Marked as unread' : 'Marked as read');
        } else if (action === 'archive' && current) {
          if (current.folder === 'archive' || current.folder === 'trash') {
            current.folder = 'inbox';
            showToast('Moved back to Inbox');
          } else {
            current.folder = 'archive';
            showToast('Archived conversation');
          }
          selectFallbackEmail();
          renderAll();
        } else if (action === 'delete' && current) {
          if (current.folder === 'trash') {
            emails = emails.filter((m) => m.id !== current.id);
            showToast('Permanently deleted');
          } else {
            current.folder = 'trash';
            showToast('Moved to Trash');
          }
          selectFallbackEmail();
          renderAll();
        } else if (action === 'send-quick-reply') {
          handleSendQuickReply();
        }
      },
      { signal }
    );

    // Keyboard activation for list rows
    container.addEventListener(
      'keydown',
      (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const rowEl = e.target.closest('[data-select-email]');
        if (rowEl && e.target === rowEl) {
          e.preventDefault();
          const id = rowEl.getAttribute('data-select-email');
          const msg = emails.find((m) => m.id === id);
          if (msg) {
            selectedId = msg.id;
            if (msg.unread) msg.unread = false;
            renderAll();
          }
        }
      },
      { signal }
    );

    renderAll();

    return () => {
      ac.abort();
      clearTimeout(toastTimer);
      container.innerHTML = '';
    };
  },
};
