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
      {/* It is cut to the stage's shape, so it is drawn wider than the stage. */}
      <Image
        src={film}
        alt="A film playing from the device"
        sizes="(min-width: 1024px) 74vw, (min-width: 768px) 118vw, 200vw"
      />
      <div className={styles.panel}>
        <Choices title="Audio" options={["English", "Turkish", "Japanese"]} picked={0} />
        <Choices title="Subtitles" options={["Off", "English", "Turkish"]} picked={2} />
      </div>
    </div>
  );
}

const SAVES: { title: string; kind: string; shape: ShapeName; share: number; icon: "video" | "musicNote" }[] = [
  { title: "Big Buck Bunny", kind: "Video", shape: "square", share: 1, icon: "video" },
  { title: "Sintel", kind: "Video", shape: "arch", share: 0.72, icon: "video" },
  { title: "Elephants Dream", kind: "Music", shape: "cookie9", share: 0.34, icon: "musicNote" },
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
          <span className={styles.share}>{share === 1 ? "Done" : `${Math.round(share * 100)}%`}</span>
        </li>
      ))}
    </ul>
  );
}

/** What a shape turns into, one after the other. */
const SHAPES = {
  "--one": shapePolygon("cookie9"),
  "--two": shapePolygon("softBurst"),
  "--three": shapePolygon("clover8"),
  "--four": shapePolygon("cookie12"),
} as React.CSSProperties;

/** What the phone shows while it listens for a song. */
export function Listening() {
  return (
    <div className={styles.listening} style={SHAPES}>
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

/** A phone and a computer that were paired with a code, and are always the same shape since. */
export function Syncing() {
  return (
    <div className={`${styles.sending} ${styles.syncing}`} style={SHAPES}>
      <div className={styles.way}>
        <span className={styles.device}>
          <Icon name="android" className="size-1/2" />
        </span>
        <span className={styles.code} aria-hidden="true">
          482 915
        </span>
        <span className={styles.device}>
          <Icon name="window" className="size-1/2" />
        </span>
      </div>
      <p>
        Pair them once, and they stay the same.
        <small>Likes, playlists, subscriptions and where you left off.</small>
      </p>
    </div>
  );
}

const FILES: ShapeName[] = ["square", "arch", "pentagon"];

/** Files on their way from a phone to a computer. */
export function Sending() {
  return (
    <div className={styles.sending}>
      <div className={styles.way}>
        <span className={styles.device} style={{ clipPath: shapePolygon("cookie9") }}>
          <Icon name="android" className="size-1/2" />
        </span>
        <div className={styles.files} aria-hidden="true">
          {FILES.map((shape) => (
            <span key={shape}>
              <i style={{ clipPath: shapePolygon(shape) }} />
            </span>
          ))}
        </div>
        <span className={styles.device} style={{ clipPath: shapePolygon("cookie4") }}>
          <Icon name="window" className="size-1/2" />
        </span>
      </div>
      <p>
        Files, folders and text, both ways.
        <small>Straight over your own network.</small>
      </p>
    </div>
  );
}
