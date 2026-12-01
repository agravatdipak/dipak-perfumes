"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { Icon } from "./ui";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?view=collections", label: "Collections" },
  { href: "/quiz", label: "Discover Your Scent" },
  { href: "/story", label: "Our Story" },
];

export default function Header() {
  const { count, setOpen, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setMenu(false), [path]);

  const onDark = path === "/" && !scrolled;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-ivory/90 backdrop-blur border-b border-obsidian/10 text-obsidian" : onDark ? "text-ivory" : "bg-ivory text-obsidian"
      }`}
    >
      <div className="wrap flex items-center gap-8 h-16 md:h-20">
        <button className="lg:hidden" onClick={() => setMenu((m) => !m)} aria-label="Menu">
          <Icon name={menu ? "close" : "search"} />
        </button>

        <Link href="/" className="serif text-2xl md:text-3xl tracking-wide lg:mr-4">
          SUGANDH<span className="text-champagne">.</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-[0.72rem] tracking-[0.18em] uppercase font-medium">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} className="hover:text-champagne transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 md:gap-5 ml-auto justify-end">
          <Link href="/shop" aria-label="Search" className="hover:text-champagne"><Icon name="search" /></Link>
          <Link href="/account" aria-label="Account" className="hidden sm:block hover:text-champagne"><Icon name="user" /></Link>
          <Link href="/wishlist" aria-label="Wishlist" className="relative hover:text-champagne">
            <Icon name="heart" />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-champagne text-obsidian text-[0.6rem] h-4 min-w-4 px-1 grid place-items-center rounded-full">{wishlist.length}</span>
            )}
          </Link>
          <button onClick={() => setOpen(true)} aria-label="Bag" className="relative hover:text-champagne">
            <Icon name="bag" />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-champagne text-obsidian text-[0.6rem] h-4 min-w-4 px-1 grid place-items-center rounded-full">{count}</span>
            )}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {menu && (
        <nav className="lg:hidden bg-ivory text-obsidian border-t border-obsidian/10 px-6 py-4 flex flex-col gap-4 text-sm tracking-[0.15em] uppercase">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href}>{n.label}</Link>
          ))}
          <Link href="/account">Account</Link>
        </nav>
      )}
    </header>
  );
}
