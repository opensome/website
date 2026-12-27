import Image from "next/image";
import cover from "@/assets/desktop/song-cover.webp";
import film from "@/assets/desktop/film.webp";
import player from "@/assets/desktop/video-player.webp";
import { Icon } from "@/components/icon";
import styles from "./on-top.module.css";

/** What someone types into a terminal, and what the program answers. */
const TYPED = [
  { command: 'download "https://youtu.be/YE7VzlLtp-4"', answer: "C:\\Users\\Sam\\Videos\\Big Buck Bunny.mp4" },
  {
    command: 'cut "Videos\\Big Buck Bunny.mp4"',
    option: "--to 1:30",
    answer: "C:\\Users\\Sam\\Videos\\Big Buck Bunny (cut).mp4",
  },
  { command: 'send "Videos\\Big Buck Bunny (cut).mp4"', option: "--to Phone", answer: "Sent 1 file to Phone" },
];

/**
 * What stays of the app while its window makes room for something else: its small windows, drawn as they look
 * there, and its command. The ones on Windows show their buttons under the pointer.
 */
export function OnTop() {
  return (
    <div className="page-x pt-[8svh] pb-[clamp(3rem,10svh,7rem)]">
      <h3 className="display max-w-[11em] text-[clamp(2.25rem,5.6vw,6rem)]">It stays on top.</h3>

      <div className={styles.pieces}>
        <figure className={styles.wide}>
          <div
            className={styles.desk}
            role="img"
            aria-label="Some shrunk to the video it plays, in the corner of a window where someone writes an essay"
          >
            <div className={styles.essay}>
              <p>Essay, due Monday</p>
              <p>
                There are many reasons why the Roman Empire fell. First of all,
                <i />
              </p>
            </div>
            <div className={styles.video}>
              <Image src={film} alt="" sizes="(min-width: 1024px) 72vw, 100vw" />
              <Image src={player} alt="" sizes="(min-width: 1024px) 72vw, 100vw" className={styles.whole} />
              <div className={styles.over}>
                <div className={styles.top}>
                  <span>Big Buck Bunny</span>
                  <Icon name="openInFull" />
                  <Icon name="close" />
                </div>
                <div className={styles.middle}>
                  <Icon name="replay10" />
                  <span>
                    <Icon name="pause" />
                  </span>
                  <Icon name="forward10" />
                </div>
                <div className={styles.foot}>
                  0:33
                  <i />
                  10:35
                </div>
              </div>
            </div>
          </div>
          <figcaption>
            On Windows, shrink the window to the video, and go on with what you were doing. It comes back where you left
            it.
          </figcaption>
        </figure>

        <figure className={styles.narrow}>
          <div
            className={styles.phone}
            role="img"
            aria-label="A phone where someone chats, with the video that Some plays in a small window in the corner"
          >
            <div className={styles.screen}>
              <p>Alex</p>
              <ul>
                <li>Is the essay done?</li>
                <li>Almost</li>
              </ul>
              <div className={styles.message}>Message</div>
              <div className={styles.left} />
              <Image src={film} alt="" sizes="(min-width: 1024px) 22vw, 18rem" className={styles.corner} />
            </div>
          </div>
          <figcaption>On Android, just leave the app. Or let only the sound go on.</figcaption>
        </figure>

        <figure className={`${styles.narrow} ${styles.last}`}>
          <div
            className={styles.song}
            role="img"
            aria-label="Some shrunk to a song's cover, with its name and the buttons to play and skip it"
          >
            <Image src={cover} alt="" sizes="(min-width: 1024px) 22vw, 18rem" />
            <div className={styles.songButtons}>
              <div className={styles.top}>
                <Icon name="openInFull" />
                <Icon name="close" />
              </div>
              <div className={styles.middle}>
                <Icon name="skipPrevious" />
                <span className={styles.ring}>
                  <svg viewBox="0 0 48 48">
                    <circle cx="24" cy="24" r="22" pathLength={1} />
                    <circle cx="24" cy="24" r="22" pathLength={1} strokeDasharray="0.35 1" />
                  </svg>
                  <span>
                    <Icon name="pause" />
                  </span>
                </span>
                <Icon name="skipNext" />
              </div>
              <p>
                Let It Happen
                <small>Tame Impala</small>
              </p>
            </div>
          </div>
          <figcaption>On Windows, music shrinks to its cover.</figcaption>
        </figure>

        <figure className={styles.wide}>
          <div className={styles.terminal}>
            {TYPED.map(({ command, option, answer }) => (
              <p key={command}>
                <b>some</b> {command} <span>{option}</span>
                <small>{answer}</small>
              </p>
            ))}
            <p aria-hidden="true">
              <i />
            </p>
          </div>
          <figcaption>Or leave it closed. On Windows, some of it works from a terminal too.</figcaption>
        </figure>
      </div>
    </div>
  );
}
