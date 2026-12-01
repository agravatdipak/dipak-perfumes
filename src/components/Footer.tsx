"use client";

import Link from "next/link";

const COLS = [
  { h: "Shop", links: [["All Fragrances", "/shop"], ["Bestsellers", "/shop?filter=bestsellers"], ["New Arrivals", "/shop?filter=new"], ["Sale", "/shop?filter=sale"]] },
  { h: "Brand", links: [["Our Story", "/story"], ["Discover Your Scent", "/quiz"], ["Contact", "/contact"], ["FAQs", "/faq"]] },
  { h: "Help", links: [["Shipping Policy", "/policies/shipping"], ["Returns Policy", "/policies/returns"], ["Privacy Policy", "/policies/privacy"], ["Terms & Conditions", "/policies/terms"]] },
];

export default function Footer() {
  return (
    <footer className="bg-obsidian text-ivory">
      <div className="wrap section !pb-10">
        <div className="grid gap-12 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <p className="serif text-3xl mb-4">SUGANDH<span className="text-champagne">.</span></p>
            <p className="text-stone text-sm max-w-xs leading-relaxed">
              Fragrances composed in small batches, poured by hand. Scent as a quiet signature.
            </p>
            <form className="mt-6 flex max-w-xs border border-ivory/20" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="Email for new launches"
                className="bg-transparent px-3 py-2.5 text-sm flex-1 outline-none placeholder:text-stone"
              />
              <button className="bg-champagne text-obsidian px-4 text-xs tracking-[0.15em] uppercase">Join</button>
            </form>
          </div>
          {COLS.map((c) => (
            <div key={c.h}>
              <p className="eyebrow mb-4">{c.h}</p>
              <ul className="flex flex-col gap-2.5 text-sm text-stone">
                {c.links.map(([label, href]) => (
                  <li key={label}><Link href={href} className="hover:text-ivory transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row justify-between gap-4 text-xs text-stone">
          <p>© 2026 Sugandh Perfumes. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-ivory">Instagram</a>
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="hover:text-ivory">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
