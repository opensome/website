import { ChapterTitle } from "@/components/chapter-title";
import { Icon } from "@/components/icon";
import styles from "./opinionated.module.css";

/** What other apps put in the way, and what Some says when it leaves it out. */
const SKIPPED = [
  { line: "Create an account", says: "Skipped" },
  { line: "Sign in to continue", says: "Skipped" },
  { line: "Watch this ad first", says: "Skipped" },
  { line: "A word from our sponsor", says: "Sponsor skipped" },
  { line: "Go check out my merch", says: "Self-promotion skipped" },
  { line: "Smash that like button", says: "Reminder skipped" },
];

export function Opinionated() {
  return (
    <section id="opinionated" className={styles.section}>
      <div className={`${styles.ground} page-x`}>
        <ChapterTitle letter="O">pinionated</ChapterTitle>
        <p className={styles.opinion}>
          It only gets features I use myself. If you use yours the same way, it may suit you too.
        </p>

        <ul className={styles.skipped}>
          {SKIPPED.map(({ line, says }) => (
            <li key={line}>
              <span className={`${styles.line} display`}>{line}</span>
              <span className={styles.toast}>
                <Icon name="skipNext" className="size-5" />
                {says}
              </span>
            </li>
          ))}
        </ul>

        <div className="grid gap-8 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16">
          <p className="display text-[clamp(2.5rem,6.4vw,7rem)] text-balance">No account, no sign-in, no ads.</p>
          <p className="max-w-[34rem] text-lg/snug text-on-night md:text-xl/snug">
            Search history and downloads stay on your device, and your library goes only to the devices you pair with it.
            In videos, sponsors, self-promotion and reminders are skipped with SponsorBlock, and Undo takes you back.
          </p>
        </div>
      </div>
    </section>
  );
}
