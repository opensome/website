import { Experience } from "@/components/experience/experience";
import { Get } from "@/components/get/get";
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
        <Get />
      </main>
      <PagePlayer />
    </>
  );
}
