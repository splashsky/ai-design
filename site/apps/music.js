// Desktop Music & Media Player Showcase App
// Strictly uses --ds-* tokens and .ds-* semantic classes so it transforms
// across all 300 light & dark design systems and 2008–12 tactile mode.

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTime(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function formatTotalDuration(tracks) {
  const total = tracks.reduce((sum, t) => sum + t.duration, 0);
  const mins = Math.round(total / 60);
  if (mins >= 60) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h} hr ${m} min`;
  }
  return `${mins} min`;
}

// 4 distinct curated playlists + 18 tracks with synced-style lyrics
const TRACKS = [
  // Late Night Focus
  {
    id: 'lnf-1',
    title: 'Glass Corridor',
    artist: 'Kaito & Sol',
    album: 'Nocturne Studies',
    duration: 234,
    explicit: false,
    hires: true,
    art: 'focus',
    lyrics: [
      'Soft static hums beneath the windowpane,',
      'Streetlamps dissolve in silver autumn rain.',
      'We trace the gridlines of a quiet room,',
      'Low chords unfolding in the indigo gloom.',
      'Hold steady where the signal meets the floor,',
      'A gentle pulse behind the studio door.',
      'No rush to finish what the night began,',
      'Just amber light across an open plan.',
    ],
  },
  {
    id: 'lnf-2',
    title: 'Velvet Kerning',
    artist: 'Maren Lind',
    album: 'Midnight Drafts',
    duration: 198,
    explicit: false,
    hires: true,
    art: 'focus',
    lyrics: [
      'Measure the silence between every key,',
      'A Rhodes piano drifting out to sea.',
      'Paper and graphite on a walnut desk,',
      'Quiet geometry in soft arabesque.',
      'Every small margin finds its natural grace,',
      'Slow tempo floating in an unhurried space.',
      'Let the warm reverb carry through the air,',
      'Midnight is gentle when we linger there.',
    ],
  },
  {
    id: 'lnf-3',
    title: 'Rain on Drafting Table',
    artist: 'Hana Kimura',
    album: 'Quiet Hours Vol. 4',
    duration: 262,
    explicit: false,
    hires: false,
    art: 'focus',
    lyrics: [
      'Drops keep a rhythm on the skylight glass,',
      'Headlights are painting shadows as they pass.',
      'Brewing dark oolong while the city sleeps,',
      'Deep in the pocket where the bassline creeps.',
      'Lines come together in a single sweep,',
      'Promises whispered that the hours keep.',
      'Stay in the halo of the reading lamp,',
      'Cool night air carrying a cedar damp.',
    ],
  },
  {
    id: 'lnf-4',
    title: 'Afterglow Terminal',
    artist: 'Noa Vance',
    album: 'Nocturne Studies',
    duration: 215,
    explicit: true,
    hires: true,
    art: 'focus',
    lyrics: [
      'Cursor is blinking at the edge of dawn,',
      'Half of the city already moved on.',
      'Tape hiss and vinyl in a steady loop,',
      'Warm analog waves in a gentle swoop.',
      'Clear out the noise and keep the signal clean,',
      'Soft phosphor glow upon a quiet screen.',
      'One final pass before the morning breaks,',
      'Savor the stillness that the evening makes.',
    ],
  },
  {
    id: 'lnf-5',
    title: 'Subtle Parallax',
    artist: 'Sora Takahashi',
    album: 'Late Editions',
    duration: 247,
    explicit: false,
    hires: true,
    art: 'focus',
    lyrics: [
      'Layers are shifting by a single degree,',
      'Depth in the foreground of a midnight key.',
      'Faint cello harmonics underneath the beat,',
      'Echoes of footsteps on an empty street.',
      'Drift with the current of the quiet track,',
      'No need to hurry and no looking back.',
      'Everything settles in its proper place,',
      'Calm in the cadence of this lunar space.',
    ],
  },

  // Analog Synth Study
  {
    id: 'ass-1',
    title: 'Juno-106 Overdrive',
    artist: 'Patchbay Seven',
    album: 'Voltage Controlled',
    duration: 256,
    explicit: false,
    hires: true,
    art: 'synth',
    lyrics: [
      'Flip on the chorus and the oscillators bloom,',
      'Warm sawtooth ribbons filling up the room.',
      'Patch in the clock and let the sequence run,',
      'Filter cutoff rising like a desert sun.',
      'Resonance singing on the fourth bar bend,',
      'Tape reels are turning with no end in sight.',
      'Every small dial is a world to bend,',
      'Glowing red LEDs in the studio night.',
    ],
  },
  {
    id: 'ass-2',
    title: 'Arpeggio in D Minor',
    artist: 'Claire & The Modulars',
    album: 'Oscillator Field Notes',
    duration: 224,
    explicit: false,
    hires: true,
    art: 'synth',
    lyrics: [
      'Sixteenth-note staircase climbing through the dark,',
      'Voltage igniting with a crystalline spark.',
      'Sub-octave anchor holding down the ground,',
      'Stereo delay wrapping all around.',
      'Sweeping the envelope from crisp to wide,',
      'Riding the crest of an electric tide.',
      'Pure mathematics turning into soul,',
      'Analog circuitry in full control.',
    ],
  },
  {
    id: 'ass-3',
    title: 'Magnetic Tape Loop',
    artist: 'Helios Lab',
    album: 'Cassette Architecture',
    duration: 209,
    explicit: true,
    hires: false,
    art: 'synth',
    lyrics: [
      'Spliced with a razor on a quarter-inch reel,',
      'Slight pitch wobble gives the chord its feel.',
      'Dust on the capstan adds a gentle grit,',
      'Every rotation makes the groove commit.',
      'Warm saturation on the kick and snare,',
      'Old brass harmonics hanging in the air.',
      'Loop it forever till the edges fray,',
      'Nothing quite shimmers like magnetic clay.',
    ],
  },
  {
    id: 'ass-4',
    title: 'Polyphonic Horizon',
    artist: 'Patchbay Seven',
    album: 'Voltage Controlled',
    duration: 281,
    explicit: false,
    hires: true,
    art: 'synth',
    lyrics: [
      'Eight voices stacked across a silver sky,',
      'Detuned just enough to make the chorus fly.',
      'Step sequencer pulsing like a distant train,',
      'Soft white noise sweeping like a summer rain.',
      'Open the filter let the brightness pour,',
      'Shimmering chords across the studio floor.',
      'Hold that sustain until the dawn arrives,',
      'Electric memory forever thrives.',
    ],
  },

  // Tokyo City Pop
  {
    id: 'tcp-1',
    title: 'Shibuya Midnight Express',
    artist: 'Yuki Morita',
    album: 'Neon Boulevard 1984',
    duration: 243,
    explicit: false,
    hires: true,
    art: 'tokyo',
    lyrics: [
      'Taillights are streaking down the avenue,',
      'Mirrored in puddles of electric blue.',
      'Slap bass is dancing on the seventh floor,',
      'Brass section calling from the open door.',
      'Wind through the sunroof on the bayshore drive,',
      'Midnight in Tokyo is so alive.',
      'Spinning that vinyl till the morning glow,',
      'Chasing the rhythm of the neon flow.',
    ],
  },
  {
    id: 'tcp-2',
    title: 'Bayside Plastic Love',
    artist: 'Reina & The Cruisers',
    album: 'Pacific Breeze',
    duration: 268,
    explicit: false,
    hires: true,
    art: 'tokyo',
    lyrics: [
      'High-rise reflections on the harbor tide,',
      'Cruising the highway with the windows wide.',
      'Clean chorus guitar on a funky strut,',
      'Sweet Rhodes voicings in a velvet cut.',
      'Laughing at midnight by the Ferris wheel,',
      'Summer nostalgia that is crisp and real.',
      'Hold onto the chorus as the tempo climbs,',
      'Golden-hour echoes from the sweetest times.',
    ],
  },
  {
    id: 'tcp-3',
    title: 'Aoyama Champagne Funk',
    artist: 'Kenji Sato Band',
    album: 'Skyline Groove',
    duration: 217,
    explicit: false,
    hires: false,
    art: 'tokyo',
    lyrics: [
      'Clavinet snapping with a pocket tight,',
      'Disco ball turning in the amber light.',
      'Saxophone solo from the corner booth,',
      'Breezy arrangement with a timeless truth.',
      'Step to the rhythm on the marble floor,',
      'Everybody swaying asking for one more.',
      'Horns hit the bridge and then the cymbals crash,',
      'City pop shimmer in a silver flash.',
    ],
  },
  {
    id: 'tcp-4',
    title: 'Twilight Over Odaiba',
    artist: 'Yuki Morita',
    album: 'Neon Boulevard 1984',
    duration: 251,
    explicit: false,
    hires: true,
    art: 'tokyo',
    lyrics: [
      'Lavender clouds above the rainbow bridge,',
      'Cool ocean breeze along the coastal ridge.',
      'Fretless bass gliding like a velvet wave,',
      'Every sweet melody we want to save.',
      'Cassette deck humming in the coupe tonight,',
      'Bathing the dashboard in a turquoise light.',
      'Fade out the horns into the starry bay,',
      'Tomorrow can wait another sunny day.',
    ],
  },

  // Design Studio Mix
  {
    id: 'dsm-1',
    title: 'Swiss Grid Kinematics',
    artist: 'Atelier Nord',
    album: 'Form & Rhythm',
    duration: 204,
    explicit: false,
    hires: true,
    art: 'studio',
    lyrics: [
      'Twelve columns breathing in a crisp array,',
      'Kinetic percussion for a bright workday.',
      'Clean rimshot ticking like a Braun wall clock,',
      'Warm marimba dancing down the studio block.',
      'Align the baseline to the rhythmic core,',
      'Minimal elements that open the door.',
      'Balance and contrast in a steady groove,',
      'Precision built to make the canvas move.',
    ],
  },
  {
    id: 'dsm-2',
    title: 'Bezier Curve Bounce',
    artist: 'Milo & Tess',
    album: 'Vector Sessions',
    duration: 189,
    explicit: false,
    hires: false,
    art: 'studio',
    lyrics: [
      'Ease in and ease out on the upbeat snare,',
      'Spring physics lifting through the morning air.',
      'Acoustic guitar meets a crisp sub-bass,',
      'Playful momentum at a nimble pace.',
      'Anchor the handle and extend the arc,',
      'Bright synth bells chiming in the sunlit park.',
      'Every transition lands right on the one,',
      'Design in motion till the sprint is done.',
    ],
  },
  {
    id: 'dsm-3',
    title: 'Bauhaus Coffee Break',
    artist: 'Klara Vogt',
    album: 'Primary Shapes',
    duration: 229,
    explicit: false,
    hires: true,
    art: 'studio',
    lyrics: [
      'Espresso steam curling by the drafting board,',
      'Warm upright bass and a jazzy chord.',
      'Circle and triangle and square in sync,',
      'Fresh sheets of vellum and a bottle of ink.',
      'Brushed snare whispering a bossa sway,',
      'Sunlight is stretching through the afternoon gray.',
      'Simple proportions make the spirit sing,',
      'Honest materials in everything.',
    ],
  },
  {
    id: 'dsm-4',
    title: 'Prototype in Motion',
    artist: 'Atelier Nord',
    album: 'Form & Rhythm',
    duration: 238,
    explicit: true,
    hires: true,
    art: 'studio',
    lyrics: [
      'Ship the first version while the beat is hot,',
      'Iterate quickly on the grooves we got.',
      'Handclaps and modulars in crisp stereo,',
      'Turning rough sketches into pure studio.',
      'Push up the fader let the energy rise,',
      'Fresh typography before our very eyes.',
      'One final polish and we hit deploy,',
      'Crafted with rigor and a spark of joy.',
    ],
  },
];

const TRACK_MAP = new Map(TRACKS.map((t) => [t.id, t]));

const PLAYLISTS = [
  {
    id: 'late-night-focus',
    name: 'Late Night Focus',
    badge: 'Curated Playlist',
    subtitle: 'Warm ambient textures, soft Rhodes keys, and nocturnal beats engineered for deep flow.',
    art: 'focus',
    trackIds: ['lnf-1', 'lnf-2', 'lnf-3', 'lnf-4', 'lnf-5'],
  },
  {
    id: 'analog-synth-study',
    name: 'Analog Synth Study',
    badge: 'Album • Hi-Res',
    subtitle: 'Modular arpeggios, tape-saturated Juno pads, and crisp drum machine grooves.',
    art: 'synth',
    trackIds: ['ass-1', 'ass-2', 'ass-3', 'ass-4'],
  },
  {
    id: 'tokyo-city-pop',
    name: 'Tokyo City Pop',
    badge: 'Curated Playlist',
    subtitle: 'Breezy 1980s Shibuya funk, slap basslines, and neon midnight horn charts.',
    art: 'tokyo',
    trackIds: ['tcp-1', 'tcp-2', 'tcp-3', 'tcp-4'],
  },
  {
    id: 'design-studio-mix',
    name: 'Design Studio Mix',
    badge: 'Studio Mix',
    subtitle: 'Upbeat electronic minimalism and tactile acoustic rhythms curated for creative sessions.',
    art: 'studio',
    trackIds: ['dsm-1', 'dsm-2', 'dsm-3', 'dsm-4'],
  },
];

const NAV_ITEMS = [
  { id: 'listen-now', label: 'Listen Now', icon: '▶' },
  { id: 'browse', label: 'Browse', icon: '⊞' },
  { id: 'radio', label: 'Radio', icon: '◎' },
  { id: 'recent', label: 'Recently Played', icon: '◷' },
  { id: 'liked', label: 'Liked Songs', icon: '♥' },
];

// Geometric CSS/SVG artwork tinted exclusively with --ds-* tokens
function renderCoverArt(artType, sizeClass = 'hero') {
  const safeArt = ['focus', 'synth', 'tokyo', 'studio', 'liked', 'radio', 'browse'].includes(artType)
    ? artType
    : 'focus';

  let patternSvg = '';
  if (safeArt === 'focus') {
    patternSvg = `
      <svg viewBox="0 0 120 120" class="app-mus-art-svg" aria-hidden="true">
        <circle cx="84" cy="36" r="46" fill="var(--ds-accent-secondary)" opacity="0.38" />
        <circle cx="38" cy="84" r="34" fill="var(--ds-text-on-accent)" opacity="0.16" />
        <circle cx="60" cy="60" r="24" fill="none" stroke="var(--ds-text-on-accent)" stroke-width="2.5" opacity="0.65" />
        <circle cx="60" cy="60" r="8" fill="var(--ds-text-on-accent)" opacity="0.9" />
      </svg>`;
  } else if (safeArt === 'synth') {
    patternSvg = `
      <svg viewBox="0 0 120 120" class="app-mus-art-svg" aria-hidden="true">
        <rect x="14" y="14" width="42" height="42" rx="6" fill="var(--ds-text-on-accent)" opacity="0.18" />
        <rect x="64" y="64" width="42" height="42" rx="6" fill="var(--ds-text-on-accent)" opacity="0.22" />
        <path d="M12 78 L34 42 L56 84 L78 32 L108 72" fill="none" stroke="var(--ds-text-on-accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.88" />
        <circle cx="78" cy="32" r="5" fill="var(--ds-text-on-accent)" />
      </svg>`;
  } else if (safeArt === 'tokyo') {
    patternSvg = `
      <svg viewBox="0 0 120 120" class="app-mus-art-svg" aria-hidden="true">
        <circle cx="60" cy="48" r="28" fill="var(--ds-text-on-accent)" opacity="0.86" />
        <rect x="0" y="64" width="120" height="4" fill="var(--ds-accent)" opacity="0.7" />
        <rect x="0" y="74" width="120" height="6" fill="var(--ds-accent-secondary)" opacity="0.65" />
        <rect x="0" y="88" width="120" height="8" fill="var(--ds-text-on-accent)" opacity="0.22" />
        <rect x="0" y="102" width="120" height="10" fill="var(--ds-text-on-accent)" opacity="0.14" />
      </svg>`;
  } else if (safeArt === 'studio') {
    patternSvg = `
      <svg viewBox="0 0 120 120" class="app-mus-art-svg" aria-hidden="true">
        <polygon points="60,16 104,96 16,96" fill="var(--ds-text-on-accent)" opacity="0.22" />
        <rect x="24" y="24" width="32" height="32" fill="var(--ds-text-on-accent)" opacity="0.78" />
        <circle cx="82" cy="44" r="18" fill="var(--ds-accent-secondary)" opacity="0.75" />
        <rect x="52" y="70" width="46" height="22" rx="11" fill="var(--ds-text-on-accent)" opacity="0.88" />
      </svg>`;
  } else if (safeArt === 'liked') {
    patternSvg = `
      <svg viewBox="0 0 120 120" class="app-mus-art-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="46" fill="var(--ds-text-on-accent)" opacity="0.14" />
        <path d="M60 92 C60 92 26 70 26 46 C26 34 35 26 45 26 C52 26 57 30 60 35 C63 30 68 26 75 26 C85 26 94 34 94 46 C94 70 60 92 60 92 Z" fill="var(--ds-text-on-accent)" opacity="0.92" />
      </svg>`;
  } else if (safeArt === 'radio') {
    patternSvg = `
      <svg viewBox="0 0 120 120" class="app-mus-art-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="44" fill="none" stroke="var(--ds-text-on-accent)" stroke-width="3" opacity="0.28" />
        <circle cx="60" cy="60" r="30" fill="none" stroke="var(--ds-text-on-accent)" stroke-width="3.5" opacity="0.52" />
        <circle cx="60" cy="60" r="16" fill="none" stroke="var(--ds-text-on-accent)" stroke-width="4" opacity="0.8" />
        <circle cx="60" cy="60" r="6" fill="var(--ds-text-on-accent)" />
      </svg>`;
  } else {
    patternSvg = `
      <svg viewBox="0 0 120 120" class="app-mus-art-svg" aria-hidden="true">
        <rect x="16" y="16" width="38" height="38" rx="8" fill="var(--ds-text-on-accent)" opacity="0.82" />
        <rect x="66" y="16" width="38" height="38" rx="8" fill="var(--ds-text-on-accent)" opacity="0.34" />
        <rect x="16" y="66" width="38" height="38" rx="8" fill="var(--ds-text-on-accent)" opacity="0.34" />
        <rect x="66" y="66" width="38" height="38" rx="8" fill="var(--ds-text-on-accent)" opacity="0.62" />
      </svg>`;
  }

  return `<div class="app-mus-art app-mus-art-${sizeClass} app-mus-art-motif-${safeArt}">${patternSvg}</div>`;
}

export default {
  id: 'music',
  label: 'Music Player',
  description: 'Desktop music player with playlists, live ticking playback bar, scrubber, lyrics view, and queue.',

  mount(container, ctx = {}) {
    const ac = new AbortController();
    const { signal } = ac;
    const themeName = ctx.theme?.name || 'DesignOS';

    const state = {
      activeCollectionId: 'late-night-focus',
      viewMode: 'tracks', // 'tracks' | 'lyrics' | 'queue'
      filterQuery: '',
      currentTrackId: 'lnf-1',
      isPlaying: true,
      elapsed: 64,
      shuffle: false,
      repeat: 'off', // 'off' | 'all' | 'one'
      volume: 78,
      muted: false,
      prevVolume: 78,
      likedIds: new Set(['lnf-1', 'lnf-2', 'ass-1', 'tcp-1', 'tcp-2', 'dsm-1']),
      recentIds: ['lnf-1', 'tcp-1', 'ass-1', 'dsm-1', 'lnf-4'],
      queueIds: ['lnf-2', 'lnf-3', 'lnf-4', 'lnf-5', 'ass-1', 'tcp-1'],
    };

    let toastTimer = null;

    function showToast(msg) {
      const el = container.querySelector('[data-mus-toast]');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.remove('is-visible');
      }, 1900);
    }

    function getCollection(id) {
      const playlist = PLAYLISTS.find((p) => p.id === id);
      if (playlist) {
        return {
          id: playlist.id,
          name: playlist.name,
          badge: playlist.badge,
          subtitle: playlist.subtitle,
          art: playlist.art,
          tracks: playlist.trackIds.map((tid) => TRACK_MAP.get(tid)).filter(Boolean),
        };
      }
      if (id === 'liked') {
        return {
          id: 'liked',
          name: 'Liked Songs',
          badge: 'Your Collection',
          subtitle: 'Every track you have hearted across playlists, synced automatically.',
          art: 'liked',
          tracks: TRACKS.filter((t) => state.likedIds.has(t.id)),
        };
      }
      if (id === 'recent') {
        return {
          id: 'recent',
          name: 'Recently Played',
          badge: 'Listening History',
          subtitle: 'Jump back into the tracks you spun most recently in this session.',
          art: 'focus',
          tracks: state.recentIds.map((tid) => TRACK_MAP.get(tid)).filter(Boolean),
        };
      }
      if (id === 'radio') {
        return {
          id: 'radio',
          name: `${themeName} FM Radio`,
          badge: 'Live Station • 24-Bit',
          subtitle: 'Endless cross-genre studio rotation blending ambient focus, modular synths, and city pop.',
          art: 'radio',
          tracks: ['ass-1', 'tcp-1', 'dsm-1', 'lnf-1', 'tcp-4', 'ass-4', 'dsm-3']
            .map((tid) => TRACK_MAP.get(tid))
            .filter(Boolean),
        };
      }
      if (id === 'browse') {
        return {
          id: 'browse',
          name: 'Browse Catalog',
          badge: 'All Releases',
          subtitle: 'Explore the complete lossless library across all four curated studio collections.',
          art: 'browse',
          tracks: [...TRACKS],
        };
      }
      // listen-now default
      return {
        id: 'listen-now',
        name: 'Listen Now',
        badge: 'Top Picks For You',
        subtitle: `Hand-picked high-resolution tracks tuned for ${themeName} Studio.`,
        art: 'studio',
        tracks: ['lnf-1', 'ass-2', 'tcp-2', 'dsm-1', 'lnf-5', 'tcp-1', 'dsm-4']
          .map((tid) => TRACK_MAP.get(tid))
          .filter(Boolean),
      };
    }

    function getCurrentTrack() {
      return TRACK_MAP.get(state.currentTrackId) || TRACKS[0];
    }

    function getActiveLyricIndex(track, elapsed) {
      if (!track || !track.lyrics.length) return 0;
      const ratio = Math.min(0.999, Math.max(0, elapsed / Math.max(1, track.duration)));
      return Math.floor(ratio * track.lyrics.length);
    }

    function recordRecent(trackId) {
      state.recentIds = [trackId, ...state.recentIds.filter((id) => id !== trackId)].slice(0, 12);
    }

    function playTrack(trackId, rebuildQueueFromCollection = false) {
      const track = TRACK_MAP.get(trackId);
      if (!track) return;
      state.currentTrackId = track.id;
      state.elapsed = 0;
      state.isPlaying = true;
      recordRecent(track.id);

      if (rebuildQueueFromCollection) {
        const col = getCollection(state.activeCollectionId);
        const ids = col.tracks.map((t) => t.id);
        const idx = ids.indexOf(track.id);
        let upcoming = idx >= 0 ? [...ids.slice(idx + 1), ...ids.slice(0, idx)] : ids.filter((id) => id !== track.id);
        if (state.shuffle) {
          upcoming = shuffleArray(upcoming);
        }
        state.queueIds = upcoming;
      } else {
        state.queueIds = state.queueIds.filter((id) => id !== track.id);
      }
      renderAll();
    }

    function shuffleArray(list) {
      const arr = [...list];
      for (let i = arr.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    function playNext(autoAdvance = false) {
      const current = getCurrentTrack();
      if (autoAdvance && state.repeat === 'one') {
        state.elapsed = 0;
        state.isPlaying = true;
        updateLivePlaybackDOM();
        return;
      }

      if (state.queueIds.length > 0) {
        const nextId = state.queueIds.shift();
        if (state.repeat === 'all') {
          state.queueIds.push(current.id);
        }
        state.currentTrackId = nextId;
        state.elapsed = 0;
        state.isPlaying = true;
        recordRecent(nextId);
        renderAll();
        return;
      }

      const col = getCollection(state.activeCollectionId);
      const pool = col.tracks.length ? col.tracks : TRACKS;
      const idx = pool.findIndex((t) => t.id === current.id);
      const nextIdx = state.shuffle
        ? Math.floor(Math.random() * pool.length)
        : (idx + 1) % pool.length;

      if (!autoAdvance || state.repeat === 'all' || nextIdx !== 0) {
        state.currentTrackId = pool[nextIdx].id;
        state.elapsed = 0;
        state.isPlaying = true;
        recordRecent(state.currentTrackId);
        renderAll();
      } else {
        state.isPlaying = false;
        state.elapsed = current.duration;
        renderAll();
      }
    }

    function playPrev() {
      if (state.elapsed > 4) {
        state.elapsed = 0;
        updateLivePlaybackDOM();
        return;
      }
      const col = getCollection(state.activeCollectionId);
      const pool = col.tracks.length ? col.tracks : TRACKS;
      const idx = pool.findIndex((t) => t.id === state.currentTrackId);
      const prevIdx = idx <= 0 ? pool.length - 1 : idx - 1;
      state.currentTrackId = pool[prevIdx].id;
      state.elapsed = 0;
      state.isPlaying = true;
      recordRecent(state.currentTrackId);
      renderAll();
    }

    function toggleLike(trackId) {
      if (state.likedIds.has(trackId)) {
        state.likedIds.delete(trackId);
        showToast('Removed from Liked Songs');
      } else {
        state.likedIds.add(trackId);
        showToast('Added to Liked Songs');
      }
      renderAll();
    }

    // Lightweight tick update so we never disturb focus or scroll position
    function updateLivePlaybackDOM() {
      const track = getCurrentTrack();
      const elapsedEl = container.querySelector('[data-time-elapsed]');
      const remainEl = container.querySelector('[data-time-remaining]');
      const scrubber = container.querySelector('[data-scrubber]');
      const progressFill = container.querySelector('[data-progress-fill]');

      const pct = Math.min(100, (state.elapsed / Math.max(1, track.duration)) * 100);
      if (elapsedEl) elapsedEl.textContent = formatTime(state.elapsed);
      if (remainEl) remainEl.textContent = `-${formatTime(Math.max(0, track.duration - state.elapsed))}`;
      if (scrubber) {
        scrubber.max = String(track.duration);
        scrubber.value = String(state.elapsed);
      }
      if (progressFill) {
        progressFill.style.width = `${pct.toFixed(2)}%`;
      }

      if (state.viewMode === 'lyrics') {
        const activeIdx = getActiveLyricIndex(track, state.elapsed);
        const lines = container.querySelectorAll('[data-lyric-line]');
        lines.forEach((lineEl, idx) => {
          lineEl.classList.toggle('is-active', idx === activeIdx);
          lineEl.classList.toggle('is-past', idx < activeIdx);
        });
      }
    }

    function renderSidebar() {
      const navEl = container.querySelector('[data-mus-nav]');
      const playlistsEl = container.querySelector('[data-mus-playlists]');

      if (navEl) {
        navEl.innerHTML = NAV_ITEMS.map((item) => {
          const active = state.activeCollectionId === item.id;
          const badge =
            item.id === 'liked'
              ? `<span class="ds-badge ds-badge-accent app-mus-count-badge">${state.likedIds.size}</span>`
              : item.id === 'radio'
              ? `<span class="app-mus-live-dot" title="Live"></span>`
              : '';
          return `
            <button
              type="button"
              class="ds-sidebar-item app-mus-nav-item ${active ? 'is-active' : ''}"
              data-select-collection="${item.id}"
            >
              <span class="app-mus-nav-icon" aria-hidden="true">${item.icon}</span>
              <span class="app-mus-nav-label">${esc(item.label)}</span>
              ${badge}
            </button>
          `;
        }).join('');
      }

      if (playlistsEl) {
        playlistsEl.innerHTML = PLAYLISTS.map((pl) => {
          const active = state.activeCollectionId === pl.id;
          return `
            <button
              type="button"
              class="ds-sidebar-item app-mus-playlist-item ${active ? 'is-active' : ''}"
              data-select-collection="${pl.id}"
            >
              ${renderCoverArt(pl.art, 'mini')}
              <span class="app-mus-playlist-meta">
                <span class="app-mus-playlist-name">${esc(pl.name)}</span>
                <span class="app-mus-playlist-sub">${pl.trackIds.length} tracks</span>
              </span>
            </button>
          `;
        }).join('');
      }
    }

    function renderHero(collection) {
      const heroEl = container.querySelector('[data-mus-hero]');
      if (!heroEl) return;

      const playingInCollection =
        state.isPlaying && collection.tracks.some((t) => t.id === state.currentTrackId);

      heroEl.innerHTML = `
        <div class="app-mus-hero-art-wrap">
          ${renderCoverArt(collection.art, 'hero')}
        </div>
        <div class="app-mus-hero-body">
          <div class="app-mus-hero-badges">
            <span class="ds-badge ds-badge-accent">${esc(collection.badge)}</span>
            <span class="ds-muted ds-mono app-mus-hero-stats">${collection.tracks.length} tracks • ${formatTotalDuration(collection.tracks)}</span>
          </div>
          <h1 class="ds-h1 app-mus-hero-title">${esc(collection.name)}</h1>
          <p class="app-mus-hero-sub">${esc(collection.subtitle)}</p>
          <div class="app-mus-hero-actions">
            <button type="button" class="ds-btn ds-btn-primary" data-hero-play>
              <span aria-hidden="true">${playingInCollection ? '❚❚' : '▶'}</span>
              <span>${playingInCollection ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              class="ds-btn ds-btn-secondary ${state.shuffle ? 'is-toggled' : ''}"
              data-hero-shuffle
              aria-pressed="${state.shuffle}"
            >
              <span aria-hidden="true">⇄</span>
              <span>${state.shuffle ? 'Shuffling' : 'Shuffle'}</span>
            </button>
          </div>
        </div>
      `;
    }

    function renderViewTabs() {
      const segEl = container.querySelector('[data-mus-view-tabs]');
      if (!segEl) return;
      const modes = [
        { id: 'tracks', label: 'Tracks' },
        { id: 'lyrics', label: 'Lyrics' },
        { id: 'queue', label: `Up Next (${state.queueIds.length})` },
      ];
      segEl.innerHTML = modes
        .map(
          (m) => `
          <button
            type="button"
            class="${state.viewMode === m.id ? 'is-active' : ''}"
            data-view-mode="${m.id}"
            aria-pressed="${state.viewMode === m.id}"
          >
            ${esc(m.label)}
          </button>
        `
        )
        .join('');
    }

    function renderStageContent(collection) {
      const bodyEl = container.querySelector('[data-mus-stage-body]');
      if (!bodyEl) return;

      if (state.viewMode === 'lyrics') {
        const track = getCurrentTrack();
        const activeIdx = getActiveLyricIndex(track, state.elapsed);
        bodyEl.innerHTML = `
          <div class="app-mus-lyrics-panel">
            <div class="app-mus-lyrics-head">
              ${renderCoverArt(track.art, 'sm')}
              <div class="app-mus-lyrics-meta">
                <div class="app-mus-lyrics-kicker">SYNCED LYRICS • CLICK ANY LINE TO SEEK</div>
                <div class="app-mus-lyrics-track">${esc(track.title)} — <span>${esc(track.artist)}</span></div>
              </div>
              ${track.hires ? '<span class="ds-badge ds-badge-accent app-mus-tag">HI-RES</span>' : ''}
            </div>
            <div class="app-mus-lyrics-lines">
              ${track.lyrics
                .map(
                  (line, idx) => `
                <button
                  type="button"
                  class="app-mus-lyric-line ${idx === activeIdx ? 'is-active' : ''} ${idx < activeIdx ? 'is-past' : ''}"
                  data-lyric-line="${idx}"
                >
                  ${esc(line)}
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        `;
        return;
      }

      if (state.viewMode === 'queue') {
        const current = getCurrentTrack();
        const queuedTracks = state.queueIds.map((id) => TRACK_MAP.get(id)).filter(Boolean);
        bodyEl.innerHTML = `
          <div class="app-mus-queue-panel">
            <div class="app-mus-queue-section">
              <div class="app-mus-queue-head">
                <span class="ds-label">NOW PLAYING</span>
              </div>
              <div class="app-mus-queue-now">
                ${renderCoverArt(current.art, 'sm')}
                <div class="app-mus-queue-meta">
                  <div class="app-mus-track-title is-current">${esc(current.title)}</div>
                  <div class="app-mus-track-artist">${esc(current.artist)} • ${esc(current.album)}</div>
                </div>
                <span class="ds-badge ds-badge-accent">${state.isPlaying ? 'Playing' : 'Paused'}</span>
                <span class="ds-mono ds-muted app-mus-queue-dur">${formatTime(current.duration)}</span>
              </div>
            </div>

            <div class="app-mus-queue-section">
              <div class="app-mus-queue-head">
                <span class="ds-label">UP NEXT (${queuedTracks.length})</span>
                <div class="app-mus-queue-controls">
                  <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-queue-reset>Reset Queue</button>
                  <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm" data-queue-clear ${queuedTracks.length === 0 ? 'disabled' : ''}>Clear</button>
                </div>
              </div>
              ${
                queuedTracks.length
                  ? `<div class="app-mus-queue-list">
                      ${queuedTracks
                        .map(
                          (t, i) => `
                        <div class="app-mus-queue-row" data-play-track="${t.id}" data-from-queue="1" role="button" tabindex="0">
                          <span class="ds-mono ds-muted app-mus-queue-idx">${i + 1}</span>
                          ${renderCoverArt(t.art, 'mini')}
                          <div class="app-mus-queue-meta">
                            <div class="app-mus-track-title">${esc(t.title)}</div>
                            <div class="app-mus-track-artist">${esc(t.artist)}</div>
                          </div>
                          <span class="ds-mono ds-muted app-mus-queue-dur">${formatTime(t.duration)}</span>
                          <button
                            type="button"
                            class="app-mus-icon-btn"
                            data-remove-queue="${i}"
                            title="Remove from queue"
                            aria-label="Remove ${esc(t.title)} from queue"
                          >✕</button>
                        </div>
                      `
                        )
                        .join('')}
                    </div>`
                  : `<div class="app-mus-empty">
                      <p class="ds-muted">Your Up Next queue is empty.</p>
                      <button type="button" class="ds-btn ds-btn-secondary ds-btn-sm" data-queue-reset>Load Current Playlist</button>
                    </div>`
              }
            </div>
          </div>
        `;
        return;
      }

      // Tracks view
      const q = state.filterQuery.trim().toLowerCase();
      const tracks = q
        ? collection.tracks.filter(
            (t) =>
              t.title.toLowerCase().includes(q) ||
              t.artist.toLowerCase().includes(q) ||
              t.album.toLowerCase().includes(q)
          )
        : collection.tracks;

      if (!tracks.length) {
        bodyEl.innerHTML = `
          <div class="app-mus-empty">
            <p class="ds-muted">${
              q
                ? `No tracks match "${esc(state.filterQuery)}".`
                : 'No tracks in this collection yet. Heart any track to add it here.'
            }</p>
          </div>
        `;
        return;
      }

      bodyEl.innerHTML = `
        <div class="app-mus-table-wrap">
          <table class="ds-table app-mus-table">
            <thead>
              <tr>
                <th class="app-mus-col-num">#</th>
                <th>Title</th>
                <th class="app-mus-col-album">Album</th>
                <th class="app-mus-col-like" aria-label="Like"></th>
                <th class="app-mus-col-dur">Time</th>
              </tr>
            </thead>
            <tbody>
              ${tracks
                .map((t, idx) => {
                  const isCurrent = t.id === state.currentTrackId;
                  const isPlayingThis = isCurrent && state.isPlaying;
                  const isLiked = state.likedIds.has(t.id);
                  return `
                    <tr
                      class="app-mus-row ${isCurrent ? 'is-current' : ''}"
                      data-play-track="${t.id}"
                      tabindex="0"
                    >
                      <td class="app-mus-col-num">
                        ${
                          isPlayingThis
                            ? `<span class="app-mus-eq" aria-label="Playing">
                                <span></span><span></span><span></span>
                              </span>`
                            : `<span class="app-mus-num-text ds-mono">${idx + 1}</span>
                               <span class="app-mus-num-play" aria-hidden="true">▶</span>`
                        }
                      </td>
                      <td class="app-mus-col-title">
                        <div class="app-mus-title-cell">
                          ${renderCoverArt(t.art, 'mini')}
                          <div class="app-mus-title-stack">
                            <div class="app-mus-title-line">
                              <span class="app-mus-track-title ${isCurrent ? 'is-current' : ''}">${esc(t.title)}</span>
                              ${t.explicit ? '<span class="ds-badge app-mus-tag">E</span>' : ''}
                              ${t.hires ? '<span class="ds-badge ds-badge-accent app-mus-tag">HI-RES</span>' : ''}
                            </div>
                            <div class="app-mus-track-artist">${esc(t.artist)}</div>
                          </div>
                        </div>
                      </td>
                      <td class="app-mus-col-album">
                        <span class="app-mus-album-text">${esc(t.album)}</span>
                      </td>
                      <td class="app-mus-col-like">
                        <button
                          type="button"
                          class="app-mus-like-btn ${isLiked ? 'is-liked' : ''}"
                          data-toggle-like="${t.id}"
                          aria-label="${isLiked ? 'Unlike' : 'Like'} ${esc(t.title)}"
                          aria-pressed="${isLiked}"
                          title="${isLiked ? 'Remove from Liked Songs' : 'Save to Liked Songs'}"
                        >
                          ${isLiked ? '♥' : '♡'}
                        </button>
                      </td>
                      <td class="app-mus-col-dur ds-mono">${formatTime(t.duration)}</td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    function renderTransport() {
      const transportEl = container.querySelector('[data-mus-transport]');
      if (!transportEl) return;

      const track = getCurrentTrack();
      const isLiked = state.likedIds.has(track.id);
      const effectiveVol = state.muted ? 0 : state.volume;
      const volIcon = effectiveVol === 0 ? '🔇' : effectiveVol < 45 ? '🔉' : '🔊';
      const pct = Math.min(100, (state.elapsed / Math.max(1, track.duration)) * 100);
      const repeatTitle =
        state.repeat === 'off' ? 'Repeat: Off' : state.repeat === 'all' ? 'Repeat: All' : 'Repeat: One';

      transportEl.innerHTML = `
        <div class="app-mus-tp-left">
          ${renderCoverArt(track.art, 'sm')}
          <div class="app-mus-tp-meta">
            <div class="app-mus-tp-title">${esc(track.title)}</div>
            <div class="app-mus-tp-artist">${esc(track.artist)}</div>
          </div>
          <button
            type="button"
            class="app-mus-like-btn ${isLiked ? 'is-liked' : ''}"
            data-toggle-like="${track.id}"
            aria-label="${isLiked ? 'Unlike' : 'Like'} current track"
            aria-pressed="${isLiked}"
          >
            ${isLiked ? '♥' : '♡'}
          </button>
        </div>

        <div class="app-mus-tp-center">
          <div class="app-mus-tp-controls">
            <button
              type="button"
              class="app-mus-ctrl-btn ${state.shuffle ? 'is-active' : ''}"
              data-tp-shuffle
              title="Shuffle"
              aria-label="Shuffle"
              aria-pressed="${state.shuffle}"
            >⇄</button>
            <button
              type="button"
              class="app-mus-ctrl-btn"
              data-tp-prev
              title="Previous track"
              aria-label="Previous track"
            >⏮</button>
            <button
              type="button"
              class="ds-btn ds-btn-primary app-mus-play-main"
              data-tp-play
              title="${state.isPlaying ? 'Pause' : 'Play'}"
              aria-label="${state.isPlaying ? 'Pause' : 'Play'}"
            >${state.isPlaying ? '❚❚' : '▶'}</button>
            <button
              type="button"
              class="app-mus-ctrl-btn"
              data-tp-next
              title="Next track"
              aria-label="Next track"
            >⏭</button>
            <button
              type="button"
              class="app-mus-ctrl-btn ${state.repeat !== 'off' ? 'is-active' : ''}"
              data-tp-repeat
              title="${repeatTitle}"
              aria-label="${repeatTitle}"
            >
              <span>↻</span>
              ${state.repeat === 'one' ? '<span class="app-mus-repeat-one">1</span>' : ''}
            </button>
          </div>

          <div class="app-mus-scrubber-row">
            <span class="ds-mono app-mus-time" data-time-elapsed>${formatTime(state.elapsed)}</span>
            <div class="app-mus-scrubber-track">
              <div class="app-mus-scrubber-fill" data-progress-fill style="width:${pct.toFixed(2)}%;"></div>
              <input
                type="range"
                class="ds-slider app-mus-scrubber"
                min="0"
                max="${track.duration}"
                value="${state.elapsed}"
                data-scrubber
                aria-label="Seek track position"
              />
            </div>
            <span class="ds-mono app-mus-time" data-time-remaining>-${formatTime(Math.max(0, track.duration - state.elapsed))}</span>
          </div>
        </div>

        <div class="app-mus-tp-right">
          <button
            type="button"
            class="app-mus-ctrl-btn ${state.viewMode === 'lyrics' ? 'is-active' : ''}"
            data-quick-view="lyrics"
            title="Lyrics"
            aria-label="Toggle Lyrics view"
            aria-pressed="${state.viewMode === 'lyrics'}"
          >❝</button>
          <button
            type="button"
            class="app-mus-ctrl-btn ${state.viewMode === 'queue' ? 'is-active' : ''}"
            data-quick-view="queue"
            title="Up Next Queue"
            aria-label="Toggle Up Next Queue"
            aria-pressed="${state.viewMode === 'queue'}"
          >☰</button>
          <div class="app-mus-vol-group">
            <button
              type="button"
              class="app-mus-ctrl-btn"
              data-tp-mute
              title="${state.muted ? 'Unmute' : 'Mute'}"
              aria-label="${state.muted ? 'Unmute' : 'Mute'}"
            >${volIcon}</button>
            <input
              type="range"
              class="ds-slider app-mus-vol-slider"
              min="0"
              max="100"
              value="${effectiveVol}"
              data-volume-slider
              aria-label="Volume"
            />
          </div>
        </div>
      `;
    }

    function renderAll() {
      const collection = getCollection(state.activeCollectionId);
      renderSidebar();
      renderHero(collection);
      renderViewTabs();
      renderStageContent(collection);
      renderTransport();
    }

    container.innerHTML = `
      <style>
        .app-mus-stage {
          flex: 1;
          display: flex;
          flex-direction: column;
          width: 100%;
          min-width: 0;
          padding: var(--ds-stage-pad-y) var(--ds-stage-pad-x);
        }

        .app-mus-window {
          position: relative;
          display: flex;
          flex-direction: column;
          flex: 1;
          width: 100%;
          min-width: 0;
          min-height: 620px;
          background: var(--ds-surface);
          color: var(--ds-text);
          font-family: var(--ds-font-sans);
          overflow: hidden;
        }

        /* Top Window Chrome */
        .app-mus-titlebar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          padding: var(--ds-space-2) var(--ds-panel-pad);
          background: var(--ds-bg-subtle);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          min-width: 0;
        }

        .app-mus-titlebar-left {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          min-width: 0;
        }

        .app-mus-dots {
          display: inline-flex;
          gap: 7px;
          flex-shrink: 0;
        }

        .app-mus-dot {
          width: 11px;
          height: 11px;
          border-radius: var(--ds-radius-pill);
          display: inline-block;
        }

        .app-mus-app-title {
          font-size: var(--ds-text-sm);
          font-weight: 700;
          color: var(--ds-text);
          letter-spacing: var(--ds-label-tracking, 0.01em);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-mus-titlebar-right {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-shrink: 0;
        }

        /* Main 2-column Body */
        .app-mus-shell {
          display: grid;
          grid-template-columns: 224px minmax(0, 1fr);
          flex: 1;
          min-height: 0;
          min-width: 0;
        }

        .app-mus-sidebar {
          padding: var(--ds-panel-pad) var(--ds-space-3);
          gap: var(--ds-space-4);
          overflow-y: auto;
          min-width: 0;
        }

        .app-mus-side-section {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-1);
          min-width: 0;
        }

        .app-mus-sidebar nav {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }

        .app-mus-side-heading {
          padding: var(--ds-space-1) var(--ds-space-2);
          font-size: var(--ds-text-2xs);
        }

        .app-mus-nav-item {
          justify-content: flex-start;
          padding: var(--ds-space-2) var(--ds-space-3);
          font-size: var(--ds-text-sm);
          min-width: 0;
        }

        .app-mus-nav-icon {
          width: 18px;
          text-align: center;
          font-size: var(--ds-text-sm);
          flex-shrink: 0;
        }

        .app-mus-nav-label {
          flex: 1;
          min-width: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-mus-count-badge {
          padding: 1px 7px;
          font-size: var(--ds-text-2xs);
          font-variant-numeric: tabular-nums;
          flex-shrink: 0;
        }

        .app-mus-live-dot {
          width: 7px;
          height: 7px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-accent);
          box-shadow: 0 0 0 3px var(--ds-accent-soft);
          flex-shrink: 0;
        }

        .app-mus-playlist-item {
          padding: calc(6px * var(--ds-density, 1)) var(--ds-space-2);
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-mus-playlist-meta {
          display: flex;
          flex-direction: column;
          min-width: 0;
          flex: 1;
        }

        .app-mus-playlist-name {
          font-size: var(--ds-text-sm);
          font-weight: 600;
          color: inherit;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-mus-playlist-sub {
          font-size: var(--ds-text-2xs);
          color: var(--ds-text-muted);
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* Geometric Cover Art */
        .app-mus-art {
          position: relative;
          overflow: hidden;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: var(--ds-border-width, 1px) solid color-mix(in srgb, var(--ds-border) 75%, transparent);
          background: var(--ds-accent-gradient, var(--ds-accent));
        }

        .app-mus-art-motif-focus {
          background:
            radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--ds-accent-secondary) 75%, transparent), transparent 60%),
            var(--ds-accent-gradient, var(--ds-accent));
        }

        .app-mus-art-motif-synth {
          background:
            linear-gradient(150deg, var(--ds-accent) 0%, color-mix(in srgb, var(--ds-accent-secondary) 85%, var(--ds-surface-inset)) 100%);
        }

        .app-mus-art-motif-tokyo {
          background:
            linear-gradient(180deg, var(--ds-accent-secondary) 0%, var(--ds-accent) 68%, color-mix(in srgb, var(--ds-accent) 65%, var(--ds-surface-inset)) 100%);
        }

        .app-mus-art-motif-studio {
          background:
            linear-gradient(135deg, color-mix(in srgb, var(--ds-accent) 85%, var(--ds-surface-inset)) 0%, var(--ds-accent-secondary) 100%);
        }

        .app-mus-art-motif-liked {
          background: var(--ds-accent-gradient, var(--ds-accent));
        }

        .app-mus-art-motif-radio {
          background:
            radial-gradient(circle at center, var(--ds-accent) 0%, var(--ds-accent-secondary) 100%);
        }

        .app-mus-art-motif-browse {
          background:
            linear-gradient(125deg, var(--ds-accent) 0%, color-mix(in srgb, var(--ds-surface-inset) 35%, var(--ds-accent-secondary)) 100%);
        }

        .app-mus-art-svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        .app-mus-art-mini {
          width: 34px;
          height: 34px;
          border-radius: var(--ds-radius-sm);
        }

        .app-mus-art-sm {
          width: 44px;
          height: 44px;
          border-radius: var(--ds-radius-sm);
          box-shadow: var(--ds-shadow-sm);
        }

        .app-mus-art-hero {
          width: clamp(112px, 14cqi, 152px);
          height: clamp(112px, 14cqi, 152px);
          border-radius: var(--ds-radius-md);
          box-shadow: var(--ds-shadow-md);
        }

        /* Center Stage */
        .app-mus-main {
          display: flex;
          flex-direction: column;
          min-width: 0;
          min-height: 0;
          background: var(--ds-bg);
        }

        .app-mus-hero {
          display: flex;
          align-items: flex-end;
          gap: var(--ds-grid-gap);
          padding: var(--ds-card-pad) var(--ds-stage-pad-x);
          background: linear-gradient(
            180deg,
            color-mix(in srgb, var(--ds-accent) 13%, var(--ds-bg-subtle)) 0%,
            var(--ds-bg) 100%
          );
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          min-width: 0;
        }

        .app-mus-hero-art-wrap {
          flex-shrink: 0;
        }

        .app-mus-hero-body {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          min-width: 0;
          flex: 1;
        }

        .app-mus-hero-badges {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }

        .app-mus-hero-stats {
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
        }

        .app-mus-hero-title {
          font-size: clamp(1.35rem, 3.1cqi, 2.2rem);
          line-height: 1.08;
        }

        .app-mus-hero-sub {
          margin: 0;
          font-size: var(--ds-text-sm);
          color: var(--ds-text-secondary);
          max-width: 62ch;
        }

        .app-mus-hero-actions {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
          margin-top: var(--ds-space-1);
        }

        .app-mus-hero-actions .is-toggled {
          border-color: var(--ds-accent);
          color: var(--ds-accent);
          background: var(--ds-accent-soft);
        }

        /* View Toolbar */
        .app-mus-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-3);
          flex-wrap: wrap;
          padding: var(--ds-space-3) var(--ds-stage-pad-x);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          background: var(--ds-bg);
          min-width: 0;
        }

        .app-mus-filter-wrap {
          width: 240px;
          max-width: 100%;
          min-width: 0;
        }

        .app-mus-filter-input {
          width: 100%;
          min-height: calc(34px * var(--ds-density, 1));
          padding: var(--ds-space-1) var(--ds-space-3);
          font-size: var(--ds-text-sm);
        }

        .app-mus-stage-body {
          flex: 1;
          min-width: 0;
          padding: var(--ds-space-3) var(--ds-stage-pad-x) var(--ds-space-5);
          overflow-y: auto;
        }

        /* Tracklist Table */
        .app-mus-table-wrap {
          width: 100%;
          max-width: 100%;
          overflow-x: auto;
        }

        .app-mus-table {
          width: 100%;
          border-collapse: collapse;
          table-layout: fixed;
        }

        .app-mus-table th {
          font-size: var(--ds-text-2xs);
          text-transform: var(--ds-label-transform, uppercase);
          letter-spacing: var(--ds-label-tracking, 0.05em);
          color: var(--ds-text-muted);
          font-weight: 600;
          padding: var(--ds-space-2) var(--ds-space-2);
          border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
          text-align: left;
          white-space: nowrap;
        }

        .app-mus-row {
          cursor: pointer;
          transition: background 120ms ease;
        }

        .app-mus-row td {
          padding: var(--ds-space-2) var(--ds-space-2);
          border-bottom: var(--ds-border-width, 1px) solid color-mix(in srgb, var(--ds-border) 65%, transparent);
          vertical-align: middle;
        }

        .app-mus-row:hover {
          background: var(--ds-surface-hover);
        }

        .app-mus-row.is-current {
          background: var(--ds-accent-soft);
        }

        .app-mus-col-num {
          width: 40px;
          text-align: center;
          color: var(--ds-text-muted);
          font-variant-numeric: tabular-nums;
          font-size: var(--ds-text-xs);
        }

        .app-mus-num-text {
          font-variant-numeric: tabular-nums;
        }

        .app-mus-num-play {
          display: none;
          color: var(--ds-accent);
          font-size: var(--ds-text-xs);
        }

        .app-mus-row:hover .app-mus-num-text {
          display: none;
        }

        .app-mus-row:hover .app-mus-num-play {
          display: inline;
        }

        /* Animated Equalizer Bars */
        .app-mus-eq {
          display: inline-flex;
          align-items: flex-end;
          justify-content: center;
          gap: 2px;
          height: 14px;
          width: 16px;
        }

        .app-mus-eq span {
          width: 3px;
          border-radius: 2px;
          background: var(--ds-accent);
          animation: app-mus-eq-bounce 0.85s ease-in-out infinite alternate;
        }

        .app-mus-eq span:nth-child(1) { height: 6px; animation-delay: 0ms; }
        .app-mus-eq span:nth-child(2) { height: 13px; animation-delay: 180ms; }
        .app-mus-eq span:nth-child(3) { height: 9px; animation-delay: 340ms; }

        @keyframes app-mus-eq-bounce {
          0% { transform: scaleY(0.32); }
          100% { transform: scaleY(1); }
        }

        .app-mus-col-title {
          overflow: hidden;
        }

        .app-mus-title-cell {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          min-width: 0;
        }

        .app-mus-title-stack {
          min-width: 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .app-mus-title-line {
          display: flex;
          align-items: center;
          gap: var(--ds-space-1);
          min-width: 0;
        }

        .app-mus-track-title {
          font-weight: 600;
          font-size: var(--ds-text-sm);
          color: var(--ds-text);
          min-width: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-mus-track-title.is-current {
          color: var(--ds-accent);
        }

        .app-mus-track-artist {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          min-width: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-mus-tag {
          padding: 1px 5px;
          font-size: var(--ds-text-2xs);
          line-height: 1.2;
          flex-shrink: 0;
        }

        .app-mus-col-album {
          width: 27%;
          overflow: hidden;
        }

        .app-mus-album-text {
          display: block;
          font-size: var(--ds-text-sm);
          color: var(--ds-text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-mus-col-like {
          width: 44px;
          text-align: center;
        }

        .app-mus-like-btn {
          appearance: none;
          border: none;
          background: transparent;
          color: var(--ds-text-muted);
          cursor: pointer;
          width: 32px;
          height: 32px;
          border-radius: var(--ds-radius-pill);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: var(--ds-text-base);
          flex-shrink: 0;
          transition: color 130ms ease, background 130ms ease, transform 120ms ease;
        }

        .app-mus-like-btn:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
          transform: scale(1.08);
        }

        .app-mus-like-btn.is-liked {
          color: var(--ds-accent);
        }

        .app-mus-col-dur {
          width: 60px;
          text-align: right;
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }

        /* Synced Lyrics View */
        .app-mus-lyrics-panel {
          max-width: 680px;
          margin-inline: auto;
          padding: var(--ds-space-2) 0;
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-5);
          min-width: 0;
        }

        .app-mus-lyrics-head {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          padding: var(--ds-panel-pad);
          border-radius: var(--ds-radius-md);
          background: var(--ds-surface);
          border: var(--ds-border-width, 1px) solid var(--ds-border);
          min-width: 0;
        }

        .app-mus-lyrics-meta {
          min-width: 0;
          flex: 1;
        }

        .app-mus-lyrics-kicker {
          font-size: var(--ds-text-2xs);
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--ds-accent);
        }

        .app-mus-lyrics-track {
          font-size: var(--ds-text-base);
          font-weight: 700;
          color: var(--ds-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-mus-lyrics-track span {
          font-weight: 500;
          color: var(--ds-text-secondary);
        }

        .app-mus-lyrics-lines {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-mus-lyric-line {
          appearance: none;
          border: none;
          background: transparent;
          text-align: left;
          padding: var(--ds-space-2) var(--ds-space-3);
          border-radius: var(--ds-radius-md);
          font-family: var(--ds-font-display);
          font-size: clamp(1.08rem, 2.2cqi, 1.5rem);
          font-weight: var(--ds-heading-weight, 700);
          letter-spacing: var(--ds-heading-tracking, -0.02em);
          line-height: 1.3;
          color: color-mix(in srgb, var(--ds-text-muted) 62%, transparent);
          cursor: pointer;
          transition: color 180ms ease, transform 180ms ease, background 160ms ease;
        }

        .app-mus-lyric-line:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text-secondary);
        }

        .app-mus-lyric-line.is-past {
          color: var(--ds-text-muted);
        }

        .app-mus-lyric-line.is-active {
          color: var(--ds-accent);
          background: var(--ds-accent-soft);
          transform: translateX(4px);
        }

        /* Queue View */
        .app-mus-queue-panel {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-5);
          padding-top: var(--ds-space-1);
          min-width: 0;
        }

        .app-mus-queue-section {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-mus-queue-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--ds-space-2);
          flex-wrap: wrap;
        }

        .app-mus-queue-controls {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
        }

        .app-mus-queue-now {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          padding: var(--ds-panel-pad);
          border-radius: var(--ds-radius-md);
          background: var(--ds-accent-soft);
          border: var(--ds-border-width, 1px) solid color-mix(in srgb, var(--ds-accent) 30%, var(--ds-border));
          min-width: 0;
        }

        .app-mus-queue-list {
          display: flex;
          flex-direction: column;
          gap: var(--ds-space-1);
          min-width: 0;
        }

        .app-mus-queue-row {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          padding: var(--ds-space-2) var(--ds-space-3);
          border-radius: var(--ds-radius-md);
          cursor: pointer;
          min-width: 0;
          transition: background 120ms ease;
        }

        .app-mus-queue-row:hover {
          background: var(--ds-surface-hover);
        }

        .app-mus-queue-idx {
          width: 22px;
          text-align: center;
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          flex-shrink: 0;
        }

        .app-mus-queue-meta {
          flex: 1;
          min-width: 0;
        }

        .app-mus-queue-dur {
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          flex-shrink: 0;
        }

        .app-mus-icon-btn {
          appearance: none;
          border: none;
          background: transparent;
          color: var(--ds-text-muted);
          width: 28px;
          height: 28px;
          border-radius: var(--ds-radius-sm);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: var(--ds-text-xs);
          flex-shrink: 0;
        }

        .app-mus-icon-btn:hover {
          background: var(--ds-surface-inset);
          color: var(--ds-text);
        }

        .app-mus-empty {
          padding: var(--ds-space-8) var(--ds-space-4);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--ds-space-3);
        }

        /* Bottom Persistent Now-Playing Transport Bar */
        .app-mus-transport {
          display: grid;
          grid-template-columns: minmax(170px, 1fr) minmax(260px, 1.5fr) minmax(160px, 1fr);
          align-items: center;
          gap: var(--ds-grid-gap);
          padding: var(--ds-space-3) var(--ds-panel-pad);
          background: var(--ds-surface-elevated, var(--ds-surface));
          border-top: var(--ds-border-width, 1px) solid var(--ds-border);
          min-width: 0;
        }

        .app-mus-tp-left {
          display: flex;
          align-items: center;
          gap: var(--ds-space-3);
          min-width: 0;
        }

        .app-mus-tp-meta {
          min-width: 0;
          flex: 1;
        }

        .app-mus-tp-title {
          font-weight: 700;
          font-size: var(--ds-text-sm);
          color: var(--ds-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-mus-tp-artist {
          font-size: var(--ds-text-xs);
          color: var(--ds-text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .app-mus-tp-center {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--ds-space-1);
          min-width: 0;
        }

        .app-mus-tp-controls {
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
        }

        .app-mus-ctrl-btn {
          position: relative;
          appearance: none;
          border: none;
          background: transparent;
          color: var(--ds-text-secondary);
          width: 34px;
          height: 34px;
          border-radius: var(--ds-radius-pill);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: var(--ds-text-base);
          flex-shrink: 0;
          transition: background 120ms ease, color 120ms ease;
        }

        .app-mus-ctrl-btn:hover {
          background: var(--ds-surface-hover);
          color: var(--ds-text);
        }

        .app-mus-ctrl-btn.is-active {
          color: var(--ds-accent);
          background: var(--ds-accent-soft);
        }

        .app-mus-repeat-one {
          position: absolute;
          right: 0;
          top: 0;
          font-size: var(--ds-text-2xs);
          line-height: 1;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
          min-width: 14px;
          height: 14px;
          padding: 0 3px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-accent);
          color: var(--ds-text-on-accent);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .app-mus-play-main {
          min-height: 38px;
          width: 38px;
          height: 38px;
          padding: 0;
          border-radius: var(--ds-radius-pill);
          font-size: var(--ds-text-base);
          flex-shrink: 0;
        }

        .app-mus-scrubber-row {
          width: 100%;
          display: flex;
          align-items: center;
          gap: var(--ds-space-2);
          min-width: 0;
        }

        .app-mus-time {
          font-size: var(--ds-text-xs);
          font-variant-numeric: tabular-nums;
          color: var(--ds-text-muted);
          min-width: 40px;
          text-align: center;
          flex-shrink: 0;
        }

        .app-mus-scrubber-track {
          position: relative;
          flex: 1;
          min-width: 0;
          height: 18px;
          display: flex;
          align-items: center;
        }

        .app-mus-scrubber-track::before {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          height: 4px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-surface-inset);
          pointer-events: none;
        }

        .app-mus-scrubber-fill {
          position: absolute;
          left: 0;
          height: 4px;
          border-radius: var(--ds-radius-pill);
          background: var(--ds-accent);
          pointer-events: none;
        }

        .app-mus-scrubber {
          position: relative;
          z-index: 1;
          width: 100%;
          margin: 0;
          height: 18px;
          background: transparent;
        }

        .app-mus-tp-right {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: var(--ds-space-1);
          min-width: 0;
        }

        .app-mus-vol-group {
          display: flex;
          align-items: center;
          gap: var(--ds-space-1);
          width: 118px;
          flex-shrink: 0;
        }

        .app-mus-vol-slider {
          width: 78px;
          margin: 0;
        }

        /* Toast */
        .app-mus-toast {
          position: absolute;
          right: var(--ds-panel-pad);
          bottom: 92px;
          padding: var(--ds-space-2) var(--ds-space-4);
          border-radius: var(--ds-radius-pill);
          background: var(--ds-text);
          color: var(--ds-text-inverse);
          font-size: var(--ds-text-xs);
          font-weight: 600;
          box-shadow: var(--ds-shadow-md);
          opacity: 0;
          transform: translateY(6px);
          pointer-events: none;
          transition: opacity 150ms ease, transform 150ms ease;
          z-index: 20;
        }

        .app-mus-toast.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Narrow Desktop */
        @container ds-stage (max-width: 1020px) {
          .app-mus-shell {
            grid-template-columns: 192px minmax(0, 1fr);
          }
          .app-mus-sidebar {
            padding: var(--ds-space-3) var(--ds-space-2);
          }
          .app-mus-col-album {
            width: 24%;
          }
          .app-mus-transport {
            grid-template-columns: minmax(145px, 1fr) minmax(220px, 1.45fr) minmax(140px, 0.9fr);
            gap: var(--ds-space-3);
          }
          .app-mus-vol-group {
            width: 102px;
          }
          .app-mus-vol-slider {
            width: 64px;
          }
        }

        /* Tablet */
        @container ds-stage (max-width: 840px) {
          .app-mus-shell {
            grid-template-columns: 1fr;
          }
          .app-mus-sidebar {
            border-right: none;
            border-bottom: var(--ds-border-width, 1px) solid var(--ds-border);
            padding: var(--ds-space-2) var(--ds-panel-pad);
            gap: var(--ds-space-2);
            overflow-x: auto;
            overflow-y: visible;
          }
          .app-mus-side-section {
            flex-direction: row;
            align-items: center;
            gap: var(--ds-space-2);
          }
          .app-mus-side-heading {
            padding: 0;
            flex-shrink: 0;
          }
          .app-mus-sidebar nav {
            flex-direction: row;
            align-items: center;
            gap: var(--ds-space-1);
            overflow-x: auto;
            scrollbar-width: none;
            flex: 1;
            min-width: 0;
          }
          .app-mus-sidebar nav::-webkit-scrollbar {
            display: none;
          }
          .app-mus-nav-item,
          .app-mus-playlist-item {
            width: auto;
            flex: 0 0 auto;
            white-space: nowrap;
            border-radius: var(--ds-radius-pill);
            padding: var(--ds-space-1) var(--ds-space-3);
          }
          .app-mus-playlist-item .app-mus-art-mini {
            width: 22px;
            height: 22px;
            border-radius: var(--ds-radius-pill);
          }
          .app-mus-playlist-sub {
            display: none;
          }
          .app-mus-hero {
            align-items: center;
          }
          .app-mus-col-album {
            display: none;
          }
          .app-mus-filter-wrap {
            width: 200px;
          }
          .app-mus-transport {
            grid-template-columns: minmax(0, 1fr) auto;
            gap: var(--ds-space-3);
          }
          .app-mus-tp-left {
            grid-column: 1;
            grid-row: 1;
          }
          .app-mus-tp-right {
            grid-column: 2;
            grid-row: 1;
            justify-content: flex-end;
          }
          .app-mus-tp-center {
            grid-column: 1 / -1;
            grid-row: 2;
            width: 100%;
          }
          .app-mus-toast {
            bottom: 136px;
          }
        }

        /* Mobile */
        @container ds-stage (max-width: 560px) {
          .app-mus-stage {
            padding: var(--ds-space-2);
          }
          .app-mus-window {
            min-height: 0;
            height: auto;
          }
          .app-mus-titlebar {
            padding: var(--ds-space-2) var(--ds-space-3);
          }
          .app-mus-side-heading {
            display: none;
          }
          .app-mus-sidebar {
            padding: var(--ds-space-2) var(--ds-space-3);
          }
          .app-mus-hero {
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: var(--ds-space-4) var(--ds-space-3);
            gap: var(--ds-space-3);
          }
          .app-mus-art-hero {
            width: 120px;
            height: 120px;
          }
          .app-mus-hero-body {
            align-items: center;
            width: 100%;
          }
          .app-mus-hero-badges,
          .app-mus-hero-actions {
            justify-content: center;
          }
          .app-mus-toolbar {
            flex-direction: column;
            align-items: stretch;
            padding: var(--ds-space-2) var(--ds-space-3);
            gap: var(--ds-space-2);
          }
          .app-mus-toolbar .ds-segmented {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .app-mus-filter-wrap {
            width: 100%;
          }
          .app-mus-stage-body {
            overflow-y: visible;
            padding: var(--ds-space-2) var(--ds-space-3) var(--ds-space-4);
          }
          .app-mus-table th,
          .app-mus-row td {
            padding: var(--ds-space-2) var(--ds-space-1);
          }
          .app-mus-col-num {
            width: 28px;
          }
          .app-mus-col-like {
            width: 40px;
          }
          .app-mus-col-dur {
            width: 46px;
          }
          .app-mus-title-cell {
            gap: var(--ds-space-2);
          }
          .app-mus-title-cell .app-mus-art-mini {
            width: 30px;
            height: 30px;
          }
          .app-mus-like-btn {
            width: 36px;
            height: 36px;
          }
          .app-mus-queue-now {
            flex-wrap: wrap;
            gap: var(--ds-space-2);
            padding: var(--ds-space-3);
          }
          .app-mus-queue-row {
            gap: var(--ds-space-2);
            padding: var(--ds-space-2);
          }
          .app-mus-transport {
            grid-template-columns: 1fr;
            gap: var(--ds-space-2);
            padding: var(--ds-space-3);
          }
          .app-mus-tp-left {
            grid-column: 1;
            grid-row: 1;
            width: 100%;
          }
          .app-mus-tp-center {
            grid-column: 1;
            grid-row: 2;
            width: 100%;
            gap: var(--ds-space-2);
          }
          .app-mus-tp-right {
            display: none;
          }
          .app-mus-tp-controls {
            gap: var(--ds-space-2);
          }
          .app-mus-ctrl-btn {
            width: 38px;
            height: 38px;
          }
          .app-mus-play-main {
            width: 42px;
            height: 42px;
            min-height: 42px;
          }
          .app-mus-toast {
            bottom: 148px;
            right: var(--ds-space-3);
          }
        }

        /* ---- Soft surface refinements ---- */
        .app-mus-tag,
        .app-mus-hero-badges .ds-badge,
        .app-mus-count-badge,
        .app-mus .ds-badge,
        .app-mus-stage .ds-badge {
          border-color: transparent !important;
          box-shadow: none !important;
          background: color-mix(in srgb, var(--ds-accent) 14%, transparent);
        }
        .app-mus-tag:not(.ds-badge-accent) {
          background: color-mix(in srgb, var(--ds-text) 10%, transparent);
          color: var(--ds-text-secondary);
        }
        .app-mus-count-badge { box-shadow: none !important; }
        .app-mus-playlist-item.is-active,
        .app-mus-nav-item.is-active {
          border-color: transparent !important;
          box-shadow: none !important;
          background: color-mix(in srgb, var(--ds-accent) 14%, transparent) !important;
          color: var(--ds-text) !important;
        }
        .app-mus-hero-actions .is-toggled {
          border-color: transparent !important;
          box-shadow: none !important;
          background: color-mix(in srgb, var(--ds-accent) 16%, transparent);
          color: var(--ds-accent);
        }
        .app-mus-titlebar,
        .app-mus-toolbar { border-bottom-color: var(--ds-divider-soft); }
        .app-mus-hero { border-bottom-color: var(--ds-hairline); }
        .app-mus-table th { border-bottom-color: var(--ds-hairline) !important; }
        .app-mus-row td { border-bottom-color: var(--ds-divider-soft); }
        .app-mus-transport {
          border-top: var(--ds-border-width, 1px) solid var(--ds-divider-soft);
          box-shadow: 0 -6px 18px -10px color-mix(in srgb, #000 28%, transparent);
          position: relative;
          z-index: 1;
        }
      </style>

      <div class="app-mus-stage">
        <div class="ds-window app-mus-window">
          <div class="app-mus-titlebar">
            <div class="app-mus-titlebar-left">
              <div class="app-mus-dots" aria-hidden="true">
                <span class="app-mus-dot" style="background: var(--ds-danger);"></span>
                <span class="app-mus-dot" style="background: var(--ds-warning);"></span>
                <span class="app-mus-dot" style="background: var(--ds-success);"></span>
              </div>
              <span class="app-mus-app-title">Studio Music</span>
            </div>
            <div class="app-mus-titlebar-right">
              <span class="ds-badge ds-badge-accent">Lossless Audio</span>
            </div>
          </div>

          <div class="app-mus-shell">
            <aside class="ds-sidebar app-mus-sidebar" aria-label="Music library">
              <div class="app-mus-side-section">
                <span class="ds-label app-mus-side-heading">LIBRARY</span>
                <nav data-mus-nav aria-label="Library sections"></nav>
              </div>
              <div class="app-mus-side-section">
                <span class="ds-label app-mus-side-heading">PLAYLISTS</span>
                <nav data-mus-playlists aria-label="Playlists"></nav>
              </div>
            </aside>

            <main class="app-mus-main">
              <section class="app-mus-hero" data-mus-hero></section>

              <div class="app-mus-toolbar">
                <div class="ds-segmented" data-mus-view-tabs role="tablist" aria-label="Player view mode"></div>
                <div class="app-mus-filter-wrap">
                  <input
                    type="search"
                    class="ds-input app-mus-filter-input"
                    data-track-filter
                    placeholder="Filter tracks, artists..."
                    aria-label="Filter tracks"
                  />
                </div>
              </div>

              <div class="app-mus-stage-body" data-mus-stage-body></div>
            </main>
          </div>

          <footer class="app-mus-transport" data-mus-transport aria-label="Now playing controls"></footer>
          <div class="app-mus-toast" data-mus-toast role="status" aria-live="polite"></div>
        </div>
      </div>
    `;

    // Filter input events (stopPropagation prevents studio global shortcuts)
    const filterInput = container.querySelector('[data-track-filter]');
    if (filterInput) {
      filterInput.addEventListener('keydown', (e) => e.stopPropagation(), { signal });
      filterInput.addEventListener(
        'input',
        (e) => {
          state.filterQuery = e.target.value;
          if (state.viewMode !== 'tracks') {
            state.viewMode = 'tracks';
            renderViewTabs();
          }
          renderStageContent(getCollection(state.activeCollectionId));
        },
        { signal }
      );
    }

    // Delegated click handler
    container.addEventListener(
      'click',
      (e) => {
        const colBtn = e.target.closest('[data-select-collection]');
        if (colBtn) {
          state.activeCollectionId = colBtn.dataset.selectCollection;
          state.filterQuery = '';
          if (filterInput) filterInput.value = '';
          renderAll();
          return;
        }

        const likeBtn = e.target.closest('[data-toggle-like]');
        if (likeBtn) {
          e.stopPropagation();
          toggleLike(likeBtn.dataset.toggleLike);
          return;
        }

        const removeQ = e.target.closest('[data-remove-queue]');
        if (removeQ) {
          e.stopPropagation();
          const idx = Number(removeQ.dataset.removeQueue);
          if (!Number.isNaN(idx)) {
            state.queueIds.splice(idx, 1);
            renderViewTabs();
            renderStageContent(getCollection(state.activeCollectionId));
            showToast('Removed from queue');
          }
          return;
        }

        if (e.target.closest('[data-queue-clear]')) {
          state.queueIds = [];
          renderViewTabs();
          renderStageContent(getCollection(state.activeCollectionId));
          showToast('Up Next queue cleared');
          return;
        }

        if (e.target.closest('[data-queue-reset]')) {
          const col = getCollection(state.activeCollectionId);
          state.queueIds = col.tracks.map((t) => t.id).filter((id) => id !== state.currentTrackId);
          renderViewTabs();
          renderStageContent(getCollection(state.activeCollectionId));
          showToast('Queue restored from playlist');
          return;
        }

        const playRow = e.target.closest('[data-play-track]');
        if (playRow) {
          const tid = playRow.dataset.playTrack;
          const fromQueue = playRow.dataset.fromQueue === '1';
          if (tid === state.currentTrackId && !fromQueue) {
            state.isPlaying = !state.isPlaying;
            renderAll();
          } else {
            playTrack(tid, !fromQueue);
          }
          return;
        }

        if (e.target.closest('[data-hero-play]')) {
          const col = getCollection(state.activeCollectionId);
          const inCol = col.tracks.some((t) => t.id === state.currentTrackId);
          if (inCol) {
            state.isPlaying = !state.isPlaying;
            renderAll();
          } else if (col.tracks.length) {
            playTrack(col.tracks[0].id, true);
          }
          return;
        }

        if (e.target.closest('[data-hero-shuffle]')) {
          state.shuffle = !state.shuffle;
          const col = getCollection(state.activeCollectionId);
          if (state.shuffle && col.tracks.length) {
            const shuffled = shuffleArray(col.tracks.map((t) => t.id));
            playTrack(shuffled[0], true);
            showToast('Shuffle playback enabled');
          } else {
            renderAll();
            showToast('Shuffle playback off');
          }
          return;
        }

        const viewBtn = e.target.closest('[data-view-mode]');
        if (viewBtn) {
          state.viewMode = viewBtn.dataset.viewMode;
          renderViewTabs();
          renderStageContent(getCollection(state.activeCollectionId));
          renderTransport();
          return;
        }

        const quickViewBtn = e.target.closest('[data-quick-view]');
        if (quickViewBtn) {
          const target = quickViewBtn.dataset.quickView;
          state.viewMode = state.viewMode === target ? 'tracks' : target;
          renderViewTabs();
          renderStageContent(getCollection(state.activeCollectionId));
          renderTransport();
          return;
        }

        const lyricBtn = e.target.closest('[data-lyric-line]');
        if (lyricBtn) {
          const idx = Number(lyricBtn.dataset.lyricLine);
          const track = getCurrentTrack();
          if (!Number.isNaN(idx) && track.lyrics.length) {
            state.elapsed = Math.floor((idx / track.lyrics.length) * track.duration);
            state.isPlaying = true;
            updateLivePlaybackDOM();
            renderTransport();
          }
          return;
        }

        if (e.target.closest('[data-tp-play]')) {
          state.isPlaying = !state.isPlaying;
          renderAll();
          return;
        }

        if (e.target.closest('[data-tp-next]')) {
          playNext(false);
          return;
        }

        if (e.target.closest('[data-tp-prev]')) {
          playPrev();
          return;
        }

        if (e.target.closest('[data-tp-shuffle]')) {
          state.shuffle = !state.shuffle;
          if (state.shuffle) {
            state.queueIds = shuffleArray(state.queueIds);
          }
          renderAll();
          showToast(state.shuffle ? 'Shuffle on' : 'Shuffle off');
          return;
        }

        if (e.target.closest('[data-tp-repeat]')) {
          const order = ['off', 'all', 'one'];
          state.repeat = order[(order.indexOf(state.repeat) + 1) % order.length];
          renderTransport();
          showToast(
            state.repeat === 'off' ? 'Repeat off' : state.repeat === 'all' ? 'Repeat all' : 'Repeat current track'
          );
          return;
        }

        if (e.target.closest('[data-tp-mute]')) {
          if (state.muted || state.volume === 0) {
            state.muted = false;
            state.volume = state.prevVolume > 0 ? state.prevVolume : 70;
          } else {
            state.prevVolume = state.volume;
            state.muted = true;
          }
          renderTransport();
        }
      },
      { signal }
    );

    // Keyboard activation on focusable track/queue rows
    container.addEventListener(
      'keydown',
      (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const row = e.target.closest('[data-play-track]');
        if (!row) return;
        e.preventDefault();
        playTrack(row.dataset.playTrack, row.dataset.fromQueue !== '1');
      },
      { signal }
    );

    // Scrubber & Volume range inputs
    container.addEventListener(
      'input',
      (e) => {
        const scrubber = e.target.closest('[data-scrubber]');
        if (scrubber) {
          state.elapsed = Number(scrubber.value) || 0;
          updateLivePlaybackDOM();
          return;
        }

        const volSlider = e.target.closest('[data-volume-slider]');
        if (volSlider) {
          const v = Number(volSlider.value) || 0;
          state.volume = v;
          state.muted = v === 0;
          if (v > 0) state.prevVolume = v;
          const muteBtn = container.querySelector('[data-tp-mute]');
          if (muteBtn) {
            muteBtn.textContent = v === 0 ? '🔇' : v < 45 ? '🔉' : '🔊';
          }
        }
      },
      { signal }
    );

    // Live 1-second playback ticker
    const tickInterval = setInterval(() => {
      if (!state.isPlaying) return;
      const track = getCurrentTrack();
      state.elapsed += 1;
      if (state.elapsed >= track.duration) {
        playNext(true);
      } else {
        updateLivePlaybackDOM();
      }
    }, 1000);

    renderAll();

    return () => {
      ac.abort();
      clearInterval(tickInterval);
      clearTimeout(toastTimer);
    };
  },
};
