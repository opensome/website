"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useRef, useState } from "react";
import channelWide from "@/assets/desktop/channel.webp";
import musicWide from "@/assets/desktop/home-music.webp";
import videoWide from "@/assets/desktop/home-video.webp";
import channelTall from "@/assets/mobile/channel.webp";
import musicTall from "@/assets/mobile/home-music.webp";
import videoTall from "@/assets/mobile/home-video.webp";
import { Icon, type IconName } from "@/components/icon";
import { shapePolygon } from "@/components/shape";
import type { ShapeName } from "@/lib/shapes-data";
import { Downloading, Listening, Tracks } from "./scenes";
import styles from "./queue.module.css";

type Item = {
  title: string;
  short: string;
  text: string;
  icon: IconName;
  shape: ShapeName;
  playing: ShapeName;
  scene: React.ReactNode;
};

function Screens({ wide, tall, alt }: { wide: StaticImageData; tall: StaticImageData; alt: string }) {
  return (
    <>
      <Image src={wide} alt={alt} sizes="(min-width: 1024px) 62vw, 100vw" className="max-md:hidden" />
      <Image src={tall} alt={alt} sizes="100vw" className="md:hidden" />
    </>
  );
}

const ITEMS: Item[] = [
  {
    title: "YouTube",
    short: "Videos, live streams and Shorts",
    text: "Your subscriptions make a feed on Home, with channel and playlist pages and Watch later. The player has quality, speed and chapters, and picks up where you left off.",
    icon: "video",
    shape: "square",
    playing: "cookie4",
    scene: <Screens wide={videoWide} tall={videoTall} alt="The video home, with subscriptions, Shorts and new videos" />,
  },
  {
    title: "YouTube Music",
    short: "Artists, albums and playlists",
    text: "Browse the home page, search with filters, like songs and build a queue.",
    icon: "musicNote",
    shape: "clover4",
    playing: "cookie9",
    scene: <Screens wide={musicWide} tall={musicTall} alt="The music home, with playlists and song mixes" />,
  },
  {
    title: "Your own files",
    short: "The music and videos on your device",
    text: "Some plays what you already have. When a video holds several audio tracks or subtitles, you choose which.",
    icon: "folder",
    shape: "arch",
    playing: "gem",
    scene: <Tracks />,
  },
  {
    title: "Downloads",
    short: "As video or as music",
    text: "One tap saves a video or a song. It lands in your library, with its title, artist and cover in place.",
    icon: "download",
    shape: "pentagon",
    playing: "sunny",
    scene: <Downloading />,
  },
  {
    title: "Song recognition",
    short: "On Android",
    text: "Hold your phone near the music to find out what is playing. Then play it, download it or search for it.",
    icon: "equalizer",
    shape: "cookie9",
    playing: "softBurst",
    scene: <Listening />,
  },
  {
    title: "Subscriptions",
    short: "Without an account",
    text: "Subscribe in the app, or bring your channels along: it reads and writes the same subscriptions.csv that YouTube exports.",
    icon: "subscriptions",
    shape: "cookie6",
    playing: "clover8",
    scene: <Screens wide={channelWide} tall={channelTall} alt="A channel's page, with its banner, tabs and videos" />,
  },
];

/** What the app plays, listed the way it lists what plays next. */
export function Queue() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const item = ITEMS[current];

  function pick(next: number) {
    setCurrent(next);
    // As a strip, the list may have to bring the one after it into view.
    const tab = tabs.current[next];
    const strip = tab?.parentElement;
    if (tab && strip && strip.scrollWidth > strip.clientWidth) {
      const middle = tab.offsetLeft - strip.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
      strip.scrollTo({ left: middle, behavior: "smooth" });
    }
  }

  function move(event: React.KeyboardEvent) {
    const steps: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    event.nativeEvent.stopPropagation();
    const next = (current + step + ITEMS.length) % ITEMS.length;
    pick(next);
    tabs.current[next]?.focus({ preventScroll: true });
  }

  return (
    <div className={styles.player}>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${current}`} className={styles.playing}>
        <div className={styles.stage}>
          {ITEMS.map(({ title, scene }, i) => (
            <div key={title} className={styles.scene} data-shown={i === current} inert={i !== current}>
              {scene}
            </div>
          ))}
        </div>
        <div key={current} className={styles.words}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      </div>

      <div className={styles.next}>
        <p className={styles.heading} id={`${id}-heading`}>
          Up next
        </p>
        <div role="tablist" aria-labelledby={`${id}-heading`} onKeyDown={move}>
          {ITEMS.map(({ title, short, icon, shape, playing }, i) => (
            <button
              key={title}
              ref={(button) => {
                tabs.current[i] = button;
              }}
              type="button"
              role="tab"
              id={`${id}-${i}`}
              aria-selected={i === current}
              aria-controls={`${id}-panel`}
              tabIndex={i === current ? 0 : -1}
              onClick={() => pick(i)}
              className={styles.row}
            >
              <span className={styles.cover} style={{ clipPath: shapePolygon(i === current ? playing : shape) }}>
                <Icon name={icon} />
              </span>
              <span className={styles.name}>
                {title}
                <small>{short}</small>
              </span>
              <span className={styles.bars} aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
