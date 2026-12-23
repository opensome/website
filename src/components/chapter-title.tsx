import type { LetterKey } from "@/lib/logo-data";
import styles from "./chapter-title.module.css";
import { LogoLetter } from "./logo";

/** A chapter's name, whose first letter is that letter's balloon from the logo. */
export function ChapterTitle({ letter, children }: { letter: LetterKey; children: string }) {
  return (
    <h2 className={`${styles.title} display`} aria-label={letter + children}>
      <LogoLetter letter={letter} className={styles.letter} />
      <span className={styles.rest}>{children}</span>
    </h2>
  );
}
