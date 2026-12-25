import { ChapterTitle } from "@/components/chapter-title";
import { SimpleField } from "./simple-field";
import styles from "./simple.module.css";

const APPS = ["YouTube", "YouTube Music", "Local music", "Local video", "Song recognition", "File transfer"];

export function Simple() {
  return (
    <section id="simple">
      <div className="page-x grid gap-8 pt-[22svh] md:grid-cols-[1fr_minmax(0,26rem)] md:items-end">
        <ChapterTitle letter="S">imple</ChapterTitle>
        <p className="text-lg/snug font-medium md:text-xl/snug">
          I used a separate app for each of these: one for YouTube, one for YouTube Music, one for local music, one for
          local video, one for recognizing songs, and one for sending files between devices.
        </p>
      </div>

      <div className={styles.story} data-story>
        <div className={styles.stage}>
          <div className={`${styles.lines} page-x display`}>
            <p>Each has many great features.</p>
            <p>I only used a few of each.</p>
            <p>So I built one app with just those parts.</p>
          </div>
          <SimpleField className={styles.canvas} />
          <ul className={`${styles.apps} page-x`}>
            {APPS.map((app) => (
              <li key={app}>
                <div className={styles.field} data-field />
                <span className={styles.label}>{app}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
