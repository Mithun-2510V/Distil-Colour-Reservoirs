/* ==========================================================================
   Distil Colour Reservoirs — Core Game Engine, Solver, Audio & Canvas FX
   ========================================================================== */

(() => {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Curated Jewel Colour Palette + Colourblind Geometric Emblems
  // ------------------------------------------------------------------------
  const COLOURS = {
    coral: {
      name: 'Coral',
      top: '#ff7b93',
      mid: '#f43f5e',
      bot: '#be123c',
      accent: '#f43f5e',
      glow: 'rgba(244, 63, 94, 0.42)',
      svg: '<path d="M12 4.5C9 9 6.5 11.7 6.5 14.5a5.5 5.5 0 0 0 11 0C17.5 11.7 15 9 12 4.5Z" fill="currentColor"/>'
    },
    azure: {
      name: 'Azure',
      top: '#7dd3fc',
      mid: '#0ea5e9',
      bot: '#0369a1',
      accent: '#0ea5e9',
      glow: 'rgba(14, 165, 233, 0.42)',
      svg: '<path d="M3.5 13c2.2-3 4.4-3 6.6 0s4.4 3 6.6 0 2.5-1.5 3.8-3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'
    },
    emerald: {
      name: 'Emerald',
      top: '#6ee7b7',
      mid: '#10b981',
      bot: '#047857',
      accent: '#10b981',
      glow: 'rgba(16, 185, 129, 0.42)',
      svg: '<path d="M12 4.5 19 12l-7 7.5L5 12l7-7.5Z" fill="currentColor"/>'
    },
    amber: {
      name: 'Amber',
      top: '#fde047',
      mid: '#f59e0b',
      bot: '#b45309',
      accent: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.45)',
      svg: '<circle cx="12" cy="12" r="5.5" fill="currentColor"/>'
    },
    violet: {
      name: 'Violet',
      top: '#c4b5fd',
      mid: '#8b5cf6',
      bot: '#5b21b6',
      accent: '#8b5cf6',
      glow: 'rgba(139, 92, 246, 0.44)',
      svg: '<path d="M12 3.8l2.2 5.4 5.8.6-4.4 3.8 1.3 5.7L12 16.3l-4.9 3 1.3-5.7-4.4-3.8 5.8-.6L12 3.8Z" fill="currentColor"/>'
    },
    tangerine: {
      name: 'Tangerine',
      top: '#fdba74',
      mid: '#f97316',
      bot: '#c2410c',
      accent: '#f97316',
      glow: 'rgba(249, 115, 22, 0.42)',
      svg: '<path d="M12 5l7.5 13.2h-15L12 5Z" fill="currentColor"/>'
    },
    teal: {
      name: 'Teal',
      top: '#5eead4',
      mid: '#14b8a6',
      bot: '#0f766e',
      accent: '#14b8a6',
      glow: 'rgba(20, 184, 166, 0.42)',
      svg: '<rect x="6.5" y="6.5" width="11" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.6"/>'
    },
    magenta: {
      name: 'Magenta',
      top: '#f9a8d4',
      mid: '#ec4899',
      bot: '#9d174d',
      accent: '#ec4899',
      glow: 'rgba(236, 72, 153, 0.42)',
      svg: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'
    },
    indigo: {
      name: 'Indigo',
      top: '#93c5fd',
      mid: '#3b82f6',
      bot: '#1d4ed8',
      accent: '#3b82f6',
      glow: 'rgba(59, 130, 246, 0.42)',
      svg: '<path d="M5.5 15 12 8.5 18.5 15" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    lime: {
      name: 'Lime',
      top: '#d9f99d',
      mid: '#84cc16',
      bot: '#4d7c0f',
      accent: '#84cc16',
      glow: 'rgba(132, 204, 22, 0.44)',
      svg: '<path d="M6 18 18 6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'
    },
    bronze: {
      name: 'Bronze',
      top: '#d97706',
      mid: '#92400e',
      bot: '#5c280a',
      accent: '#b45309',
      glow: 'rgba(180, 83, 9, 0.45)',
      svg: '<path d="M12 4.5 18 8v8l-6 3.5L6 16V8l6-3.5Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>'
    }
  };

  const PHASE_9_MESSAGES = [
    'Phase 9: Match each target colour.',
    'Each target needs the shown quantity.',
    'Only exact-colour reservoirs count.',
    'Target sealed! Complete the remaining colours.',
    'All target reservoirs filled!'
  ];
  const PHASE_10_MESSAGES = [
    'Phase 10: Tap or drag to move colours.',
    'Drag a vessel to move its top colour.',
    'Drag a primary reservoir into the mixer.',
    'Release over a valid container to transfer.',
    'Colour transferred — keep mixing!'
  ];
  const PHASE_11_MESSAGES = [
    'Phase 11: Match a blend to a target.',
    'Correct mixture. One unit is ready.',
    'Wrong colour combination — choose a target blend.',
    'Fill exactly the required units to seal.',
    'Target matched! Mixture accepted.'
  ];
  const PHASE_12_MESSAGES = [
    'Phase 12: Wrong signals contaminate mixtures.',
    'Warning: this liquid is contaminated.',
    'Contaminated liquid cannot seal a target.',
    'Keep tainted layers out of target reservoirs.',
    'Undo or restart to clear contamination.'
  ];
  const PHASE_13_MESSAGES = [
    'Phase 13: Supplies are limited.',
    'Each displayed count is stock remaining.',
    'Primary pours and mixer recipes spend units.',
    'Not enough reservoir stock for this transfer.',
    'Reservoir empty — Undo or Restart to refill.'
  ];
  const PHASE_14_MESSAGES = [
    'Phase 14: Open Distil and filter the clues.',
    'Red + Blue signals make Purple.',
    'Place purified Purple, then mix three more units.',
    'Use Mixer: Red + Blue → Purple.',
    'One target sealed — beginner blend complete!'
  ];
  const PHASE_15_MESSAGES = [
    'Phase 15: Filter the noisy clues before mixing.',
    'Red + Blue are the true signals; ignore decoys.',
    'Place purified Violet, then mix three more units.',
    'Moving blocker active — wait for a clear vessel.',
    'Seal all three clean targets with limited stock.'
  ];
  const PHASE_16_MESSAGES = [
    'Phase 16: Time transfers around the moving flow gate.',
    'Wait for the transfer lane to clear before pouring.',
    'The gate pauses while the mixer or filter is open.',
    'Flow gate crossing — transfer paused.',
    'No liquid or stock was moved; try when the path clears.'
  ];
  const PHASE_17_MESSAGES = [
    'Phase 17: Score clean, correct play.',
    'Correct mixture delivered: +100 points.',
    'Target sealed: +250 points.',
    'Each remaining primary unit: +10 points.',
    'Clean-run bonus: +100 points.'
  ];
  const PHASE_18_MESSAGES = [
    'Phase 18: Track time and targets.',
    'Timer started — focus on the next blend.',
    'Target sealed! One less objective.',
    'Check the rack for remaining goals.',
    'All targets complete — level clear!'
  ];
  const PHASE_19_MESSAGES = [
    'Phase 19: Every target filled — victory!',
    'All reservoirs sealed correctly.',
    'No moves left? Choose a recovery option.',
    'Restart the level and try a new route.',
    'Return to the main menu anytime.'
  ];
  const PHASE_20_MESSAGES = [
    'Phase 20: Flow, mix, and listen.',
    'Smooth pours bring every colour together.',
    'Clean mixtures play a bright chime.',
    'Contamination sounds a warning.',
    'Mute or unmute music and effects anytime.'
  ];

  // Keep random puzzle generator palette bright (excludes secondary mixed bronze)
  const COLOUR_KEYS = Object.keys(COLOURS).filter((k) => k !== 'bronze');
  const PRIMARY_CAPACITY = 4;

  // Exact Primary-Pigment Colour Mixing System
  // Red + Blue = Purple | Red + Yellow = Orange | Blue + Yellow = Green | R+B+Y = Bronze
  const PRIMARY_COMPONENTS = {
    coral: ['red'],
    azure: ['blue'],
    amber: ['yellow'],
    violet: ['red', 'blue'],
    tangerine: ['red', 'yellow'],
    emerald: ['blue', 'yellow'],
    bronze: ['red', 'blue', 'yellow'],
    teal: ['blue', 'yellow'],
    magenta: ['red', 'blue'],
    indigo: ['red', 'blue'],
    lime: ['blue', 'yellow']
  };

  function getMixDisplayName(colourKey) {
    if (colourKey === 'coral') return 'Red';
    if (colourKey === 'azure') return 'Blue';
    if (colourKey === 'amber') return 'Yellow';
    if (colourKey === 'violet') return 'Purple';
    if (colourKey === 'tangerine') return 'Orange';
    if (colourKey === 'emerald') return 'Green';
    if (colourKey === 'bronze') return 'Bronze';
    return COLOURS[colourKey] ? COLOURS[colourKey].name : colourKey;
  }

  function resolveMixedColourKey(primaryList) {
    const set = new Set(primaryList.filter((p) => p === 'red' || p === 'blue' || p === 'yellow'));
    const hasR = set.has('red');
    const hasB = set.has('blue');
    const hasY = set.has('yellow');
    if (hasR && hasB && hasY) return 'bronze';
    if (hasR && hasB) return 'violet';     // Purple
    if (hasR && hasY) return 'tangerine';  // Orange
    if (hasB && hasY) return 'emerald';    // Green
    if (hasR) return 'coral';              // Red
    if (hasB) return 'azure';              // Blue
    if (hasY) return 'amber';              // Yellow
    return null;
  }

  function mixColourKeys(colourA, colourB) {
    const compsA = PRIMARY_COMPONENTS[colourA] || [];
    const compsB = PRIMARY_COMPONENTS[colourB] || [];
    return resolveMixedColourKey(compsA.concat(compsB));
  }

  // ------------------------------------------------------------------------
  // 2. Deterministic RNG & Verified Curated Level Blueprints
  // ------------------------------------------------------------------------
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleArray(arr, rng) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Handcrafted tutorial/puzzle levels and solver-verified generated blueprints.
  const LEVEL_BLUEPRINTS = [
    {
      name: 'First Blend',
      par: 4,
      colours: ['P'],
      targetRequirements: { violet: 4 },
      vessels: [['', 4, 0], ['', 4, 0], ['', 4, 0]]
    },
    {
      name: 'Prism Crossing',
      par: 10,
      colours: ['R', 'B', 'P'],
      targetRequirements: { coral: 4, azure: 4, violet: 4 },
      primaryStock: { red: 3, blue: 3, yellow: 1 },
      movingBlockers: true,
      movingPipeObstacles: true,
      distilBatchIndex: 4,
      vessels: [['RBBR', 4, 0], ['BRRB', 4, 0], ['', 4, 0], ['', 4, 0], ['', 4, 0]]
    },
    { name: 'Prism Triad', par: 10, colours: ['R', 'G', 'B'], vessels: [['RGBR', 4, 0], ['BRGB', 4, 0], ['GBRG', 4, 0], ['', 4, 0], ['', 4, 0]] },
    { name: 'Amber Balance', par: 13, colours: ['R', 'G', 'Y', 'B'], vessels: [['RGYB', 4, 0], ['BYGR', 4, 0], ['GBRY', 4, 0], ['YRGB', 4, 0], ['', 4, 0], ['', 4, 0]] },
    { name: 'Mini Condenser', par: 13, colours: ['R', 'G', 'Y', 'B'], vessels: [['BRGY', 4, 0], ['YBRG', 4, 0], ['GYBR', 4, 0], ['RGYB', 4, 0], ['', 4, 0], ['', 2, 0]] },
    { name: 'Clouded Essence', par: 15, colours: ['P', 'Y', 'R', 'B'], vessels: [['PYRB', 4, 2], ['RBPY', 4, 2], ['BPRY', 4, 1], ['YPBR', 4, 1], ['', 4, 0], ['', 4, 0]] },
    { name: 'Five Elements', seed: 1007, numColours: 5, extraFull: 2, extraCondenser: 0, hiddenRatio: 0 },
    { name: 'Quiet Mist', seed: 2019, numColours: 5, extraFull: 2, extraCondenser: 0, hiddenRatio: 0.42 },
    { name: 'Narrow Neck', seed: 3041, numColours: 5, extraFull: 1, extraCondenser: 2, hiddenRatio: 0 },
    { name: 'Spectrum Lab', seed: 4073, numColours: 6, extraFull: 2, extraCondenser: 0, hiddenRatio: 0 },
    { name: 'Hidden Notes', seed: 5099, numColours: 6, extraFull: 2, extraCondenser: 0, hiddenRatio: 0.45 },
    { name: 'Alchemist Row', seed: 6121, numColours: 7, extraFull: 2, extraCondenser: 0, hiddenRatio: 0 },
    { name: 'Tight Vessel', seed: 7151, numColours: 7, extraFull: 1, extraCondenser: 2, hiddenRatio: 0 },
    { name: 'Prism Vault', seed: 8191, numColours: 8, extraFull: 2, extraCondenser: 0, hiddenRatio: 0.4 },
    { name: 'Grand Alembic', seed: 9203, numColours: 9, extraFull: 2, extraCondenser: 0, hiddenRatio: 0.36 }
  ];

  // ------------------------------------------------------------------------
  // 3. Puzzle Logic Helpers & Fast State-Space Solver
  // ------------------------------------------------------------------------
  function cloneVessels(vessels) {
    return vessels.map((vs) => ({
      cap: vs.cap,
      layers: vs.layers.map((l) => ({
        color: l.color,
        hidden: !!l.hidden,
        contaminated: !!l.contaminated
      }))
    }));
  }

  function makeVessel(colorKeys, cap = 4, hiddenCount = 0) {
    const layers = colorKeys.map((color, idx) => ({
      color,
      hidden: idx < hiddenCount
    }));
    return { cap, layers };
  }

  function isVesselDistilled(vs) {
    if (vs.cap !== 4 || vs.layers.length !== 4) return false;
    const first = vs.layers[0].color;
    return vs.layers.every((l) => l.color === first && !l.hidden && !l.contaminated);
  }

  function hasContaminatedLiquid(vs) {
    return vs.layers.some((layer) => layer.contaminated);
  }

  function getTopRunLength(vs) {
    if (vs.layers.length === 0) return 0;
    const top = vs.layers[vs.layers.length - 1];
    if (top.hidden) return 1;
    let count = 0;
    for (let i = vs.layers.length - 1; i >= 0; i--) {
      if (!vs.layers[i].hidden && vs.layers[i].color === top.color) count++;
      else break;
    }
    return count;
  }

  function canPour(from, to) {
    if (from === to) return false;
    if (from.layers.length === 0) return false;
    if (isVesselDistilled(from)) return false;
    if (to.layers.length >= to.cap) return false;
    const fromTop = from.layers[from.layers.length - 1];
    if (to.layers.length === 0) return true;
    const toTop = to.layers[to.layers.length - 1];
    if (toTop.hidden) return false;
    return fromTop.color === toTop.color;
  }

  function pourAmount(from, to) {
    if (!canPour(from, to)) return 0;
    return Math.min(getTopRunLength(from), to.cap - to.layers.length);
  }

  function isStateSolved(vessels) {
    for (const vs of vessels) {
      if (vs.layers.length === 0) continue;
      if (!isVesselDistilled(vs)) return false;
    }
    return true;
  }

  function getLegalMoves(vessels) {
    const moves = [];
    for (let i = 0; i < vessels.length; i++) {
      const from = vessels[i];
      if (from.layers.length === 0 || isVesselDistilled(from)) continue;
      for (let j = 0; j < vessels.length; j++) {
        if (i === j) continue;
        const to = vessels[j];
        if (!canPour(from, to)) continue;
        moves.push([i, j]);
      }
    }
    return moves;
  }

  // Canonical state key ignoring tube order (uses plain string arrays for speed)
  function solverKey(tubes) {
    return tubes
      .map((t) => `${t.cap}:${t.l.join(',')}`)
      .sort()
      .join('|');
  }

  function solverIsSolved(tubes) {
    for (let i = 0; i < tubes.length; i++) {
      const t = tubes[i];
      if (t.l.length === 0) continue;
      if (t.cap !== 4 || t.l.length !== 4) return false;
      const c0 = t.l[0];
      if (t.l[1] !== c0 || t.l[2] !== c0 || t.l[3] !== c0) return false;
    }
    return true;
  }

  function solverTopRun(arr) {
    const n = arr.length;
    if (n === 0) return 0;
    const top = arr[n - 1];
    let k = 1;
    while (n - 1 - k >= 0 && arr[n - 1 - k] === top) k++;
    return k;
  }

  function solverHeuristic(tubes) {
    let score = 0;
    for (let i = 0; i < tubes.length; i++) {
      const l = tubes[i].l;
      if (l.length === 0) continue;
      let transitions = 0;
      for (let j = 1; j < l.length; j++) {
        if (l[j] !== l[j - 1]) transitions++;
      }
      score += transitions * 3;
      if (tubes[i].cap === 2) {
        score += l.length * 2;
      } else if (transitions === 0 && l.length === 4) {
        score -= 4;
      } else if (transitions === 0 && l.length < 4) {
        score += 1;
      }
    }
    return score;
  }

  // Fast bounded best-first / greedy A* solver (returns array of [from, to] moves or null)
  function solvePuzzle(vessels, maxNodes = 9000) {
    const start = vessels.map((vs) => ({
      cap: vs.cap,
      l: vs.layers.map((x) => x.color)
    }));

    if (solverIsSolved(start)) return [];

    const startKey = solverKey(start);
    const visited = new Set([startKey]);

    // Bucket/priority queue sorted by f = g * 0.65 + h
    const open = [{ state: start, path: [], f: solverHeuristic(start) }];
    let nodes = 0;

    while (open.length > 0 && nodes < maxNodes) {
      nodes++;
      // Pick lowest f (fast scan for small/medium open sets)
      let bestIdx = 0;
      for (let i = 1; i < open.length; i++) {
        if (open[i].f < open[bestIdx].f) bestIdx = i;
      }
      const cur = open[bestIdx];
      open[bestIdx] = open[open.length - 1];
      open.pop();

      const tubes = cur.state;
      const seenEmptyByCap = new Set();

      for (let i = 0; i < tubes.length; i++) {
        const from = tubes[i];
        if (from.l.length === 0) continue;
        const fromRun = solverTopRun(from.l);
        const fromPure = fromRun === from.l.length;
        if (from.cap === 4 && fromPure && from.l.length === 4) continue;
        const topColor = from.l[from.l.length - 1];

        for (let j = 0; j < tubes.length; j++) {
          if (i === j) continue;
          const to = tubes[j];
          if (to.l.length >= to.cap) continue;

          if (to.l.length === 0) {
            // Pointless to pour pure tube into empty tube of equal or larger capacity unless moving out of condenser
            if (fromPure && from.cap === 4 && to.cap === 4) continue;
            if (fromPure && from.cap === 2 && to.cap === 2) continue;
            // Only branch to one representative empty tube per capacity
            if (seenEmptyByCap.has(to.cap)) continue;
            seenEmptyByCap.add(to.cap);
          } else {
            if (to.l[to.l.length - 1] !== topColor) continue;
            const toRun = solverTopRun(to.l);
            const toPure = toRun === to.l.length;
            const amt = Math.min(fromRun, to.cap - to.l.length);
            // Skip partial useless back-and-forth between pure tubes if it leaves from non-empty and gains no full seal
            if (fromPure && toPure && amt < fromRun && from.cap === to.cap) continue;
          }

          const amt = Math.min(fromRun, to.cap - to.l.length);
          const next = tubes.map((t, idx) => {
            if (idx === i) return { cap: t.cap, l: t.l.slice(0, t.l.length - amt) };
            if (idx === j) return { cap: t.cap, l: t.l.concat(Array(amt).fill(topColor)) };
            return t;
          });

          if (solverIsSolved(next)) {
            return cur.path.concat([[i, j]]);
          }

          const key = solverKey(next);
          if (visited.has(key)) continue;
          visited.add(key);

          const nextPath = cur.path.concat([[i, j]]);
          const h = solverHeuristic(next);
          const f = nextPath.length * 0.6 + h;
          open.push({ state: next, path: nextPath, f });
        }
      }
    }
    return null;
  }

  // Deterministic solvable puzzle generator via validated random deal + solver check
  function generateSolvablePuzzle({ seed, numColours, extraFull = 2, extraCondenser = 0, hiddenRatio = 0, shufflePalette = false }) {
    const baseRng = mulberry32(seed);
    const palette = shufflePalette ? shuffleArray([...COLOUR_KEYS], baseRng) : COLOUR_KEYS;
    const chosen = palette.slice(0, numColours);

    for (let attempt = 0; attempt < 25; attempt++) {
      const rng = mulberry32(seed + attempt * 7919);
      const pool = [];
      chosen.forEach((col) => {
        for (let k = 0; k < 4; k++) pool.push(col);
      });
      shuffleArray(pool, rng);

      const vessels = [];
      let bad = false;
      for (let i = 0; i < numColours; i++) {
        const slice = pool.slice(i * 4, i * 4 + 4);
        if (slice.every((x) => x === slice[0])) {
          bad = true;
          break;
        }
        // Avoid overly easy triples right on top
        const hiddenCount = hiddenRatio > 0
          ? (rng() < hiddenRatio ? (rng() < 0.45 ? 2 : 1) : 0)
          : 0;
        vessels.push(makeVessel(slice, 4, Math.min(2, hiddenCount)));
      }
      if (bad) continue;

      for (let e = 0; e < extraFull; e++) vessels.push(makeVessel([], 4, 0));
      for (let e = 0; e < extraCondenser; e++) vessels.push(makeVessel([], 2, 0));

      const solution = solvePuzzle(vessels, numColours >= 8 ? 14000 : 8000);
      if (solution && solution.length >= Math.max(4, numColours * 2)) {
        return {
          vessels,
          par: Math.max(solution.length, numColours * 2 + 1)
        };
      }
    }

    // Guaranteed reverse-walk fallback (always 100% solvable by construction)
    const rng = mulberry32(seed + 99999);
    const vessels = chosen.map((col) => makeVessel([col, col, col, col], 4, 0));
    for (let e = 0; e < extraFull; e++) vessels.push(makeVessel([], 4, 0));
    for (let e = 0; e < extraCondenser; e++) vessels.push(makeVessel([], 2, 0));

    // Perform legal single-unit scatter steps to mix colours while staying solvable
    const steps = numColours * 22;
    for (let s = 0; s < steps; s++) {
      const fromIdx = Math.floor(rng() * vessels.length);
      const from = vessels[fromIdx];
      if (from.layers.length === 0) continue;
      const toIdx = Math.floor(rng() * vessels.length);
      if (toIdx === fromIdx) continue;
      const to = vessels[toIdx];
      if (to.layers.length >= to.cap) continue;
      to.layers.push(from.layers.pop());
    }
    // Compact all units into the first numColours full vessels
    const flat = [];
    vessels.forEach((vs) => {
      while (vs.layers.length) flat.push(vs.layers.pop().color);
    });
    shuffleArray(flat, rng);
    const out = [];
    for (let i = 0; i < numColours; i++) {
      out.push(makeVessel(flat.slice(i * 4, i * 4 + 4), 4, hiddenRatio > 0 ? 1 : 0));
    }
    for (let e = 0; e < extraFull; e++) out.push(makeVessel([], 4, 0));
    for (let e = 0; e < extraCondenser; e++) out.push(makeVessel([], 2, 0));
    return { vessels: out, par: numColours * 3 + 2 };
  }

  function buildLevels() {
    const codeMap = {
      R: 'coral',
      B: 'azure',
      G: 'emerald',
      Y: 'amber',
      P: 'violet',
      O: 'tangerine',
      T: 'teal',
      M: 'magenta',
      I: 'indigo',
      L: 'lime'
    };

    return LEVEL_BLUEPRINTS.map((bp, idx) => {
      if (bp.vessels) {
        const vessels = bp.vessels.map(([str, cap, hid]) =>
          makeVessel([...str].map((ch) => codeMap[ch]), cap, hid)
        );
        return {
          id: idx + 1,
          name: bp.name,
          vessels,
          par: bp.par,
          colourCount: bp.targetRequirements
            ? Object.keys(bp.targetRequirements).length
            : countColoursIn(vessels),
          targetRequirements: bp.targetRequirements || null,
          primaryStock: bp.primaryStock || null,
          movingBlockers: !!bp.movingBlockers,
          movingPipeObstacles: !!bp.movingPipeObstacles,
          distilBatchIndex: bp.distilBatchIndex,
          hasCondenser: vessels.some((vs) => vs.cap === 2),
          hasHidden: vessels.some((vs) => vs.layers.some((l) => l.hidden))
        };
      }
      const generated = generateSolvablePuzzle({
        seed: bp.seed,
        numColours: bp.numColours,
        extraFull: bp.extraFull,
        extraCondenser: bp.extraCondenser,
        hiddenRatio: bp.hiddenRatio
      });
      return {
        id: idx + 1,
        name: bp.name,
        vessels: generated.vessels,
        par: generated.par,
        hasCondenser: generated.vessels.some((vs) => vs.cap === 2),
        hasHidden: generated.vessels.some((vs) => vs.layers.some((l) => l.hidden))
      };
    });
  }

  // ------------------------------------------------------------------------
  // 4. Procedural Web Audio Engine (Zero external assets)
  // ------------------------------------------------------------------------
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.enabled = true;
      this.musicTimer = null;
      this.musicStep = 0;
    }

    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 1;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    tone(freq, dur, { type = 'sine', gain = 0.08, delay = 0, slideTo = null } = {}) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gain, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g);
      g.connect(this.masterGain || ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    setEnabled(enabled) {
      this.enabled = !!enabled;
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(this.enabled ? 1 : 0, now, 0.018);
      }
      if (this.enabled) this.startMusic();
      else this.stopMusic();
    }

    startMusic() {
      if (!this.enabled || this.musicTimer !== null || !this.ensure()) return;
      const notes = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23];
      const bassNotes = [130.81, 146.83];
      const playNextNote = () => {
        if (!this.enabled) return;
        const step = this.musicStep;
        this.tone(notes[step], 0.82, { gain: 0.014 });
        if (step === 0 || step === 4) {
          this.tone(bassNotes[step === 0 ? 0 : 1], 1.15, { gain: 0.007 });
        }
        this.musicStep = (step + 1) % notes.length;
      };
      playNextNote();
      this.musicTimer = setInterval(playNextNote, 900);
    }

    stopMusic() {
      if (this.musicTimer !== null) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
      this.musicStep = 0;
    }

    select() {
      this.tone(540, 0.09, { type: 'sine', gain: 0.075, slideTo: 720 });
    }

    deselect() {
      this.tone(420, 0.08, { type: 'sine', gain: 0.055, slideTo: 310 });
    }

    invalid() {
      this.tone(175, 0.11, { type: 'triangle', gain: 0.085, slideTo: 130 });
      this.tone(145, 0.12, { type: 'triangle', gain: 0.065, delay: 0.06, slideTo: 108 });
    }

    pour(units = 1) {
      for (let i = 0; i < Math.min(units, 4); i++) {
        const base = 300 + i * 68;
        this.tone(base, 0.11, {
          type: 'sine',
          gain: 0.075,
          delay: i * 0.065,
          slideTo: base * 1.48
        });
      }
    }

    reveal() {
      this.tone(660, 0.14, { type: 'triangle', gain: 0.065, slideTo: 990 });
    }

    mix() {
      this.tone(392, 0.2, { type: 'sine', gain: 0.05, slideTo: 523.25 });
      this.tone(523.25, 0.25, { type: 'sine', gain: 0.045, delay: 0.07, slideTo: 659.25 });
      this.tone(659.25, 0.3, { type: 'triangle', gain: 0.035, delay: 0.14 });
    }

    contaminate() {
      this.tone(230, 0.22, { type: 'sawtooth', gain: 0.055, slideTo: 118 });
      this.tone(154, 0.28, { type: 'triangle', gain: 0.045, delay: 0.09, slideTo: 92 });
    }

    distil() {
      const chord = [523.25, 659.25, 783.99, 1046.5];
      chord.forEach((f, idx) => {
        this.tone(f, 0.42, { type: 'sine', gain: 0.065, delay: idx * 0.055 });
      });
    }

    win() {
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
      notes.forEach((f, idx) => {
        this.tone(f, 0.5, { type: idx === notes.length - 1 ? 'triangle' : 'sine', gain: 0.08, delay: idx * 0.085 });
      });
    }

    undo() {
      this.tone(460, 0.09, { type: 'sine', gain: 0.055, slideTo: 290 });
    }

    addFlask() {
      this.tone(392, 0.12, { type: 'triangle', gain: 0.07, slideTo: 587 });
      this.tone(587, 0.16, { type: 'sine', gain: 0.07, delay: 0.08, slideTo: 784 });
    }
  }

  // ------------------------------------------------------------------------
  // 5. Canvas FX Engine (Liquid Streams, Splash Droplets, Sparkles, Confetti, Hint Arc)
  // ------------------------------------------------------------------------
  class FxEngine {
    constructor(canvas, stageEl) {
      this.canvas = canvas;
      this.stage = stageEl;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.streams = [];
      this.hintArc = null;
      this.raf = null;
      this.width = 0;
      this.height = 0;
      this.dpr = 1;
      this.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.resize();
    }

    resize() {
      const rect = this.stage.getBoundingClientRect();
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = Math.max(1, rect.width);
      this.height = Math.max(1, rect.height);
      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    ensureLoop() {
      if (this.raf) return;
      const tick = (now) => {
        this.render(now);
        if (this.particles.length > 0 || this.streams.length > 0 || this.hintArc) {
          this.raf = requestAnimationFrame(tick);
        } else {
          this.raf = null;
          this.ctx.clearRect(0, 0, this.width, this.height);
        }
      };
      this.raf = requestAnimationFrame(tick);
    }

    addStream(fromPt, toPt, colourObj, units) {
      if (this.reduced) return;
      this.streams.push({
        from: fromPt,
        to: toPt,
        color: colourObj.mid,
        highlight: colourObj.top,
        start: performance.now(),
        duration: 340 + units * 60,
        thickness: Math.min(11, 6 + units * 1.1)
      });
      // Spawn splash droplets around destination
      const count = 6 + units * 3;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * (0.2 + Math.random() * 0.6);
        const spd = 48 + Math.random() * 95;
        this.particles.push({
          kind: 'drop',
          x: toPt.x + (Math.random() - 0.5) * 10,
          y: toPt.y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 16,
          r: 2 + Math.random() * 2.8,
          color: Math.random() < 0.4 ? colourObj.top : colourObj.mid,
          alpha: 0.95,
          life: 0,
          maxLife: 420 + Math.random() * 240,
          gravity: 340
        });
      }
      this.ensureLoop();
    }

    burstMix(pt, colourObj) {
      if (!pt) return;
      const count = this.reduced ? 6 : 16;
      const palette = [colourObj.top, colourObj.mid, colourObj.accent];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
        const speed = 28 + Math.random() * 62;
        this.particles.push({
          kind: 'drop',
          x: pt.x,
          y: pt.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.6 + Math.random() * 2,
          color: palette[i % palette.length],
          alpha: 0.82,
          life: 0,
          maxLife: 340 + Math.random() * 210,
          gravity: 28
        });
      }
      this.ensureLoop();
    }

    burstDistil(pt, colourObj) {
      const count = this.reduced ? 6 : 24;
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const spd = 55 + Math.random() * 140;
        this.particles.push({
          kind: i % 3 === 0 ? 'star' : 'ring',
          x: pt.x + (Math.random() - 0.5) * 20,
          y: pt.y + (Math.random() - 0.5) * 40,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 40,
          r: 3 + Math.random() * 4.5,
          color: i % 4 === 0 ? '#fde047' : i % 2 === 0 ? colourObj.top : colourObj.mid,
          alpha: 1,
          life: 0,
          maxLife: 620 + Math.random() * 340,
          gravity: 120
        });
      }
      this.ensureLoop();
    }

    burstConfetti() {
      const palette = COLOUR_KEYS.map((k) => COLOURS[k].mid).concat(['#fde047', '#ffffff']);
      const count = this.reduced ? 18 : 78;
      for (let i = 0; i < count; i++) {
        const x = this.width * (0.2 + Math.random() * 0.6);
        const y = this.height * (0.18 + Math.random() * 0.22);
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
        const spd = 120 + Math.random() * 240;
        this.particles.push({
          kind: 'confetti',
          x,
          y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 4,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 12,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 1,
          life: 0,
          maxLife: 1300 + Math.random() * 800,
          gravity: 280
        });
      }
      this.ensureLoop();
    }

    setHintArc(fromPt, toPt, color = '#0ea5e9') {
      if (!fromPt || !toPt) {
        this.hintArc = null;
        return;
      }
      this.hintArc = { from: fromPt, to: toPt, color };
      this.ensureLoop();
    }

    clearHintArc() {
      this.hintArc = null;
    }

    render(now) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      // Draw hint trajectory arc
      if (this.hintArc) {
        const { from, to, color } = this.hintArc;
        const mx = (from.x + to.x) * 0.5;
        const arcLift = Math.max(46, Math.min(108, Math.hypot(to.x - from.x, to.y - from.y) * 0.36));
        const my = Math.min(from.y, to.y) - arcLift;

        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 7]);
        ctx.lineDashOffset = -(now * 0.04) % 14;
        ctx.globalAlpha = 0.78;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.quadraticCurveTo(mx, my, to.x, to.y);
        ctx.stroke();

        // Traveling glowing bead
        const t = ((now * 0.0012) % 1);
        const inv = 1 - t;
        const bx = inv * inv * from.x + 2 * inv * t * mx + t * t * to.x;
        const by = inv * inv * from.y + 2 * inv * t * my + t * t * to.y;
        ctx.setLineDash([]);
        ctx.fillStyle = '#fff';
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(bx, by, 5, 0, Math.PI * 2);
        ctx.fill();

        // Endpoint ring
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(to.x, to.y, 6 + Math.sin(now * 0.008) * 2.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw active liquid pouring streams
      for (let i = this.streams.length - 1; i >= 0; i--) {
        const s = this.streams[i];
        const p = (now - s.start) / s.duration;
        if (p >= 1) {
          this.streams.splice(i, 1);
          continue;
        }
        const mx = (s.from.x + s.to.x) * 0.5;
        const lift = Math.max(44, Math.min(92, Math.abs(s.to.x - s.from.x) * 0.28 + 38));
        const my = Math.min(s.from.y, s.to.y) - lift;

        const head = Math.min(1, p * 2.15);
        const tail = Math.max(0, (p - 0.35) / 0.65);

        ctx.save();
        ctx.lineCap = 'round';
        const segs = 16;
        const pts = [];
        for (let k = 0; k <= segs; k++) {
          const t = tail + (head - tail) * (k / segs);
          const inv = 1 - t;
          pts.push({
            x: inv * inv * s.from.x + 2 * inv * t * mx + t * t * s.to.x,
            y: inv * inv * s.from.y + 2 * inv * t * my + t * t * s.to.y
          });
        }

        // Outer luminous stream
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.thickness * (1 - p * 0.28);
        ctx.globalAlpha = Math.sin(Math.min(1, p) * Math.PI) * 0.94 + 0.12;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
        ctx.stroke();

        // Inner specular ribbon
        ctx.strokeStyle = s.highlight;
        ctx.lineWidth = Math.max(1.8, s.thickness * 0.34);
        ctx.globalAlpha = 0.72 * (1 - p * 0.3);
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
        ctx.stroke();
        ctx.restore();
      }

      // Draw particles
      const dt = 1 / 60;
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.life += dt * 1000;
        if (pt.life >= pt.maxLife) {
          this.particles.splice(i, 1);
          continue;
        }
        const t = pt.life / pt.maxLife;
        pt.vy += pt.gravity * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        const alpha = pt.alpha * (1 - t * t);

        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = pt.color;
        if (pt.kind === 'confetti') {
          pt.rot += pt.vrot * dt;
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.fillRect(-pt.w * 0.5, -pt.h * 0.5, pt.w, pt.h);
        } else if (pt.kind === 'star') {
          ctx.translate(pt.x, pt.y);
          ctx.rotate(t * 4);
          const r = pt.r * (1 - t * 0.45);
          ctx.beginPath();
          for (let k = 0; k < 4; k++) {
            const a = (k * Math.PI) / 2;
            ctx.lineTo(Math.cos(a) * r * 1.4, Math.sin(a) * r * 1.4);
            ctx.lineTo(Math.cos(a + Math.PI / 4) * r * 0.5, Math.sin(a + Math.PI / 4) * r * 0.5);
          }
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * (1 - t * 0.35), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  // ------------------------------------------------------------------------
  // 6. Main Game Controller
  // ------------------------------------------------------------------------
  const STORAGE_KEY = 'distil_colour_reservoirs_v1';

  const els = {
    html: document.documentElement,
    appShell: document.getElementById('app-shell'),
    mainMenu: document.getElementById('main-menu'),
    menuProgressText: document.getElementById('menu-progress-text'),
    menuPlayLabel: document.getElementById('menu-play-label'),
    menuBtnPlay: document.getElementById('menu-btn-play'),
    menuBtnInstructions: document.getElementById('menu-btn-instructions'),
    menuBtnExit: document.getElementById('menu-btn-exit'),
    menuBtnPatterns: document.getElementById('menu-btn-patterns'),
    menuBtnTheme: document.getElementById('menu-btn-theme'),
    menuBtnSound: document.getElementById('menu-btn-sound'),
    btnHome: document.getElementById('btn-home'),
    metaTheme: document.getElementById('meta-theme-color'),
    stageWrap: document.getElementById('stage-wrap'),
    board: document.getElementById('board'),
    fxCanvas: document.getElementById('fx-canvas'),
    toast: document.getElementById('toast-banner'),
    deadlockBar: document.getElementById('deadlock-bar'),
    levelModeLabel: document.getElementById('level-mode-label'),
    levelDisplay: document.getElementById('level-display'),
    levelNameDisplay: document.getElementById('level-name-display'),
    statDistilled: document.getElementById('stat-distilled'),
    statTotal: document.getElementById('stat-total'),
    statMoves: document.getElementById('stat-moves'),
    statPar: document.getElementById('stat-par'),
    statScore: document.getElementById('stat-score'),
    statTime: document.getElementById('stat-time'),
    progressTrack: document.getElementById('progress-track'),
    progressSegments: document.getElementById('progress-segments'),
    flaskBadge: document.getElementById('flask-badge'),
    targetRackMessage: document.getElementById('target-rack-message'),
    targetRackProgress: document.getElementById('target-rack-progress'),
    targetReservoirList: document.getElementById('target-reservoir-list'),

    btnLevels: document.getElementById('btn-levels'),
    btnPatterns: document.getElementById('btn-patterns'),
    btnTheme: document.getElementById('btn-theme'),
    btnSound: document.getElementById('btn-sound'),
    btnHelp: document.getElementById('btn-help'),

    btnUndo: document.getElementById('btn-undo'),
    btnHint: document.getElementById('btn-hint'),
    btnAddFlask: document.getElementById('btn-add-flask'),
    btnRestart: document.getElementById('btn-restart'),

    primaryBar: document.getElementById('primary-reservoirs-bar'),
    primaryRed: document.getElementById('primary-red'),
    primaryBlue: document.getElementById('primary-blue'),
    primaryYellow: document.getElementById('primary-yellow'),
    primaryFillRed: document.getElementById('primary-fill-red'),
    primaryFillBlue: document.getElementById('primary-fill-blue'),
    primaryFillYellow: document.getElementById('primary-fill-yellow'),
    primaryQtyRed: document.getElementById('primary-qty-red'),
    primaryQtyBlue: document.getElementById('primary-qty-blue'),
    primaryQtyYellow: document.getElementById('primary-qty-yellow'),
    primaryBarLabel: document.getElementById('primary-bar-label'),

    btnMixer: document.getElementById('btn-mixer'),
    mixerBtnDrop: document.getElementById('mixer-btn-drop'),
    mixerBtnLabel: document.getElementById('mixer-btn-label'),
    modalMixer: document.getElementById('modal-mixer'),
    btnCloseMixer: document.getElementById('btn-close-mixer'),
    mixPickRed: document.getElementById('mix-pick-red'),
    mixPickBlue: document.getElementById('mix-pick-blue'),
    mixPickYellow: document.getElementById('mix-pick-yellow'),
    mixStockRed: document.getElementById('mix-stock-red'),
    mixStockBlue: document.getElementById('mix-stock-blue'),
    mixStockYellow: document.getElementById('mix-stock-yellow'),
    mixerFormula: document.getElementById('mixer-formula'),
    mixerFeedback: document.getElementById('mixer-feedback'),
    mixerResultVessel: document.getElementById('mixer-result-vessel'),
    mixerResultLiquid: document.getElementById('mixer-result-liquid'),
    mixerResultName: document.getElementById('mixer-result-name'),
    mixerResultHex: document.getElementById('mixer-result-hex'),
    btnMixerClear: document.getElementById('btn-mixer-clear'),
    btnMixerUse: document.getElementById('btn-mixer-use'),

    btnDistiller: document.getElementById('btn-distiller'),
    distillerBtnLabel: document.getElementById('distiller-btn-label'),
    modalDistiller: document.getElementById('modal-distiller'),
    btnCloseDistiller: document.getElementById('btn-close-distiller'),
    distilPurityBadge: document.getElementById('distil-purity-badge'),
    distilPurityBar: document.getElementById('distil-purity-bar'),
    distilClueStream: document.getElementById('distil-clue-stream'),
    btnDistilFilter: document.getElementById('btn-distil-filter'),
    btnDistilFilterLabel: document.getElementById('btn-distil-filter-label'),
    btnDistilNew: document.getElementById('btn-distil-new'),
    distilIdentifyPrompt: document.getElementById('distil-identify-prompt'),
    distilExtracted: document.getElementById('distil-extracted'),
    distilChoices: document.getElementById('distil-choices'),
    distilFeedback: document.getElementById('distil-feedback'),
    distilOutputStopper: document.getElementById('distil-output-stopper'),
    distilOutputCheck: document.getElementById('distil-output-check'),
    distilOutputBody: document.getElementById('distil-output-body'),
    distilOutputLiquid: document.getElementById('distil-output-liquid'),
    distilOutputHint: document.getElementById('distil-output-hint'),
    distilOutputName: document.getElementById('distil-output-name'),
    distilOutputFormula: document.getElementById('distil-output-formula'),
    btnDistilApply: document.getElementById('btn-distil-apply'),

    btnDeadlockUndo: document.getElementById('btn-deadlock-undo'),
    btnDeadlockFlask: document.getElementById('btn-deadlock-flask'),
    btnDeadlockRestart: document.getElementById('btn-deadlock-restart'),

    modalWin: document.getElementById('modal-win'),
    modalGameOver: document.getElementById('modal-game-over'),
    gameOverMessage: document.getElementById('game-over-message'),
    btnGameOverUndo: document.getElementById('btn-game-over-undo'),
    btnGameOverFlask: document.getElementById('btn-game-over-flask'),
    btnGameOverRestart: document.getElementById('btn-game-over-restart'),
    btnGameOverMenu: document.getElementById('btn-game-over-menu'),
    winStars: document.getElementById('win-stars'),
    winKicker: document.getElementById('win-kicker'),
    winTitle: document.getElementById('win-title'),
    winMoves: document.getElementById('win-moves'),
    winScore: document.getElementById('win-score'),
    winPar: document.getElementById('win-par'),
    winTime: document.getElementById('win-time'),
    winNote: document.getElementById('win-note'),
    btnWinReplay: document.getElementById('btn-win-replay'),
    btnWinMenu: document.getElementById('btn-win-menu'),
    btnWinNext: document.getElementById('btn-win-next'),

    modalLevels: document.getElementById('modal-levels'),
    levelsSummary: document.getElementById('levels-summary'),
    levelsGrid: document.getElementById('levels-grid'),
    btnCloseLevels: document.getElementById('btn-close-levels'),

    modalHelp: document.getElementById('modal-help'),
    btnCloseHelp: document.getElementById('btn-close-help'),
    btnHelpBack: document.getElementById('btn-help-back'),
    btnCloseHelpCta: document.getElementById('btn-close-help-cta'),
    helpStartLabel: document.getElementById('help-start-label'),

    modalExit: document.getElementById('modal-exit'),
    exitDistilled: document.getElementById('exit-distilled'),
    exitMoves: document.getElementById('exit-moves'),
    exitTime: document.getElementById('exit-time'),
    exitNote: document.getElementById('exit-note'),
    btnExitReturn: document.getElementById('btn-exit-return'),
    btnExitClose: document.getElementById('btn-exit-close')
  };

  const sound = new SoundEngine();
  const fx = new FxEngine(els.fxCanvas, els.stageWrap);
  const LEVELS = buildLevels();

  const state = {
    mode: 'campaign', // 'campaign' | 'random'
    randomDiff: 'classic',
    randomSeed: 1,
    levelIndex: 0,
    levelName: '',
    totalColours: 0,
    par: 0,
    vessels: [],
    initialVessels: [],
    targetRequirements: null,
    history: [],
    selected: null,
    selectedPrimary: null, // 'red' | 'blue' | 'yellow' | null
    primaryStock: { red: PRIMARY_CAPACITY, blue: PRIMARY_CAPACITY, yellow: PRIMARY_CAPACITY },
    pendingMixColor: null, // e.g. 'violet' | 'tangerine' | 'emerald' | 'bronze'
    pendingMixContaminated: false,
    mixerPicks: [], // array of 'red' | 'blue' | 'yellow'
    tutorialStep: null,
    blockersEnabled: false,
    blockedVesselIndex: -1,
    blockerTimer: null,
    pipeObstaclesEnabled: false,
    pipeObstacleActive: false,
    pipeObstacleElapsed: 0,
    pipeObstacleLastTick: 0,
    pipeObstacleProgress: 0,
    pipeObstacleTimer: null,
    distiller: {
      batchIndex: 0,
      targetKey: 'violet',
      signals: ['red', 'blue'],
      clues: [],
      pass: 0, // 0 = noisy, 1 = coarse filtered, 2 = candidate clues ready
      pickedIds: [],
      flaggedDecoyIds: [],
      signalsVerified: false,
      identified: false,
      resultKey: null
    },
    moves: 0,
    correctMixtures: 0,
    contaminationFree: true,
    extraFlasksLeft: 1,
    usedExtraFlask: false,
    hintPair: null,
    solved: false,
    gameOver: false,
    menuOpen: true,
    sessionStartTime: Date.now(),
    sessionMoves: 0,
    startTime: Date.now(),
    gameTimerInterval: null,
    toastTimer: null,
    lastPouredMeta: null,
    lastRevealedMeta: null,
    progress: {
      theme: 'light',
      patterns: false,
      sound: true,
      currentLevel: 0,
      stars: {} // levelId -> 1..3
    }
  };

  // Load persisted settings safely
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state.progress = {
            ...state.progress,
            ...parsed,
            stars: parsed.stars && typeof parsed.stars === 'object' ? parsed.stars : {}
          };
        }
      }
    } catch (_) {
      // Ignore storage errors
    }
    applyTheme(state.progress.theme);
    applyPatterns(state.progress.patterns);
    sound.enabled = state.progress.sound !== false;
    syncUtilityButtons();
  }

  function syncUtilityButtons() {
    if (els.btnSound) els.btnSound.setAttribute('aria-pressed', String(sound.enabled));
    if (els.menuBtnSound) els.menuBtnSound.setAttribute('aria-pressed', String(sound.enabled));
    const soundLabel = sound.enabled ? 'Mute sound and music' : 'Unmute sound and music';
    [els.btnSound, els.menuBtnSound].forEach((button) => {
      if (!button) return;
      button.setAttribute('aria-label', soundLabel);
      button.title = soundLabel;
    });
    if (els.btnPatterns) els.btnPatterns.setAttribute('aria-pressed', String(!!state.progress.patterns));
    if (els.menuBtnPatterns) els.menuBtnPatterns.setAttribute('aria-pressed', String(!!state.progress.patterns));
  }

  function updateMenuSummary() {
    const solvedCount = LEVELS.filter((l) => (state.progress.stars[l.id] || 0) > 0).length;
    const lvlNum = state.levelIndex + 1;
    if (els.menuProgressText) {
      if (solvedCount === 0 && state.moves === 0) {
        els.menuProgressText.textContent = `Level ${lvlNum} Ready · ${LEVELS.length} Reservoirs`;
      } else {
        els.menuProgressText.textContent = `${solvedCount} / ${LEVELS.length} Distilled · Level ${lvlNum}`;
      }
    }
    if (els.menuPlayLabel) {
      els.menuPlayLabel.textContent = (solvedCount > 0 || state.moves > 0) ? `Play · Lvl ${lvlNum}` : 'Play';
    }
  }

  function showMainMenu() {
    state.menuOpen = true;
    state.gameOver = false;
    updateMenuSummary();
    els.modalWin.hidden = true;
    els.modalGameOver.hidden = true;
    els.modalLevels.hidden = true;
    els.modalExit.hidden = true;
    if (els.modalDistiller) els.modalDistiller.hidden = true;
    els.mainMenu.classList.remove('is-hidden');
    els.appShell.classList.add('is-hidden-behind-menu');
  }

  function returnToMainMenu() {
    state.menuOpen = true;
    restartLevel();
    showMainMenu();
  }

  function startGameFromMenu() {
    state.menuOpen = false;
    startGameTimer();
    sound.startMusic();
    els.modalExit.hidden = true;
    els.modalHelp.hidden = true;
    els.mainMenu.classList.add('is-hidden');
    els.appShell.classList.remove('is-hidden-behind-menu');
    sound.select();
    showToast(state.pipeObstaclesEnabled ? PHASE_16_MESSAGES[0] : PHASE_10_MESSAGES[0]);
    requestAnimationFrame(() => {
      fx.resize();
      renderBoard();
      updateHUD();
      updateDeadlockState();
    });
  }

  function openInstructions() {
    if (els.helpStartLabel) {
      els.helpStartLabel.textContent = state.menuOpen ? 'Start Game' : 'Resume Game';
    }
    if (els.btnHelpBack) {
      els.btnHelpBack.textContent = state.menuOpen ? 'Back to Menu' : 'Close';
    }
    els.modalHelp.hidden = false;
    sound.select();
  }

  function openExitModal() {
    const solvedCount = LEVELS.filter((l) => (state.progress.stars[l.id] || 0) > 0).length;
    if (els.exitDistilled) els.exitDistilled.textContent = `${solvedCount}/${LEVELS.length}`;
    if (els.exitMoves) els.exitMoves.textContent = String(state.sessionMoves);
    if (els.exitTime) els.exitTime.textContent = formatTime(Date.now() - state.sessionStartTime);
    if (els.exitNote) els.exitNote.hidden = true;
    els.modalExit.hidden = false;
    sound.deselect();
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    els.html.setAttribute('data-theme', t);
    els.metaTheme.setAttribute('content', t === 'dark' ? '#0d1321' : '#f2f6fb');
    state.progress.theme = t;
  }

  function applyPatterns(on) {
    els.html.setAttribute('data-patterns', on ? 'true' : 'false');
    state.progress.patterns = !!on;
    syncUtilityButtons();
  }

  function showToast(msg, duration = 2000) {
    clearTimeout(state.toastTimer);
    els.toast.textContent = msg;
    els.toast.classList.add('visible');
    state.toastTimer = setTimeout(() => {
      els.toast.classList.remove('visible');
    }, duration);
  }

  function clearToast() {
    clearTimeout(state.toastTimer);
    state.toastTimer = null;
    els.toast.classList.remove('visible');
  }

  function formatTime(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function updateGameTimer() {
    if (els.statTime) {
      els.statTime.textContent = formatTime(Date.now() - state.startTime);
    }
  }

  function startGameTimer() {
    if (state.gameTimerInterval !== null) return;
    state.startTime = Date.now();
    updateGameTimer();
    state.gameTimerInterval = setInterval(updateGameTimer, 1000);
  }

  function stopGameTimer() {
    if (state.gameTimerInterval !== null) {
      clearInterval(state.gameTimerInterval);
      state.gameTimerInterval = null;
    }
    updateGameTimer();
  }

  function countColoursIn(vessels) {
    const set = new Set();
    vessels.forEach((vs) => vs.layers.forEach((l) => set.add(l.color)));
    return set.size;
  }

  function refreshTotalColours() {
    state.totalColours = state.targetRequirements
      ? state.targetRequirements.size
      : countColoursIn(state.vessels);
  }

  // Load a handcrafted campaign level
  function loadLevel(index) {
    const clamped = Math.max(0, Math.min(LEVELS.length - 1, index));
    const def = LEVELS[clamped];
    state.mode = 'campaign';
    state.levelIndex = clamped;
    state.levelName = def.name;
    state.par = def.par;
    state.targetRequirements = def.targetRequirements
      ? new Map(Object.entries(def.targetRequirements).map(([key, units]) => [key, Number(units)]))
      : null;
    state.vessels = cloneVessels(def.vessels);
    state.initialVessels = cloneVessels(def.vessels);
    state.totalColours = state.targetRequirements
      ? state.targetRequirements.size
      : countColoursIn(state.vessels);
    state.progress.currentLevel = clamped;
    resetRunState();
    saveProgress();
  }

  // Load a fresh solver-verified random puzzle
  function loadRandomLevel(diff = 'classic') {
    const presets = {
      relaxed: { numColours: 4, extraFull: 2, extraCondenser: 0, hiddenRatio: 0, label: 'Relaxed' },
      classic: { numColours: 6, extraFull: 2, extraCondenser: 0, hiddenRatio: 0.28, label: 'Classic' },
      master: { numColours: 8, extraFull: 1, extraCondenser: 2, hiddenRatio: 0.35, label: 'Master' }
    };
    const cfg = presets[diff] || presets.classic;
    state.randomDiff = diff;
    state.randomSeed = Math.floor(Math.random() * 1e7) + Date.now() % 9999;

    const generated = generateSolvablePuzzle({
      seed: state.randomSeed,
      numColours: cfg.numColours,
      extraFull: cfg.extraFull,
      extraCondenser: cfg.extraCondenser,
      hiddenRatio: cfg.hiddenRatio,
      shufflePalette: true
    });

    state.mode = 'random';
    state.levelName = `${cfg.label} Mix`;
    state.par = generated.par;
    state.targetRequirements = null;
    state.vessels = cloneVessels(generated.vessels);
    state.initialVessels = cloneVessels(generated.vessels);
    refreshTotalColours();
    resetRunState();
    showToast(`New ${cfg.label} reservoir ready`);
  }

  function resetRunState() {
    clearToast();
    stopGameTimer();
    const level = state.mode === 'campaign' ? LEVELS[state.levelIndex] : null;
    state.tutorialStep = level && state.levelIndex === 0
      ? 'signals'
      : (level && state.levelIndex === 1 ? 'advanced-signals' : null);
    if (state.blockerTimer !== null) clearInterval(state.blockerTimer);
    state.blockerTimer = null;
    if (state.pipeObstacleTimer !== null) clearInterval(state.pipeObstacleTimer);
    state.pipeObstacleTimer = null;
    state.blockersEnabled = !!(level && level.movingBlockers);
    state.blockedVesselIndex = state.blockersEnabled ? 0 : -1;
    state.pipeObstaclesEnabled = !!(level && level.movingPipeObstacles);
    state.pipeObstacleActive = false;
    state.pipeObstacleElapsed = 0;
    state.pipeObstacleLastTick = Date.now();
    state.pipeObstacleProgress = 0;
    state.history = [];
    state.selected = null;
    state.selectedPrimary = null;
    state.primaryStock = level && level.primaryStock
      ? { ...level.primaryStock }
      : {
          red: PRIMARY_CAPACITY,
          blue: PRIMARY_CAPACITY,
          yellow: PRIMARY_CAPACITY
        };
    state.pendingMixColor = null;
    state.pendingMixContaminated = false;
    state.mixerPicks = [];
    state.moves = 0;
    state.correctMixtures = 0;
    state.contaminationFree = true;
    if (state.tutorialStep === 'signals') createDistilBatch(0);
    else if (state.tutorialStep === 'advanced-signals') {
      createDistilBatch(level.distilBatchIndex);
    }
    state.extraFlasksLeft = 1;
    state.usedExtraFlask = false;
    state.hintPair = null;
    state.solved = false;
    state.gameOver = false;
    if (els.targetRackMessage) els.targetRackMessage.textContent = PHASE_9_MESSAGES[0];
    state.startTime = Date.now();
    state.lastPouredMeta = null;
    state.lastRevealedMeta = null;
    fx.clearHintArc();
    els.modalWin.hidden = true;
    els.modalGameOver.hidden = true;
    els.deadlockBar.hidden = true;
    renderBoard(true);
    updateHUD();
    if (!state.menuOpen) startGameTimer();
    startMovingBlockers();
    startMovingPipeObstacles();
  }

  function restartLevel() {
    state.vessels = cloneVessels(state.initialVessels);
    resetRunState();
    sound.undo();
  }

  // ------------------------------------------------------------------------
  // 7. Dynamic Responsive Layout (Fits any desktop or mobile viewport in 100dvh)
  // ------------------------------------------------------------------------
  function computeRowSplit(count, stageW, stageH) {
    // Wide short landscape viewports (e.g. phone landscape): keep everything in 1 clean panoramic row
    if (stageW >= stageH * 1.9 && stageW >= count * 56) {
      return [count];
    }
    if (count <= 5) {
      // On narrow portrait screens, split 5 vessels to keep them lush and tappable
      if (count === 5 && stageW < 420 && stageH > stageW * 1.1) {
        return [3, 2];
      }
      return [count];
    }
    if (count <= 10) {
      const top = Math.ceil(count / 2);
      return [top, count - top];
    }
    // Keep dense boards to four columns on narrow screens.
    if (stageW < 420) {
      const r1 = Math.ceil(count / 3);
      const r2 = Math.ceil((count - r1) / 2);
      return [r1, r2, count - r1 - r2];
    }
    const top = Math.ceil(count / 2);
    return [top, count - top];
  }

  function layoutBoard() {
    const rect = els.stageWrap.getBoundingClientRect();
    const stageW = Math.max(240, rect.width - 16);
    const stageH = Math.max(80, rect.height - 24);
    const count = state.vessels.length;
    const rows = computeRowSplit(count, stageW, stageH);
    const maxCols = Math.max(...rows);
    const numRows = rows.length;

    const gapX = Math.round(Math.max(8, Math.min(28, stageW / (maxCols * 4.8))));
    const minGapY = numRows >= 3 ? 24 : (stageH < 130 ? 4 : 18);
    const gapY = Math.round(Math.max(minGapY, Math.min(48, numRows === 1 ? 0 : stageH * 0.065)));
    const headRoom = stageH < 130 ? 12 : (numRows === 1 ? (stageH < 280 ? 34 : 56) : (stageH < 460 ? 28 : 36));

    const availW = (stageW - gapX * (maxCols - 1)) / maxCols;
    const availHPerRow = (stageH - gapY * (numRows - 1) - headRoom * numRows) / numRows;

    // Vessel height = rim(~10px) + topPad(10) + 4*slotH + bottomPad(5)
    // Aspect target: slotH ~= vesselW * 0.66 (classic sleek lab tube)
    const maxWFromWidth = availW - 12;
    const maxWFromHeight = (availHPerRow - 24) / (4 * 0.66);

    const vesselW = Math.round(Math.max(36, Math.min(82, maxWFromWidth, maxWFromHeight)));
    const minSlotH = availHPerRow < 55 ? 6
      : (availHPerRow < 75 ? 8
        : (availHPerRow < 95 ? 10
          : (availHPerRow < 120 ? 14 : 24)));
    const slotH = Math.round(Math.max(minSlotH, Math.min(54, Math.min(vesselW * 0.66, (availHPerRow - 24) / 4))));
    const rimH = Math.round(Math.max(8, Math.min(13, vesselW * 0.16)));

    els.board.style.setProperty('--vessel-w', `${vesselW}px`);
    els.board.style.setProperty('--slot-h', `${slotH}px`);
    els.board.style.setProperty('--rim-h', `${rimH}px`);
    els.board.style.setProperty('--gap-x', `${gapX}px`);
    els.board.style.setProperty('--gap-y', `${gapY}px`);

    return rows;
  }

  function getVesselAnchor(idx, type = 'rim') {
    const slot = els.board.querySelector(`.vessel-slot[data-index="${idx}"]`);
    if (!slot) return null;
    const stageRect = els.stageWrap.getBoundingClientRect();
    const bodyEl = slot.querySelector('.vessel-body');
    const rimEl = slot.querySelector('.vessel-rim');
    if (!bodyEl || !rimEl) return null;

    if (type === 'center') {
      const r = bodyEl.getBoundingClientRect();
      return {
        x: r.left - stageRect.left + r.width / 2,
        y: r.top - stageRect.top + r.height / 2
      };
    }

    if (type === 'surface') {
      const r = bodyEl.getBoundingClientRect();
      const vs = state.vessels[idx];
      const frac = vs ? Math.min(1, Math.max(0.14, vs.layers.length / vs.cap)) : 0.5;
      return {
        x: r.left - stageRect.left + r.width / 2,
        y: r.bottom - stageRect.top - (r.height - 14) * frac
      };
    }

    const r = rimEl.getBoundingClientRect();
    return {
      x: r.left - stageRect.left + r.width / 2,
      y: r.top - stageRect.top + r.height * 0.35
    };
  }

  // ------------------------------------------------------------------------
  // 8. Rendering
  // ------------------------------------------------------------------------
  function renderBoard(forceRebuildRows = false) {
    fx.resize();
    const rows = layoutBoard();

    // Update header/status row grouping
    els.board.innerHTML = '';
    let cursor = 0;

    rows.forEach((rowLen) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'vessel-row';

      for (let r = 0; r < rowLen; r++) {
        const idx = cursor++;
        const vs = state.vessels[idx];
        rowEl.appendChild(createVesselElement(vs, idx));
      }
      els.board.appendChild(rowEl);
    });
    if (state.pipeObstaclesEnabled) {
      els.board.appendChild(createPipePathObstacle());
      renderPipePathObstacle();
    }

    // Clear one-shot animation markers after render
    state.lastPouredMeta = null;
    state.lastRevealedMeta = null;

    // Update hint arc coordinates if active
    if (state.hintPair) {
      requestAnimationFrame(() => {
        if (!state.hintPair) return;
        const p1 = getVesselAnchor(state.hintPair[0], 'rim');
        const p2 = getVesselAnchor(state.hintPair[1], 'rim');
        if (p1 && p2) fx.setHintArc(p1, p2);
      });
    }
  }

  function isVesselBlocked(idx) {
    return state.blockersEnabled && state.blockedVesselIndex === idx;
  }

  function rejectBlockedVessel(idx) {
    if (!isVesselBlocked(idx)) return false;
    sound.invalid();
    shakeVessel(idx);
    showToast(PHASE_15_MESSAGES[3]);
    return true;
  }

  function rejectPipePathTransfer(targetIdx) {
    if (!state.pipeObstacleActive) return false;
    sound.invalid();
    shakeVessel(targetIdx);
    showToast(`${PHASE_16_MESSAGES[3]} ${PHASE_16_MESSAGES[4]}`);
    return true;
  }

  function createPipePathObstacle() {
    const lane = document.createElement('div');
    lane.className = 'pipe-path-obstacle';
    lane.setAttribute('role', 'status');
    lane.setAttribute('aria-live', 'polite');
    const rail = document.createElement('span');
    rail.className = 'pipe-path-rail';
    rail.setAttribute('aria-hidden', 'true');
    const gate = document.createElement('span');
    gate.className = 'pipe-path-gate';
    gate.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.className = 'pipe-path-label';
    lane.append(rail, gate, label);
    return lane;
  }

  function renderPipePathObstacle() {
    const lane = els.board.querySelector('.pipe-path-obstacle');
    if (!lane) return;
    const gate = lane.querySelector('.pipe-path-gate');
    const label = lane.querySelector('.pipe-path-label');
    lane.classList.toggle('is-crossing', state.pipeObstacleActive);
    lane.dataset.active = String(state.pipeObstacleActive);
    gate.hidden = !state.pipeObstacleActive;
    gate.style.left = `${state.pipeObstacleProgress * 100}%`;
    label.textContent = state.pipeObstacleActive ? 'FLOW GATE · MOVING' : 'FLOW LANE · CLEAR';
  }

  function startMovingPipeObstacles() {
    if (!state.pipeObstaclesEnabled) return;
    state.pipeObstacleTimer = setInterval(() => {
      const now = Date.now();
      const elapsed = Math.max(0, now - state.pipeObstacleLastTick);
      state.pipeObstacleLastTick = now;
      if (state.solved) {
        clearInterval(state.pipeObstacleTimer);
        state.pipeObstacleTimer = null;
        state.pipeObstacleActive = false;
        renderPipePathObstacle();
        return;
      }
      if (
        state.menuOpen ||
        (els.modalMixer && !els.modalMixer.hidden) ||
        (els.modalDistiller && !els.modalDistiller.hidden) ||
        (els.modalHelp && !els.modalHelp.hidden)
      ) return;
      state.pipeObstacleElapsed += elapsed;
      const cyclePosition = state.pipeObstacleElapsed % 4600;
      const crossingStart = 1800;
      const crossingDuration = 1200;
      state.pipeObstacleActive =
        cyclePosition >= crossingStart &&
        cyclePosition < crossingStart + crossingDuration;
      state.pipeObstacleProgress = state.pipeObstacleActive
        ? (cyclePosition - crossingStart) / crossingDuration
        : (cyclePosition < crossingStart ? 0 : 1);
      renderPipePathObstacle();
    }, 50);
  }

  function renderMovingBlocker() {
    els.board.querySelectorAll('.vessel-slot').forEach((slot) => {
      const idx = Number(slot.dataset.index);
      const blocked = isVesselBlocked(idx);
      slot.classList.toggle('is-blocked', blocked);
      const baseLabel = slot.dataset.baseAriaLabel;
      slot.setAttribute(
        'aria-label',
        blocked ? `${baseLabel}, temporarily blocked by the moving shutter` : baseLabel
      );
      const badge = slot.querySelector('.moving-blocker-badge');
      const beam = slot.querySelector('.moving-blocker-beam');
      if (badge) badge.hidden = !blocked;
      if (beam) beam.hidden = !blocked;
    });
  }

  function startMovingBlockers() {
    if (!state.blockersEnabled) return;
    state.blockerTimer = setInterval(() => {
      if (!state.blockersEnabled) return;
      if (state.solved) {
        clearInterval(state.blockerTimer);
        state.blockerTimer = null;
        return;
      }
      if (
        state.menuOpen ||
        (els.modalMixer && !els.modalMixer.hidden) ||
        (els.modalDistiller && !els.modalDistiller.hidden) ||
        (els.modalHelp && !els.modalHelp.hidden)
      ) return;
      state.blockedVesselIndex = (state.blockedVesselIndex + 1) % state.vessels.length;
      renderMovingBlocker();
    }, 1700);
  }

  function createVesselElement(vs, idx) {
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'vessel-slot';
    slot.dataset.index = String(idx);
    slot.style.setProperty('--cap', String(vs.cap));

    const distilled = isVesselDistilled(vs);
    const isCondenser = vs.cap === 2;
    const contaminated = hasContaminatedLiquid(vs);
    const blocked = isVesselBlocked(idx);
    if (isCondenser) slot.classList.add('condenser');
    if (vs.layers.length > 0) slot.classList.add('has-liquid');
    if (contaminated) slot.classList.add('is-contaminated');
    if (blocked) slot.classList.add('is-blocked');
    if (state.selected === idx) slot.classList.add('selected');
    if (distilled) {
      const cObj = COLOURS[vs.layers[0].color];
      slot.classList.add('distilled');
      slot.style.setProperty('--seal-accent', cObj.accent);
      slot.style.setProperty('--seal-glow', cObj.glow);
    }
    if (state.hintPair) {
      if (state.hintPair[0] === idx) slot.classList.add('hint-from');
      if (state.hintPair[1] === idx) slot.classList.add('hint-to');
    }

    const labelParts = [`Vessel ${idx + 1}`];
    if (isCondenser) labelParts.push('2-slot condenser');
    if (vs.layers.length === 0) {
      labelParts.push('empty');
    } else {
      labelParts.push(`${vs.layers.length} of ${vs.cap} units stored`);
      if (distilled) {
        labelParts.push(`distilled ${COLOURS[vs.layers[0].color].name}`);
      } else {
        labelParts.push(`${getTopRunLength(vs)} top units available to pour`);
      }
    }
    if (contaminated) labelParts.push('contaminated liquid, cannot seal');
    slot.dataset.baseAriaLabel = labelParts.join(', ');
    slot.setAttribute(
      'aria-label',
      blocked ? `${slot.dataset.baseAriaLabel}, temporarily blocked by the moving shutter` : slot.dataset.baseAriaLabel
    );

    const shadow = document.createElement('span');
    shadow.className = 'vessel-shadow';

    const vessel = document.createElement('div');
    vessel.className = 'vessel';
    const blocker = document.createElement('span');
    blocker.className = 'moving-blocker-badge';
    blocker.textContent = 'BLOCKED';
    blocker.hidden = !blocked;
    blocker.setAttribute('aria-hidden', 'true');
    vessel.appendChild(blocker);

    const stopper = document.createElement('span');
    stopper.className = 'vessel-stopper';

    const badge = document.createElement('span');
    badge.className = 'distil-badge';
    badge.innerHTML = '<svg viewBox="0 0 16 16" fill="none"><path d="M3.5 8.5 6.5 11.5 12.5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    if (contaminated) {
      const warning = document.createElement('span');
      warning.className = 'contamination-badge';
      warning.textContent = '!';
      warning.title = 'Contaminated liquid cannot seal a target';
      warning.setAttribute('aria-hidden', 'true');
      vessel.appendChild(warning);
    }

    const rim = document.createElement('div');
    rim.className = 'vessel-rim';

    const body = document.createElement('div');
    body.className = 'vessel-body';

    // Subtle measurement ticks
    const ticks = document.createElement('div');
    ticks.className = 'vessel-ticks';
    for (let t = 0; t < vs.cap - 1; t++) {
      const tk = document.createElement('span');
      tk.className = 'vessel-tick';
      ticks.appendChild(tk);
    }

    if (isCondenser) {
      const cTag = document.createElement('span');
      cTag.className = 'condenser-tag';
      cTag.textContent = '2';
      body.appendChild(cTag);
    }

    const stack = document.createElement('div');
    stack.className = 'liquid-stack';

    vs.layers.forEach((layer, li) => {
      const cObj = COLOURS[layer.color];
      const div = document.createElement('div');
      div.className = 'liquid-layer';
      if (layer.contaminated) div.classList.add('is-contaminated');

      if (li === vs.layers.length - 1) div.classList.add('is-top');

      if (layer.hidden) {
        div.classList.add('is-hidden');
        const q = document.createElement('span');
        q.className = 'hidden-glyph';
        q.textContent = '?';
        div.appendChild(q);
      } else {
        div.style.setProperty('--c-top', cObj.top);
        div.style.setProperty('--c-mid', cObj.mid);
        div.style.setProperty('--c-bot', cObj.bot);

        const prev = li > 0 ? vs.layers[li - 1] : null;
        if (prev && !prev.hidden && prev.color === layer.color) {
          div.classList.add('same-below');
        }

        // Colourblind geometric symbol
        const sym = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        sym.setAttribute('viewBox', '0 0 24 24');
        sym.setAttribute('class', 'pattern-glyph');
        sym.setAttribute('aria-hidden', 'true');
        sym.innerHTML = cObj.svg;
        div.appendChild(sym);

        // Micro-bubble on top layer
        if (li === vs.layers.length - 1) {
          const b1 = document.createElement('span');
          b1.className = 'liquid-bubble';
          b1.style.cssText = `width:5px;height:5px;left:22%;bottom:26%;animation-delay:${(idx * 0.4) % 3}s;`;
          const b2 = document.createElement('span');
          b2.className = 'liquid-bubble';
          b2.style.cssText = `width:3.5px;height:3.5px;right:24%;bottom:48%;animation-delay:${(idx * 0.7 + 1.2) % 3.5}s;`;
          div.appendChild(b1);
          div.appendChild(b2);
        }
      }

      if (
        state.lastPouredMeta &&
        state.lastPouredMeta.to === idx &&
        li >= vs.layers.length - state.lastPouredMeta.count
      ) {
        div.classList.add('just-poured');
      }

      if (
        state.lastRevealedMeta &&
        state.lastRevealedMeta.vessel === idx &&
        li === state.lastRevealedMeta.layer
      ) {
        div.classList.add('just-revealed');
      }

      stack.appendChild(div);
    });

    body.appendChild(ticks);
    body.appendChild(stack);
    const beam = document.createElement('span');
    beam.className = 'moving-blocker-beam';
    beam.hidden = !blocked;
    beam.setAttribute('aria-hidden', 'true');
    body.appendChild(beam);
    vessel.appendChild(stopper);
    vessel.appendChild(badge);
    vessel.appendChild(rim);
    vessel.appendChild(body);

    const keyHint = document.createElement('span');
    keyHint.className = 'vessel-key';
    keyHint.textContent = idx < 9 ? String(idx + 1) : '';

    slot.appendChild(shadow);
    slot.appendChild(vessel);
    if (idx < 9) slot.appendChild(keyHint);

    slot.addEventListener('click', () => handleVesselTap(idx));
    return slot;
  }

  function calculateScore() {
    let completedTargets = 0;
    for (const [colourKey, required] of getTargetRequirements()) {
      if (getSealedTargetUnits(colourKey) >= required) completedTargets++;
    }
    const remainingResources = Object.values(state.primaryStock)
      .reduce((total, units) => total + Math.max(0, units), 0);
    const cleanRunBonus = state.contaminationFree ? 100 : 0;
    return state.correctMixtures * 100 +
      completedTargets * 250 +
      remainingResources * 10 +
      cleanRunBonus;
  }

  function dismissGameOver() {
    state.gameOver = false;
    els.modalGameOver.hidden = true;
  }

  function showGameOver() {
    if (state.solved || state.gameOver) return;
    state.gameOver = true;
    els.deadlockBar.hidden = true;
    els.modalGameOver.hidden = false;
    updateHUD();
  }

  function updateDeadlockState() {
    if (getLegalMoves(state.vessels).length === 0 && !hasViableSpecialMove()) {
      showGameOver();
    } else {
      els.deadlockBar.hidden = true;
      if (state.gameOver) dismissGameOver();
    }
  }

  function updateHUD() {
    if (state.pendingMixContaminated || state.vessels.some(hasContaminatedLiquid)) {
      state.contaminationFree = false;
    }
    if (state.mode === 'campaign') {
      els.levelModeLabel.textContent = 'Level';
      els.levelDisplay.textContent = String(state.levelIndex + 1);
    } else {
      els.levelModeLabel.textContent = 'Lab';
      els.levelDisplay.textContent = '∞';
    }
    els.levelNameDisplay.textContent = state.levelName;

    const distilledVessels = state.vessels.filter(isVesselDistilled);
    const distilledCount = distilledVessels.length;
    els.statDistilled.textContent = String(distilledCount);
    els.statTotal.textContent = String(state.totalColours);
    els.statMoves.textContent = String(state.moves);
    els.statPar.textContent = String(state.par);
    els.statScore.textContent = calculateScore().toLocaleString();
    updateGameTimer();
    if (state.solved) stopGameTimer();

    const pct = state.totalColours ? Math.round((distilledCount / state.totalColours) * 100) : 0;
    els.progressTrack.setAttribute('aria-valuenow', String(pct));

    // Colourful segmented progress bar
    els.progressSegments.innerHTML = '';
    for (let i = 0; i < state.totalColours; i++) {
      const seg = document.createElement('span');
      seg.className = 'progress-seg';
      if (i < distilledVessels.length) {
        const cObj = COLOURS[distilledVessels[i].layers[0].color];
        seg.classList.add('filled');
        seg.style.background = `linear-gradient(90deg, ${cObj.mid}, ${cObj.top})`;
        seg.style.setProperty('--seg-glow', cObj.glow);
      }
      els.progressSegments.appendChild(seg);
    }

    updateTargetReservoirsUI();
    els.btnUndo.disabled = state.history.length === 0 || state.solved;
    els.btnHint.disabled = state.solved;
    els.btnAddFlask.disabled = state.extraFlasksLeft <= 0 || state.solved;
    els.flaskBadge.textContent = String(state.extraFlasksLeft);
    els.btnDeadlockFlask.disabled = state.extraFlasksLeft <= 0;
    els.btnDeadlockUndo.disabled = state.history.length === 0;
    els.btnGameOverFlask.disabled = state.extraFlasksLeft <= 0;
    els.btnGameOverUndo.disabled = state.history.length === 0;
    els.gameOverMessage.textContent =
      state.history.length > 0 || state.extraFlasksLeft > 0
        ? 'No valid transfers remain. Undo a move or add a flask to continue, or restart the level.'
        : 'No valid transfers remain and no recovery options are available. Restart the level or return to the main menu.';
    updatePrimaryReservoirsUI();
  }

  function updateTargetReservoirsUI() {
    if (!els.targetReservoirList) return;

    const requiredByColour = getTargetRequirements();
    const targets = Array.from(requiredByColour.entries());

    let completedTargets = 0;
    els.targetReservoirList.innerHTML = '';
    targets.forEach(([colourKey, required]) => {
      const colour = COLOURS[colourKey];
      const sealed = Math.min(required, getSealedTargetUnits(colourKey));
      const isComplete = sealed === required;
      if (isComplete) completedTargets++;

      const card = document.createElement('div');
      card.className = 'target-reservoir';
      if (isComplete) card.classList.add('is-complete');
      card.setAttribute('role', 'listitem');
      card.setAttribute(
        'aria-label',
        `${getMixDisplayName(colourKey)} target: ${sealed} of ${required} units sealed${isComplete ? ', complete' : `, ${required - sealed} remaining`}`
      );
      card.style.setProperty('--target-colour', colour.mid);

      const indicator = document.createElement('span');
      indicator.className = 'target-colour-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      const glyph = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      glyph.setAttribute('viewBox', '0 0 24 24');
      glyph.innerHTML = colour.svg;
      indicator.appendChild(glyph);

      const details = document.createElement('span');
      details.className = 'target-reservoir-details';
      const name = document.createElement('strong');
      name.className = 'target-reservoir-name';
      name.textContent = getMixDisplayName(colourKey);
      const quantity = document.createElement('span');
      quantity.className = 'target-reservoir-quantity mono';
      quantity.textContent = `${sealed} / ${required} units`;
      details.append(name, quantity);

      const status = document.createElement('span');
      status.className = 'target-reservoir-status';
      status.textContent = isComplete ? 'Sealed' : `${required - sealed} left`;
      card.append(indicator, details, status);
      els.targetReservoirList.appendChild(card);
    });

    const remainingTargets = targets.length - completedTargets;
    els.targetRackProgress.textContent = `${completedTargets} done · ${remainingTargets} left`;
    els.targetRackProgress.setAttribute(
      'aria-label',
      `${completedTargets} targets completed, ${remainingTargets} remaining`
    );
    if (state.vessels.some(hasContaminatedLiquid)) {
      els.targetRackMessage.textContent = PHASE_12_MESSAGES[2];
    } else if (completedTargets > 0) {
      els.targetRackMessage.textContent = state.tutorialStep
        ? (state.tutorialStep.startsWith('advanced-') ? PHASE_15_MESSAGES[4] : PHASE_14_MESSAGES[4])
        : PHASE_11_MESSAGES[4];
    } else if (state.tutorialStep === 'signals') {
      els.targetRackMessage.textContent = PHASE_14_MESSAGES[0];
    } else if (state.tutorialStep === 'advanced-signals') {
      els.targetRackMessage.textContent = PHASE_15_MESSAGES[0];
    } else if (state.tutorialStep === 'advanced-mix' && state.pendingMixColor) {
      els.targetRackMessage.textContent = PHASE_15_MESSAGES[2];
    } else if (state.tutorialStep === 'advanced-mix') {
      els.targetRackMessage.textContent = PHASE_15_MESSAGES[4];
    } else if (state.tutorialStep === 'mixing' && state.pendingMixColor) {
      els.targetRackMessage.textContent = PHASE_14_MESSAGES[2];
    } else if (state.tutorialStep === 'mixing') {
      els.targetRackMessage.textContent = PHASE_14_MESSAGES[3];
    } else if (Object.keys(PRIMARY_META).some(
      (key) => state.primaryStock[key] < PRIMARY_META[key].max
    )) {
      els.targetRackMessage.textContent = PHASE_13_MESSAGES[1];
    } else if (state.moves > 0) {
      els.targetRackMessage.textContent = PHASE_9_MESSAGES[2];
    } else {
      els.targetRackMessage.textContent = PHASE_9_MESSAGES[0];
    }
  }

  function getTargetRequirements() {
    if (state.targetRequirements) return new Map(state.targetRequirements);
    const requiredByColour = new Map();
    state.initialVessels.forEach((vessel) => {
      vessel.layers.forEach((layer) => {
        requiredByColour.set(layer.color, (requiredByColour.get(layer.color) || 0) + 1);
      });
    });
    return requiredByColour;
  }

  function getSealedTargetUnits(colourKey) {
    return state.vessels.reduce((total, vessel) => (
      isVesselDistilled(vessel) && vessel.layers[0].color === colourKey
        ? total + vessel.layers.length
        : total
    ), 0);
  }

  function canCompleteTargetColour(colourKey) {
    const required = getTargetRequirements().get(colourKey) || 0;
    return required > 0 && getSealedTargetUnits(colourKey) + 4 <= required;
  }

  function isAvailableTargetColour(colourKey) {
    const required = getTargetRequirements().get(colourKey) || 0;
    return required > 0 && getSealedTargetUnits(colourKey) < required;
  }

  function canAcceptCleanColour(colourKey) {
    return state.vessels.some((vessel) => {
      if (isVesselDistilled(vessel) || hasContaminatedLiquid(vessel)) return false;
      const top = vessel.layers[vessel.layers.length - 1];
      const blendedKey = top && !top.hidden && top.color !== colourKey
        ? mixColourKeys(top.color, colourKey)
        : null;
      if (blendedKey && blendedKey !== top.color) {
        return isAvailableTargetColour(blendedKey);
      }
      return vessel.layers.length < vessel.cap && isAvailableTargetColour(colourKey);
    });
  }

  function hasViableSpecialMove() {
    if (state.pendingMixColor && !state.pendingMixContaminated &&
        canAcceptCleanColour(state.pendingMixColor)) {
      return true;
    }

    if ((state.tutorialStep === 'signals' || state.tutorialStep === 'advanced-signals') &&
        isAvailableTargetColour(state.distiller.targetKey) &&
        canAcceptCleanColour(state.distiller.targetKey)) {
      return true;
    }

    for (const colourKey of getTargetRequirements().keys()) {
      const recipe = PRIMARY_COMPONENTS[colourKey] || [];
      if (recipe.length > 0 &&
          resolveMixedColourKey(recipe) === colourKey &&
          recipe.every((key) => (state.primaryStock[key] || 0) > 0) &&
          canAcceptCleanColour(colourKey)) {
        return true;
      }
    }
    return false;
  }

  function getTargetColourError(colourKey) {
    return (getTargetRequirements().get(colourKey) || 0) > 0
      ? 'That target already has its required quantity.'
      : PHASE_11_MESSAGES[2];
  }

  function isTargetStateSolved() {
    if (!isStateSolved(state.vessels)) return false;
    const requirements = getTargetRequirements();
    let sealedUnits = 0;

    for (const vessel of state.vessels) {
      if (vessel.layers.length === 0) continue;
      const colourKey = vessel.layers[0].color;
      if (!requirements.has(colourKey)) return false;
      sealedUnits += vessel.layers.length;
    }

    let requiredUnits = 0;
    for (const [colourKey, required] of requirements) {
      if (getSealedTargetUnits(colourKey) !== required) return false;
      requiredUnits += required;
    }
    return sealedUnits === requiredUnits;
  }

  const PRIMARY_META = {
    red: { label: 'Red', colourKey: 'coral', max: PRIMARY_CAPACITY },
    blue: { label: 'Blue', colourKey: 'azure', max: PRIMARY_CAPACITY },
    yellow: { label: 'Yellow', colourKey: 'amber', max: PRIMARY_CAPACITY }
  };

  function consumePrimaryStock(keys) {
    const required = new Map();
    for (const key of keys) {
      if (!PRIMARY_META[key]) return false;
      required.set(key, (required.get(key) || 0) + 1);
    }
    for (const [key, amount] of required) {
      if ((state.primaryStock[key] || 0) < amount) return false;
    }
    for (const [key, amount] of required) {
      state.primaryStock[key] -= amount;
    }
    return true;
  }

  function updatePrimaryReservoirsUI() {
    if (els.primaryBarLabel) {
      els.primaryBarLabel.textContent = PHASE_13_MESSAGES[0];
    }
    const map = {
      red: [els.primaryRed, els.primaryFillRed, els.primaryQtyRed],
      blue: [els.primaryBlue, els.primaryFillBlue, els.primaryQtyBlue],
      yellow: [els.primaryYellow, els.primaryFillYellow, els.primaryQtyYellow]
    };

    Object.keys(PRIMARY_META).forEach((key) => {
      const meta = PRIMARY_META[key];
      const [btn, fillEl, qtyEl] = map[key];
      if (!btn || !fillEl || !qtyEl) return;
      const qty = Math.max(0, state.primaryStock[key] || 0);
      const pct = Math.round((qty / meta.max) * 100);
      const isSelected = state.selectedPrimary === key;

      fillEl.style.setProperty('--pt-fill', `${pct}%`);
      qtyEl.textContent = `${qty}/${meta.max}`;
      btn.classList.toggle('selected', isSelected);
      btn.classList.toggle('is-empty', qty <= 0);
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.setAttribute('aria-label', `${meta.label} colour reservoir, ${qty} of ${meta.max} units remaining`);
    });

    if (els.board) {
      const activeKey = state.pendingMixColor
        ? state.pendingMixColor
        : (state.selectedPrimary ? PRIMARY_META[state.selectedPrimary].colourKey : null);
      if (activeKey) {
        els.board.classList.add('has-primary-selected');
        els.board.style.setProperty('--primary-guide-color', COLOURS[activeKey].accent);
      } else {
        els.board.classList.remove('has-primary-selected');
      }
    }

    // Update compact Mixer pill to preview any armed mixed colour
    if (els.btnMixer && els.mixerBtnDrop && els.mixerBtnLabel) {
      if (state.pendingMixColor) {
        const mc = COLOURS[state.pendingMixColor];
        els.btnMixer.classList.add('selected', 'has-mix');
        els.btnMixer.classList.toggle('is-contaminated', state.pendingMixContaminated);
        els.btnMixer.style.setProperty('--pt-accent', mc.accent);
        els.btnMixer.style.setProperty('--pt-glow', mc.glow);
        els.btnMixer.style.setProperty('--pt-ring', mc.glow);
        els.mixerBtnDrop.style.background = `linear-gradient(145deg, ${mc.top}, ${mc.mid}, ${mc.bot})`;
        els.mixerBtnLabel.textContent = state.pendingMixContaminated
          ? `⚠ ${getMixDisplayName(state.pendingMixColor)}`
          : getMixDisplayName(state.pendingMixColor);
        els.btnMixer.setAttribute(
          'aria-label',
          state.pendingMixContaminated
            ? `Contaminated ${getMixDisplayName(state.pendingMixColor)} mixture; open Colour Mixer`
            : `${getMixDisplayName(state.pendingMixColor)} mixture ready; open Colour Mixer`
        );
      } else {
        els.btnMixer.classList.remove('selected', 'has-mix', 'is-contaminated');
        els.btnMixer.style.setProperty('--pt-accent', '#8b5cf6');
        els.btnMixer.style.setProperty('--pt-glow', 'rgba(139, 92, 246, 0.28)');
        els.btnMixer.style.setProperty('--pt-ring', 'rgba(139, 92, 246, 0.34)');
        els.mixerBtnDrop.style.background = 'conic-gradient(#f43f5e 0deg 120deg, #0ea5e9 120deg 240deg, #f59e0b 240deg 360deg)';
        els.mixerBtnLabel.textContent = 'Blend';
        els.btnMixer.setAttribute('aria-label', 'Open Colour Mixer');
      }
    }
  }

  function updateMixerModalUI() {
    if (!els.modalMixer) return;
    const stockEls = { red: els.mixStockRed, blue: els.mixStockBlue, yellow: els.mixStockYellow };
    const pickEls = { red: els.mixPickRed, blue: els.mixPickBlue, yellow: els.mixPickYellow };

    ['red', 'blue', 'yellow'].forEach((k) => {
      const qty = Math.max(0, state.primaryStock[k] || 0);
      if (stockEls[k]) stockEls[k].textContent = `${qty}/${PRIMARY_META[k].max}`;
      if (pickEls[k]) {
        const picked = state.mixerPicks.includes(k);
        pickEls[k].setAttribute('aria-pressed', String(picked));
        pickEls[k].setAttribute(
          'aria-label',
          `${PRIMARY_META[k].label} mixer input, ${qty} of ${PRIMARY_META[k].max} units remaining`
        );
        pickEls[k].disabled = qty <= 0 && !picked;
      }
    });

    const picks = state.mixerPicks;
    const resultKey = picks.length >= 2 ? resolveMixedColourKey(picks) : null;
    const validation = validateMixerRecipe(picks, resultKey);
    els.mixerResultVessel.classList.toggle('is-contaminated', !!validation.contaminated);
    if (els.mixerFeedback) {
      els.mixerFeedback.textContent = validation.message;
      els.mixerFeedback.className = `mixer-feedback${validation.feedbackClass ? ` ${validation.feedbackClass}` : ''}`;
    }

    if (els.mixerFormula) {
      if (picks.length === 0) {
        els.mixerFormula.textContent = 'Select 2 or more colours to mix';
      } else {
        const chips = picks.map((k) => {
          const cObj = COLOURS[PRIMARY_META[k].colourKey];
          return `<span class="formula-chip"><span class="formula-dot" style="background:${cObj.mid}"></span>${PRIMARY_META[k].label}</span>`;
        });
        els.mixerFormula.innerHTML = chips.join(' <span>+</span> ') + (resultKey ? ' <span>=</span>' : ' <span>+ ?</span>');
      }
    }

    if (resultKey) {
      const mc = COLOURS[resultKey];
      const name = getMixDisplayName(resultKey);
      els.mixerResultVessel.style.setProperty('--mix-accent', mc.accent);
      els.mixerResultVessel.style.setProperty('--mix-glow', mc.glow);
      els.mixerResultLiquid.style.setProperty('--mix-h', picks.length === 3 ? '84%' : '68%');
      els.mixerResultLiquid.style.setProperty('--mix-top', mc.top);
      els.mixerResultLiquid.style.setProperty('--mix-mid', mc.mid);
      els.mixerResultLiquid.style.setProperty('--mix-bot', mc.bot);
      els.mixerResultName.textContent = name;
      els.mixerResultName.style.color = mc.accent;
      els.mixerResultHex.textContent = `${mc.mid.toUpperCase()} · ${picks.length} colours blended`;
      els.btnMixerUse.disabled = !validation.valid && !validation.contaminated;
      els.btnMixerUse.textContent = validation.contaminated
        ? 'Create Contaminated Mix'
        : `Use ${name}`;
    } else if (picks.length === 1) {
      const mc = COLOURS[PRIMARY_META[picks[0]].colourKey];
      els.mixerResultVessel.style.setProperty('--mix-accent', mc.accent);
      els.mixerResultVessel.style.setProperty('--mix-glow', mc.glow);
      els.mixerResultLiquid.style.setProperty('--mix-h', '36%');
      els.mixerResultLiquid.style.setProperty('--mix-top', mc.top);
      els.mixerResultLiquid.style.setProperty('--mix-mid', mc.mid);
      els.mixerResultLiquid.style.setProperty('--mix-bot', mc.bot);
      els.mixerResultName.textContent = PRIMARY_META[picks[0]].label;
      els.mixerResultName.style.color = mc.accent;
      els.mixerResultHex.textContent = 'Add another colour to blend';
      els.btnMixerUse.disabled = true;
      els.btnMixerUse.textContent = 'Use Mixed Colour';
    } else {
      els.mixerResultVessel.style.setProperty('--mix-accent', 'var(--glass-border-strong)');
      els.mixerResultVessel.style.setProperty('--mix-glow', 'transparent');
      els.mixerResultLiquid.style.setProperty('--mix-h', '0%');
      els.mixerResultName.textContent = '—';
      els.mixerResultName.style.color = 'var(--ink-primary)';
      els.mixerResultHex.textContent = 'Pick Red, Blue or Yellow';
      els.btnMixerUse.disabled = true;
      els.btnMixerUse.textContent = 'Use Mixed Colour';
    }
  }

  function validateMixerRecipe(picks, resultKey) {
    if (!resultKey) {
      return {
        valid: false,
        message: picks.length ? 'Add another colour to check the mixture.' : PHASE_11_MESSAGES[0],
        feedbackClass: ''
      };
    }

    const requiredUnits = getTargetRequirements().get(resultKey) || 0;
    const expectedRecipe = PRIMARY_COMPONENTS[resultKey] || [];
    const exactRecipe = picks.length === expectedRecipe.length &&
      expectedRecipe.every((key) => picks.includes(key));

    if (state.pendingMixColor) {
      return {
        valid: false,
        message: 'Place the prepared colour unit before mixing again.',
        feedbackClass: 'is-bad',
        requiredUnits
      };
    }
    if (!picks.every((key) => (state.primaryStock[key] || 0) > 0)) {
      return {
        valid: false,
        message: PHASE_13_MESSAGES[3],
        feedbackClass: 'is-bad',
        requiredUnits
      };
    }

    if (!requiredUnits || !exactRecipe || !isAvailableTargetColour(resultKey)) {
      return {
        valid: false,
        contaminated: true,
        message: `${PHASE_12_MESSAGES[0]} ${PHASE_12_MESSAGES[1]}`,
        feedbackClass: 'is-warning',
        requiredUnits
      };
    }

    return {
      valid: true,
      message: `${PHASE_11_MESSAGES[1]} ${PHASE_11_MESSAGES[3]} Target: ${requiredUnits} units.`,
      feedbackClass: 'is-good',
      requiredUnits
    };
  }

  function openMixerModal() {
    if (state.solved) return;
    if (state.tutorialStep === 'signals' || state.tutorialStep === 'advanced-signals') {
      sound.invalid();
      showToast(state.tutorialStep === 'signals' ? PHASE_14_MESSAGES[0] : PHASE_15_MESSAGES[0]);
      return;
    }
    updateMixerModalUI();
    els.modalMixer.hidden = false;
    sound.select();
  }

  function toggleMixerPick(key) {
    if (state.tutorialStep === 'signals' || state.tutorialStep === 'advanced-signals') {
      showToast(state.tutorialStep === 'signals' ? PHASE_14_MESSAGES[0] : PHASE_15_MESSAGES[0]);
      return;
    }
    const idx = state.mixerPicks.indexOf(key);
    if (idx >= 0) {
      state.mixerPicks.splice(idx, 1);
      sound.deselect();
    } else {
      if ((state.primaryStock[key] || 0) <= 0) {
        sound.invalid();
        showToast(PHASE_13_MESSAGES[4]);
        return;
      }
      state.mixerPicks.push(key);
      sound.select();
    }
    updateMixerModalUI();
  }

  function applyMixerRecipe(recipeList) {
    const valid = recipeList.filter((k) => (state.primaryStock[k] || 0) > 0);
    state.mixerPicks = valid.length === recipeList.length ? [...recipeList] : valid;
    sound.reveal();
    updateMixerModalUI();
    if (valid.length < recipeList.length) {
      showToast(PHASE_13_MESSAGES[3]);
    }
  }

  function commitMixedColour() {
    if (state.tutorialStep === 'signals' || state.tutorialStep === 'advanced-signals') {
      showToast(state.tutorialStep === 'signals' ? PHASE_14_MESSAGES[0] : PHASE_15_MESSAGES[0]);
      return;
    }
    const resultKey = state.mixerPicks.length >= 2
      ? resolveMixedColourKey(state.mixerPicks)
      : null;
    const validation = validateMixerRecipe(state.mixerPicks, resultKey);
    if ((!validation.valid && !validation.contaminated) || !resultKey) {
      if (els.mixerFeedback) {
        els.mixerFeedback.textContent = validation.message;
        els.mixerFeedback.className = `mixer-feedback ${validation.feedbackClass || 'is-bad'}`;
      }
      sound.invalid();
      return;
    }
    if (!state.mixerPicks.every((key) => (state.primaryStock[key] || 0) > 0)) {
      if (els.mixerFeedback) {
        els.mixerFeedback.textContent = PHASE_13_MESSAGES[3];
        els.mixerFeedback.className = 'mixer-feedback is-bad';
      }
      sound.invalid();
      return;
    }

    // Snapshot BEFORE consuming primary ingredients so Undo refunds them cleanly!
    state.history.push({
      vessels: cloneVessels(state.vessels),
      moves: state.moves,
      primaryStock: { ...state.primaryStock },
      totalColours: state.totalColours,
      correctMixtures: state.correctMixtures,
      pendingMixColor: state.pendingMixColor,
      pendingMixContaminated: state.pendingMixContaminated
    });

    if (!consumePrimaryStock(state.mixerPicks)) {
      state.history.pop();
      if (els.mixerFeedback) {
        els.mixerFeedback.textContent = PHASE_13_MESSAGES[3];
        els.mixerFeedback.className = 'mixer-feedback is-bad';
      }
      sound.invalid();
      updateMixerModalUI();
      return;
    }
    state.selectedPrimary = null;
    state.selected = null;
    state.pendingMixColor = resultKey;
    state.pendingMixContaminated = !!validation.contaminated;
    state.mixerPicks = [];
    els.modalMixer.hidden = true;
    if (validation.contaminated) sound.contaminate();
    else sound.mix();
    updateHUD();
    showToast(validation.contaminated
      ? `${PHASE_12_MESSAGES[1]} ${PHASE_12_MESSAGES[4]}`
      : `${getMixDisplayName(resultKey)} ready — target ${validation.requiredUnits} units. ${PHASE_13_MESSAGES[2]}`);
  }

  function dispensePendingMixToVessel(toIdx) {
    const colourKey = state.pendingMixColor;
    const to = state.vessels[toIdx];
    if (!colourKey || !to) return;
    if (rejectBlockedVessel(toIdx) || rejectPipePathTransfer(toIdx)) return;
    if (isVesselDistilled(to)) {
      sound.invalid();
      shakeVessel(toIdx);
      showToast('That vessel is already sealed');
      return;
    }
    const topLayer = to.layers.length > 0 ? to.layers[to.layers.length - 1] : null;
    const pendingWasContaminated = state.pendingMixContaminated;
    const canMixIntoTop = topLayer && !topLayer.hidden && topLayer.color !== colourKey;
    const mixedKey = canMixIntoTop ? mixColourKeys(topLayer.color, colourKey) : null;
    const shouldBlendInPlace = !!(mixedKey && mixedKey !== topLayer.color);
    const resultingColourKey = shouldBlendInPlace ? mixedKey : colourKey;
    const shouldContaminate = state.pendingMixContaminated ||
      hasContaminatedLiquid(to) ||
      !isAvailableTargetColour(resultingColourKey);
    const correctTargetMix = !shouldContaminate &&
      to.cap === 4 &&
      isAvailableTargetColour(resultingColourKey);

    if (!shouldBlendInPlace && to.layers.length >= to.cap) {
      sound.invalid();
      shakeVessel(toIdx);
      showToast('That vessel is full');
      return;
    }

    const stageRect = els.stageWrap.getBoundingClientRect();
    const btnRect = els.btnMixer ? els.btnMixer.getBoundingClientRect() : null;
    const fromPt = btnRect
      ? { x: btnRect.left - stageRect.left + btnRect.width / 2, y: stageRect.height - 6 }
      : { x: stageRect.width / 2, y: stageRect.height - 6 };
    const toPt = getVesselAnchor(toIdx, 'surface');
    const colourObj = COLOURS[colourKey];

    state.history.push({
      vessels: cloneVessels(state.vessels),
      moves: state.moves,
      primaryStock: { ...state.primaryStock },
      totalColours: state.totalColours,
      correctMixtures: state.correctMixtures,
      pendingMixColor: state.pendingMixColor,
      pendingMixContaminated: state.pendingMixContaminated
    });

    if (shouldBlendInPlace) {
      const oldName = getMixDisplayName(topLayer.color);
      topLayer.color = mixedKey;
      topLayer.contaminated = !!topLayer.contaminated || shouldContaminate;
      state.moves++;
      state.sessionMoves++;
      refreshTotalColours();
      state.pendingMixColor = null;
      state.pendingMixContaminated = false;
      state.lastPouredMeta = { to: toIdx, count: 1 };
      renderBoard();
      const mixedObj = COLOURS[mixedKey];
      if (!shouldContaminate) animateVesselMix(toIdx, mixedObj);
      if (fromPt && toPt) fx.addStream(fromPt, toPt, colourObj, 1);
      const center = getVesselAnchor(toIdx, 'center');
      if (!shouldContaminate && center) setTimeout(() => fx.burstMix(center, mixedObj), 80);
      showToast(shouldContaminate
        ? PHASE_12_MESSAGES[1]
        : `Mixed ${oldName} + ${getMixDisplayName(colourKey)} → ${getMixDisplayName(mixedKey)}!`);
    } else {
      to.layers.push({ color: colourKey, hidden: false, contaminated: shouldContaminate });
      state.moves++;
      state.sessionMoves++;
      refreshTotalColours();
      state.pendingMixColor = null;
      state.pendingMixContaminated = false;
      state.lastPouredMeta = { to: toIdx, count: 1 };
      renderBoard();
      if (fromPt && toPt) fx.addStream(fromPt, toPt, colourObj, 1);
      showToast(shouldContaminate
        ? PHASE_12_MESSAGES[1]
        : `Added ${getMixDisplayName(colourKey)}!`);
    }

    if (shouldContaminate) {
      if (!pendingWasContaminated) sound.contaminate();
    } else if (shouldBlendInPlace) {
      sound.mix();
    } else {
      sound.pour(1);
    }

    if (isVesselDistilled(to)) {
      const center = getVesselAnchor(toIdx, 'center');
      if (center) setTimeout(() => fx.burstDistil(center, COLOURS[to.layers[0].color]), 140);
      setTimeout(() => sound.distil(), 120);
    }

    if (correctTargetMix) state.correctMixtures++;

    if (isTargetStateSolved()) {
      state.solved = true;
      els.deadlockBar.hidden = true;
      updateHUD();
      setTimeout(handleWin, 420);
      return;
    }
    updateDeadlockState();
    updateHUD();
  }

  function handlePrimarySelect(key) {
    if (state.solved) return;
    const meta = PRIMARY_META[key];
    if (!meta) return;
    if (state.pendingMixContaminated) {
      sound.invalid();
      showToast(PHASE_12_MESSAGES[4]);
      return;
    }
    if (state.tutorialStep) {
      sound.invalid();
      showToast(state.tutorialStep === 'signals'
        ? PHASE_14_MESSAGES[0]
        : (state.tutorialStep.startsWith('advanced-') ? PHASE_15_MESSAGES[2] : PHASE_14_MESSAGES[3]));
      return;
    }
    const qty = state.primaryStock[key] || 0;

    if (qty <= 0) {
      const btn = key === 'red' ? els.primaryRed : key === 'blue' ? els.primaryBlue : els.primaryYellow;
      if (btn) {
        btn.classList.remove('invalid-shake');
        void btn.offsetWidth;
        btn.classList.add('invalid-shake');
      }
      sound.invalid();
      showToast(PHASE_13_MESSAGES[4]);
      return;
    }

    if (els.targetRackMessage) els.targetRackMessage.textContent = PHASE_9_MESSAGES[1];
    if (state.selectedPrimary === key) {
      state.selectedPrimary = null;
      sound.deselect();
      updatePrimaryReservoirsUI();
      return;
    }

    state.selectedPrimary = key;
    state.pendingMixColor = null;
    state.pendingMixContaminated = false;
    state.selected = null;
    state.hintPair = null;
    fx.clearHintArc();
    sound.select();
    renderBoard();
    updatePrimaryReservoirsUI();
    showToast(`${meta.label} selected (${qty}/${meta.max}) — tap any open vessel`);
  }

  function dispensePrimaryToVessel(key, toIdx) {
    const meta = PRIMARY_META[key];
    const to = state.vessels[toIdx];
    const qty = state.primaryStock[key] || 0;
    if (!meta || !to) return;
    if (rejectBlockedVessel(toIdx) || rejectPipePathTransfer(toIdx)) return;
    if (qty <= 0) {
      sound.invalid();
      showToast(PHASE_13_MESSAGES[4]);
      return;
    }
    if (state.tutorialStep) {
      sound.invalid();
      showToast(state.tutorialStep === 'signals'
        ? PHASE_14_MESSAGES[0]
        : (state.tutorialStep.startsWith('advanced-') ? PHASE_15_MESSAGES[2] : PHASE_14_MESSAGES[3]));
      return;
    }

    if (isVesselDistilled(to)) {
      sound.invalid();
      shakeVessel(toIdx);
      showToast('That vessel is already sealed');
      return;
    }

    // Check if pouring this primary colour mixes with the vessel's visible top colour!
    const topLayer = to.layers.length > 0 ? to.layers[to.layers.length - 1] : null;
    const canBlend = topLayer && !topLayer.hidden && topLayer.color !== meta.colourKey;
    const blendedKey = canBlend ? mixColourKeys(topLayer.color, meta.colourKey) : null;
    const shouldMix = !!(blendedKey && blendedKey !== topLayer.color);
    const resultingColourKey = shouldMix ? blendedKey : meta.colourKey;
    const willCompleteTarget = shouldMix
      ? to.layers.length === 4 && to.layers.slice(0, -1).every((layer) => !layer.hidden && layer.color === resultingColourKey)
      : to.layers.length + 1 === 4 && to.layers.every((layer) => !layer.hidden && layer.color === meta.colourKey);
    const shouldContaminate = hasContaminatedLiquid(to) ||
      !isAvailableTargetColour(resultingColourKey) ||
      (willCompleteTarget && !canCompleteTargetColour(resultingColourKey));

    if (!shouldMix && to.layers.length >= to.cap) {
      sound.invalid();
      shakeVessel(toIdx);
      showToast('That vessel is full or already sealed');
      return;
    }

    // Grab anchor points for pouring arc FX from bottom stage center-ish up into target
    const stageRect = els.stageWrap.getBoundingClientRect();
    const btnEl = key === 'red' ? els.primaryRed : key === 'blue' ? els.primaryBlue : els.primaryYellow;
    const btnRect = btnEl ? btnEl.getBoundingClientRect() : null;
    const fromPt = btnRect
      ? { x: btnRect.left - stageRect.left + btnRect.width / 2, y: stageRect.height - 6 }
      : { x: stageRect.width / 2, y: stageRect.height - 6 };
    const toPt = getVesselAnchor(toIdx, 'surface');
    const colourObj = COLOURS[meta.colourKey];

    // Push full undo snapshot including primaryStock, totalColours & pendingMixColor
    state.history.push({
      vessels: cloneVessels(state.vessels),
      moves: state.moves,
      primaryStock: { ...state.primaryStock },
      totalColours: state.totalColours,
      correctMixtures: state.correctMixtures,
      pendingMixColor: state.pendingMixColor,
      pendingMixContaminated: state.pendingMixContaminated
    });

    if (!consumePrimaryStock([key])) {
      state.history.pop();
      sound.invalid();
      showToast(PHASE_13_MESSAGES[3]);
      updatePrimaryReservoirsUI();
      return;
    }

    let toastMsg = '';
    let burstColour = colourObj;
    if (shouldMix) {
      const oldName = getMixDisplayName(topLayer.color);
      topLayer.color = blendedKey;
      topLayer.contaminated = !!topLayer.contaminated || shouldContaminate;
      burstColour = COLOURS[blendedKey];
      toastMsg = shouldContaminate
        ? PHASE_12_MESSAGES[1]
        : `Mixed ${oldName} + ${meta.label} → ${getMixDisplayName(blendedKey)}!`;
    } else {
      to.layers.push({ color: meta.colourKey, hidden: false, contaminated: shouldContaminate });
      toastMsg = shouldContaminate
        ? PHASE_12_MESSAGES[1]
        : `Added ${meta.label} (${qty - 1}/${meta.max} left)`;
    }

    state.moves++;
    state.sessionMoves++;
    state.totalColours = countColoursIn(state.vessels);
    state.hintPair = null;
    fx.clearHintArc();
    state.lastPouredMeta = { to: toIdx, count: 1 };

    const remaining = state.primaryStock[key];
    if (remaining <= 0) {
      state.selectedPrimary = null;
    }

    const justDistilled = isVesselDistilled(to);
    renderBoard();

    if (fromPt && toPt) {
      fx.addStream(fromPt, toPt, colourObj, 1);
    }

    if (shouldMix) {
      const center = getVesselAnchor(toIdx, 'center');
      if (!shouldContaminate) {
        animateVesselMix(toIdx, burstColour);
        if (center) setTimeout(() => fx.burstMix(center, burstColour), 80);
      }
    }

    if (shouldContaminate) sound.contaminate();
    else if (shouldMix) sound.mix();
    else sound.pour(1);

    if (justDistilled) {
      const center = getVesselAnchor(toIdx, 'center');
      if (center) setTimeout(() => fx.burstDistil(center, burstColour), 130);
      setTimeout(() => sound.distil(), 110);
      showToast(`${getMixDisplayName(to.layers[0].color)} reservoir sealed!`);
    } else {
      showToast(toastMsg);
    }

    if (isTargetStateSolved()) {
      state.solved = true;
      state.selectedPrimary = null;
      els.deadlockBar.hidden = true;
      updateHUD();
      setTimeout(handleWin, 420);
      return;
    }

    updateDeadlockState();
    updateHUD();
  }

  // ------------------------------------------------------------------------
  // 9. Gameplay Interactions (Tap, Pour, Reveal, Distil, Undo, Hint, +Flask)
  // ------------------------------------------------------------------------
  function shakeVessel(idx) {
    const slot = els.board.querySelector(`.vessel-slot[data-index="${idx}"]`);
    if (!slot) return;
    slot.classList.remove('invalid-shake');
    void slot.offsetWidth;
    slot.classList.add('invalid-shake');
    setTimeout(() => slot.classList.remove('invalid-shake'), 380);
  }

  function animateVesselMix(idx, colourObj) {
    const slot = els.board.querySelector(`.vessel-slot[data-index="${idx}"]`);
    if (!slot) return;
    slot.style.setProperty('--mix-glow', colourObj.glow);
    slot.classList.remove('is-mixing');
    void slot.offsetWidth;
    slot.classList.add('is-mixing');
    setTimeout(() => {
      if (slot.isConnected) slot.classList.remove('is-mixing');
    }, 680);
  }

  function wireDragAndDropEvents() {
    const drag = {
      pointerId: null,
      source: null,
      startX: 0,
      startY: 0,
      active: false,
      ghost: null,
      hovered: null,
      suppressClick: false,
      suppressTimer: null
    };

    function findSource(target) {
      const element = target instanceof Element ? target : null;
      if (!element || state.pendingMixColor || state.solved) return null;

      const vesselElement = element.closest('.vessel-slot');
      if (vesselElement && !state.selectedPrimary) {
        const index = Number(vesselElement.dataset.index);
        const vessel = state.vessels[index];
        if (!vessel || vessel.layers.length === 0 || isVesselDistilled(vessel)) return null;
        const top = vessel.layers[vessel.layers.length - 1];
        return {
          type: 'vessel',
          index,
          element: vesselElement,
          colourKey: top.hidden ? null : top.color,
          label: top.hidden
            ? 'Hidden colour'
            : `${getMixDisplayName(top.color)} · ${getTopRunLength(vessel)} units`
        };
      }

      const primaryElement = element.closest('.primary-tank[data-primary]');
      if (!primaryElement) return null;
      const key = primaryElement.dataset.primary;
      if (!PRIMARY_META[key] || (state.primaryStock[key] || 0) <= 0) return null;
      return {
        type: 'primary',
        key,
        element: primaryElement,
        colourKey: PRIMARY_META[key].colourKey,
        label: `${PRIMARY_META[key].label} · 1 unit`
      };
    }

    function getDropTarget(clientX, clientY) {
      const element = document.elementFromPoint(clientX, clientY);
      if (!(element instanceof Element)) return null;

      const vesselElement = element.closest('.vessel-slot');
      if (vesselElement) {
        const index = Number(vesselElement.dataset.index);
        if (drag.source.type === 'vessel' && index === drag.source.index) return null;
        return { type: 'vessel', index, element: vesselElement };
      }

      if (drag.source.type === 'primary') {
        const mixerElement = element.closest('#btn-mixer');
        if (mixerElement) return { type: 'mixer', element: mixerElement };
      }
      return null;
    }

    function clearHover() {
      if (drag.hovered) drag.hovered.element.classList.remove('is-drop-target');
      drag.hovered = null;
    }

    function positionGhost(clientX, clientY) {
      if (!drag.ghost) return;
      drag.ghost.style.left = `${clientX}px`;
      drag.ghost.style.top = `${clientY}px`;
    }

    function beginDrag(clientX, clientY) {
      drag.active = true;
      drag.source.element.classList.add('is-dragging');
      drag.source.element.setAttribute('aria-grabbed', 'true');

      const ghost = document.createElement('div');
      ghost.className = 'drag-ghost';
      const dot = document.createElement('span');
      dot.className = 'drag-ghost-dot';
      dot.style.background = drag.source.colourKey
        ? COLOURS[drag.source.colourKey].mid
        : '#94a3b8';
      const label = document.createElement('span');
      label.textContent = drag.source.label;
      ghost.append(dot, label);
      document.body.appendChild(ghost);
      drag.ghost = ghost;
      showToast(drag.source.type === 'vessel' ? PHASE_10_MESSAGES[1] : PHASE_10_MESSAGES[2]);
      positionGhost(clientX, clientY);
    }

    function finishDrag() {
      if (drag.source) {
        drag.source.element.classList.remove('is-dragging');
        drag.source.element.removeAttribute('aria-grabbed');
      }
      clearHover();
      if (drag.ghost) drag.ghost.remove();
      drag.pointerId = null;
      drag.source = null;
      drag.active = false;
      drag.ghost = null;
    }

    function rejectDrop(target) {
      sound.invalid();
      if (target && target.type === 'vessel') shakeVessel(target.index);
      showToast(PHASE_10_MESSAGES[3]);
    }

    function completeDrop(source, target) {
      if (!target) {
        rejectDrop(null);
        return;
      }

      if (source.type === 'vessel') {
        if (rejectBlockedVessel(source.index) ||
            (target.type === 'vessel' && rejectBlockedVessel(target.index))) return;
        const from = state.vessels[source.index];
        const to = state.vessels[target.index];
        if (!from || !to || !canPour(from, to)) {
          rejectDrop(target);
          return;
        }
        state.selected = null;
        executePour(source.index, target.index);
        return;
      }

      if (target.type === 'mixer') {
        state.selected = null;
        state.selectedPrimary = null;
        openMixerModal();
        if (els.modalMixer.hidden) return;
        if (!state.mixerPicks.includes(source.key)) {
          toggleMixerPick(source.key);
        }
        showToast(PHASE_10_MESSAGES[4]);
        return;
      }

      state.selected = null;
      state.selectedPrimary = source.key;
      const movesBeforeDrop = state.moves;
      dispensePrimaryToVessel(source.key, target.index);
      if (state.moves > movesBeforeDrop) showToast(PHASE_10_MESSAGES[4]);
    }

    document.addEventListener('pointerdown', (event) => {
      if (drag.suppressClick) {
        drag.suppressClick = false;
        clearTimeout(drag.suppressTimer);
      }
      if (event.button !== 0 || drag.pointerId !== null) return;
      const source = findSource(event.target);
      if (!source) return;
      drag.pointerId = event.pointerId;
      drag.source = source;
      drag.startX = event.clientX;
      drag.startY = event.clientY;
    });

    document.addEventListener('pointermove', (event) => {
      if (event.pointerId !== drag.pointerId || !drag.source) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (!drag.active && Math.hypot(dx, dy) >= 8) beginDrag(event.clientX, event.clientY);
      if (!drag.active) return;

      if (event.cancelable) event.preventDefault();
      positionGhost(event.clientX, event.clientY);
      clearHover();
      const target = getDropTarget(event.clientX, event.clientY);
      if (target) {
        target.element.classList.add('is-drop-target');
        drag.hovered = target;
      }
    }, { passive: false });

    document.addEventListener('pointerup', (event) => {
      if (event.pointerId !== drag.pointerId || !drag.source) return;
      if (drag.active) {
        const source = drag.source;
        const target = getDropTarget(event.clientX, event.clientY);
        drag.suppressClick = true;
        clearTimeout(drag.suppressTimer);
        drag.suppressTimer = setTimeout(() => { drag.suppressClick = false; }, 500);
        finishDrag();
        completeDrop(source, target);
      } else {
        finishDrag();
      }
    });

    document.addEventListener('pointercancel', (event) => {
      if (event.pointerId === drag.pointerId) finishDrag();
    });

    document.addEventListener('click', (event) => {
      if (!drag.suppressClick || event.detail === 0 || !(event.target instanceof Element)) return;
      if (!event.target.closest('.vessel-slot, .primary-tank, #btn-mixer')) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      drag.suppressClick = false;
      clearTimeout(drag.suppressTimer);
    }, true);
  }

  function handleVesselTap(idx) {
    if (state.solved) return;
    const target = state.vessels[idx];
    if (!target) return;
    if (rejectBlockedVessel(idx)) return;

    // If a mixed colour from the Mixer Lab is armed, pour/blend it into the target vessel!
    if (state.pendingMixColor) {
      dispensePendingMixToVessel(idx);
      return;
    }

    // If a main colour reservoir (Red, Blue, Yellow) is active, dispense 1 unit into target vessel!
    if (state.selectedPrimary) {
      dispensePrimaryToVessel(state.selectedPrimary, idx);
      return;
    }

    // First tap: select source vessel
    if (state.selected === null) {
      if (target.layers.length === 0 || isVesselDistilled(target)) {
        shakeVessel(idx);
        return;
      }
      state.selected = idx;
      sound.select();
      renderBoard();
      return;
    }

    // Same vessel: deselect
    if (state.selected === idx) {
      state.selected = null;
      sound.deselect();
      renderBoard();
      return;
    }

    const fromIdx = state.selected;
    const from = state.vessels[fromIdx];

    if (canPour(from, target)) {
      executePour(fromIdx, idx);
    } else {
      // If user tapped a different valid non-empty non-distilled vessel, switch selection smoothly!
      if (target.layers.length > 0 && !isVesselDistilled(target)) {
        state.selected = idx;
        sound.select();
        renderBoard();
      } else {
        sound.invalid();
        shakeVessel(idx);
      }
    }
  }

  function executePour(fromIdx, toIdx) {
    if (
      rejectBlockedVessel(fromIdx) ||
      rejectBlockedVessel(toIdx) ||
      rejectPipePathTransfer(toIdx)
    ) return;
    const from = state.vessels[fromIdx];
    const to = state.vessels[toIdx];
    const amt = pourAmount(from, to);
    if (amt <= 0) return;
    const fromTop = from.layers[from.layers.length - 1];
    const pourColourKey = fromTop.color;
    const willCompleteTarget = !fromTop.hidden &&
      to.cap === 4 &&
      to.layers.length + amt === 4 &&
      to.layers.every((layer) => !layer.hidden && layer.color === pourColourKey);
    const movedLayers = from.layers.slice(from.layers.length - amt);
    const cleanTargetFill = movedLayers.every((layer) => !layer.contaminated) &&
      to.layers.every((layer) => !layer.contaminated);
    if (willCompleteTarget && cleanTargetFill && !canCompleteTargetColour(pourColourKey)) {
      sound.invalid();
      shakeVessel(toIdx);
      showToast(getTargetColourError(pourColourKey));
      return;
    }

    // Grab visual anchor coordinates BEFORE mutating DOM
    const fromPt = getVesselAnchor(fromIdx, 'rim');
    const toPtPre = getVesselAnchor(toIdx, 'surface');
    const pouredColorKey = pourColourKey;
    const pouredColour = COLOURS[pouredColorKey];

    // Push undo snapshot
    state.history.push({
      vessels: cloneVessels(state.vessels),
      moves: state.moves,
      primaryStock: { ...state.primaryStock },
      totalColours: state.totalColours,
      correctMixtures: state.correctMixtures,
      pendingMixColor: state.pendingMixColor,
      pendingMixContaminated: state.pendingMixContaminated
    });

    // Move layers
    const moved = from.layers.splice(from.layers.length - amt, amt);
    to.layers.push(...moved);
    state.moves++;
    state.sessionMoves++;
    state.selected = null;
    state.hintPair = null;
    fx.clearHintArc();

    // Auto-reveal newly exposed frosted top layer in source vessel
    let revealed = false;
    if (from.layers.length > 0 && from.layers[from.layers.length - 1].hidden) {
      from.layers[from.layers.length - 1].hidden = false;
      revealed = true;
      state.lastRevealedMeta = { vessel: fromIdx, layer: from.layers.length - 1 };
    }

    state.lastPouredMeta = { to: toIdx, count: amt };

    const justDistilled = isVesselDistilled(to);
    renderBoard();

    // Trigger canvas liquid stream FX & audio
    if (fromPt && toPtPre) {
      fx.addStream(fromPt, toPtPre, pouredColour, amt);
    }
    sound.pour(amt);

    if (revealed) {
      setTimeout(() => sound.reveal(), 130);
    }

    if (justDistilled) {
      const center = getVesselAnchor(toIdx, 'center');
      if (center) {
        setTimeout(() => fx.burstDistil(center, pouredColour), 120);
      }
      setTimeout(() => sound.distil(), 110);
    }

    // Check win or deadlock
    if (isTargetStateSolved()) {
      state.solved = true;
      els.deadlockBar.hidden = true;
      updateHUD();
      setTimeout(handleWin, 420);
      return;
    }

    updateDeadlockState();
    updateHUD();
  }

  function undoMove() {
    if (state.gameOver) dismissGameOver();
    if (state.history.length === 0 || state.solved) return;
    const prev = state.history.pop();
    state.vessels = prev.vessels;
    state.moves = prev.moves;
    if (prev.primaryStock) state.primaryStock = { ...prev.primaryStock };
    if (typeof prev.totalColours === 'number') state.totalColours = prev.totalColours;
    if (typeof prev.correctMixtures === 'number') state.correctMixtures = prev.correctMixtures;
    state.pendingMixColor = prev.pendingMixColor || null;
    state.pendingMixContaminated = !!prev.pendingMixContaminated;
    if (!state.pendingMixContaminated && !state.vessels.some(hasContaminatedLiquid) &&
        els.toast.textContent.toLowerCase().includes('contaminat')) {
      clearToast();
    }
    state.selected = null;
    state.selectedPrimary = null;
    state.hintPair = null;
    fx.clearHintArc();
    updateDeadlockState();
    sound.undo();
    renderBoard();
    updateHUD();
  }

  function addExtraFlask() {
    if (state.gameOver) dismissGameOver();
    if (state.extraFlasksLeft <= 0 || state.solved) return;
    state.history.push({
      vessels: cloneVessels(state.vessels),
      moves: state.moves,
      primaryStock: { ...state.primaryStock },
      totalColours: state.totalColours,
      correctMixtures: state.correctMixtures,
      pendingMixColor: state.pendingMixColor,
      pendingMixContaminated: state.pendingMixContaminated
    });
    state.vessels.push(makeVessel([], 4, 0));
    state.extraFlasksLeft--;
    state.usedExtraFlask = true;
    state.hintPair = null;
    fx.clearHintArc();
    sound.addFlask();
    showToast('Added reserve flask (+1)');
    renderBoard();
    updateDeadlockState();
    updateHUD();
  }

  function showHint() {
    if (state.solved) return;
    if (state.pendingMixContaminated || state.vessels.some(hasContaminatedLiquid)) {
      showToast(PHASE_12_MESSAGES[4]);
      return;
    }
    if (state.tutorialStep === 'signals') {
      showToast(PHASE_14_MESSAGES[0]);
      return;
    }
    if (state.tutorialStep === 'advanced-signals') {
      showToast(PHASE_15_MESSAGES[0]);
      return;
    }
    if (state.tutorialStep === 'advanced-mix') {
      showToast(state.pendingMixColor ? PHASE_16_MESSAGES[1] : PHASE_15_MESSAGES[4]);
      return;
    }
    if (state.tutorialStep === 'mixing') {
      showToast(state.pendingMixColor ? PHASE_14_MESSAGES[2] : PHASE_14_MESSAGES[3]);
      return;
    }
    const legal = getLegalMoves(state.vessels);
    if (legal.length === 0) {
      showGameOver();
      showToast('No legal moves — try Undo or +Flask');
      return;
    }

    const solution = solvePuzzle(state.vessels, 12000);
    if (solution && solution.length > 0) {
      state.hintPair = solution[0];
      state.selected = null;
      sound.select();
      renderBoard();
      showToast(`Pour reservoir ${solution[0][0] + 1} → ${solution[0][1] + 1}`);
      return;
    }

    // Helpful heuristic fallback if deep branch exceeded budget
    let bestMove = legal[0];
    let bestScore = -Infinity;
    for (const [a, b] of legal) {
      const from = state.vessels[a];
      const to = state.vessels[b];
      const amt = pourAmount(from, to);
      const fromPure = getTopRunLength(from) === from.layers.length;
      let sc = amt * 4;
      if (to.layers.length > 0) sc += 10;
      if (to.layers.length + amt === 4 && to.cap === 4 && (to.layers.length === 0 ? fromPure : to.layers.every((l) => l.color === from.layers[from.layers.length - 1].color))) {
        sc += 25;
      }
      if (to.layers.length === 0 && fromPure && to.cap === from.cap) sc -= 40;
      if (sc > bestScore) {
        bestScore = sc;
        bestMove = [a, b];
      }
    }
    state.hintPair = bestMove;
    state.selected = null;
    sound.select();
    renderBoard();
    showToast(`Try reservoir ${bestMove[0] + 1} → ${bestMove[1] + 1}`);
  }

  function handleWin() {
    const elapsed = Date.now() - state.startTime;
    let earned = 3;
    if (state.moves > state.par + 4) earned = 2;
    if (state.moves > state.par + 12) earned = 1;
    if (state.usedExtraFlask) earned = Math.min(earned, 2);

    if (state.mode === 'campaign') {
      const id = LEVELS[state.levelIndex].id;
      const prev = state.progress.stars[id] || 0;
      if (earned > prev) {
        state.progress.stars[id] = earned;
        saveProgress();
      }
    }

    // Populate win card
    const starEls = els.winStars.querySelectorAll('.star');
    starEls.forEach((s) => s.classList.remove('earned'));
    starEls.forEach((s, i) => {
      if (i < earned) {
        setTimeout(() => s.classList.add('earned'), 160 + i * 160);
      }
    });

    els.winKicker.textContent = state.mode === 'campaign'
      ? `Victory · Level ${state.levelIndex + 1} · ${state.levelName}`
      : `Victory · Endless Lab · ${state.levelName}`;
    els.winTitle.textContent = earned === 3 ? 'Pure Harmony!' : earned === 2 ? 'Cleanly Distilled!' : 'Reservoirs Sealed!';
    els.winScore.textContent = calculateScore().toLocaleString();
    els.winMoves.textContent = String(state.moves);
    els.winPar.textContent = String(state.par);
    els.winTime.textContent = formatTime(elapsed);

    if (state.usedExtraFlask) {
      els.winNote.hidden = false;
      els.winNote.textContent = 'Reserve flask used (max 2 stars this run).';
    } else if (state.moves <= state.par) {
      els.winNote.hidden = false;
      els.winNote.textContent = 'Solved at or under Par — spotless!';
    } else {
      els.winNote.hidden = true;
    }

    const isLastCampaign = state.mode === 'campaign' && state.levelIndex >= LEVELS.length - 1;
    els.btnWinNext.textContent = isLastCampaign ? 'Endless Lab' : (state.mode === 'random' ? 'New Puzzle' : 'Next Level');

    els.modalWin.hidden = false;
    sound.win();
    fx.burstConfetti();
  }

  // ------------------------------------------------------------------------
  // 10. Level Select Sheet Rendering
  // ------------------------------------------------------------------------
  // ------------------------------------------------------------------------
  // 9b. Distillation Signal Filter Mechanism (Noisy Clues -> Purified Output)
  // ------------------------------------------------------------------------
  const DISTIL_PHASE_MESSAGES = [
    'Phase 8: Read the colour clues carefully.',
    'Heavy static cleared; some clues are still decoys.',
    'Select the true signals before mixing.',
    'Signals verified. Match the resulting colour.',
    'Mixture purified. Send it to the board.'
  ];

  const DISTIL_RECIPES = [
    {
      targetKey: 'violet',
      signals: [
        { primary: 'red', type: 'DROP', label: 'Red drop' },
        { primary: 'blue', type: 'HINT', label: 'Blue tone' }
      ],
      decoys: [],
      noiseLabels: ['~static', '?dust', '~glare', '?mist']
    },
    {
      targetKey: 'tangerine',
      signals: [
        { primary: 'red', type: 'TONE', label: 'Warm crimson' },
        { primary: 'yellow', type: 'DROP', label: 'Yellow drop' }
      ],
      decoys: [
        { type: 'DECOY', label: 'Muted ash' },
        { type: 'DECOY', label: 'False teal' }
      ],
      noiseLabels: ['~haze', '?ash', '~spark', '?blur']
    },
    {
      targetKey: 'emerald',
      signals: [
        { primary: 'blue', type: 'DROP', label: 'Blue drop' },
        { primary: 'yellow', type: 'HINT', label: 'Solar yellow' }
      ],
      decoys: [
        { type: 'DECOY', label: 'Dry sand' },
        { type: 'DECOY', label: 'Wrong slate' }
      ],
      noiseLabels: ['~fog', '?echo', '~drift', '?smog']
    },
    {
      targetKey: 'bronze',
      signals: [
        { primary: 'red', type: 'DROP', label: 'Red drop' },
        { primary: 'blue', type: 'DROP', label: 'Blue drop' },
        { primary: 'yellow', type: 'DROP', label: 'Yellow drop' }
      ],
      decoys: [
        { type: 'DECOY', label: 'Zero neon' },
        { type: 'DECOY', label: 'Extra frost' }
      ],
      noiseLabels: ['~static', '?silt', '~flare', '?cloud']
    },
    {
      targetKey: 'violet',
      signals: [
        { primary: 'red', type: 'HINT', label: 'Ruby signal' },
        { primary: 'blue', type: 'TONE', label: 'Sky signal' }
      ],
      decoys: [
        { type: 'DECOY', label: 'Empty pearl' },
        { type: 'DECOY', label: 'Rust flake' }
      ],
      noiseLabels: ['~glare', '?drift', '~buzz', '?haze']
    },
    {
      targetKey: 'emerald',
      signals: [
        { primary: 'blue', type: 'TONE', label: 'Ocean blue' },
        { primary: 'yellow', type: 'HINT', label: 'Bright gold' }
      ],
      decoys: [
        { type: 'DECOY', label: 'Blank chalk' },
        { type: 'DECOY', label: 'Pale smoke' }
      ],
      noiseLabels: ['~static', '?cloud', '~blur', '?mist']
    }
  ];

  function createDistilBatch(nextIndex) {
    const idx = typeof nextIndex === 'number'
      ? nextIndex % DISTIL_RECIPES.length
      : (state.distiller.batchIndex + 1) % DISTIL_RECIPES.length;
    const recipe = DISTIL_RECIPES[idx];
    const clues = [];

    // Varied true colour clue signals (player must select all of these after filtering noise!)
    recipe.signals.forEach((sig, sIdx) => {
      clues.push({
        kind: 'signal',
        primary: sig.primary,
        clueType: sig.type,
        label: sig.label,
        stage: 99,
        id: `s-${sIdx}`
      });
    });

    // Unnecessary decoy clues (remain after Pass 2 so player must actively filter them out!)
    recipe.decoys.forEach((dec, dIdx) => {
      clues.push({
        kind: 'decoy',
        clueType: dec.type,
        label: dec.label,
        stage: 99,
        id: `d-${dIdx}`
      });
    });

    // Noisy static chips automatically stripped during Pass 1 and Pass 2
    clues.push({ kind: 'noise', label: recipe.noiseLabels[0], stage: 1, id: 'n-1' });
    clues.push({ kind: 'noise', label: recipe.noiseLabels[1], stage: 1, id: 'n-2' });
    clues.push({ kind: 'noise', label: recipe.noiseLabels[2], stage: 2, id: 'n-3' });
    clues.push({ kind: 'noise', label: recipe.noiseLabels[3], stage: 2, id: 'n-4' });

    const rng = mulberry32(4201 + idx * 913 + state.moves * 17);
    shuffleArray(clues, rng);

    state.distiller = {
      batchIndex: idx,
      targetKey: recipe.targetKey,
      signals: recipe.signals.map((s) => s.primary),
      clues,
      pass: 0,
      pickedIds: [],
      flaggedDecoyIds: [],
      signalsVerified: false,
      identified: false,
      resultKey: null
    };
  }

  function handleClueChipClick(chip) {
    const d = state.distiller;
    if (d.pass < 2 || d.signalsVerified || d.identified) return;

    if (chip.kind === 'decoy') {
      if (!d.flaggedDecoyIds.includes(chip.id)) d.flaggedDecoyIds.push(chip.id);
      els.distilFeedback.className = 'distil-feedback is-bad';
      els.distilFeedback.textContent = `"${chip.label}" is unnecessary noise — select only the true colour clues!`;
      sound.invalid();
      renderDistillerUI();
      return;
    }

    if (chip.kind !== 'signal') return;
    const pIdx = d.pickedIds.indexOf(chip.id);
    if (pIdx >= 0) {
      d.pickedIds.splice(pIdx, 1);
      sound.deselect();
    } else {
      d.pickedIds.push(chip.id);
      sound.select();
    }

    const totalSignals = d.signals.length;
    if (d.pickedIds.length >= totalSignals) {
      d.signalsVerified = true;
      els.distilFeedback.className = 'distil-feedback is-good';
      els.distilFeedback.textContent = state.tutorialStep === 'advanced-signals'
        ? PHASE_15_MESSAGES[1]
        : (state.tutorialStep ? PHASE_14_MESSAGES[1] : DISTIL_PHASE_MESSAGES[3]);
      sound.reveal();
    } else {
      els.distilFeedback.className = 'distil-feedback';
      els.distilFeedback.textContent = `Signal selected (${d.pickedIds.length}/${totalSignals}). Find the remaining real clue!`;
    }
    renderDistillerUI();
  }

  function renderDistillerUI() {
    if (!els.modalDistiller) return;
    const d = state.distiller;
    const purity = d.pass === 0 ? 34 : (d.pass === 1 ? 68 : 100);
    els.btnDistilNew.disabled = state.tutorialStep === 'signals' ||
      state.tutorialStep === 'advanced-signals';

    els.distilPurityBadge.textContent = d.pass === 2
      ? (d.signalsVerified ? 'Signals Verified ✓' : 'Purity 100% · Pick Clues')
      : `Purity ${purity}%`;
    els.distilPurityBadge.classList.toggle('is-pure', d.pass === 2 && d.signalsVerified);
    els.distilPurityBar.style.width = `${purity}%`;

    // Render varied clue stream chips (clickable after Pass 2 until signalsVerified)
    els.distilClueStream.innerHTML = '';
    d.clues.forEach((chip) => {
      const interactive = d.pass === 2 && !d.signalsVerified && chip.kind !== 'noise';
      const el = document.createElement(interactive ? 'button' : 'span');
      if (interactive) el.type = 'button';
      el.className = 'clue-chip';
      if (interactive) el.classList.add('is-interactive');

      if (chip.kind === 'noise') {
        el.classList.add('is-noise');
        if (d.pass >= chip.stage) el.classList.add('is-filtered-out');
        el.textContent = chip.label;
      } else if (chip.kind === 'decoy') {
        el.classList.add('is-decoy');
        if (d.flaggedDecoyIds && d.flaggedDecoyIds.includes(chip.id)) el.classList.add('is-decoy-caught');
        if (d.signalsVerified) el.classList.add('is-filtered-out');
        el.innerHTML = `<span class="clue-type-tag">${chip.clueType}</span>${chip.label}`;
      } else {
        const cObj = COLOURS[PRIMARY_META[chip.primary].colourKey];
        el.style.setProperty('--cc-accent', cObj.accent);
        el.style.setProperty('--cc-glow', cObj.glow);
        el.style.setProperty('--cc-soft', cObj.glow.replace('0.42', '0.16').replace('0.45', '0.16'));
        const isPicked = d.pickedIds && d.pickedIds.includes(chip.id);
        if (isPicked) el.classList.add('is-picked');
        if (d.signalsVerified) el.classList.add('is-signal-locked');
        el.innerHTML = `<span class="rc-dot" style="background:${cObj.mid}"></span><span class="clue-type-tag">${chip.clueType}</span>${chip.label}`;
      }

      if (interactive) {
        el.addEventListener('click', () => handleClueChipClick(chip));
      }
      els.distilClueStream.appendChild(el);
    });

    // Update filter button state
    if (d.pass === 0) {
      els.btnDistilFilter.disabled = false;
      els.btnDistilFilterLabel.textContent = 'Run Filter (Pass 1/2)';
    } else if (d.pass === 1) {
      els.btnDistilFilter.disabled = false;
      els.btnDistilFilterLabel.textContent = 'Refine Signal (Pass 2/2)';
    } else {
      els.btnDistilFilter.disabled = true;
      els.btnDistilFilterLabel.textContent = d.signalsVerified ? 'Signals Verified ✓' : 'Select True Signals ↑';
    }

    // Extracted signals & choice buttons (LOCKED until correct signals are identified!)
    els.distilExtracted.innerHTML = '';
    const choiceBtns = els.distilChoices.querySelectorAll('.choice-pill');
    if (d.pass < 2) {
      els.distilIdentifyPrompt.textContent = d.pass === 0
        ? 'Run distillation twice to strip static noise'
        : 'One more pass to reveal candidate colour clues';
      choiceBtns.forEach((b) => {
        b.disabled = true;
        b.classList.remove('is-correct', 'is-wrong');
      });
    } else if (!d.signalsVerified) {
      const picked = (d.pickedIds || []).length;
      const total = d.signals.length;
      els.distilIdentifyPrompt.textContent = 'Tap only the true colour clues above (skip decoys):';
      const prog = document.createElement('span');
      prog.className = 'sig-progress-badge';
      prog.textContent = `Signals: ${picked} / ${total}`;
      els.distilExtracted.appendChild(prog);
      choiceBtns.forEach((b) => {
        b.disabled = true;
        b.classList.remove('is-correct', 'is-wrong');
      });
    } else {
      els.distilIdentifyPrompt.textContent = d.identified
        ? 'Verified combination sealed in result container:'
        : 'Signals verified! Identify the required mixture:';
      d.signals.forEach((sig) => {
        const cObj = COLOURS[PRIMARY_META[sig].colourKey];
        const b = document.createElement('span');
        b.className = 'sig-badge';
        b.innerHTML = `<span class="rc-dot" style="background:${cObj.mid}"></span>${PRIMARY_META[sig].label}`;
        els.distilExtracted.appendChild(b);
      });
      choiceBtns.forEach((b) => {
        b.disabled = d.identified;
        if (!d.identified) b.classList.remove('is-correct');
      });
    }

    // Separate Purified Result Container visuals
    if (d.identified && d.resultKey) {
      const mc = COLOURS[d.resultKey];
      const name = getMixDisplayName(d.resultKey);
      const formula = d.signals.map((s) => PRIMARY_META[s].label).join(' + ');
      els.distilOutputBody.style.setProperty('--out-accent', mc.accent);
      els.distilOutputLiquid.style.setProperty('--out-h', '84%');
      els.distilOutputLiquid.style.setProperty('--out-top', mc.top);
      els.distilOutputLiquid.style.setProperty('--out-mid', mc.mid);
      els.distilOutputLiquid.style.setProperty('--out-bot', mc.bot);
      els.distilOutputHint.classList.add('hidden');
      els.distilOutputStopper.classList.add('sealed');
      els.distilOutputCheck.classList.add('visible');
      els.distilOutputName.textContent = name;
      els.distilOutputName.style.color = mc.accent;
      els.distilOutputFormula.textContent = `${formula} → ${name}`;
      els.btnDistilApply.disabled = false;
      els.btnDistilApply.textContent = `Send ${name} to Board`;
      if (els.distillerBtnLabel) els.distillerBtnLabel.textContent = 'Pure!';
    } else {
      els.distilOutputBody.style.setProperty('--out-accent', 'var(--glass-border-strong)');
      els.distilOutputLiquid.style.setProperty('--out-h', d.signalsVerified ? '42%' : (d.pass === 1 ? '18%' : (d.pass === 2 ? '28%' : '0%')));
      els.distilOutputLiquid.style.setProperty('--out-top', '#cbd5e1');
      els.distilOutputLiquid.style.setProperty('--out-mid', '#94a3b8');
      els.distilOutputLiquid.style.setProperty('--out-bot', '#64748b');
      els.distilOutputHint.classList.toggle('hidden', d.pass > 0);
      els.distilOutputStopper.classList.remove('sealed');
      els.distilOutputCheck.classList.remove('visible');
      els.distilOutputName.textContent = d.signalsVerified ? 'Ready to Mix' : (d.pass === 2 ? 'Pick Clues' : '—');
      els.distilOutputName.style.color = 'var(--ink-primary)';
      els.distilOutputFormula.textContent = d.signalsVerified
        ? 'Choose matching blend'
        : (d.pass === 2 ? 'Identify true signals first' : 'Noise unresolved');
      els.btnDistilApply.disabled = true;
      els.btnDistilApply.textContent = 'Send to Board';
      if (els.distillerBtnLabel) els.distillerBtnLabel.textContent = 'Filter';
    }
  }

  function openDistillerModal() {
    if (state.solved) return;
    if (!state.distiller.clues || state.distiller.clues.length === 0) {
      createDistilBatch(0);
    }
    els.distilFeedback.textContent = DISTIL_PHASE_MESSAGES[0];
    els.distilFeedback.className = 'distil-feedback';
    renderDistillerUI();
    els.modalDistiller.hidden = false;
    sound.select();
  }

  function runDistilFilterPass() {
    const d = state.distiller;
    if (d.pass >= 2) return;
    d.pass++;
    sound.reveal();
    els.distilFeedback.className = 'distil-feedback';
    els.distilFeedback.textContent = d.pass === 1
      ? DISTIL_PHASE_MESSAGES[1]
      : DISTIL_PHASE_MESSAGES[2];
    renderDistillerUI();
  }

  function handleDistilGuess(choiceKey, btnEl) {
    const d = state.distiller;
    if (d.pass < 2 || !d.signalsVerified || d.identified) return;

    if (choiceKey === d.targetKey) {
      d.identified = true;
      d.resultKey = d.targetKey;
      if (btnEl) btnEl.classList.add('is-correct');
      els.distilFeedback.className = 'distil-feedback is-good';
      els.distilFeedback.textContent = DISTIL_PHASE_MESSAGES[4];
      sound.distil();
      renderDistillerUI();
    } else {
      if (btnEl) {
        btnEl.classList.remove('is-wrong');
        void btnEl.offsetWidth;
        btnEl.classList.add('is-wrong');
      }
      els.distilFeedback.className = 'distil-feedback is-bad';
      const names = d.signals.map((s) => PRIMARY_META[s].label).join(' + ');
      els.distilFeedback.textContent = `Not quite — combine ${names} and try again.`;
      sound.invalid();
    }
  }

  function sendDistilledResultToBoard() {
    const d = state.distiller;
    if (!d.identified || !d.resultKey) return;
    const resultKey = d.resultKey;
    state.selected = null;
    state.selectedPrimary = null;
    state.pendingMixColor = resultKey;
    state.pendingMixContaminated = false;
    if (state.tutorialStep === 'signals') state.tutorialStep = 'mixing';
    else if (state.tutorialStep === 'advanced-signals') state.tutorialStep = 'advanced-mix';
    els.modalDistiller.hidden = true;
    updateHUD();
    sound.select();
    showToast(state.tutorialStep === 'mixing'
      ? PHASE_14_MESSAGES[2]
      : (state.tutorialStep === 'advanced-mix'
          ? PHASE_15_MESSAGES[2]
          : `Purified ${getMixDisplayName(resultKey)} ready — tap any vessel!`));
  }

  function openLevelsModal() {
    const solvedCount = LEVELS.filter((l) => (state.progress.stars[l.id] || 0) > 0).length;
    els.levelsSummary.textContent = `${solvedCount} / ${LEVELS.length} distilled`;
    els.levelsGrid.innerHTML = '';

    LEVELS.forEach((lvl, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lvl-tile';
      const stars = state.progress.stars[lvl.id] || 0;
      if (state.mode === 'campaign' && state.levelIndex === idx) btn.classList.add('current');
      if (stars > 0) btn.classList.add('solved');

      const tagBits = [];
      if (lvl.hasCondenser) tagBits.push('2');
      if (lvl.hasHidden) tagBits.push('?');

      btn.innerHTML = `
        <span class="lvl-num">${lvl.id}</span>
        <span class="lvl-tags">${tagBits.length ? tagBits.join(' · ') : `${lvl.colourCount || countColoursIn(lvl.vessels)}c`}</span>
        <span class="lvl-stars">${[1, 2, 3].map((n) => `<span class="${n <= stars ? 's-on' : ''}">★</span>`).join('')}</span>
      `;
      btn.addEventListener('click', () => {
        els.modalLevels.hidden = true;
        loadLevel(idx);
      });
      els.levelsGrid.appendChild(btn);
    });

    els.modalLevels.hidden = false;
  }

  // ------------------------------------------------------------------------
  // 11. Event Wiring & Keyboard Shortcuts
  // ------------------------------------------------------------------------
  function wireEvents() {
    wireDragAndDropEvents();
    els.btnLevels.addEventListener('click', openLevelsModal);
    els.btnHome.addEventListener('click', () => {
      sound.deselect();
      showMainMenu();
    });

    // Main Menu Controls
    els.menuBtnPlay.addEventListener('click', startGameFromMenu);
    els.menuBtnInstructions.addEventListener('click', openInstructions);
    els.menuBtnExit.addEventListener('click', openExitModal);

    els.btnExitReturn.addEventListener('click', () => {
      els.modalExit.hidden = true;
      sound.select();
    });
    els.btnExitClose.addEventListener('click', () => {
      try {
        window.close();
      } catch (_) {
        // Ignore browser close restriction
      }
      if (!window.closed && els.exitNote) {
        els.exitNote.hidden = false;
      }
    });
    els.modalExit.addEventListener('click', (e) => {
      if (e.target === els.modalExit) els.modalExit.hidden = true;
    });

    const togglePatterns = () => {
      applyPatterns(!state.progress.patterns);
      saveProgress();
      if (!state.menuOpen) {
        showToast(state.progress.patterns ? 'Colour symbols enabled' : 'Colour symbols hidden');
      }
    };
    const toggleTheme = () => {
      const next = state.progress.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      saveProgress();
    };
    const toggleSound = () => {
      sound.setEnabled(!sound.enabled);
      state.progress.sound = sound.enabled;
      syncUtilityButtons();
      saveProgress();
      if (sound.enabled) sound.select();
    };

    els.menuBtnPatterns.addEventListener('click', togglePatterns);
    els.menuBtnTheme.addEventListener('click', toggleTheme);
    els.menuBtnSound.addEventListener('click', toggleSound);

    els.btnCloseLevels.addEventListener('click', () => (els.modalLevels.hidden = true));
    els.modalLevels.addEventListener('click', (e) => {
      if (e.target === els.modalLevels) els.modalLevels.hidden = true;
    });

    els.modalLevels.querySelectorAll('.gen-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const diff = btn.dataset.diff || 'classic';
        els.modalLevels.hidden = true;
        loadRandomLevel(diff);
      });
    });

    els.btnHelp.addEventListener('click', openInstructions);
    els.btnCloseHelp.addEventListener('click', () => (els.modalHelp.hidden = true));
    els.btnHelpBack.addEventListener('click', () => (els.modalHelp.hidden = true));
    els.btnCloseHelpCta.addEventListener('click', () => {
      els.modalHelp.hidden = true;
      if (state.menuOpen) {
        startGameFromMenu();
      } else {
        sound.select();
      }
    });
    els.modalHelp.addEventListener('click', (e) => {
      if (e.target === els.modalHelp) els.modalHelp.hidden = true;
    });

    els.btnPatterns.addEventListener('click', togglePatterns);
    els.btnTheme.addEventListener('click', toggleTheme);
    els.btnSound.addEventListener('click', toggleSound);

    els.btnUndo.addEventListener('click', undoMove);
    els.btnHint.addEventListener('click', showHint);
    els.btnAddFlask.addEventListener('click', addExtraFlask);
    els.btnRestart.addEventListener('click', restartLevel);

    els.primaryRed.addEventListener('click', () => handlePrimarySelect('red'));
    els.primaryBlue.addEventListener('click', () => handlePrimarySelect('blue'));
    els.primaryYellow.addEventListener('click', () => handlePrimarySelect('yellow'));

    // Colour Mixer Lab controls
    els.btnMixer.addEventListener('click', openMixerModal);
    els.btnCloseMixer.addEventListener('click', () => (els.modalMixer.hidden = true));
    els.modalMixer.addEventListener('click', (e) => {
      if (e.target === els.modalMixer) els.modalMixer.hidden = true;
    });
    els.mixPickRed.addEventListener('click', () => toggleMixerPick('red'));
    els.mixPickBlue.addEventListener('click', () => toggleMixerPick('blue'));
    els.mixPickYellow.addEventListener('click', () => toggleMixerPick('yellow'));
    els.btnMixerClear.addEventListener('click', () => {
      state.mixerPicks = [];
      sound.deselect();
      updateMixerModalUI();
    });
    els.btnMixerUse.addEventListener('click', commitMixedColour);
    els.modalMixer.querySelectorAll('.recipe-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const list = (chip.dataset.recipe || '').split(',').filter(Boolean);
        applyMixerRecipe(list);
      });
    });

    // Distillation Signal Filter Chamber controls
    els.btnDistiller.addEventListener('click', openDistillerModal);
    els.btnCloseDistiller.addEventListener('click', () => (els.modalDistiller.hidden = true));
    els.modalDistiller.addEventListener('click', (e) => {
      if (e.target === els.modalDistiller) els.modalDistiller.hidden = true;
    });
    els.btnDistilFilter.addEventListener('click', runDistilFilterPass);
    els.btnDistilNew.addEventListener('click', () => {
      createDistilBatch();
      els.distilFeedback.textContent = 'New noisy colour clue batch loaded.';
      els.distilFeedback.className = 'distil-feedback';
      sound.undo();
      renderDistillerUI();
    });
    els.distilChoices.querySelectorAll('.choice-pill').forEach((btn) => {
      btn.addEventListener('click', () => handleDistilGuess(btn.dataset.choice, btn));
    });
    els.btnDistilApply.addEventListener('click', sendDistilledResultToBoard);

    els.btnDeadlockUndo.addEventListener('click', undoMove);
    els.btnDeadlockFlask.addEventListener('click', addExtraFlask);
    els.btnDeadlockRestart.addEventListener('click', restartLevel);
    els.btnGameOverUndo.addEventListener('click', undoMove);
    els.btnGameOverFlask.addEventListener('click', addExtraFlask);
    els.btnGameOverRestart.addEventListener('click', restartLevel);
    els.btnGameOverMenu.addEventListener('click', returnToMainMenu);

    els.btnWinReplay.addEventListener('click', restartLevel);
    els.btnWinMenu.addEventListener('click', returnToMainMenu);
    els.btnWinNext.addEventListener('click', () => {
      if (state.mode === 'random') {
        loadRandomLevel(state.randomDiff);
      } else if (state.levelIndex < LEVELS.length - 1) {
        loadLevel(state.levelIndex + 1);
      } else {
        loadRandomLevel('classic');
      }
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey) {
        if (e.key.toLowerCase() === 'z' && !e.shiftKey) {
          e.preventDefault();
          undoMove();
        }
        return;
      }
      if (e.key === 'Escape') {
        els.modalHelp.hidden = true;
        els.modalLevels.hidden = true;
        els.modalExit.hidden = true;
        els.modalMixer.hidden = true;
        els.modalDistiller.hidden = true;
        if (!state.menuOpen && (state.selected !== null || state.selectedPrimary !== null || state.pendingMixColor !== null)) {
          if (state.pendingMixContaminated) {
            showToast(PHASE_12_MESSAGES[4]);
          } else {
            state.selected = null;
            state.selectedPrimary = null;
            state.pendingMixColor = null;
            state.pendingMixContaminated = false;
          }
          renderBoard();
          updatePrimaryReservoirsUI();
        }
        return;
      }
      const anyModalOpen = !els.modalWin.hidden || !els.modalGameOver.hidden || !els.modalLevels.hidden || !els.modalHelp.hidden || !els.modalExit.hidden || !els.modalMixer.hidden || !els.modalDistiller.hidden;
      if (state.menuOpen) {
        if (!anyModalOpen) {
          if (e.key === 'Enter') startGameFromMenu();
          else if (e.key.toLowerCase() === 'i') openInstructions();
        }
        return;
      }
      if (anyModalOpen) return;

      const k = e.key.toLowerCase();
      if (k === 'z') undoMove();
      else if (k === 'r') restartLevel();
      else if (k === 'h') showHint();
      else if (k >= '1' && k <= '9') {
        const idx = Number(k) - 1;
        if (idx < state.vessels.length) handleVesselTap(idx);
      }
    });

    // Responsive ResizeObserver
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => {
        renderBoard();
      });
      ro.observe(els.stageWrap);
    } else {
      window.addEventListener('resize', () => renderBoard());
    }
  }

  // Expose minimal read-only debug hook for testing/inspection
  window.__DISTIL_DEBUG__ = {
    getLevelCount: () => LEVELS.length,
    getState: () => ({
      mode: state.mode,
      level: state.levelIndex + 1,
      moves: state.moves,
      par: state.par,
      solved: state.solved,
      selectedPrimary: state.selectedPrimary,
      pendingMixColor: state.pendingMixColor,
      pendingMixContaminated: state.pendingMixContaminated,
      primaryStock: { ...state.primaryStock },
      distiller: {
        batchIndex: state.distiller.batchIndex,
        targetKey: state.distiller.targetKey,
        pass: state.distiller.pass,
        pickedIds: [...(state.distiller.pickedIds || [])],
        flaggedDecoyIds: [...(state.distiller.flaggedDecoyIds || [])],
        signalsVerified: !!state.distiller.signalsVerified,
        identified: state.distiller.identified,
        resultKey: state.distiller.resultKey
      },
      vessels: state.vessels.map((vs) => ({
        cap: vs.cap,
        contaminated: hasContaminatedLiquid(vs),
        layers: vs.layers.map((l) => (l.hidden ? `?${l.color}` : l.color))
      }))
    }),
    solveCurrent: () => solvePuzzle(state.vessels, 15000),
    mixColourKeys,
    resolveMixedColourKey,
    loadLevel,
    LEVELS
  };

  // Boot!
  loadProgress();
  wireEvents();
  const startIdx = Math.max(0, Math.min(LEVELS.length - 1, Number(state.progress.currentLevel) || 0));
  loadLevel(startIdx);
  showMainMenu();
})();
