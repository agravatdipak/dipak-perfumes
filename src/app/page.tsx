import Link from "next/link";
import { PRODUCTS, FAMILIES } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { Reveal, Stars, BottleArt, Icon } from "@/components/ui";
import NewsletterForm from "@/components/NewsletterForm";

const WHY = [
  ["Small-batch craft", "Every scent is blended in limited runs and poured by hand, never mass-produced."],
  ["Considered ingredients", "Fragrance oils selected for character and wear, matured before bottling."],
  ["Honest intensity", "Each perfume lists real longevity and projection — no inflated claims."],
  ["Finished with care", "Weighted glass, soft-touch boxes and packaging made to be unwrapped slowly."],
];

const REVIEWS = PRODUCTS.flatMap((p) =>
  p.reviews.map((r) => ({ ...r, product: p.name }))
).slice(0, 4);

export default function Home() {
  const bestsellers = PRODUCTS.filter((p) => p.bestseller);
  const newArrivals = PRODUCTS.filter((p) => p.newArrival);

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative -mt-16 md:-mt-20 min-h-[100svh] flex items-center bg-obsidian text-ivory overflow-hidden">
        <div className="absolute inset-0 opacity-70"
          style={{ background: "radial-gradient(90% 70% at 70% 30%, #684b3c55, transparent 60%), radial-gradient(70% 60% at 20% 80%, #b79a7033, transparent 60%)" }} />
        <div className="wrap relative grid md:grid-cols-2 gap-10 items-center pt-24">
          <div>
            <Reveal><p className="eyebrow mb-6">Sugandh Perfumes — Est. India</p></Reveal>
            <Reveal delay={80}>
              <h1 className="serif text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.95]">
                Scent as a<br />quiet signature.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-md text-stone leading-relaxed">
                Small-batch fragrances composed around a single idea and poured by hand — made to be worn close, and remembered.
              </p>
            </Reveal>
            <Reveal delay={240} className="mt-9 flex flex-wrap gap-4">
              <Link href="/shop" className="btn btn-gold">Discover the collection</Link>
              <Link href="/story" className="btn btn-outline">Explore our story</Link>
            </Reveal>
          </div>
          <Reveal delay={200} className="hidden md:flex justify-center">
            <div className="relative">
              <div className="absolute -inset-10 rounded-full blur-3xl" style={{ background: "#b79a7030" }} />
              <BottleArt accent="#b79a70" label="Hero" className="relative h-[clamp(340px,42vw,560px)] drop-shadow-2xl" />
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[0.6rem] tracking-[0.3em] uppercase text-stone">Scroll</div>
      </section>

      {/* ===== BESTSELLERS ===== */}
      <section className="section wrap">
        <div className="flex items-end justify-between mb-10">
          <div>
            <Reveal><p className="eyebrow mb-3">Most loved</p></Reveal>
            <Reveal delay={80}><h2 className="serif text-4xl md:text-5xl">Bestselling fragrances</h2></Reveal>
          </div>
          <Link href="/shop?filter=bestsellers" className="hidden sm:inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase hover:text-champagne">
            View all <Icon name="arrow" size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {bestsellers.concat(newArrivals).slice(0, 4).map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}><ProductCard product={p} /></Reveal>
          ))}
        </div>
      </section>

      {/* ===== FRAGRANCE DISCOVERY (families) ===== */}
      <section className="section bg-obsidian text-ivory">
        <div className="wrap">
          <Reveal className="text-center mb-12">
            <p className="eyebrow mb-3">By fragrance family</p>
            <h2 className="serif text-4xl md:text-5xl">Find your facet</h2>
          </Reveal>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
            {FAMILIES.map((f, i) => {
              const n = PRODUCTS.filter((p) => p.family === f || p.secondaryFamilies.includes(f)).length;
              return (
                <Reveal key={f} delay={i * 40}>
                  <Link
                    href={`/shop?family=${f}`}
                    className="group block border border-ivory/15 aspect-square p-4 flex flex-col justify-between hover:border-champagne transition-colors"
                  >
                    <span className="text-xs text-stone">{n} scent{n !== 1 ? "s" : ""}</span>
                    <span className="serif text-2xl md:text-3xl group-hover:text-champagne transition-colors">{f}</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== FRAGRANCE FINDER CTA ===== */}
      <section className="section wrap">
        <Reveal className="relative overflow-hidden bg-cocoa text-ivory grid md:grid-cols-2 gap-8 items-center p-10 md:p-16">
          <div>
            <p className="eyebrow mb-4 !text-champagne">Fragrance Finder</p>
            <h2 className="serif text-4xl md:text-5xl leading-tight">Not sure where to begin?</h2>
            <p className="mt-5 text-ivory/80 max-w-md leading-relaxed">
              Answer six short questions and we'll match you to the scents built for your taste, your moments and your season.
            </p>
            <Link href="/quiz" className="btn btn-gold mt-8">Take the 60-second quiz</Link>
          </div>
          <div className="hidden md:flex justify-end gap-3 opacity-90">
            {PRODUCTS.slice(0, 3).map((p) => (
              <BottleArt key={p.slug} accent={p.accent} label={p.name} className="h-56" />
            ))}
          </div>
        </Reveal>
      </section>

      {/* ===== BRAND STORY ===== */}
      <section className="section bg-white">
        <div className="wrap grid md:grid-cols-2 gap-14 items-center">
          <Reveal className="order-2 md:order-1">
            <p className="eyebrow mb-4">Our philosophy</p>
            <h2 className="serif text-4xl md:text-5xl leading-tight">Perfume, made slowly.</h2>
            <p className="mt-6 text-stone leading-relaxed">
              We began with a simple belief: a fragrance should feel personal, not loud. Each Sugandh scent is built around one idea — a single flower, a wood, a memory — and refined until nothing unnecessary remains.
            </p>
            <p className="mt-4 text-stone leading-relaxed">
              Oils are matured, blended in small batches and bottled by hand. The result is scent with depth and restraint, meant to live close to the skin.
            </p>
            <Link href="/story" className="inline-flex items-center gap-2 mt-7 text-xs tracking-[0.18em] uppercase hover:text-champagne">
              Read the full story <Icon name="arrow" size={16} />
            </Link>
          </Reveal>
          <Reveal delay={120} className="order-1 md:order-2">
            <div className="aspect-[4/5] grid place-items-center" style={{ background: "linear-gradient(135deg,#f3eee5,#e5dccb)" }}>
              <BottleArt accent="#684b3c" label="Story" className="h-[70%] drop-shadow-xl" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="section wrap">
        <Reveal className="text-center mb-12">
          <p className="eyebrow mb-3">Why Sugandh</p>
          <h2 className="serif text-4xl md:text-5xl">Held to a quieter standard</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-obsidian/10">
          {WHY.map(([t, d], i) => (
            <Reveal key={t} delay={i * 60} className="bg-ivory p-8">
              <span className="serif text-3xl text-champagne">0{i + 1}</span>
              <h3 className="text-xl mt-3 mb-2">{t}</h3>
              <p className="text-sm text-stone leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="section bg-obsidian text-ivory">
        <div className="wrap">
          <Reveal className="text-center mb-12">
            <p className="eyebrow mb-3">In their words</p>
            <h2 className="serif text-4xl md:text-5xl">What customers say</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {REVIEWS.map((r, i) => (
              <Reveal key={i} delay={i * 60} className="border border-ivory/15 p-8">
                <Stars value={r.rating} />
                <p className="serif text-2xl mt-4 leading-snug">“{r.text}”</p>
                <p className="mt-5 text-sm text-stone">
                  {r.name} · {r.product}
                  {r.verified && <span className="ml-2 text-champagne">✓ Verified purchase</span>}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="section wrap text-center">
        <Reveal>
          <p className="eyebrow mb-4">The list</p>
          <h2 className="serif text-4xl md:text-5xl max-w-2xl mx-auto leading-tight">
            Be first to new launches and private offers.
          </h2>
          <NewsletterForm />
          <p className="text-xs text-stone mt-3">No noise. Unsubscribe anytime.</p>
        </Reveal>
      </section>
    </>
  );
}
