import Image, { type StaticImageData } from "next/image";
import cutWide from "@/assets/desktop/cut-tool.webp";
import recorderWide from "@/assets/desktop/screen-recorder-tool.webp";
import cutTall from "@/assets/mobile/cut-tool.webp";
import downloaderTall from "@/assets/mobile/downloader-tool.webp";
import recorderTall from "@/assets/mobile/screen-recorder-tool.webp";
import toolsTall from "@/assets/mobile/tools.webp";
import { Listening, Sending } from "./scenes";
import styles from "./tools.module.css";

const PHONE = "(min-width: 768px) 23vw, 66vw";

function Caption({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figcaption>
      <strong>{title}</strong>
      {children}
    </figcaption>
  );
}

/** A tool on a computer, or on a phone where there is no room for that. */
function Screen({ wide, tall, alt }: { wide: StaticImageData; tall: StaticImageData; alt: string }) {
  return (
    <>
      <Image src={wide} alt={alt} sizes="71vw" className={`${styles.window} max-md:hidden`} />
      <Image src={tall} alt={alt} sizes={PHONE} className={`${styles.phone} md:hidden`} />
    </>
  );
}

/** What the app does besides playing. The first two are large in the app as well. */
export function Tools() {
  return (
    <div className={styles.tools}>
      <h3 className="display text-[clamp(2.25rem,5.6vw,6rem)]">Some tools, too.</h3>

      <div className={styles.large}>
        <figure>
          <div className={styles.card} data-shown="true">
            <Listening />
          </div>
          <Caption title="Song recognition">Find out what is playing around you, then play or download it.</Caption>
        </figure>
        <figure>
          <div className={styles.card} data-shown="true">
            <Sending />
          </div>
          <Caption title="File transfer">
            Between the phones and computers on your network, with Some or LocalSend on the other side.
          </Caption>
        </figure>
      </div>

      <div className={styles.screens}>
        <div className={styles.pair}>
          <figure>
            <Image
              src={toolsTall}
              alt="The tools on a phone, with a card for each of them"
              sizes={PHONE}
              className={styles.phone}
            />
            <Caption title="All of them">In a tab of their own.</Caption>
          </figure>
          <figure>
            <Screen
              wide={recorderWide}
              tall={recorderTall}
              alt="The screen recorder, with what it records, a button to start and earlier recordings"
            />
            <Caption title="Screen recorder">
              The whole screen, or a single window or app, with its sound and your voice. Cut the video right after.
            </Caption>
          </figure>
        </div>
        <div className={styles.pair}>
          <figure>
            <Screen
              wide={cutWide}
              tall={cutTall}
              alt="A video that is being cut, with its preview, its times and a timeline"
            />
            <Caption title="Cut">
              Keep only the part you want of a song or a video. Other tools save just the sound of a video, or a copy
              without it, and correct a song&apos;s title, artist, album and cover.
            </Caption>
          </figure>
          <figure>
            <Image
              src={downloaderTall}
              alt="The downloader on a phone, with a field for a link, downloads on their way and a finished one"
              sizes={PHONE}
              className={styles.phone}
            />
            <Caption title="Downloader">
              Large files and videos by their links. On Windows, a browser extension hands them over.
            </Caption>
          </figure>
        </div>
      </div>
    </div>
  );
}
