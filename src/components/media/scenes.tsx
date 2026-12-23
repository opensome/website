import Image from "next/image";
import film from "@/assets/desktop/film.webp";
import { Icon } from "@/components/icon";
import { shapePolygon } from "@/components/shape";
import type { ShapeName } from "@/lib/shapes-data";
import styles from "./scenes.module.css";

function Choices({ title, options, picked }: { title: string; options: string[]; picked: number }) {
  return (
    <div>
      <p className={styles.group}>{title}</p>
      <ul className={styles.list}>
        {options.map((option, i) => (
          <li key={option} data-picked={i === picked}>
            {option}
            {i === picked && <Icon name="check" className="size-5" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Picking the sound and the subtitles of a film on the device. */
export function Tracks() {
  return (
    <div className={styles.film}>
      <Image src={film} alt="A film playing from the device" sizes="(min-width: 1024px) 62vw, 100vw" />
      <div className={styles.panel}>
        <Choices title="Audio" options={["English · 5.1 surround", "Turkish · Stereo", "Japanese · Stereo"]} picked={0} />
        <Choices title="Subtitles" options={["Off", "English", "Turkish"]} picked={2} />
      </div>
    </div>
  );
}

const SAVES: { title: string; kind: string; shape: ShapeName; share: number; icon: "video" | "musicNote" }[] = [
  { title: "Big Buck Bunny", kind: "Video · MP4, 1080p", shape: "square", share: 1, icon: "video" },
  { title: "Sintel", kind: "Video · MP4, 720p", shape: "arch", share: 0.72, icon: "video" },
  { title: "Elephants Dream", kind: "Music · M4A", shape: "cookie9", share: 0.34, icon: "musicNote" },
];

/** Downloads, each with a ring that fills up around it. */
export function Downloading() {
  return (
    <ul className={styles.saves}>
      {SAVES.map(({ title, kind, shape, share, icon }) => (
        <li key={title}>
          <span className={styles.ring}>
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="29" pathLength={1} />
              <circle cx="32" cy="32" r="29" pathLength={1} strokeDasharray={`${share} 1`} />
            </svg>
            <span style={{ clipPath: shapePolygon(shape) }}>
              <Icon name={share === 1 ? "check" : icon} className="size-1/2" />
            </span>
          </span>
          <span>
            {title}
            <small>{kind}</small>
          </span>
          <span className={styles.share}>{share === 1 ? "Downloaded" : `${Math.round(share * 100)}%`}</span>
        </li>
      ))}
    </ul>
  );
}

/** What the phone shows while it listens for a song. */
export function Listening() {
  return (
    <div
      className={styles.listening}
      style={
        {
          "--one": shapePolygon("cookie9"),
          "--two": shapePolygon("softBurst"),
          "--three": shapePolygon("clover8"),
          "--four": shapePolygon("cookie12"),
        } as React.CSSProperties
      }
    >
      <div className={styles.ear}>
        <span />
        <Icon name="equalizer" className="relative size-[34%]" />
      </div>
      <p>
        Listening…
        <small>Hold your phone near the music.</small>
      </p>
    </div>
  );
}
