import { Icon } from "@/components/icon";
import { RELEASES } from "@/lib/site";
import { Credits } from "./credits";
import { End } from "./end";
import styles from "./get.module.css";

export function Get() {
  return (
    <section id="get" className={styles.get}>
      <div className="page-x">
        <h2 className={`${styles.title} display`}>Get Some.</h2>

        <div className={styles.panels}>
          <article className={styles.panel}>
            <header>
              <Icon name="android" className={styles.mark} />
              <h3 className="display">Android</h3>
              <p>Android 8.0 or newer</p>
            </header>
            <a href={RELEASES.android.url} className={`${styles.button} pill`}>
              <Icon name="download" /> Download {RELEASES.android.version}
            </a>
            <div className={styles.notes}>
              <p>The release has two signed APKs. Pick the one for your phone.</p>
              <dl className={styles.rows}>
                <div>
                  <dt>arm64-v8a</dt>
                  <dd>Almost every phone. Start here.</dd>
                </div>
                <div>
                  <dt>armeabi-v7a</dt>
                  <dd>Older, 32-bit phones.</dd>
                </div>
              </dl>
              <p>SHA256SUMS in the release lets you check the download.</p>
            </div>
          </article>

          <article className={styles.panel}>
            <header>
              <Icon name="window" className={styles.mark} />
              <h3 className="display">Windows</h3>
              <p>64-bit Windows 10 or 11</p>
            </header>
            <a href={RELEASES.windows.url} className={`${styles.button} pill`}>
              <Icon name="download" /> Download {RELEASES.windows.version}
            </a>
            <div className={styles.notes}>
              <p>The installer isn’t signed yet, so Windows may stop it. To go on:</p>
              <dl className={styles.rows}>
                <div>
                  <dt>More info</dt>
                  <dd>Under “Windows protected your PC”.</dd>
                </div>
                <div>
                  <dt>Run anyway</dt>
                  <dd>It installs for your user only.</dd>
                </div>
              </dl>
              <p>Song recognition and the assistant are on Android only.</p>
            </div>
          </article>
        </div>

        <p className={styles.planned}>
          Linux and macOS versions are planned, but there is nothing to download for them yet.
        </p>
      </div>

      <Credits />
      <End />
    </section>
  );
}
