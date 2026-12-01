"use client";

import Link from "next/link";
import { type Product, fromPrice, inr, maxDiscountPct } from "@/lib/products";
import { useStore } from "@/lib/store";
import { BottleArt, Stars, Icon } from "./ui";

export default function ProductCard({ product }: { product: Product }) {
  const { add, wishlist, toggleWish } = useStore();
  const disc = maxDiscountPct(product);
  const wished = wishlist.includes(product.slug);
  const smallest = product.sizes[0];

  return (
    <div className="group relative flex flex-col">
      <Link href={`/product/${product.slug}`} className="relative block overflow-hidden bg-white">
        <div
          className="aspect-[4/5] flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          style={{ background: `radial-gradient(120% 120% at 50% 10%, ${product.accent}14, #ffffff 60%)` }}
        >
          <BottleArt accent={product.accent} label={product.name} className="h-[76%] w-auto drop-shadow-xl" />
        </div>

        {disc > 0 && (
          <span className="absolute left-3 top-3 bg-obsidian text-ivory text-[0.62rem] tracking-[0.2em] px-2.5 py-1">
            −{disc}%
          </span>
        )}
        {product.newArrival && (
          <span className="absolute left-3 top-3 border border-obsidian text-obsidian text-[0.62rem] tracking-[0.2em] px-2.5 py-1 bg-ivory/80">
            NEW
          </span>
        )}

        <button
          onClick={(e) => { e.preventDefault(); toggleWish(product.slug); }}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute right-3 top-3 grid place-items-center h-9 w-9 rounded-full backdrop-blur transition
            ${wished ? "bg-obsidian text-ivory" : "bg-white/70 text-obsidian hover:bg-white"}`}
        >
          <Icon name="heart" size={17} />
        </button>

        {/* quick add */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <button
            onClick={(e) => { e.preventDefault(); add(product.slug, smallest.ml); }}
            className="btn btn-gold w-full !py-3.5"
          >
            Quick Add · {smallest.ml}ml
          </button>
        </div>
      </Link>

      <div className="pt-4 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <p className="eyebrow !text-stone">{product.family}</p>
          <Stars value={product.rating} />
        </div>
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-2xl leading-tight">{product.name}</h3>
        </Link>
        <p className="text-sm text-stone line-clamp-1">{product.tagline}</p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-semibold">{inr(fromPrice(product))}</span>
          {smallest.mrp && smallest.mrp > smallest.price && (
            <span className="text-sm text-stone line-through">{inr(smallest.mrp)}</span>
          )}
          <span className="text-xs text-stone ml-auto">
            {product.sizes.map((s) => s.ml).join(" · ")} ml
          </span>
        </div>
      </div>
    </div>
  );
}
