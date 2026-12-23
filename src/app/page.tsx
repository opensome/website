import { Hero } from "@/components/hero/hero";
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
        {["media", "experience", "get"].map((id) => (
          <section key={id} id={id} className="h-[150svh] odd:bg-mist" />
        ))}
      </main>
      <PagePlayer />
    </>
  );
}
