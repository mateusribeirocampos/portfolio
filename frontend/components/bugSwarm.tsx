'use client';

import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  SWARM_LIFETIME_SECONDS,
  advanceAge,
  canRunSwarm,
  pursuit,
  readSwarmHidden,
  squashBugs,
  writeSwarmHidden,
} from '@/lib/bug-swarm-logic';

type Point = { x: number; y: number };
type Bug = Point & {
  heading: number; step: number; stroll: number; goal: Point; wait: number;
  // Following the mouse: own angle and distance around the cursor, and own pace.
  orbit: number; radius: number; speed: number;
};

// Click and hold area. Smaller than the closest resting distance (34px).
const CLICK_RADIUS = 22;
const FADE_SECONDS = 0.25;
// Closer than this, two bugs push each other apart.
const PERSONAL_SPACE = 28;

// Green stink bug in pixel art: left half plus the centre column, mirrored into 11 columns.
const COLORS = {
  a: '#6cc24a', // body
  b: '#2f7d32', // outline and sutures
  c: '#8fd65f', // scutellum
  d: '#eef8c8', // 3 light dots at the base of the scutellum
  e: '#7a2e22', // eyes
  l: '#3f8f3a', // legs and antenna bases
  r: '#b5653a', // antenna bands
  m: '#b9c7a6', // wing membrane
};
type Color = keyof typeof COLORS;
const ROWS = [
  '.r....', '..l...', '...raa', '...eaa', '..baaa', '.baaaa', 'bbaaaa', '.abbbb', '.abdcd', '.aabcc', '..aabc', '..aaab', '...amm', '....mm',
];
// Each left leg: [forward position, backward position].
const LEGS = [
  [[[3, 3], [2, 2], [2, 1]], [[3, 4], [2, 4], [1, 4]]],
  [[[2, 8], [1, 7], [0, 7]], [[2, 8], [1, 9], [0, 9]]],
  [[[3, 10], [2, 11], [1, 11]], [[3, 11], [2, 12], [2, 13]]],
];

function buildSprite(frame: number) {
  const sprite = document.createElement('canvas');
  sprite.width = 15;
  sprite.height = 14;
  const g = sprite.getContext('2d')!;
  // Tripod gait: the front and rear legs of one side move with the middle leg of the other.
  g.fillStyle = COLORS.l;
  LEGS.forEach((leg, i) => {
    [0, 1].forEach((side) => {
      leg[(i + side + frame) % 2].forEach(([x, y]) => {
        g.fillRect(side === 0 ? x : 14 - x, y, 1, 1);
      });
    });
  });
  ROWS.forEach((row, y) => {
    for (let x = 0; x < 11; x++) {
      const key = row[x <= 5 ? x : 10 - x];
      if (key === '.') continue;
      g.fillStyle = COLORS[key as Color];
      g.fillRect(x + 2, y, 1, 1);
    }
  });
  return sprite;
}

/** Runs the swarm on a canvas and returns the cleanup. `onCleared` fires after the last bug is gone,
 *  either clicked or at the end of the swarm's lifetime. */
function createBugSwarm(canvas: HTMLCanvasElement, count: number, scale: number, onCleared: () => void) {
  const context = canvas.getContext('2d');
  if (!context) return () => {};
  const ctx: CanvasRenderingContext2D = context;
  const sprites = [buildSprite(0), buildSprite(1)];
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;
  let pointer: Point | null = null;
  let age = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }
  resize();

  const randomPoint = (): Point => ({
    x: 20 + Math.random() * Math.max(width - 40, 1),
    y: 20 + Math.random() * Math.max(height - 40, 1),
  });

  let bugs: Bug[] = Array.from({ length: count }, (_, i) => ({
    ...randomPoint(),
    heading: Math.random() * Math.PI * 2,
    step: 0,
    stroll: 30 + i * 3,
    goal: randomPoint(),
    wait: Math.random() * 3,
    orbit: (i / count) * Math.PI * 2,
    radius: 34 + (i % 3) * 18,
    speed: 110 + i * 18,
  }));
  let fading: (Bug & { left: number })[] = [];

  function update(dt: number) {
    for (const bug of bugs) {
      const plan = pursuit(bug, pointer, CLICK_RADIUS);
      if (plan.mode === 'hold') continue;
      let target: Point = bug.goal;
      let pace = bug.stroll;
      if (plan.mode === 'follow') {
        target = plan;
        pace = bug.speed;
      } else {
        bug.wait -= dt;
        if (bug.wait <= 0) {
          bug.goal = randomPoint();
          bug.wait = 2 + Math.random() * 4;
          target = bug.goal;
        }
      }
      const dx = target.x - bug.x;
      const dy = target.y - bug.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 3) continue;
      const wanted = Math.atan2(dy, dx);
      const turn = Math.atan2(Math.sin(wanted - bug.heading), Math.cos(wanted - bug.heading));
      bug.heading += Math.max(-9 * dt, Math.min(9 * dt, turn));
      let move = Math.min(pace * dt, distance * Math.min(1, 4 * dt));
      if (Math.abs(turn) > 1.6) move *= 0.25;
      bug.x += Math.cos(bug.heading) * move;
      bug.y += Math.sin(bug.heading) * move;
      bug.step += move;
    }
    for (let i = 0; i < bugs.length; i++) {
      for (let j = i + 1; j < bugs.length; j++) {
        const a = bugs[i];
        const b = bugs[j];
        const sx = b.x - a.x;
        const sy = b.y - a.y;
        const d = Math.hypot(sx, sy);
        // A held bug is not pushed away from under the cursor.
        const held = pointer && [a, b].some((bug) => pursuit(bug, pointer, CLICK_RADIUS).mode === 'hold');
        if (!held && d > 0 && d < PERSONAL_SPACE) {
          const push = ((PERSONAL_SPACE - d) / 2) * Math.min(1, 8 * dt);
          a.x -= (sx / d) * push;
          a.y -= (sy / d) * push;
          b.x += (sx / d) * push;
          b.y += (sy / d) * push;
        }
      }
    }
    for (const bug of fading) bug.left -= dt;
    fading = fading.filter((bug) => bug.left > 0);
  }

  function drawBug(bug: Bug, visibility: number) {
    const sprite = sprites[Math.floor(bug.step / 5) % 2];
    const notch = Math.PI / 8;
    const size = scale * (0.5 + visibility / 2);
    ctx.save();
    ctx.globalAlpha = visibility;
    ctx.translate(Math.round(bug.x), Math.round(bug.y));
    ctx.rotate(Math.round((bug.heading + Math.PI / 2) / notch) * notch);
    ctx.drawImage(sprite, -7.5 * size, -7 * size, 15 * size, 14 * size);
    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const bug of bugs) drawBug(bug, 1);
    for (const bug of fading) drawBug(bug, Math.max(bug.left / FADE_SECONDS, 0));
  }

  function fadeOut(leaving: Bug[]) {
    fading.push(...leaving.map((bug) => ({ ...bug, left: FADE_SECONDS })));
  }

  function tick(time: number) {
    const elapsed = last ? time - last : 16;
    const dt = Math.min(elapsed / 1000, 0.05);
    last = time;
    age = advanceAge(age, elapsed);
    if (age >= SWARM_LIFETIME_SECONDS && bugs.length > 0) {
      fadeOut(bugs);
      bugs = [];
    }
    update(dt);
    draw();
    if (bugs.length === 0 && fading.length === 0) {
      onCleared();
      return;
    }
    frame = requestAnimationFrame(tick);
  }

  // The canvas lets clicks through, so the mouse is read from the window.
  // Nothing is prevented: whatever is under the click still receives it.
  function position(event: PointerEvent): Point {
    const box = canvas.getBoundingClientRect();
    // Screen pixels to canvas pixels: they differ if an ancestor is ever zoomed or scaled.
    const toCanvas = box.width ? canvas.clientWidth / box.width : 1;
    return { x: (event.clientX - box.left) * toCanvas, y: (event.clientY - box.top) * toCanvas };
  }

  function onMove(event: PointerEvent) {
    if (event.pointerType === 'mouse') pointer = position(event);
  }

  function onDown(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const result = squashBugs(bugs, position(event), CLICK_RADIUS);
    bugs = result.alive;
    fadeOut(result.squashed);
  }

  // Mouse out of the window: back to wandering.
  function onLeave() {
    pointer = null;
  }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerdown', onDown, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  frame = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerdown', onDown);
    document.documentElement.removeEventListener('pointerleave', onLeave);
  };
}

export default function BugSwarm({
  hideLabel,
  showLabel,
  count = 7,
  scale = 2,
}: {
  hideLabel: string;
  showLabel: string;
  count?: number;
  scale?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  // Unknown on the server: nothing is rendered until the browser says it can run.
  const [eligible, setEligible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [cleared, setCleared] = useState(false);
  const running = eligible && !hidden && !cleared;

  useEffect(() => {
    const queries = ['(pointer: fine)', '(prefers-reduced-motion: reduce)'].map((query) => window.matchMedia(query));
    const check = () => setEligible(canRunSwarm((query) => window.matchMedia(query)));
    setHidden(readSwarmHidden(() => window.localStorage));
    check();
    queries.forEach((query) => query.addEventListener('change', check));
    return () => queries.forEach((query) => query.removeEventListener('change', check));
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    if (!running || !canvas) return;
    return createBugSwarm(canvas, count, scale, () => setCleared(true));
  }, [running, count, scale]);

  if (!eligible) return null;

  const toggle = () => {
    // With bugs on screen the button hides them; otherwise it brings a new swarm.
    writeSwarmHidden(() => window.localStorage, running);
    setHidden(running);
    setCleared(false);
  };

  return (
    <>
      <Button
        variant="outline"
        onClick={toggle}
        className="fixed bottom-4 left-4 z-[45] h-11 rounded-full bg-background/95 px-4 text-xs text-muted-foreground shadow-lg backdrop-blur"
      >
        {running ? hideLabel : showLabel}
      </Button>
      {running ? (
        <canvas
          ref={ref}
          data-bug-swarm
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 h-full w-full"
        />
      ) : null}
    </>
  );
}
