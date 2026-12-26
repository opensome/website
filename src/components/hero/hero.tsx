import Image from "next/image";
import windowShot from "@/assets/desktop/video-player.webp";
import phoneShot from "@/assets/mobile/music-player.webp";
import { DownloadLinks } from "@/components/download-links";
import { Icon } from "@/components/icon";
import { Logo } from "@/components/logo";
import { REPOSITORY } from "@/lib/site";
import { HeroLogo } from "./hero-logo";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section id="start" className={styles.hero}>
      <div className={styles.stage}>
        <header className={`${styles.header} page-x`}>
          <p className="font-semibold">
            Some<span className="max-sm:hidden">: Simple, Opinionated Media Experience</span>
          </p>
          <a href={REPOSITORY} className="flex items-center gap-1 font-semibold underline-offset-4 hover:underline">
            GitHub <Icon name="arrowOutward" className="size-5" />
          </a>
        </header>

        <div className={`${styles.copy} page-x`}>
          <h1 className={`${styles.title} display`} aria-label="You only use some of it.">
            <span className={styles.you}>You only</span>
            <i className={`${styles.break} ${styles.breakNarrow}`} />
            <span className={styles.use}>use</span>
            <i className={`${styles.break} ${styles.breakWide}`} />
            <span className={styles.slot} data-slot>
              <Logo className={`${styles.fallback} size-full`} />
            </span>
            <i className={`${styles.break} ${styles.breakNarrow}`} />
            <span className={styles.of}>of it.</span>
          </h1>
          <div className={styles.intro}>
            <p className="text-lg/snug font-medium md:text-xl/snug">
              So here is just that part. YouTube, YouTube Music, your own music and videos, and tools such as song
              recognition and file transfer, in one small app.
            </p>
            <DownloadLinks className="mt-5" />
          </div>
        </div>

        <HeroLogo className={styles.canvas} />

        <div className={`${styles.reveal} page-x`}>
          <div className={styles.devices}>
            <div className={styles.window} data-window>
              <Image
                src={windowShot}
                alt="Some on Windows, playing Big Buck Bunny, with playlists and subscriptions beside it"
                sizes="(min-width: 768px) 74vw, 100vw"
                loading="eager"
              />
            </div>
            <div className={styles.phone} data-phone>
              <div className={styles.phoneBody}>
                <Image
                  src={phoneShot}
                  alt="Some on Android, playing a song"
                  sizes="(min-width: 768px) 16vw, 66vw"
                  loading="eager"
                />
              </div>
            </div>
          </div>
          <p className={`${styles.caption} display text-center text-[clamp(min(1.75rem,7.6vw),3.4vw,3.5rem)]`}>
            One app in place of six.
          </p>
        </div>
      </div>
    </section>
  );
}
