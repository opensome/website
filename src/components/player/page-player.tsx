"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icon";
import { clamp } from "@/lib/motion";
import { CHAPTERS } from "@/lib/site";
import styles from "./page-player.module.css";

/** Screens played in a second. The times shown follow from it. */
const PACE = 0.2;
const STEPS = 1000;

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

const length = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

/** The app's player, for this page: scrolling is its seek bar, and Play scrolls on its own. */
export function PagePlayer() {
  const bar = useRef<HTMLElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const [starts, setStarts] = useState<number[]>([]);
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [hinted, setHinted] = useState<{ chapter: number; at: number } | null>(null);
  /** Where a seek is heading, in pixels from the top. */
  const target = useRef<number | null>(null);
  const seeking = useRef(0);

  // Where the chapters start, as shares of the page. They move as the layout does.
  useEffect(() => {
    const measure = () => {
      const whole = length();
      setStarts(
        CHAPTERS.map(({ id }, i) => {
          const top = document.getElementById(id)?.getBoundingClientRect().top ?? 0;
          return i === 0 ? 0 : clamp((top + window.scrollY) / whole);
        }),
      );
    };
    const sizes = new ResizeObserver(measure);
    sizes.observe(document.body);
    return () => sizes.disconnect();
  }, []);

  useEffect(() => {
    if (starts.length === 0) return;
    const follow = () => {
      const whole = length();
      const share = clamp(window.scrollY / whole);
      const seconds = whole / (window.innerHeight * PACE);
      // A chapter counts as reached once it fills half of the screen.
      const reached = share + (window.innerHeight * 0.5) / whole;
      const current = Math.max(0, starts.findLastIndex((start) => start <= reached));
      setChapter(current);
      setEnded(window.scrollY >= whole - 2);
      bar.current?.style.setProperty("--at", String(share));
      if (time.current) time.current.textContent = `${clock(share * seconds)} / ${clock(seconds)}`;
      if (slider.current) {
        slider.current.value = String(Math.round(share * STEPS));
        slider.current.setAttribute(
          "aria-valuetext",
          `${CHAPTERS[current].title}, ${clock(share * seconds)} of ${clock(seconds)}`,
        );
      }
    };
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    return () => window.removeEventListener("scroll", follow);
  }, [starts]);

  // Any other way of scrolling takes over from the player.
  useEffect(() => {
    const stop = (event: Event) => {
      // Keys and touches on the player are for the player. The wheel scrolls the page from there too.
      if (event.type !== "wheel" && event.target instanceof Node && bar.current?.contains(event.target)) return;
      if (event instanceof KeyboardEvent && !/^(Arrow|Page|Home|End| )/.test(event.key)) return;
      target.current = null;
      setPlaying(false);
    };
    const events = ["wheel", "touchmove", "keydown"] as const;
    for (const name of events) window.addEventListener(name, stop, { passive: true });
    return () => {
      for (const name of events) window.removeEventListener(name, stop);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    let at = window.scrollY;
    const roll = (now: number) => {
      // A seek while playing moves the page, and playing goes on from there.
      if (target.current !== null) at = window.scrollY;
      else {
        at += ((now - last) / 1000) * window.innerHeight * PACE;
        window.scrollTo({ top: at, behavior: "instant" });
      }
      last = now;
      if (at >= length()) setPlaying(false);
      else frame = requestAnimationFrame(roll);
    };
    frame = requestAnimationFrame(roll);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  useEffect(() => () => cancelAnimationFrame(seeking.current), []);

  function seek(top: number) {
    const idle = target.current === null;
    target.current = clamp(top, 0, length());
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: target.current, behavior: "instant" });
      target.current = null;
      return;
    }
    if (!idle) return;
    let last = performance.now();
    const glide = (now: number) => {
      if (target.current === null) return;
      const left = target.current - window.scrollY;
      const share = 1 - Math.exp(-(now - last) / 110);
      last = now;
      if (Math.abs(left) < 1.5) {
        window.scrollTo({ top: target.current, behavior: "instant" });
        target.current = null;
        return;
      }
      window.scrollTo({ top: window.scrollY + left * share + Math.sign(left) * 0.6, behavior: "instant" });
      seeking.current = requestAnimationFrame(glide);
    };
    seeking.current = requestAnimationFrame(glide);
  }

  function toggle() {
    if (!playing && ended) window.scrollTo({ top: 0, behavior: "instant" });
    target.current = null;
    setPlaying(!playing);
  }

  function hint(event: React.PointerEvent<HTMLInputElement>) {
    if (event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    const at = clamp((event.clientX - box.left) / box.width);
    setHinted({ chapter: Math.max(0, starts.findLastIndex((start) => start <= at)), at });
  }

  return (
    <nav ref={bar} aria-label="Page player" className={styles.bar}>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the page" : ended ? "Play the page again" : "Play the page"}
        className={styles.play}
        data-playing={playing}
      >
        <Icon name={playing ? "pause" : ended ? "replay" : "play"} className="size-7" />
      </button>

      <p className={styles.title}>
        <span key={chapter} className={styles.chapter}>
          {CHAPTERS[chapter].title}
        </span>
        <span ref={time} className={styles.time}>
          0:00
        </span>
      </p>

      <div className={styles.seek}>
        <div className={styles.track} aria-hidden="true">
          {starts.map((start, i) => (
            <span
              key={CHAPTERS[i].id}
              className={styles.part}
              data-hinted={hinted?.chapter === i}
              style={
                {
                  "--from": start,
                  "--to": starts[i + 1] ?? 1,
                  flexGrow: Math.max((starts[i + 1] ?? 1) - start, 0.001),
                } as React.CSSProperties
              }
            />
          ))}
          <span className={styles.handle} />
        </div>
        <input
          ref={slider}
          type="range"
          min={0}
          max={STEPS}
          step={5}
          defaultValue={0}
          aria-label="Seek through the page"
          className={styles.slider}
          onInput={(event) => seek((Number(event.currentTarget.value) / STEPS) * length())}
          onPointerMove={hint}
          onPointerLeave={() => setHinted(null)}
        />
        {hinted && (
          <span className={styles.hint} style={{ left: `${hinted.at * 100}%` }}>
            {CHAPTERS[hinted.chapter].title}
          </span>
        )}
      </div>

      <a
        href="#get"
        className={styles.get}
        onClick={(event) => {
          event.preventDefault();
          setPlaying(false);
          seek((starts.at(-1) ?? 1) * length());
        }}
      >
        <Icon name="download" />
        <span className="max-sm:sr-only">Get Some</span>
      </a>
    </nav>
  );
}
