import Image from "next/image";
import cover from "@/assets/mobile/widget-cover.webp";
import { Icon, type IconName } from "@/components/icon";
import { shapePolygon } from "@/components/shape";
import styles from "./around-the-phone.module.css";

function Menu({ items }: { items: { icon: IconName; label: string }[] }) {
  return (
    <ul className={styles.menu}>
      {items.map(({ icon, label }) => (
        <li key={label}>
          <span>
            <Icon name={icon} className="size-5" />
          </span>
          {label}
        </li>
      ))}
    </ul>
  );
}

/** What the Android app puts outside of itself, drawn as it looks there. */
export function AroundThePhone() {
  return (
    <div className="page-x pt-[8svh] pb-[clamp(7rem,22svh,14rem)]">
      <h3 className="display max-w-[11em] text-[clamp(2.25rem,5.6vw,6rem)]">On Android, it is around the phone too.</h3>

      <div className={styles.pieces}>
        <figure className={styles.widgets}>
          <div className={styles.search}>
            <span>
              <Icon name="search" /> Search
            </span>
            <span>
              <Icon name="equalizer" />
            </span>
          </div>
          <div className={styles.nowPlaying}>
            <Image src={cover} alt="" sizes="(min-width: 1024px) 38vw, (min-width: 640px) 50vw, 100vw" />
            <p>
              Borderline
              <small>Tame Impala</small>
            </p>
            <div className={styles.controls}>
              <span>
                <Icon name="skipPrevious" />
              </span>
              <span>
                <Icon name="pause" />
              </span>
              <span>
                <Icon name="skipNext" />
              </span>
            </div>
          </div>
          <figcaption>On your home screen.</figcaption>
        </figure>

        <figure className={styles.shortcuts}>
          <Menu
            items={[
              { icon: "search", label: "Search" },
              { icon: "equalizer", label: "Identify music" },
              { icon: "folder", label: "Library" },
            ]}
          />
          <figcaption>Hold the icon for shortcuts.</figcaption>
        </figure>

        <figure className={styles.tile}>
          <div className={styles.quick}>
            <Icon name="equalizer" className="size-7" />
            Identify music
          </div>
          <figcaption>In Quick Settings.</figcaption>
        </figure>

        <figure className={styles.share}>
          <Menu
            items={[
              { icon: "play", label: "Play in Some" },
              { icon: "video", label: "Download as video with Some" },
              { icon: "musicNote", label: "Download as music with Some" },
            ]}
          />
          <figcaption>Share a link to Some.</figcaption>
        </figure>

        <figure className={styles.assistant}>
          <div>
            <span style={{ clipPath: shapePolygon("cookie9") }}>
              <Icon name="mic" className="size-8" />
            </span>
          </div>
          <figcaption>Find, play and download by voice, with your own Gemini API key.</figcaption>
        </figure>
      </div>
    </div>
  );
}
