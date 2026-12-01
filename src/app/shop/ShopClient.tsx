"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  PRODUCTS, FAMILIES, OCCASIONS, SEASONS, fromPrice, hasDiscount, inFamily,
  type Family, type Occasion, type Season,
} from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { Reveal } from "@/components/ui";

type Sort = "featured" | "price-asc" | "price-desc" | "rating" | "new";

const MAX_PRICE = 7000;

export default function ShopClient() {
  const params = useSearchParams();
  const initialFamily = params.get("family") as Family | null;
  const quickFilter = params.get("filter"); // bestsellers | new | sale

  const [families, setFamilies] = useState<Family[]>(initialFamily ? [initialFamily] : []);
  const [occasions, setOccasions] = useState<Occasion[]>([]);
  const [seasons, setSeasons] = useState<Season[]>([]);
  const [inStockOnly, setInStock] = useState(false);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [sort, setSort] = useState<Sort>("featured");
  const [mobileFilters, setMobileFilters] = useState(false);

  const toggle = <T,>(set: React.Dispatch<React.SetStateAction<T[]>>, v: T) =>
    set((arr) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]));

  const results = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (quickFilter === "bestsellers" && !p.bestseller) return false;
      if (quickFilter === "new" && !p.newArrival) return false;
      if (quickFilter === "sale" && !hasDiscount(p)) return false;
      if (families.length && !families.some((f) => inFamily(p, f))) return false;
      if (occasions.length && !occasions.some((o) => p.occasions.includes(o))) return false;
      if (seasons.length && !seasons.some((s) => p.seasons.includes(s))) return false;
      if (fromPrice(p) > maxPrice) return false;
      if (inStockOnly && !p.sizes.some((s) => s.stock > 0)) return false;
      return true;
    });
    const by: Record<Sort, (a: typeof list[0], b: typeof list[0]) => number> = {
      featured: (a, b) => Number(b.bestseller) - Number(a.bestseller),
      "price-asc": (a, b) => fromPrice(a) - fromPrice(b),
      "price-desc": (a, b) => fromPrice(b) - fromPrice(a),
      rating: (a, b) => b.rating - a.rating,
      new: (a, b) => Number(b.newArrival) - Number(a.newArrival),
    };
    return [...list].sort(by[sort]);
  }, [families, occasions, seasons, inStockOnly, maxPrice, sort, quickFilter]);

  const title = quickFilter === "bestsellers" ? "Bestsellers"
    : quickFilter === "new" ? "New Arrivals"
    : quickFilter === "sale" ? "On Sale"
    : "All Fragrances";

  const Group = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="py-5 border-b border-obsidian/10">
      <p className="eyebrow !text-obsidian mb-3">{label}</p>
      {children}
    </div>
  );
  const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
    <button onClick={onClick} className={`text-sm px-3 py-1.5 border transition ${active ? "bg-obsidian text-ivory border-obsidian" : "border-obsidian/20 hover:border-obsidian"}`}>
      {children}
    </button>
  );

  const Filters = (
    <>
      <Group label="Fragrance Family">
        <div className="flex flex-wrap gap-2">
          {FAMILIES.map((f) => <Chip key={f} active={families.includes(f)} onClick={() => toggle(setFamilies, f)}>{f}</Chip>)}
        </div>
      </Group>
      <Group label="Occasion">
        <div className="flex flex-wrap gap-2">
          {OCCASIONS.map((o) => <Chip key={o} active={occasions.includes(o)} onClick={() => toggle(setOccasions, o)}>{o}</Chip>)}
        </div>
      </Group>
      <Group label="Season">
        <div className="flex flex-wrap gap-2">
          {SEASONS.map((s) => <Chip key={s} active={seasons.includes(s)} onClick={() => toggle(setSeasons, s)}>{s}</Chip>)}
        </div>
      </Group>
      <Group label={`Max price · ₹${maxPrice.toLocaleString("en-IN")}`}>
        <input type="range" min={1500} max={MAX_PRICE} step={100} value={maxPrice}
          onChange={(e) => setMaxPrice(+e.target.value)} className="w-full accent-[#684b3c]" />
      </Group>
      <Group label="Availability">
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStock(e.target.checked)} className="accent-[#171614]" />
          In stock only
        </label>
      </Group>
    </>
  );

  return (
    <div className="wrap section !pt-14">
      <Reveal className="mb-10">
        <p className="eyebrow mb-3">The Collection</p>
        <h1 className="serif text-5xl md:text-6xl">{title}</h1>
      </Reveal>

      <div className="grid lg:grid-cols-[260px_1fr] gap-10">
        <aside className="hidden lg:block">{Filters}</aside>

        <div>
          <div className="flex items-center justify-between mb-6 border-b border-obsidian/10 pb-4">
            <p className="text-sm text-stone">{results.length} fragrance{results.length !== 1 ? "s" : ""}</p>
            <div className="flex items-center gap-3">
              <button className="lg:hidden text-xs tracking-[0.15em] uppercase border border-obsidian/20 px-3 py-1.5" onClick={() => setMobileFilters((v) => !v)}>Filters</button>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="text-sm border border-obsidian/20 px-3 py-1.5 bg-transparent">
                <option value="featured">Featured</option>
                <option value="new">New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {mobileFilters && <div className="lg:hidden mb-6">{Filters}</div>}

          {results.length === 0 ? (
            <p className="py-20 text-center text-stone">No fragrances match these filters. Try widening your search.</p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {results.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
