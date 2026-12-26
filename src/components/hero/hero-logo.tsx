"use client";

import { useEffect, useRef } from "react";
import { runLogoStage } from "@/lib/logo-stage";
import { clamp, ease, mix, motionAllowed, spread } from "@/lib/motion";
import { SIDES, SoftLogo } from "@/lib/soft-logo";

/**
 * Draws the logo in the headline, and opens it as the page scrolls: the balloons gather in the
 * middle, and the app grows out of the gap between them and pushes them aside.
 */
export function HeroLogo({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const section = canvas.closest("section")!;
    const stage = canvas.parentElement!;
    const slot = section.querySelector("[data-slot]")!;
    const devices = [...section.querySelectorAll<HTMLElement>("[data-window], [data-phone]")];
    if (!motionAllowed()) return;

    /** The logo's place in the headline. It moves with nothing but the layout. */
    const word = { x: 0, y: 0, radius: 0 };

    /** The box of the device that is growing out of the middle, with a gap around it. */
    function device() {
      // The window, or the phone where there is no window. The phone beside a window isn't in the middle.
      const box = devices.find((element) => element.offsetWidth > 0)?.getBoundingClientRect();
      if (!box?.width) return null;
      const around = stage.getBoundingClientRect();
      const gap = clamp(around.width * 0.01, 8, 16);
      return {
        x: box.left - around.left - gap,
        y: box.top - around.top - gap,
        width: box.width + gap * 2,
        height: box.height + gap * 2,
        radius: Math.min(box.width * 0.02, 22) + gap,
      };
    }

    return runLogoStage({
      canvas,
      stage,
      spill: 0.3,
      colour: "#122000",
      progress: () => {
        const box = section.getBoundingClientRect();
        return clamp(-box.top / (box.height - window.innerHeight));
      },
      measure: () => {
        const around = stage.getBoundingClientRect();
        const box = slot.getBoundingClientRect();
        word.x = box.left - around.left + box.width / 2;
        word.y = box.top - around.top + box.height / 2;
        word.radius = box.width / 2;
      },
      obstacle: (at) => (at > 0.2 ? device() : null),
      aim: (logo, at, { width, height }) => {
        const gather = ease(spread(at, 0.03, 0.26));
        const open = ease(spread(at, 0.27, 0.62));
        const small = Math.min(width, height);
        const radius = mix(mix(word.radius, small * 0.36, gather), small * 0.46, open);
        const x = mix(word.x, width / 2, gather);
        const y = mix(word.y, height * 0.48, gather);
        const upright = height > width;
        const box = upright ? device() : null;
        SIDES.forEach(([sideX, sideY], i) => {
          const whole = SoftLogo.whole(logo.bodies[i].letter, x, y, radius);
          // On a phone there is no room beside the device, and the words under it need some.
          const out = upright && sideY > 0 ? radius * 0.04 : radius * 0.32;
          let toY = mix(whole.y, height / 2 + sideY * (height / 2 - out), open);
          if (box && sideY < 0) toY = Math.min(toY, box.y - radius * 0.3);
          if (box && sideY > 0) toY = Math.max(toY, box.y + box.height + radius * 0.3);
          logo.aim(i, {
            x: mix(whole.x, width / 2 + sideX * (width / 2 - radius * 0.3), open),
            y: toY,
            size: radius,
            turn: sideX * sideY * open * 0.16,
          });
        });
      },
    });
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
