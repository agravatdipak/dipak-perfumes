"use client";

import Link from "next/link";
import { useStore, cartLines } from "@/lib/store";
import { inr, PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { BottleArt, Icon } from "@/components/ui";

export default function CartPage() {
  const { cart, setQty, remove } = useStore();
  const lines = cartLines(cart);
  const subtotal = lines.reduce((n, l) => n + l.lineTotal, 0);
  const shipping = subtotal >= 3000 || subtotal === 0 ? 0 : 99;
  const recommended = PRODUCTS.filter((p) => !cart.some((c) => c.slug === p.slug)).slice(0, 4);

  if (lines.length === 0) {
    return (
      <div className="wrap section text-center">
        <h1 className="serif text-5xl mb-4">Your bag is empty</h1>
        <p className="text-stone mb-8">Nothing here yet — the collection is waiting.</p>
        <Link href="/shop" className="btn btn-solid">Explore fragrances</Link>
      </div>
    );
  }

  return (
    <div className="wrap section !pt-14">
      <h1 className="serif text-5xl md:text-6xl mb-10">Your Bag</h1>
      <div className="grid lg:grid-cols-[1fr_360px] gap-12">
        <div className="divide-y divide-obsidian/10">
          {lines.map(({ item, product, size, lineTotal }) => (
            <div key={`${item.slug}-${item.ml}`} className="flex gap-5 py-6">
              <Link href={`/product/${product.slug}`} className="h-32 w-28 shrink-0 grid place-items-center" style={{ background: `${product.accent}0f` }}>
                <BottleArt accent={product.accent} label={product.name} className="h-[78%]" />
              </Link>
              <div className="flex-1">
                <div className="flex justify-between">
                  <div>
                    <Link href={`/product/${product.slug}`} className="text-xl serif">{product.name}</Link>
                    <p className="text-sm text-stone">{item.ml}ml · {product.family}</p>
                  </div>
                  <button onClick={() => remove(item.slug, item.ml)} className="text-stone hover:text-obsidian" aria-label="Remove"><Icon name="close" /></button>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center border border-obsidian/20">
                    <button className="px-3 py-1.5" onClick={() => setQty(item.slug, item.ml, item.qty - 1)}>−</button>
                    <span className="px-3">{item.qty}</span>
                    <button className="px-3 py-1.5" onClick={() => setQty(item.slug, item.ml, item.qty + 1)}>+</button>
                  </div>
                  <span className="font-semibold">{inr(lineTotal)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit lg:sticky lg:top-24 border border-obsidian/15 p-7">
          <p className="eyebrow !text-obsidian mb-5">Order summary</p>
          <div className="flex justify-between text-sm mb-2"><span className="text-stone">Subtotal</span><span>{inr(subtotal)}</span></div>
          <div className="flex justify-between text-sm mb-4"><span className="text-stone">Shipping</span><span>{shipping === 0 ? "Free" : inr(shipping)}</span></div>
          <div className="flex justify-between font-semibold text-lg border-t border-obsidian/10 pt-4"><span>Total</span><span>{inr(subtotal + shipping)}</span></div>
          <Link href="/checkout" className="btn btn-solid w-full mt-6">Proceed to checkout</Link>
          <Link href="/shop" className="block text-center text-xs tracking-[0.15em] uppercase mt-4 text-stone hover:text-obsidian">Continue shopping</Link>
        </aside>
      </div>

      <div className="mt-20">
        <h2 className="serif text-3xl mb-8">You may also like</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {recommended.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </div>
    </div>
  );
}
