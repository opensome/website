"use client";

import { useEffect, useRef } from "react";
import { runLogoStage } from "@/lib/logo-stage";
import { clamp, ease, mix, motionAllowed, spread } from "@/lib/motion";
import { SIDES, SoftLogo } from "@/lib/soft-logo";

export function EndLogo({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const end = canvas.closest<HTMLElement>("[data-end]")!;
    const stage = canvas.parentElement!;
    const slot = end.querySelector("[data-slot]")!;
    if (!motionAllowed()) return;
    const whole = { x: 0, y: 0, radius: 0 };

    return runLogoStage({
      canvas,
      stage,
      colour: "#c8f07a",
      progress: () => {
        const box = end.getBoundingClientRect();
        // It starts while the stage is still coming in.
        const early = window.innerHeight * 0.5;
        return clamp((early - box.top) / (box.height - window.innerHeight + early));
      },
      measure: () => {
        const around = stage.getBoundingClientRect();
        const box = slot.getBoundingClientRect();
        whole.x = box.left - around.left + box.width / 2;
        whole.y = box.top - around.top + box.height / 2;
        whole.radius = box.width / 2;
      },
      aim: (logo, at, { width, height }) => {
        SIDES.forEach(([sideX, sideY], i) => {
          // One after another, in the order they are read.
          const come = ease(spread(at, 0.12 + i * 0.09, 0.58 + i * 0.09));
          const home = SoftLogo.whole(logo.bodies[i].letter, whole.x, whole.y, whole.radius);
          // Out over the sides, but never over the top: the stage's edge shows while it comes in.
          const side = width / 2 - whole.radius * 0.2;
          const edge = height / 2 - whole.radius * (sideY < 0 ? 0.7 : 0.3);
          logo.aim(i, {
            x: mix(width / 2 + sideX * side, home.x, come),
            y: mix(height / 2 + sideY * edge, home.y, come),
            size: whole.radius,
            turn: sideX * sideY * (1 - come) * 0.5,
          });
        });
      },
    });
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
