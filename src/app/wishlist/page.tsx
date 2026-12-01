"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { getProduct } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const items = wishlist.map(getProduct).filter(Boolean);

  return (
    <div className="wrap section !pt-14">
      <p className="eyebrow mb-3">Saved for later</p>
      <h1 className="serif text-5xl md:text-6xl mb-10">Your Wishlist</h1>
      {items.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-stone mb-6">You haven't saved any fragrances yet.</p>
          <Link href="/shop" className="btn btn-solid">Browse the collection</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {items.map((p) => <ProductCard key={p!.slug} product={p!} />)}
        </div>
      )}
    </div>
  );
}
