"use client";

import { useEffect, useRef } from "react";
import { BALLOONS, LETTER_PATHS, type LetterKey } from "@/lib/logo-data";
import { clamp, ease, mix, motionAllowed, spread } from "@/lib/motion";
import { SHAPES, type ShapeName } from "@/lib/shapes-data";

const INK = "#122000";
const UNUSED = "#a5d352";

/** Each app's features, one shape for each app. */
const KINDS: ShapeName[] = ["square", "cookie9", "clover4", "pentagon", "sunny", "arch"];
const SIDE = 7;
/** The places in a field, by row and column, of the features that get used. */
const USED = [9, 17, 26, 36, 40];

type Feature = {
  app: number;
  column: number;
  row: number;
  used: boolean;
  /** Where a used one ends up, on the unit disc. */
  place: [number, number];
  /** Fixed random numbers from 0 to 1, for the time and the way each goes. */
  chance: [number, number, number];
};

function random(seed: number) {
  const value = Math.sin(seed * 127.1 + 11.7) * 43758.5453;
  return value - Math.floor(value);
}

/** Spots inside the logo's balloons for the features that stay, the same number in each. At least one for each. */
function spots() {
  return (Object.keys(BALLOONS) as LetterKey[]).flatMap((letter) => {
    const sideX = letter === "S" || letter === "M" ? -1 : 1;
    const sideY = letter === "S" || letter === "O" ? -1 : 1;
    return [
      [0.24, 0.24],
      [0.6, 0.22],
      [0.22, 0.6],
      [0.52, 0.52],
      [0.8, 0.36],
      [0.36, 0.82],
      [0.4, 0.38],
      [0.42, 0.2],
    ].map(([x, y]) => [x * sideX, y * sideY] as [number, number]);
  });
}

function features(): Feature[] {
  const places = spots();
  const list: Feature[] = [];
  let taken = 0;
  KINDS.forEach((_, app) => {
    for (let cell = 0; cell < SIDE * SIDE; cell++) {
      const used = USED.includes((cell + app * 3) % (SIDE * SIDE));
      const seed = app * 100 + cell;
      list.push({
        app,
        column: cell % SIDE,
        row: Math.floor(cell / SIDE),
        used,
        // More than a balloon apart, so that the features of an app go to different ones.
        place: used ? places[(taken++ * 9) % places.length] : [0, 0],
        chance: [random(seed), random(seed + 0.37), random(seed + 0.71)],
      });
    }
  });
  // What stays is drawn over what falls.
  return list.sort((a, b) => Number(a.used) - Number(b.used));
}

/** The features of six apps. The ones nobody uses fall off, and the rest become the logo. */
export function SimpleField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    const stage = canvas?.parentElement;
    const story = canvas?.closest<HTMLElement>("[data-story]");
    if (!canvas || !context || !stage || !story) return;

    const moves = motionAllowed();
    const all = features();
    const shapes = KINDS.map((kind) => {
      const path = new Path2D();
      SHAPES[kind].forEach(([x, y], i) => (i ? path.lineTo(x - 50, y - 50) : path.moveTo(x - 50, y - 50)));
      path.closePath();
      return path;
    });
    const letters = Object.values(LETTER_PATHS).map((path) => new Path2D(path));

    let width = 0;
    let height = 0;
    let ratio = 1;
    let fields: { x: number; y: number; size: number }[] = [];
    let shown = -1;
    let frame = 0;
    let last = 0;
    let visible = false;

    function measure() {
      const box = stage!.getBoundingClientRect();
      width = box.width;
      height = box.height;
      ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(6_000_000 / (width * height)));
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      fields = [...stage!.querySelectorAll("[data-field]")].map((field) => {
        const place = field.getBoundingClientRect();
        return { x: place.left - box.left, y: place.top - box.top, size: place.width };
      });
      shown = -1;
      wake();
    }

    /** From -1, before the stage is pinned, over 0 to 1, when it is let go. */
    function progress() {
      if (!moves) return 0;
      const box = story!.getBoundingClientRect();
      if (box.top > 0) return -clamp(box.top / height);
      return clamp(-box.top / (box.height - height));
    }

    function draw(at: number) {
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      context!.clearRect(0, 0, width, height);
      // On a low screen the logo comes together beside the words instead of under them.
      const beside = height < 500 && width > height;
      const radius = beside ? height * 0.3 : Math.min(width * 0.36, height * 0.25);
      const middleX = width * (beside ? 0.76 : 0.5);
      const middleY = height * (beside ? 0.4 : 0.58);

      for (const { app, column, row, used, place, chance } of all) {
        const field = fields[app];
        if (!field) continue;
        const cell = field.size / SIDE;
        const pop = moves ? ease(spread(at, -0.75 + chance[0] * 0.35, -0.45 + chance[0] * 0.35)) : 1;
        let x = field.x + (column + 0.5) * cell;
        let y = field.y + (row + 0.5) * cell;
        let size = cell * 0.76 * pop;
        let turn = 0;
        if (used) {
          const go = ease(spread(at, 0.56 + chance[0] * 0.08, 0.74 + chance[0] * 0.08));
          const swell = ease(spread(at, 0.3, 0.42)) * (1 - go);
          x = mix(x, middleX + place[0] * radius, go);
          y = mix(y, middleY + place[1] * radius, go) - Math.sin(go * Math.PI) * height * 0.06;
          // The balloon that grows around it takes it in.
          size = mix(size * (1 + swell * 0.35), radius * 0.24, go) * (1 - ease(spread(at, 0.82, 0.88)));
          turn = go * Math.PI * (chance[1] > 0.5 ? 1 : -1);
        } else {
          const start = 0.26 + chance[0] * 0.17;
          const fall = spread(at, start, start + 0.2);
          if (fall >= 1) continue;
          // A small hop, and then down.
          y += (fall * fall * 1.25 - fall * 0.12) * height;
          x += (chance[1] - 0.5) * fall * width * 0.12;
          turn = (chance[2] - 0.5) * fall * 7;
        }
        if (size < 0.5) continue;
        context!.save();
        context!.translate(x, y);
        context!.rotate(turn);
        context!.scale(size / 100, size / 100);
        context!.fillStyle = used ? INK : UNUSED;
        context!.fill(shapes[app]);
        context!.restore();
      }

      const join = spread(at, 0.8, 0.94);
      if (join > 0) {
        letters.forEach((letter, i) => {
          const grown = ease(clamp(join * 1.4 - i * 0.1));
          const sideX = i % 2 ? 1 : -1;
          const sideY = i > 1 ? 1 : -1;
          context!.save();
          context!.translate(middleX + sideX * radius * 0.45, middleY + sideY * radius * 0.45);
          context!.scale((grown * radius) / 100, (grown * radius) / 100);
          context!.translate(-100 - sideX * 45, -100 - sideY * 45);
          context!.fillStyle = INK;
          if (grown > 0) context!.fill(letter, "evenodd");
          context!.restore();
        });
      }
    }

    function tick(now: number) {
      frame = 0;
      const goal = progress();
      const share = 1 - Math.exp(-Math.min(now - last, 200) / 80);
      last = now;
      if (shown === -1 || !moves) shown = goal;
      const next = Math.abs(goal - shown) < 0.0004 ? goal : mix(shown, goal, share);
      shown = next;
      draw(shown);
      if (shown !== goal) wake();
    }

    function wake() {
      if (frame || !visible) return;
      frame = requestAnimationFrame(tick);
    }

    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    watcher.observe(stage);
    const sizes = new ResizeObserver(measure);
    sizes.observe(stage);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      sizes.disconnect();
      window.removeEventListener("scroll", wake);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
