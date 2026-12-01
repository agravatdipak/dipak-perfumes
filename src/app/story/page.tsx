import Link from "next/link";
import { Reveal, BottleArt } from "@/components/ui";

export const metadata = { title: "Our Story — Sugandh Perfumes" };

export default function StoryPage() {
  return (
    <>
      <section className="bg-obsidian text-ivory section">
        <div className="wrap max-w-3xl text-center">
          <Reveal><p className="eyebrow mb-5">Our Story</p></Reveal>
          <Reveal delay={80}><h1 className="serif text-5xl md:text-7xl leading-[0.95]">Built around a single idea.</h1></Reveal>
          <Reveal delay={160}><p className="mt-7 text-stone leading-relaxed">Sugandh Perfumes began in a small workshop with one conviction — that a fragrance should feel like a personal signature, not a performance. We make scent slowly, and we make it honestly.</p></Reveal>
        </div>
      </section>

      <section className="section wrap grid md:grid-cols-2 gap-14 items-center">
        <Reveal>
          <p className="eyebrow mb-4">The craft</p>
          <h2 className="serif text-4xl md:text-5xl leading-tight">Blended in small batches, poured by hand.</h2>
          <p className="mt-6 text-stone leading-relaxed">Each composition starts with a single idea — a flower, a wood, a memory — and is refined until nothing unnecessary remains. Oils are matured before bottling so the scent settles and lasts.</p>
          <p className="mt-4 text-stone leading-relaxed">Nothing is rushed, and nothing is overstated. We publish real longevity and projection for every scent, so you always know what you're wearing.</p>
        </Reveal>
        <Reveal delay={120}>
          <div className="aspect-[4/5] grid place-items-center" style={{ background: "linear-gradient(135deg,#f3eee5,#e5dccb)" }}>
            <BottleArt accent="#684b3c" label="Craft" className="h-[70%] drop-shadow-xl" />
          </div>
        </Reveal>
      </section>

      <section className="section wrap text-center">
        <Reveal>
          <h2 className="serif text-4xl md:text-5xl mb-6">Find the one that's yours.</h2>
          <Link href="/quiz" className="btn btn-solid">Discover your scent</Link>
        </Reveal>
      </section>
    </>
  );
}
