"use client";

/** Scrolls to where the device has taken the shape that was picked. */
export function ScreenSwitch({ names, className }: { names: string[]; className?: string }) {
  function show(button: HTMLElement, index: number) {
    const story = button.closest("[data-screens]")!.getBoundingClientRect();
    const share = [0.08, 0.5, 0.92][index];
    window.scrollTo({
      top: window.scrollY + story.top + (story.height - window.innerHeight) * share,
      behavior: "smooth",
    });
  }

  return (
    <div role="group" aria-label="Screen" className={className}>
      {names.map((name, i) => (
        <button key={name} type="button" onClick={(event) => show(event.currentTarget, i)}>
          {name}
        </button>
      ))}
    </div>
  );
}
