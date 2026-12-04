function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const CATEGORIES = ['All', 'Design Systems', 'Engineering', 'Product', 'Culture'];

const PROSE_SIZES = {
  sm: { label: 'A-', size: '15.5px' },
  md: { label: 'A', size: '17px' },
  lg: { label: 'A+', size: '19px' },
};

const ARTICLES = [
  {
    id: 'living-design-systems',
    category: 'Design Systems',
    readTime: '7 min read',
    date: 'Dec 4, 2026',
    title: 'The Architecture of Living Design Systems',
    deck: 'How semantic CSS custom properties decouple visual identity from component structure—allowing one interface to speak three hundred distinct brand languages.',
    author: { name: 'Elena Rostova', initials: 'ER', role: 'Principal Design Systems Architect' },
    likes: 184,
    highlight: {
      quote: 'A design system is not a museum of static components—it is a living grammar that lets product teams express brand character without sacrificing usability.',
      count: 64,
    },
    initialComments: [
      {
        id: 'c-lds-1',
        author: 'Devon Park',
        initials: 'DP',
        role: 'Design Engineer',
        time: '2 hours ago',
        body: 'Separating --ds-text-on-accent from --ds-text saved us from a dozen contrast regressions when we shipped our high-chroma lime campaign theme.',
        upvotes: 19,
        upvoted: false,
      },
      {
        id: 'c-lds-2',
        author: 'Nadia Okafor',
        initials: 'NO',
        role: 'Staff UI Architect',
        time: '5 hours ago',
        body: 'Encoding --ds-density as a multiplier is such an underrated pattern. Going from airy editorial reading to dense financial tables without duplicating spacing tokens is magic.',
        upvotes: 14,
        upvoted: false,
      },
      {
        id: 'c-lds-3',
        author: 'Liam Vance',
        initials: 'LV',
        role: 'Product Designer',
        time: 'Yesterday',
        body: 'The two-tier primitive vs semantic table is going straight into our onboarding handbook. Crystal clear distinction.',
        upvotes: 8,
        upvoted: false,
      },
    ],
    toc: [
      { id: 'sec-contract', label: 'The Semantic Token Contract' },
      { id: 'sec-density', label: 'Typography, Rhythm & Density' },
      { id: 'sec-comparison', label: 'Token Layer Comparison' },
      { id: 'sec-craft', label: 'Designing for Longevity' },
    ],
    excerpt: 'Why durable interfaces separate raw brand primitives from semantic roles, and how teams maintain WCAG contrast across every theme.',
    bodyHtml: `
      <p>
        Most design systems begin with good intentions and a handful of hex codes. Within eighteen months, those raw palette variables leak directly into product components, locking every button, modal, and data table to a single visual mood. When a rebrand or dark mode arrives, teams face a brittle migration across hundreds of files.
      </p>

      <h2 id="sec-contract" class="ds-h2">The Semantic Token Contract</h2>
      <p>
        The antidote is a strict two-tier contract: brand primitives define what a color <em>is</em>, while semantic tokens define what a surface or accent <em>does</em>. Components only ever consume semantic tokens like <code>--ds-surface</code>, <code>--ds-text-secondary</code>, and <code>--ds-accent</code>. Press <kbd class="ds-kbd">⌘</kbd> + <kbd class="ds-kbd">K</kbd> in any modern design tool or studio inspector and you can swap an entire aesthetic without touching a single line of JSX or HTML.
      </p>

      <blockquote class="ds-blockquote">
        "A design system is not a museum of static components—it is a living grammar that lets product teams express brand character without sacrificing usability."
      </blockquote>

      <pre class="ds-code"><code>:root,
.ds-stage {
  --ds-surface: #FFFFFF;
  --ds-text: #111111;
  --ds-accent: #0066FF;
  --ds-radius-btn: 8px;
  --ds-focus-ring: 0 0 0 3px rgba(0, 102, 255, 0.25);
}</code></pre>

      <h2 id="sec-density" class="ds-h2">Typography, Rhythm &amp; Density</h2>
      <p>
        Color alone never carries a brand's personality. A financial terminal feels authoritative because of tabular numerals, tight vertical rhythm, and crisp borders; an editorial publication feels calm because of generous line height and expressive serif display headings. Encoding <code>--ds-density</code>, <code>--ds-heading-tracking</code>, and <code>--ds-radius-btn</code> lets the same layout adapt naturally from playful pill buttons to razor-sharp brutalist frames.
      </p>

      <h3 class="ds-h3">Keyboard Ergonomics &amp; Focus Visibility</h3>
      <p>
        Every interactive control should remain effortless to navigate with <kbd class="ds-kbd">Tab</kbd>, <kbd class="ds-kbd">Space</kbd>, and <kbd class="ds-kbd">Esc</kbd>. Binding focus rings to a dedicated token ensures high-contrast visibility on both light and dark canvases.
      </p>

      <div class="ds-well">
        <strong>Field Note:</strong> Always verify <code>--ds-text-on-accent</code> independently from <code>--ds-text</code>. High-luminance yellows, limes, and cyans require dark ink (<code>#000000</code>) to clear WCAG AA 4.5:1 contrast.
      </div>

      <h2 id="sec-comparison" class="ds-h2">Token Layer Comparison</h2>
      <p>
        When auditing an existing codebase, map each style property to its proper abstraction tier before writing overrides:
      </p>

      <div style="overflow-x:auto;">
        <table class="ds-table">
          <thead>
            <tr>
              <th>Layer</th>
              <th>Example Token</th>
              <th>Scope</th>
              <th>Change Frequency</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Primitive</td>
              <td><code>--brand-blue-600</code></td>
              <td>Raw palette &amp; scale</td>
              <td>Rare (rebrands)</td>
            </tr>
            <tr>
              <td>Semantic</td>
              <td><code>--ds-accent</code></td>
              <td>Intent &amp; surface roles</td>
              <td>Per theme / mode</td>
            </tr>
            <tr>
              <td>Component</td>
              <td><code>.ds-btn-primary</code></td>
              <td>Brand quirks &amp; states</td>
              <td>Continuous refinement</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="sec-craft" class="ds-h2">Designing for Longevity</h2>
      <p>
        When tokens are disciplined and semantic classes remain predictable, teams gain an unexpected superpower: experimentation becomes free. You can test an editorial serif direction against an industrial monospace direction in seconds, inspect computed values live, and ship with confidence.
      </p>
    `,
  },
  {
    id: 'sub-50ms-interfaces',
    category: 'Engineering',
    readTime: '6 min read',
    date: 'Nov 28, 2026',
    title: 'Sub-50ms Interfaces: Latency Budgets in Practice',
    deck: 'Perception research shows that software feels instantaneously responsive below 50 milliseconds. Here is how frontend teams budget every frame.',
    author: { name: 'Marcus Chen', initials: 'MC', role: 'Staff Frontend Engineer' },
    likes: 142,
    highlight: {
      quote: 'The fastest JavaScript is the JavaScript you never execute on the critical interaction path.',
      count: 47,
    },
    initialComments: [
      {
        id: 'c-sub-1',
        author: 'Hana Kim',
        initials: 'HK',
        role: 'Performance Engineer',
        time: '3 hours ago',
        body: 'Swapping JS-driven theme contexts for native CSS custom properties dropped our theme switch p99 from 112ms to 4ms.',
        upvotes: 22,
        upvoted: false,
      },
      {
        id: 'c-sub-2',
        author: 'Theo Alvarez',
        initials: 'TA',
        role: 'Frontend Lead',
        time: '1 day ago',
        body: 'Keeping event handlers under 8ms on mid-tier hardware is the best litmus test. Most teams only profile on M-series laptops.',
        upvotes: 11,
        upvoted: false,
      },
    ],
    toc: [
      { id: 'sec-perception', label: 'The 50ms Perception Threshold' },
      { id: 'sec-optimistic', label: 'Optimistic UI & Local State' },
      { id: 'sec-budget', label: 'Frame Budget Breakdown' },
    ],
    excerpt: 'Practical techniques for cutting input-to-paint latency using optimistic updates, zero-runtime CSS variables, and lean DOM trees.',
    bodyHtml: `
      <p>
        Users rarely describe software in milliseconds, yet they immediately feel the difference between a crisp 16ms interaction and a sluggish 180ms round-trip. Speed is not an afterthought you bolt on before launch—it is an architectural constraint that shapes state management, styling, and data fetching.
      </p>

      <h2 id="sec-perception" class="ds-h2">The 50ms Perception Threshold</h2>
      <p>
        Once a click, hover, or keystroke like <kbd class="ds-kbd">/</kbd> triggers a visible response in under 50ms, the brain attributes the change directly to the user's own hand rather than waiting on a machine. CSS custom properties shine here: updating a single stylesheet or token root triggers native browser style recalculation without re-rendering component trees.
      </p>

      <blockquote class="ds-blockquote">
        "The fastest JavaScript is the JavaScript you never execute on the critical interaction path."
      </blockquote>

      <h2 id="sec-optimistic" class="ds-h2">Optimistic UI &amp; Local State</h2>
      <p>
        Treat network calls as background synchronization rather than blocking gates. Toggle bookmarks, increment counters, and switch tabs immediately in memory, then reconcile gracefully if a request fails.
      </p>

      <pre class="ds-code"><code>async function toggleBookmark(id, state) {
  state.saved = !state.saved; // Immediate 0ms paint
  renderBadge(state.saved);
  await api.syncBookmark(id, state.saved);
}</code></pre>

      <div class="ds-well">
        <strong>Rule of Thumb:</strong> Keep event handlers under 8ms on mid-tier mobile CPUs so the browser has ample headroom to composite at 60fps or 120fps.
      </div>

      <h2 id="sec-budget" class="ds-h2">Frame Budget Breakdown</h2>
      <div style="overflow-x:auto;">
        <table class="ds-table">
          <thead>
            <tr>
              <th>Stage</th>
              <th>Target Budget</th>
              <th>Primary Bottleneck</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Input Dispatch</td>
              <td>&lt; 4ms</td>
              <td>Main-thread long tasks</td>
            </tr>
            <tr>
              <td>Style &amp; Layout</td>
              <td>&lt; 6ms</td>
              <td>Forced synchronous reflows</td>
            </tr>
            <tr>
              <td>Paint &amp; Composite</td>
              <td>&lt; 6ms</td>
              <td>Oversized blur / shadow layers</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
  },
  {
    id: 'writing-before-building',
    category: 'Product',
    readTime: '5 min read',
    date: 'Nov 19, 2026',
    title: 'Why Great Product Teams Write Before They Build',
    deck: 'Clear prose exposes fuzzy thinking faster than any wireframe. Inside the two-page narrative memo that aligns engineering, design, and leadership.',
    author: { name: 'Sora Takahashi', initials: 'ST', role: 'VP of Product Strategy' },
    likes: 119,
    highlight: {
      quote: 'If you cannot articulate the user\'s workflow in clear prose, no amount of visual polish will rescue the product.',
      count: 38,
    },
    initialComments: [
      {
        id: 'c-wb-1',
        author: 'Claire Beaumont',
        initials: 'CB',
        role: 'Group PM',
        time: '6 hours ago',
        body: 'Adding an explicit "Non-Goals" section cut our scope creep in half. Everyone aligns faster when boundaries are written in plain English.',
        upvotes: 17,
        upvoted: false,
      },
      {
        id: 'c-wb-2',
        author: 'Omar Farooq',
        initials: 'OF',
        role: 'Principal Engineer',
        time: '2 days ago',
        body: 'Silent reading for the first 10 minutes of review meetings completely changed the quality of feedback from quieter team members.',
        upvotes: 13,
        upvoted: false,
      },
    ],
    toc: [
      { id: 'sec-clarity', label: 'Prose as a Prototype' },
      { id: 'sec-structure', label: 'The Two-Page Spec Structure' },
      { id: 'sec-rituals', label: 'Review Rituals That Scale' },
    ],
    excerpt: 'Replacing slide decks with concise written narratives eliminates rework and sharpens product intuition across distributed teams.',
    bodyHtml: `
      <p>
        Slide decks reward slogans and bullet fragments; narrative memos force you to connect cause and effect. Before a single Figma frame or database migration begins, writing two calm pages about the user problem surfaces edge cases that would otherwise cost weeks of engineering time.
      </p>

      <h2 id="sec-clarity" class="ds-h2">Prose as a Prototype</h2>
      <p>
        When a team struggles to explain a feature in three plain sentences, the interface will inevitably feel confusing too. Treat the product memo as your first low-cost prototype—easy to edit, effortless to share asynchronously, and brutal on ambiguity.
      </p>

      <blockquote class="ds-blockquote">
        "If you cannot articulate the user's workflow in clear prose, no amount of visual polish will rescue the product."
      </blockquote>

      <h2 id="sec-structure" class="ds-h2">The Two-Page Spec Structure</h2>
      <pre class="ds-code"><code>1. Context &amp; User Pain (3 sentences max)
2. Non-Goals (what we explicitly will NOT build)
3. Proposed Experience (step-by-step walkthrough)
4. Verifiable Success Metrics &amp; Rollback Plan</code></pre>

      <div class="ds-well">
        <strong>Team Habit:</strong> Spend the first ten minutes of every review meeting reading silently together, leaving inline comments with <kbd class="ds-kbd">⌘</kbd> + <kbd class="ds-kbd">⌥</kbd> + <kbd class="ds-kbd">M</kbd> before discussing aloud.
      </div>

      <h2 id="sec-rituals" class="ds-h2">Review Rituals That Scale</h2>
      <div style="overflow-x:auto;">
        <table class="ds-table">
          <thead>
            <tr>
              <th>Artifact</th>
              <th>Ideal Length</th>
              <th>Primary Audience</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Problem Brief</td>
              <td>1 page</td>
              <td>Design + Product</td>
            </tr>
            <tr>
              <td>Architecture RFC</td>
              <td>2–3 pages</td>
              <td>Engineering</td>
            </tr>
            <tr>
              <td>Launch Changelog</td>
              <td>300 words</td>
              <td>Customers &amp; Support</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
  },
];

function findScrollParents(el) {
  const parents = [];
  let node = el?.parentElement;
  while (node) {
    const cs = getComputedStyle(node);
    if (/(auto|scroll|overlay)/.test(cs.overflowY || cs.overflow)) {
      parents.push(node);
    }
    node = node.parentElement;
  }
  return parents;
}

export default {
  id: 'blog',
  label: 'Blog',
  description: 'Editorial publication and long-form article reader with live reading progress, typography controls, highlights, and comments.',

  mount(container, ctx = {}) {
    const controller = new AbortController();
    const { signal } = controller;
    const theme = ctx.theme || { name: 'Default' };

    let activeArticleId = ARTICLES[0].id;
    let activeCategory = 'All';
    let searchQuery = '';
    let proseSizeKey = 'md';
    let proseFont = 'serif'; // 'serif' | 'sans'
    let readingProgress = 0;

    const likedMap = new Map(ARTICLES.map((a) => [a.id, false]));
    const likeCounts = new Map(ARTICLES.map((a) => [a.id, a.likes]));
    const savedMap = new Map(ARTICLES.map((a) => [a.id, false]));
    const highlightSavedMap = new Map(ARTICLES.map((a) => [a.id, false]));
    const highlightCountMap = new Map(ARTICLES.map((a) => [a.id, a.highlight.count]));
    const commentsMap = new Map(
      ARTICLES.map((a) => [a.id, a.initialComments.map((c) => ({ ...c }))])
    );

    const styles = `
      <style>
        .app-blog {
          background: var(--ds-bg);
          color: var(--ds-text);
          font-family: var(--ds-font-sans);
          font-size: var(--ds-body-size);
          line-height: var(--ds-body-line-height);
          min-height: 100%;
        }
        .app-blog * { box-sizing: border-box; }
        .app-blog-wrap {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .app-blog-nav {
          position: sticky;
          top: 0;
          z-index: 20;
          display: block;
          padding: 0;
        }
        .app-blog-progress-track {
          position: relative;
          width: 100%;
          height: 2.5px;
          background: color-mix(in srgb, var(--ds-border) 60%, transparent);
          overflow: hidden;
        }
        .app-blog-progress-fill {
          height: 100%;
          width: 0%;
          background: var(--ds-accent);
          transition: width 80ms linear;
        }
        .app-blog-nav-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: calc(16px * var(--ds-density, 1));
          padding: calc(14px * var(--ds-density, 1)) 24px calc(10px * var(--ds-density, 1));
          max-width: 1120px;
          margin: 0 auto;
          flex-wrap: wrap;
        }
        .app-blog-masthead {
          display: flex;
          align-items: baseline;
          gap: 10px;
        }
        .app-blog-title {
          font-family: var(--ds-font-display);
          font-size: 22px;
          font-weight: var(--ds-heading-weight);
          letter-spacing: var(--ds-heading-tracking);
          color: var(--ds-text);
          margin: 0;
        }
        .app-blog-nav-controls {
          display: flex;
          align-items: center;
          gap: calc(10px * var(--ds-density, 1));
          flex-wrap: wrap;
        }
        .app-blog-search {
          width: 210px;
        }
        .app-blog-catbar {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 24px calc(12px * var(--ds-density, 1));
          display: flex;
          align-items: center;
          gap: calc(8px * var(--ds-density, 1));
          flex-wrap: wrap;
        }
        .app-blog-pill {
          border: var(--ds-border-width) solid var(--ds-border);
          background: var(--ds-surface);
          color: var(--ds-text-secondary);
          font: inherit;
          font-size: 13px;
          font-weight: 500;
          text-transform: var(--ds-label-transform);
          letter-spacing: var(--ds-label-tracking);
          padding: calc(5px * var(--ds-density, 1)) calc(12px * var(--ds-density, 1));
          border-radius: var(--ds-badge-radius, var(--ds-radius-pill));
          cursor: pointer;
        }
        .app-blog-pill:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }
        .app-blog-pill.is-active {
          background: var(--ds-accent);
          border-color: var(--ds-accent);
          color: var(--ds-text-on-accent);
        }
        .app-blog-switcher {
          padding: calc(18px * var(--ds-density, 1)) 0;
          border-bottom: var(--ds-border-width) solid var(--ds-border);
          background: var(--ds-bg-subtle);
        }
        .app-blog-switcher-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: calc(12px * var(--ds-density, 1));
        }
        .app-blog-mini-card {
          padding: 14px 16px;
          text-align: left;
          cursor: pointer;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 6px;
          border: var(--ds-border-width) solid var(--ds-border);
          background: var(--ds-surface);
          color: var(--ds-text);
          font: inherit;
          border-radius: var(--ds-radius-md);
          transition: border-color 140ms ease, background 140ms ease;
        }
        .app-blog-mini-card:hover {
          background: var(--ds-surface-hover);
        }
        .app-blog-mini-card.is-active {
          border-color: var(--ds-accent);
          box-shadow: var(--ds-shadow-sm);
        }
        .app-blog-layout {
          display: grid;
          grid-template-columns: 230px minmax(0, 1fr);
          gap: calc(44px * var(--ds-density, 1));
          padding: calc(36px * var(--ds-density, 1)) 0 calc(56px * var(--ds-density, 1));
          align-items: start;
        }
        .app-blog-toc {
          position: sticky;
          top: 128px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .app-blog-toc-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--ds-text-muted);
          margin: 0;
        }
        .app-blog-toc-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
          border-left: var(--ds-border-width) solid var(--ds-border);
        }
        .app-blog-toc-btn {
          background: none;
          border: none;
          border-left: 2px solid transparent;
          margin-left: -1px;
          padding: 6px 12px;
          text-align: left;
          font: inherit;
          font-size: 13px;
          color: var(--ds-text-muted);
          cursor: pointer;
          width: 100%;
        }
        .app-blog-toc-btn:hover,
        .app-blog-toc-btn.is-active {
          color: var(--ds-accent);
          border-left-color: var(--ds-accent);
        }
        .app-blog-article {
          max-width: 720px;
          min-width: 0;
        }
        .app-blog-reader-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          padding: 10px 14px;
          margin-bottom: 22px;
          border-radius: var(--ds-radius-md);
          border: var(--ds-border-width) solid var(--ds-border);
          background: var(--ds-bg-subtle);
        }
        .app-blog-reader-group {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .app-blog-reader-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: var(--ds-label-transform);
          letter-spacing: var(--ds-label-tracking);
          color: var(--ds-text-muted);
        }
        .app-blog-meta {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          font-size: 13px;
          color: var(--ds-text-muted);
          margin-bottom: 14px;
        }
        .app-blog-author-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          padding: 16px 0;
          margin: 22px 0 28px;
          border-top: var(--ds-border-width) solid var(--ds-border);
          border-bottom: var(--ds-border-width) solid var(--ds-border);
        }
        .app-blog-author-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .app-blog-reactions {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .app-blog-prose {
          font-family: var(--ds-font-serif);
          font-size: 17px;
          line-height: 1.78;
          color: var(--ds-text-secondary);
          transition: font-size 160ms ease;
        }
        .app-blog-prose.is-sans {
          font-family: var(--ds-font-sans);
        }
        .app-blog-prose p {
          margin: 0 0 20px;
        }
        .app-blog-prose h2 {
          margin: 34px 0 12px;
          font-family: var(--ds-font-display);
          color: var(--ds-text);
          scroll-margin-top: 130px;
        }
        .app-blog-prose h3 {
          margin: 24px 0 10px;
          font-family: var(--ds-font-display);
          color: var(--ds-text);
        }
        .app-blog-prose blockquote {
          font-family: inherit;
          margin: calc(24px * var(--ds-density, 1)) 0;
        }
        .app-blog-prose pre,
        .app-blog-prose .ds-well,
        .app-blog-prose table {
          font-family: var(--ds-font-sans);
          margin: calc(24px * var(--ds-density, 1)) 0;
        }
        .app-blog-prose pre {
          font-family: var(--ds-font-mono);
          font-size: 13px;
          overflow-x: auto;
        }
        .app-blog-prose code:not(pre code) {
          font-family: var(--ds-font-mono);
          font-size: 0.86em;
          background: var(--ds-surface-inset);
          padding: 2px 6px;
          border-radius: var(--ds-radius-sm);
          color: var(--ds-text);
        }
        .app-blog-discussion {
          margin-top: calc(40px * var(--ds-density, 1));
          padding-top: calc(32px * var(--ds-density, 1));
          border-top: var(--ds-border-width) solid var(--ds-border);
          display: flex;
          flex-direction: column;
          gap: calc(20px * var(--ds-density, 1));
        }
        .app-blog-highlight-card {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-left: 3px solid var(--ds-accent);
          background: color-mix(in srgb, var(--ds-accent) 6%, var(--ds-surface));
        }
        .app-blog-highlight-quote {
          margin: 0;
          font-family: var(--ds-font-serif);
          font-size: 15.5px;
          line-height: 1.6;
          color: var(--ds-text);
        }
        .app-blog-comment-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .app-blog-comment {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 16px;
        }
        .app-blog-comment-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }
        .app-blog-comment-author {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .app-blog-comment-form {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 16px;
        }
        .app-blog-comment-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .app-blog-newsletter {
          margin-top: calc(36px * var(--ds-density, 1));
          color: var(--ds-text);
        }
        .app-blog-news-row {
          display: grid;
          grid-template-columns: 1.2fr 0.9fr auto;
          gap: calc(10px * var(--ds-density, 1));
          margin-top: calc(16px * var(--ds-density, 1));
        }
        .app-blog-related {
          border-top: var(--ds-border-width) solid var(--ds-border);
          padding: calc(44px * var(--ds-density, 1)) 0 calc(56px * var(--ds-density, 1));
          background: var(--ds-bg-subtle);
        }
        .app-blog-story-card {
          display: flex;
          flex-direction: column;
          gap: calc(10px * var(--ds-density, 1));
          cursor: pointer;
          height: 100%;
        }
        .app-blog-story-card:hover {
          border-color: var(--ds-accent);
        }
        @media (max-width: 860px) {
          .app-blog-layout { grid-template-columns: 1fr; gap: 24px; }
          .app-blog-toc { position: static; }
          .app-blog-switcher-grid { grid-template-columns: 1fr; }
          .app-blog-news-row { grid-template-columns: 1fr; }
        }
      </style>
    `;

    function getFilteredArticles() {
      const q = searchQuery.trim().toLowerCase();
      return ARTICLES.filter((a) => {
        const catOk = activeCategory === 'All' || a.category === activeCategory;
        const qOk =
          !q ||
          a.title.toLowerCase().includes(q) ||
          a.deck.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.author.name.toLowerCase().includes(q);
        return catOk && qOk;
      });
    }

    function renderSwitcher() {
      const filtered = getFilteredArticles();
      if (!filtered.length) {
        return `
          <div class="ds-well" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <span>No articles match <strong>${esc(searchQuery || activeCategory)}</strong>.</span>
            <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-reset-filters>Reset filters</button>
          </div>
        `;
      }
      return `
        <div class="app-blog-switcher-grid">
          ${filtered
            .map(
              (a) => `
            <button type="button" class="app-blog-mini-card ${a.id === activeArticleId ? 'is-active' : ''}" data-open-article="${esc(a.id)}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="ds-badge ${a.id === activeArticleId ? 'ds-badge-accent' : ''}">${esc(a.category)}</span>
                <span style="font-size:12px;color:var(--ds-text-muted);">${esc(a.readTime)}</span>
              </div>
              <strong style="font-size:14px;line-height:1.35;">${esc(a.title)}</strong>
              <span style="font-size:12px;color:var(--ds-text-muted);">${esc(a.author.name)} • ${esc(a.date)}</span>
            </button>`
            )
            .join('')}
        </div>
      `;
    }

    function renderCommentsSection(article) {
      const comments = commentsMap.get(article.id) || [];
      const hlSaved = highlightSavedMap.get(article.id);
      const hlCount = highlightCountMap.get(article.id) ?? article.highlight.count;

      return `
        <section class="app-blog-discussion" aria-label="Highlights and reader comments">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <h2 class="ds-h2" style="margin:0;">Highlights &amp; Discussion</h2>
            <span class="ds-badge">${comments.length} ${comments.length === 1 ? 'Comment' : 'Comments'}</span>
          </div>

          <div class="ds-card app-blog-highlight-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <span class="ds-badge ds-badge-accent">Top Reader Highlight</span>
              <button type="button" class="ds-btn ${hlSaved ? 'ds-btn-primary' : 'ds-btn-ghost'} ds-btn-sm" data-toggle-highlight="${esc(article.id)}" aria-pressed="${hlSaved}">
                ${hlSaved ? '★ Highlighted' : '☆ Highlight'} (${hlCount})
              </button>
            </div>
            <p class="app-blog-highlight-quote">“${esc(article.highlight.quote)}”</p>
          </div>

          <div class="app-blog-comment-list" data-comment-list>
            ${comments
              .map(
                (c) => `
              <div class="ds-card app-blog-comment">
                <div class="app-blog-comment-head">
                  <div class="app-blog-comment-author">
                    <div class="ds-avatar" aria-hidden="true">${esc(c.initials)}</div>
                    <div>
                      <div style="font-size:13.5px;font-weight:600;color:var(--ds-text);">${esc(c.author)}</div>
                      <div style="font-size:12px;color:var(--ds-text-muted);">${esc(c.role)} • ${esc(c.time)}</div>
                    </div>
                  </div>
                  <button type="button" class="ds-btn ${c.upvoted ? 'ds-btn-primary' : 'ds-btn-secondary'} ds-btn-sm" data-upvote-comment="${esc(c.id)}" aria-pressed="${c.upvoted}">
                    ▲ ${c.upvotes}
                  </button>
                </div>
                <p style="margin:0;font-size:14px;line-height:1.6;color:var(--ds-text-secondary);">${esc(c.body)}</p>
              </div>`
              )
              .join('')}
          </div>

          <form class="ds-card app-blog-comment-form" data-comment-form novalidate>
            <label for="blog-comment-input" style="font-size:13px;font-weight:600;color:var(--ds-text);">Add a comment</label>
            <textarea
              id="blog-comment-input"
              class="ds-textarea"
              name="comment"
              rows="3"
              placeholder="Share a takeaway, question, or counter-perspective..."
              style="min-height:82px;"
            ></textarea>
            <div class="app-blog-comment-actions">
              <span style="font-size:12px;color:var(--ds-text-muted);">Posting as <strong>Reader</strong> • Markdown not required</span>
              <button type="submit" class="ds-btn ds-btn-primary ds-btn-sm">Post Comment</button>
            </div>
            <div data-comment-feedback hidden></div>
          </form>
        </section>
      `;
    }

    function renderArticleView() {
      const article = ARTICLES.find((a) => a.id === activeArticleId) || ARTICLES[0];
      const isLiked = likedMap.get(article.id);
      const count = likeCounts.get(article.id) ?? article.likes;
      const isSaved = savedMap.get(article.id);
      const sizeInfo = PROSE_SIZES[proseSizeKey] || PROSE_SIZES.md;

      return `
        <aside class="app-blog-toc" aria-label="Table of contents">
          <p class="app-blog-toc-label">On this page</p>
          <ul class="app-blog-toc-list">
            ${article.toc
              .map(
                (item, i) => `
              <li>
                <button type="button" class="app-blog-toc-btn ${i === 0 ? 'is-active' : ''}" data-toc-target="${esc(item.id)}">
                  ${esc(item.label)}
                </button>
              </li>`
              )
              .join('')}
          </ul>
          <div class="ds-card" style="padding:14px;margin-top:8px;">
            <div style="font-size:12px;color:var(--ds-text-muted);margin-bottom:6px;">Active Typography</div>
            <div style="font-size:13px;font-weight:600;margin-bottom:10px;">${esc(theme.name)} System</div>
            <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm" style="width:100%;" data-switch-app="spec">
              Inspect Type Scale →
            </button>
          </div>
        </aside>

        <article class="app-blog-article" data-blog-article-body>
          <div class="app-blog-reader-bar" role="toolbar" aria-label="Reader typography controls">
            <div class="app-blog-reader-group">
              <span class="app-blog-reader-label">Size</span>
              <div class="ds-segmented" role="group" aria-label="Font size">
                ${Object.entries(PROSE_SIZES)
                  .map(
                    ([key, item]) => `
                  <button type="button" class="${key === proseSizeKey ? 'is-active' : ''}" data-prose-size="${esc(key)}" aria-pressed="${key === proseSizeKey}">
                    ${esc(item.label)}
                  </button>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="app-blog-reader-group">
              <span class="app-blog-reader-label">Typeface</span>
              <div class="ds-segmented" role="group" aria-label="Prose typeface">
                <button type="button" class="${proseFont === 'serif' ? 'is-active' : ''}" data-prose-font="serif" aria-pressed="${proseFont === 'serif'}">Serif</button>
                <button type="button" class="${proseFont === 'sans' ? 'is-active' : ''}" data-prose-font="sans" aria-pressed="${proseFont === 'sans'}">Sans</button>
              </div>
              <span class="ds-badge" data-progress-pct style="font-family:var(--ds-font-mono);">${Math.round(readingProgress)}% read</span>
            </div>
          </div>

          <div class="app-blog-meta">
            <span class="ds-badge ds-badge-accent">${esc(article.category)}</span>
            <span>${esc(article.readTime)}</span>
            <span>•</span>
            <time>${esc(article.date)}</time>
          </div>

          <h1 class="ds-h1" style="margin:0 0 14px;">${esc(article.title)}</h1>
          <p class="ds-lead" style="margin:0;color:var(--ds-text-secondary);">${esc(article.deck)}</p>

          <div class="app-blog-author-bar">
            <div class="app-blog-author-info">
              <div class="ds-avatar" aria-hidden="true">${esc(article.author.initials)}</div>
              <div>
                <div style="font-weight:600;font-size:14px;color:var(--ds-text);">${esc(article.author.name)}</div>
                <div style="font-size:12px;color:var(--ds-text-muted);">${esc(article.author.role)}</div>
              </div>
            </div>

            <div class="app-blog-reactions">
              <button type="button" class="ds-btn ${isLiked ? 'ds-btn-primary' : 'ds-btn-secondary'} ds-btn-sm" data-toggle-like="${esc(article.id)}" aria-pressed="${isLiked}">
                ${isLiked ? '♥' : '♡'} ${count}
              </button>
              <button type="button" class="ds-btn ${isSaved ? 'ds-btn-primary' : 'ds-btn-ghost'} ds-btn-sm" data-toggle-save="${esc(article.id)}" aria-pressed="${isSaved}">
                ${isSaved ? '★ Saved' : '☆ Bookmark'}
              </button>
            </div>
          </div>

          <div class="app-blog-prose ${proseFont === 'sans' ? 'is-sans' : ''}" data-prose-el style="font-size:${sizeInfo.size};">
            ${article.bodyHtml}
          </div>

          ${renderCommentsSection(article)}

          <section id="blog-newsletter" class="ds-card ds-card-featured app-blog-newsletter">
            <span class="ds-badge ds-badge-accent" style="margin-bottom:8px;">Weekly Dispatch</span>
            <h3 class="ds-h3" style="margin:0 0 6px;color:var(--ds-text);">Get essays on craft &amp; systems in your inbox.</h3>
            <p style="margin:0;font-size:14px;color:var(--ds-text-muted);">
              One thoughtful issue every Thursday. Zero spam, unsubscribe in one click.
            </p>
            <form data-blog-subscribe novalidate>
              <div class="app-blog-news-row">
                <input type="email" class="ds-input" name="email" placeholder="reader@domain.com" aria-label="Email address" required />
                <select class="ds-select" name="cadence" aria-label="Digest frequency">
                  <option value="Weekly Digest">Weekly Digest</option>
                  <option value="Monthly Highlights">Monthly Highlights</option>
                </select>
                <button type="submit" class="ds-btn ds-btn-primary">Subscribe</button>
              </div>
              <div data-blog-sub-feedback style="margin-top:12px;" hidden></div>
            </form>
          </section>
        </article>
      `;
    }

    function renderRelatedStories() {
      return ARTICLES.map((a) => {
        const isCurrent = a.id === activeArticleId;
        return `
          <article class="ds-card app-blog-story-card" data-open-article="${esc(a.id)}" tabindex="0" role="button">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="ds-badge ${isCurrent ? 'ds-badge-accent' : ''}">${esc(a.category)}</span>
              <span style="font-size:12px;color:var(--ds-text-muted);">${esc(a.readTime)}</span>
            </div>
            <h3 class="ds-h3" style="margin:0;font-size:18px;">${esc(a.title)}</h3>
            <p style="margin:0;font-size:14px;color:var(--ds-text-secondary);flex:1;">${esc(a.excerpt)}</p>
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;color:var(--ds-text-muted);padding-top:8px;border-top:var(--ds-border-width) solid var(--ds-border);">
              <span>${esc(a.author.name)}</span>
              <strong style="color:var(--ds-accent);">${isCurrent ? 'Currently Reading' : 'Read Story →'}</strong>
            </div>
          </article>
        `;
      }).join('');
    }

    container.innerHTML = `
      ${styles}
      <div class="app-blog">
        <header class="ds-nav app-blog-nav">
          <div class="app-blog-nav-top">
            <div class="app-blog-masthead">
              <h1 class="app-blog-title">The Signal Journal</h1>
              <span class="ds-badge">Issue 48</span>
            </div>

            <div class="app-blog-nav-controls">
              <input
                type="search"
                class="ds-input app-blog-search"
                placeholder="Search essays..."
                aria-label="Search essays"
                data-blog-search
              />
              <button type="button" class="ds-btn ds-btn-primary ds-btn-sm" data-scroll-newsletter>Subscribe</button>
            </div>
          </div>

          <div class="app-blog-catbar" role="tablist" aria-label="Article categories">
            ${CATEGORIES.map(
              (cat) => `
              <button type="button" class="app-blog-pill ${cat === activeCategory ? 'is-active' : ''}" data-category="${esc(cat)}" role="tab" aria-selected="${cat === activeCategory}">
                ${esc(cat)}
              </button>`
            ).join('')}
          </div>

          <div class="app-blog-progress-track" aria-hidden="true">
            <div class="app-blog-progress-fill" data-reading-progress></div>
          </div>
        </header>

        <section class="app-blog-switcher" aria-label="Featured essays">
          <div class="app-blog-wrap" data-blog-switcher>
            ${renderSwitcher()}
          </div>
        </section>

        <main class="app-blog-wrap">
          <div class="app-blog-layout" data-blog-reader>
            ${renderArticleView()}
          </div>
        </main>

        <section class="app-blog-related">
          <div class="app-blog-wrap">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px;flex-wrap:wrap;">
              <h2 class="ds-h2" style="margin:0;">Related Stories</h2>
              <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm" data-switch-app="website">← Back to Marketing Site</button>
            </div>
            <div class="ds-grid-3" data-blog-related>
              ${renderRelatedStories()}
            </div>
          </div>
        </section>
      </div>
    `;

    const updateReadingProgress = () => {
      const articleEl = container.querySelector('[data-blog-article-body]');
      const fillEl = container.querySelector('[data-reading-progress]');
      if (!articleEl || !fillEl) return;

      const scrollParents = findScrollParents(container);
      const viewportTop = scrollParents.length ? scrollParents[0].getBoundingClientRect().top : 0;
      const viewportHeight = scrollParents.length ? scrollParents[0].clientHeight : window.innerHeight;
      const rect = articleEl.getBoundingClientRect();

      const totalScrollable = Math.max(1, rect.height - viewportHeight * 0.65);
      const scrolled = Math.max(0, viewportTop + 120 - rect.top);
      readingProgress = Math.max(0, Math.min(100, (scrolled / totalScrollable) * 100));

      fillEl.style.width = `${readingProgress.toFixed(1)}%`;
      const pctBadge = container.querySelector('[data-progress-pct]');
      if (pctBadge) pctBadge.textContent = `${Math.round(readingProgress)}% read`;
    };

    const scrollTargets = [window, document, ...findScrollParents(container)];
    scrollTargets.forEach((target) => {
      target.addEventListener('scroll', updateReadingProgress, { passive: true, signal });
    });
    window.addEventListener('resize', updateReadingProgress, { passive: true, signal });

    function wireDynamicForms() {
      const subForm = container.querySelector('[data-blog-subscribe]');
      if (subForm && !subForm.dataset.wired) {
        subForm.dataset.wired = '1';
        subForm.addEventListener(
          'submit',
          (e) => {
            e.preventDefault();
            const feedback = subForm.querySelector('[data-blog-sub-feedback]');
            const emailInput = subForm.querySelector('input[name="email"]');
            const cadence = subForm.querySelector('select[name="cadence"]')?.value || 'Weekly Digest';
            const email = (emailInput?.value || '').trim();

            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
              if (feedback) {
                feedback.hidden = false;
                feedback.innerHTML = `<div class="ds-alert" style="border-color:var(--ds-danger);color:var(--ds-danger);" role="alert">Please enter a valid email address.</div>`;
              }
              emailInput?.focus();
              return;
            }

            if (feedback) {
              feedback.hidden = false;
              feedback.innerHTML = `<div class="ds-alert" style="border-color:var(--ds-success);" role="status"><strong>Subscribed!</strong> ${esc(email)} will receive the ${esc(cadence)}.</div>`;
            }
            subForm.reset();
          },
          { signal }
        );
      }

      const commentForm = container.querySelector('[data-comment-form]');
      if (commentForm && !commentForm.dataset.wired) {
        commentForm.dataset.wired = '1';
        commentForm.addEventListener(
          'submit',
          (e) => {
            e.preventDefault();
            const textarea = commentForm.querySelector('textarea[name="comment"]');
            const feedback = commentForm.querySelector('[data-comment-feedback]');
            const text = (textarea?.value || '').trim();

            if (!text) {
              if (feedback) {
                feedback.hidden = false;
                feedback.innerHTML = `<div class="ds-alert" style="border-color:var(--ds-danger);color:var(--ds-danger);" role="alert">Write a quick thought before posting.</div>`;
              }
              textarea?.focus();
              return;
            }

            const list = commentsMap.get(activeArticleId) || [];
            list.unshift({
              id: `c-user-${Date.now()}`,
              author: 'You',
              initials: 'YO',
              role: 'Reader',
              time: 'Just now',
              body: text,
              upvotes: 1,
              upvoted: true,
            });
            commentsMap.set(activeArticleId, list);
            const rd = container.querySelector('[data-blog-reader]');
            if (rd) rd.innerHTML = renderArticleView();
            wireDynamicForms();
            updateReadingProgress();
          },
          { signal }
        );
      }
    }

    const refreshDynamicSections = () => {
      const sw = container.querySelector('[data-blog-switcher]');
      const rd = container.querySelector('[data-blog-reader]');
      const rl = container.querySelector('[data-blog-related]');
      if (sw) sw.innerHTML = renderSwitcher();
      if (rd) rd.innerHTML = renderArticleView();
      if (rl) rl.innerHTML = renderRelatedStories();
      wireDynamicForms();
      updateReadingProgress();
    };

    const openArticle = (id) => {
      if (!ARTICLES.some((a) => a.id === id)) return;
      activeArticleId = id;
      refreshDynamicSections();
      const reader = container.querySelector('[data-blog-reader]');
      if (reader) reader.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    wireDynamicForms();
    updateReadingProgress();

    const searchInput = container.querySelector('[data-blog-search]');
    if (searchInput) {
      searchInput.addEventListener(
        'input',
        () => {
          searchQuery = searchInput.value;
          const sw = container.querySelector('[data-blog-switcher]');
          if (sw) sw.innerHTML = renderSwitcher();
        },
        { signal }
      );
    }

    container.addEventListener(
      'click',
      (e) => {
        const catBtn = e.target.closest('[data-category]');
        if (catBtn) {
          activeCategory = catBtn.dataset.category;
          container.querySelectorAll('[data-category]').forEach((btn) => {
            const active = btn.dataset.category === activeCategory;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', String(active));
          });
          const sw = container.querySelector('[data-blog-switcher]');
          if (sw) sw.innerHTML = renderSwitcher();
          return;
        }

        if (e.target.closest('[data-reset-filters]')) {
          activeCategory = 'All';
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          container.querySelectorAll('[data-category]').forEach((btn) => {
            const active = btn.dataset.category === 'All';
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', String(active));
          });
          const sw = container.querySelector('[data-blog-switcher]');
          if (sw) sw.innerHTML = renderSwitcher();
          return;
        }

        const openEl = e.target.closest('[data-open-article]');
        if (openEl) {
          openArticle(openEl.dataset.openArticle);
          return;
        }

        const sizeBtn = e.target.closest('[data-prose-size]');
        if (sizeBtn) {
          proseSizeKey = sizeBtn.dataset.proseSize;
          const sizeInfo = PROSE_SIZES[proseSizeKey] || PROSE_SIZES.md;
          container.querySelectorAll('[data-prose-size]').forEach((b) => {
            const active = b.dataset.proseSize === proseSizeKey;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          const proseEl = container.querySelector('[data-prose-el]');
          if (proseEl) proseEl.style.fontSize = sizeInfo.size;
          return;
        }

        const fontBtn = e.target.closest('[data-prose-font]');
        if (fontBtn) {
          proseFont = fontBtn.dataset.proseFont;
          container.querySelectorAll('[data-prose-font]').forEach((b) => {
            const active = b.dataset.proseFont === proseFont;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          const proseEl = container.querySelector('[data-prose-el]');
          if (proseEl) proseEl.classList.toggle('is-sans', proseFont === 'sans');
          return;
        }

        const tocBtn = e.target.closest('[data-toc-target]');
        if (tocBtn) {
          container.querySelectorAll('[data-toc-target]').forEach((b) => {
            b.classList.toggle('is-active', b === tocBtn);
          });
          const heading = container.querySelector(`#${CSS.escape(tocBtn.dataset.tocTarget)}`);
          if (heading) heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        const likeBtn = e.target.closest('[data-toggle-like]');
        if (likeBtn) {
          const id = likeBtn.dataset.toggleLike;
          const next = !likedMap.get(id);
          likedMap.set(id, next);
          likeCounts.set(id, (likeCounts.get(id) ?? 0) + (next ? 1 : -1));
          const rd = container.querySelector('[data-blog-reader]');
          if (rd) rd.innerHTML = renderArticleView();
          wireDynamicForms();
          updateReadingProgress();
          return;
        }

        const saveBtn = e.target.closest('[data-toggle-save]');
        if (saveBtn) {
          const id = saveBtn.dataset.toggleSave;
          savedMap.set(id, !savedMap.get(id));
          const rd = container.querySelector('[data-blog-reader]');
          if (rd) rd.innerHTML = renderArticleView();
          wireDynamicForms();
          updateReadingProgress();
          return;
        }

        const hlBtn = e.target.closest('[data-toggle-highlight]');
        if (hlBtn) {
          const id = hlBtn.dataset.toggleHighlight;
          const next = !highlightSavedMap.get(id);
          highlightSavedMap.set(id, next);
          highlightCountMap.set(id, (highlightCountMap.get(id) ?? 0) + (next ? 1 : -1));
          const rd = container.querySelector('[data-blog-reader]');
          if (rd) rd.innerHTML = renderArticleView();
          wireDynamicForms();
          updateReadingProgress();
          return;
        }

        const upvoteBtn = e.target.closest('[data-upvote-comment]');
        if (upvoteBtn) {
          const cid = upvoteBtn.dataset.upvoteComment;
          const list = commentsMap.get(activeArticleId) || [];
          const target = list.find((c) => c.id === cid);
          if (target) {
            target.upvoted = !target.upvoted;
            target.upvotes += target.upvoted ? 1 : -1;
            const rd = container.querySelector('[data-blog-reader]');
            if (rd) rd.innerHTML = renderArticleView();
            wireDynamicForms();
            updateReadingProgress();
          }
          return;
        }

        if (e.target.closest('[data-scroll-newsletter]')) {
          const nl = container.querySelector('#blog-newsletter');
          if (nl) nl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }

        const switchBtn = e.target.closest('[data-switch-app]');
        if (switchBtn) {
          ctx.switchApp?.(switchBtn.dataset.switchApp);
        }
      },
      { signal }
    );

    container.addEventListener(
      'keydown',
      (e) => {
        if (e.target && e.target.closest('input, textarea, select')) {
          e.stopPropagation();
          return;
        }
        if (e.key === 'Enter' || e.key === ' ') {
          const card = e.target.closest('.app-blog-story-card[data-open-article]');
          if (card) {
            e.preventDefault();
            openArticle(card.dataset.openArticle);
          }
        }
      },
      { signal }
    );

    return () => {
      controller.abort();
    };
  },
};
