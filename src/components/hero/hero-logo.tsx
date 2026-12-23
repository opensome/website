"use client";

import { useEffect, useRef } from "react";
import { SoftLogo } from "@/lib/soft-logo";
import { clamp, ease, mix, motionAllowed, spread } from "@/lib/motion";

const INK = "#122000";
const SIDES = [
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1],
] as const;

/**
 * Draws the logo in the headline, and opens it as the page scrolls: the balloons gather in the
 * middle, and the app grows out of the gap between them and pushes them aside.
 */
export function HeroLogo({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    const section = canvas?.closest("section");
    const stage = canvas?.parentElement;
    if (!canvas || !context || !section || !stage || !motionAllowed()) return;
    const slot = section.querySelector("[data-slot]")!;
    const devices = [section.querySelector("[data-window]")!, section.querySelector("[data-phone]")!];

    const logo = new SoftLogo();
    let width = 0;
    let height = 0;
    let ratio = 1;
    let frame = 0;
    let last = 0;
    let progress = -1;
    let shown = 0;

    // The slot scrolls with nothing, so its place in the stage only changes with the layout.
    let slotX = 0;
    let slotY = 0;
    let slotRadius = 0;

    function measure() {
      const box = stage!.getBoundingClientRect();
      const place = slot.getBoundingClientRect();
      width = box.width;
      height = box.height;
      ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(6_000_000 / (width * height)));
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      slotX = place.left - box.left + place.width / 2;
      slotY = place.top - box.top + place.height / 2;
      slotRadius = place.width / 2;
      progress = -1;
      wake();
    }

    function aim() {
      const box = section!.getBoundingClientRect();
      const now = clamp(-box.top / (box.height - height));
      if (now === progress) return false;
      progress = now;

      const gather = ease(spread(now, 0.03, 0.26));
      const open = ease(spread(now, 0.27, 0.62));
      const small = Math.min(width, height);
      const radius = mix(mix(slotRadius, small * 0.36, gather), small * 0.46, open);
      const x = mix(slotX, width / 2, gather);
      const y = mix(slotY, height * 0.48, gather);
      const upright = height > width;
      const device = upright ? block() : null;
      SIDES.forEach(([sx, sy], i) => {
        const whole = SoftLogo.whole(logo.bodies[i].letter, x, y, radius);
        // On a phone there is no room beside the device, and the words under it need some.
        const out = upright && sy > 0 ? radius * 0.04 : radius * 0.32;
        let toY = mix(whole.y, height / 2 + sy * (height / 2 - out), open);
        if (device && sy < 0) toY = Math.min(toY, device.y - radius * 0.3);
        if (device && sy > 0) toY = Math.max(toY, device.y + device.height + radius * 0.3);
        logo.aim(i, {
          x: mix(whole.x, width / 2 + sx * (width / 2 - radius * 0.3), open),
          y: toY,
          size: radius,
          turn: sx * sy * open * 0.16,
        });
      });
      return true;
    }

    /** The box of the device that is growing out of the middle, with a gap around it. */
    function block() {
      const stageBox = stage!.getBoundingClientRect();
      const box = devices.map((device) => device.getBoundingClientRect()).find((rect) => rect.width > 0);
      const gap = Math.min(16, Math.max(8, width * 0.01));
      return box
        ? {
            x: box.left - stageBox.left - gap,
            y: box.top - stageBox.top - gap,
            width: box.width + gap * 2,
            height: box.height + gap * 2,
            radius: Math.min(box.width * 0.02, 22) + gap,
          }
        : null;
    }

    function tick(now: number) {
      frame = 0;
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      const aimed = aim();
      logo.obstacle = progress > 0.2 ? block() : null;

      // At first the letters pop up one after another.
      while (shown < 4 && now > start + shown * 110) logo.place(shown++, 0.02);

      const moving = logo.update(seconds);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      context!.clearRect(0, 0, width, height);
      logo.draw(context!, INK);
      if (moving || aimed || shown < 4) wake();
    }

    function wake() {
      if (frame || !visible) return;
      if (performance.now() - last > 100) last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    let visible = true;
    const start = performance.now() + 120;
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    watcher.observe(section);
    const sizes = new ResizeObserver(measure);
    sizes.observe(stage);
    document.fonts.ready.then(measure);

    const place = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      return { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      logo.point(place(event));
      wake();
    };
    const onLeave = () => {
      logo.point(null);
      wake();
    };
    const onDown = (event: PointerEvent) => {
      const at = place(event);
      if (logo.press(at.x, at.y)) {
        progress = -1;
        wake();
      }
    };
    const onUp = () => {
      logo.release();
      progress = -1;
      wake();
    };
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("scroll", wake, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      sizes.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("scroll", wake);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
