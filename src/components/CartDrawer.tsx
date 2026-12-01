"use client";

import Link from "next/link";
import { useStore, cartLines } from "@/lib/store";
import { inr } from "@/lib/products";
import { BottleArt, Icon } from "./ui";

const FREE_SHIP = 3000;

export default function CartDrawer() {
  const { cart, open, setOpen, setQty, remove } = useStore();
  const lines = cartLines(cart);
  const subtotal = lines.reduce((n, l) => n + l.lineTotal, 0);
  const toFree = Math.max(0, FREE_SHIP - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIP) * 100);

  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-obsidian/50 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-[70] h-full w-full max-w-md bg-ivory flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-obsidian/10">
          <h2 className="eyebrow !text-obsidian">Your Bag ({lines.length})</h2>
          <button onClick={() => setOpen(false)} aria-label="Close"><Icon name="close" /></button>
        </div>

        {lines.length === 0 ? (
          <div className="flex-1 grid place-items-center text-center px-10">
            <div>
              <p className="serif text-3xl mb-2">Your bag is empty</p>
              <p className="text-stone text-sm mb-6">Discover a scent worth carrying.</p>
              <Link href="/shop" className="btn btn-solid" onClick={() => setOpen(false)}>Explore the collection</Link>
            </div>
          </div>
        ) : (
          <>
            <div className="px-6 pt-4">
              <div className="h-1 bg-obsidian/10 rounded-full overflow-hidden">
                <div className="h-full bg-champagne transition-all duration-500" style={{ width: `${pct}%` }} />
              </div>
              <p className="text-xs text-stone mt-2">
                {toFree > 0 ? <>Add <b className="text-obsidian">{inr(toFree)}</b> for free shipping</> : "You've unlocked free shipping ✓"}
              </p>
            </div>

            <div className="flex-1 overflow-auto px-6 py-4 flex flex-col gap-5">
              {lines.map(({ item, product, size, lineTotal }) => (
                <div key={`${item.slug}-${item.ml}`} className="flex gap-4">
                  <div className="h-24 w-20 shrink-0 grid place-items-center bg-white" style={{ background: `${product.accent}10` }}>
                    <BottleArt accent={product.accent} label={product.name} className="h-[80%]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <Link href={`/product/${product.slug}`} onClick={() => setOpen(false)} className="font-medium">{product.name}</Link>
                      <button onClick={() => remove(item.slug, item.ml)} className="text-stone hover:text-obsidian" aria-label="Remove"><Icon name="close" size={16} /></button>
                    </div>
                    <p className="text-xs text-stone">{item.ml} ml</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center border border-obsidian/20">
                        <button className="px-2.5 py-1" onClick={() => setQty(item.slug, item.ml, item.qty - 1)}>−</button>
                        <span className="px-2 text-sm">{item.qty}</span>
                        <button className="px-2.5 py-1" onClick={() => setQty(item.slug, item.ml, item.qty + 1)}>+</button>
                      </div>
                      <span className="font-medium">{inr(lineTotal)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-obsidian/10 px-6 py-5">
              <div className="flex justify-between mb-4">
                <span className="text-stone">Subtotal</span>
                <span className="font-semibold text-lg">{inr(subtotal)}</span>
              </div>
              <Link href="/checkout" onClick={() => setOpen(false)} className="btn btn-solid w-full">Checkout</Link>
              <Link href="/cart" onClick={() => setOpen(false)} className="block text-center text-xs tracking-[0.15em] uppercase mt-3 text-stone hover:text-obsidian">View full bag</Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
