/** Rules of the bug swarm, kept apart from the canvas so they can be tested. */

const STORAGE_KEY = 'portfolio:bugs-hidden';

/** How long a swarm stays on screen. */
export const SWARM_LIFETIME_SECONDS = 20;

// A hidden tab or a sleeping computer must not use up the lifetime in one frame.
const LONGEST_COUNTED_FRAME_SECONDS = 0.25;

/**
 * @param {number} age seconds already lived
 * @param {number} elapsedMs time since the previous frame
 */
export function advanceAge(age, elapsedMs) {
  return age + Math.min(elapsedMs / 1000, LONGEST_COUNTED_FRAME_SECONDS);
}

/**
 * Splits the bugs under a click.
 *
 * @template {{ x: number, y: number }} T
 * @param {T[]} bugs
 * @param {{ x: number, y: number }} point
 * @param {number} radius
 * @returns {{ alive: T[], squashed: T[] }}
 */
export function squashBugs(bugs, point, radius) {
  const alive = [];
  const squashed = [];
  for (const bug of bugs) {
    (Math.hypot(bug.x - point.x, bug.y - point.y) <= radius ? squashed : alive).push(bug);
  }
  return { alive, squashed };
}

/**
 * What a bug does given the mouse position. Each one has its own spot around the
 * cursor. It holds still while the cursor is on top of it, otherwise it would
 * flee and could never be clicked.
 *
 * @param {{ x: number, y: number, orbit: number, radius: number }} bug
 * @param {{ x: number, y: number } | null} pointer
 * @param {number} holdRadius
 * @returns {{ mode: 'wander' } | { mode: 'hold' } | { mode: 'follow', x: number, y: number }}
 */
export function pursuit(bug, pointer, holdRadius) {
  if (!pointer) return { mode: 'wander' };
  if (Math.hypot(bug.x - pointer.x, bug.y - pointer.y) <= holdRadius) return { mode: 'hold' };
  return {
    mode: 'follow',
    x: pointer.x + Math.cos(bug.orbit) * bug.radius,
    y: pointer.y + Math.sin(bug.orbit) * bug.radius,
  };
}

/** @param {(query: string) => { matches: boolean }} matchMedia */
export function canRunSwarm(matchMedia) {
  return (
    matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

// Storage is passed as a function because merely accessing it can throw.

/** @param {() => Pick<Storage, 'getItem'>} getStorage */
export function readSwarmHidden(getStorage) {
  try {
    return getStorage().getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * @param {() => Pick<Storage, 'setItem'>} getStorage
 * @param {boolean} hidden
 */
export function writeSwarmHidden(getStorage, hidden) {
  try {
    getStorage().setItem(STORAGE_KEY, hidden ? '1' : '0');
  } catch {
    // Private mode or blocked storage: the choice just is not remembered.
  }
}
