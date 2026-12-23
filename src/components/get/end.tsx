import { DownloadLinks } from "@/components/download-links";
import { Logo } from "@/components/logo";
import { EndLogo } from "./end-logo";
import styles from "./end.module.css";

/** The page ends the way it began, the other way around: the balloons come back and close the logo. */
export function End() {
  return (
    <div className={styles.end} data-end>
      <div className={styles.stage}>
        <EndLogo className={styles.canvas} />
        <div className={`${styles.words} page-x`}>
          <p className={`${styles.line} display`}>
            But you read <span>all of it.</span>
          </p>
          <div className={styles.slot} data-slot>
            <Logo className={`${styles.fallback} size-full`} />
          </div>
          <DownloadLinks colour="lime" className={styles.links} />
        </div>
      </div>
    </div>
  );
}
