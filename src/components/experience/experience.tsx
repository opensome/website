import Image from "next/image";
import fold from "@/assets/mobile/home-music-fold.webp";
import phone from "@/assets/mobile/home-music.webp";
import desktop from "@/assets/desktop/home-music.webp";
import { ChapterTitle } from "@/components/chapter-title";
import { AroundThePhone } from "./around-the-phone";
import { OnTop } from "./on-top";
import { ScreenSwitch } from "./screen-switch";
import styles from "./experience.module.css";

const SCREENS = [
  { name: "Phone", image: phone, alt: "The music home on a phone, with tabs along the bottom" },
  { name: "Foldable", image: fold, alt: "The same page on an unfolded phone, with tabs down the side" },
  { name: "Computer", image: desktop, alt: "The same page in a window, with playlists and subscriptions beside it" },
];

export function Experience() {
  return (
    <section id="experience" className="bg-lime">
      <div className="page-x grid gap-8 pt-[20svh] md:gap-14">
        <ChapterTitle letter="E">xperience</ChapterTitle>
        <p className="text-lg/snug font-medium md:ml-auto md:max-w-[26rem] md:text-xl/snug">
          It started on my phone, and now it is on my computer too. The same page takes the shape of the screen it is on.
        </p>
      </div>

      <div className={styles.story} data-screens>
        <div className={`${styles.stage} page-x`}>
          <ScreenSwitch names={SCREENS.map(({ name }) => name)} className={styles.names} />
          <div className={styles.device}>
            {SCREENS.map(({ name, image, alt }) => (
              <Image key={name} src={image} alt={alt} sizes="(min-width: 768px) 70vw, 92vw" />
            ))}
          </div>
        </div>
      </div>

      <OnTop />
      <AroundThePhone />
    </section>
  );
}
