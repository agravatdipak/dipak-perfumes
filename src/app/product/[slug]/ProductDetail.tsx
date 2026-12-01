"use client";

import { useState } from "react";
import { type Product, inr } from "@/lib/products";
import { useStore } from "@/lib/store";
import { BottleArt, Stars, Icon } from "@/components/ui";

const METERS: [keyof Pick<Product, "intensity" | "projection">, string][] = [
  ["intensity", "Intensity"],
  ["projection", "Projection"],
];

function NotePyramid({ notes, accent }: { notes: Product["notes"]; accent: string }) {
  const rows: [string, string[]][] = [["Top", notes.top], ["Heart", notes.heart], ["Base", notes.base]];
  return (
    <div className="flex flex-col gap-3">
      {rows.map(([label, items], i) => (
        <div key={label} className="flex items-center gap-4">
          <div className="h-14 shrink-0 grid place-items-center text-ivory text-xs tracking-widest uppercase"
            style={{ width: `${55 + i * 18}%`, background: accent, opacity: 1 - i * 0.18 }}>
            {label}
          </div>
          <p className="text-sm text-stone">{items.join(", ")}</p>
        </div>
      ))}
    </div>
  );
}

export default function ProductDetail({ product }: { product: Product }) {
  const { add, wishlist, toggleWish } = useStore();
  const [sizeIdx, setSizeIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const size = product.sizes[sizeIdx];
  const wished = wishlist.includes(product.slug);
  const disc = size.mrp ? Math.round((1 - size.price / size.mrp) * 100) : 0;
  const soldOut = size.stock <= 0;

  return (
    <div className="wrap section !pt-12 grid lg:grid-cols-2 gap-12 lg:gap-16">
      {/* ---- gallery ---- */}
      <div className="lg:sticky lg:top-24 self-start">
        <div className="aspect-square grid place-items-center"
          style={{ background: `radial-gradient(120% 120% at 50% 20%, ${product.accent}1f, #ffffff 65%)` }}>
          <BottleArt accent={product.accent} label={product.name} className="h-[70%] drop-shadow-2xl" />
        </div>
        <div className="mt-3 grid grid-cols-4 gap-3">
          {[0.9, 0.7, 0.5, 0.35].map((o, i) => (
            <div key={i} className="aspect-square grid place-items-center bg-white" style={{ background: `${product.accent}0d` }}>
              <BottleArt accent={product.accent} label={`${product.name}-${i}`} className="h-[62%]" />
            </div>
          ))}
        </div>
      </div>

      {/* ---- info ---- */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <p className="eyebrow !text-stone">{product.family}</p>
          <span className="text-stone">·</span>
          <span className="text-sm text-stone">For {product.suitableFor}</span>
        </div>
        <h1 className="serif text-5xl md:text-6xl leading-none">{product.name}</h1>
        <p className="mt-3 text-lg text-stone italic serif">{product.tagline}</p>

        <div className="flex items-center gap-3 mt-4">
          <Stars value={product.rating} />
          <span className="text-sm text-stone">{product.rating.toFixed(1)} · {product.reviews.length} review{product.reviews.length !== 1 ? "s" : ""}</span>
        </div>

        <div className="flex items-baseline gap-3 mt-6">
          <span className="text-3xl font-semibold">{inr(size.price)}</span>
          {size.mrp && <span className="text-xl text-stone line-through">{inr(size.mrp)}</span>}
          {disc > 0 && <span className="bg-obsidian text-ivory text-xs px-2 py-1 tracking-widest">−{disc}%</span>}
        </div>

        {/* size */}
        <div className="mt-7">
          <p className="eyebrow !text-obsidian mb-3">Size</p>
          <div className="flex gap-3">
            {product.sizes.map((s, i) => (
              <button key={s.ml} onClick={() => { setSizeIdx(i); setQty(1); }}
                className={`px-5 py-3 border text-sm transition ${i === sizeIdx ? "bg-obsidian text-ivory border-obsidian" : "border-obsidian/20 hover:border-obsidian"} ${s.stock <= 0 ? "opacity-40" : ""}`}>
                {s.ml}ml
              </button>
            ))}
          </div>
          <p className={`text-xs mt-2 ${soldOut ? "text-red-700" : size.stock < 6 ? "text-cocoa" : "text-stone"}`}>
            {soldOut ? "Currently sold out" : size.stock < 6 ? `Only ${size.stock} left` : "In stock"}
          </p>
        </div>

        {/* qty + add */}
        <div className="mt-7 flex flex-wrap gap-4 items-stretch">
          <div className="flex items-center border border-obsidian/20">
            <button className="px-4 text-lg" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <span className="px-3">{qty}</span>
            <button className="px-4 text-lg" onClick={() => setQty((q) => q + 1)}>+</button>
          </div>
          <button disabled={soldOut} onClick={() => add(product.slug, size.ml, qty)} className="btn btn-solid flex-1 disabled:opacity-40">
            {soldOut ? "Sold out" : "Add to bag"}
          </button>
          <button onClick={() => toggleWish(product.slug)} aria-label="Wishlist"
            className={`grid place-items-center w-14 border ${wished ? "bg-obsidian text-ivory border-obsidian" : "border-obsidian/20 hover:border-obsidian"}`}>
            <Icon name="heart" />
          </button>
        </div>

        <p className="mt-8 text-stone leading-relaxed">{product.description}</p>

        {/* character meters */}
        <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4">
          <div className="col-span-2 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <span><b>Character</b> · {product.character}</span>
          </div>
          {METERS.map(([key, label]) => (
            <div key={key}>
              <div className="flex justify-between text-sm mb-1"><span>{label}</span><span className="text-stone">{product[key]}/5</span></div>
              <div className="h-1.5 bg-obsidian/10"><div className="h-full bg-champagne" style={{ width: `${product[key] * 20}%` }} /></div>
            </div>
          ))}
          <div className="col-span-2 text-sm text-stone">Longevity · approx {product.longevity} hours</div>
        </div>

        {/* note pyramid */}
        <div className="mt-10">
          <p className="eyebrow !text-obsidian mb-4">The composition</p>
          <NotePyramid notes={product.notes} accent={product.accent} />
        </div>

        {/* how/when/who */}
        <div className="mt-10 grid sm:grid-cols-3 gap-6 text-sm">
          <div><p className="eyebrow !text-obsidian mb-2">How it smells</p><p className="text-stone">{product.character}. {product.notes.heart.join(", ")} at its heart.</p></div>
          <div><p className="eyebrow !text-obsidian mb-2">When to wear</p><p className="text-stone">{product.occasions.join(", ")} · {product.seasons.join(", ")}.</p></div>
          <div><p className="eyebrow !text-obsidian mb-2">Who it's for</p><p className="text-stone">Made for {product.suitableFor.toLowerCase()} who favour {product.family.toLowerCase()} scents.</p></div>
        </div>

        {product.ingredients && (
          <details className="mt-8 border-t border-obsidian/10 pt-4">
            <summary className="eyebrow !text-obsidian cursor-pointer">Ingredients</summary>
            <p className="text-sm text-stone mt-2">{product.ingredients}</p>
          </details>
        )}
        <details className="border-t border-obsidian/10 pt-4">
          <summary className="eyebrow !text-obsidian cursor-pointer">Shipping & returns</summary>
          <p className="text-sm text-stone mt-2">Dispatched in 1–2 business days. Free shipping over ₹3,000. Unopened items returnable within 7 days.</p>
        </details>

        {/* reviews */}
        {product.reviews.length > 0 && (
          <div className="mt-12 border-t border-obsidian/10 pt-8">
            <p className="eyebrow !text-obsidian mb-5">Customer reviews</p>
            <div className="flex flex-col gap-6">
              {product.reviews.map((r, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{r.name}{r.verified && <span className="ml-2 text-xs text-champagne">✓ Verified</span>}</span>
                    <Stars value={r.rating} />
                  </div>
                  <p className="text-stone text-sm mt-1">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
