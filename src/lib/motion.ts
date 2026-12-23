export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));

export const mix = (from: number, to: number, share: number) => from + (to - from) * share;

/** How far `value` is on its way from `start` to `end`, from 0 to 1. */
export const spread = (value: number, start: number, end: number) => clamp((value - start) / (end - start));

export const ease = (share: number) => share * share * (3 - 2 * share);

/** Whether the page plays as it scrolls. The style sheets ask the same before they pin anything. */
export function motionAllowed() {
  return (
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches &&
    CSS.supports("animation-timeline: view()")
  );
}
