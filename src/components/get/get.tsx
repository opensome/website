import { Icon } from "@/components/icon";
import { getReleases } from "@/lib/releases";
import { Credits } from "./credits";
import { End } from "./end";
import styles from "./get.module.css";

export async function Get() {
  const { android, windows } = await getReleases();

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
            <a href={android.url} className={`${styles.button} pill`}>
              <Icon name="download" /> Download {android.version}
            </a>
          </article>

          <article className={styles.panel}>
            <header>
              <Icon name="window" className={styles.mark} />
              <h3 className="display">Windows</h3>
              <p>64-bit Windows 10 or 11</p>
            </header>
            <a href={windows.url} className={`${styles.button} pill`}>
              <Icon name="download" /> Download {windows.version}
            </a>
          </article>
        </div>
      </div>

      <Credits />
      <End />
    </section>
  );
}
