import { SoftLogo, type Obstacle } from "./soft-logo";

export type StageSize = { width: number; height: number };

type Options = {
  canvas: HTMLCanvasElement;
  /** What the canvas covers. Pokes and presses anywhere on it reach the balloons. */
  stage: HTMLElement;
  /** How much further than the stage the canvas reaches down, as a share of the stage's height. */
  spill?: number;
  colour: string;
  /** How far the stage's part of the page has played, from 0 to 1. */
  progress: () => number;
  /** Reads what the layout decides. Called again whenever the stage changes size. */
  measure?: (size: StageSize) => void;
  aim: (logo: SoftLogo, progress: number, size: StageSize) => void;
  obstacle?: (progress: number) => Obstacle | null;
};

/** Runs the balloons on a stage while it is on the screen and something moves. Returns how to stop. */
export function runLogoStage({ canvas, stage, spill = 0, colour, progress, measure, aim, obstacle }: Options) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  const logo = new SoftLogo();
  const size = { width: 0, height: 0 };
  let ratio = 1;
  let frame = 0;
  let last = 0;
  let aimed = -1;
  let shown = 0;
  let appeared = 0;
  let visible = false;

  function resize() {
    const box = stage.getBoundingClientRect();
    size.width = box.width;
    size.height = box.height;
    const tall = box.height * (1 + spill);
    ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(6_000_000 / (box.width * tall)));
    canvas.width = Math.round(box.width * ratio);
    canvas.height = Math.round(tall * ratio);
    measure?.(size);
    aimed = -1;
    wake();
  }

  function tick(now: number) {
    frame = 0;
    const seconds = Math.min((now - last) / 1000, 0.05);
    last = now;
    const at = progress();
    if (at !== aimed) {
      aimed = at;
      aim(logo, at, size);
    }
    logo.obstacle = obstacle?.(at) ?? null;

    // When it is first seen, the letters pop up one after another.
    appeared ||= now + 120;
    while (shown < logo.bodies.length && now > appeared + shown * 110) logo.place(shown++, 0.02);

    const moving = logo.update(seconds);
    context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    context!.clearRect(0, 0, size.width, size.height * (1 + spill));
    logo.draw(context!, colour);
    if (moving || shown < logo.bodies.length) wake();
  }

  function wake() {
    if (frame || !visible) return;
    if (performance.now() - last > 100) last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  const watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  watcher.observe(stage);
  const sizes = new ResizeObserver(resize);
  sizes.observe(stage);
  document.fonts.ready.then(resize);

  const place = (event: PointerEvent) => {
    const box = stage.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const gone = new AbortController();
  const { signal } = gone;
  stage.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return;
      logo.point(place(event));
      wake();
    },
    { signal },
  );
  stage.addEventListener(
    "pointerleave",
    () => {
      logo.point(null);
      wake();
    },
    { signal },
  );
  stage.addEventListener(
    "pointerdown",
    (event) => {
      const { x, y } = place(event);
      if (!logo.press(x, y)) return;
      aimed = -1;
      wake();
    },
    { signal },
  );
  const release = () => {
    logo.release();
    aimed = -1;
    wake();
  };
  window.addEventListener("pointerup", release, { signal });
  window.addEventListener("pointercancel", release, { signal });
  window.addEventListener("scroll", wake, { passive: true, signal });

  return () => {
    cancelAnimationFrame(frame);
    watcher.disconnect();
    sizes.disconnect();
    gone.abort();
  };
}
