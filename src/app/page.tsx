import { Experience } from "@/components/experience/experience";
import { Hero } from "@/components/hero/hero";
import { Media } from "@/components/media/media";
import { Opinionated } from "@/components/opinionated/opinionated";
import { PagePlayer } from "@/components/player/page-player";
import { Simple } from "@/components/simple/simple";

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <Simple />
        <Opinionated />
        <Media />
        <Experience />
        {["get"].map((id) => (
          <section key={id} id={id} className="h-[150svh] even:bg-ink" />
        ))}
      </main>
      <PagePlayer />
    </>
  );
}
