import { Hero } from "@/components/hero/hero";
import { PagePlayer } from "@/components/player/page-player";

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        {["simple", "opinionated", "media", "experience", "get"].map((id) => (
          <section key={id} id={id} className="h-[150svh] odd:bg-ink" />
        ))}
      </main>
      <PagePlayer />
    </>
  );
}
