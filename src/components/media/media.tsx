import { ChapterTitle } from "@/components/chapter-title";
import { Queue } from "./queue";
import { Tools } from "./tools";

export function Media() {
  return (
    <section id="media" className="bg-mist pt-[20svh] pb-[clamp(6rem,18svh,12rem)]">
      <div className="page-x">
        <div className="mb-[clamp(2.5rem,5vw,5rem)] grid gap-8 md:grid-cols-[1fr_minmax(0,26rem)] md:items-end">
          <ChapterTitle letter="M">edia</ChapterTitle>
          <p className="text-lg/snug font-medium md:text-xl/snug">
            What is on YouTube, what is on YouTube Music, and what is already on your device, in the same lists and the
            same players.
          </p>
        </div>
        <Queue />
        <Tools />
      </div>
    </section>
  );
}
