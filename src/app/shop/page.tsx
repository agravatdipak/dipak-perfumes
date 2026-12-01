import { Suspense } from "react";
import ShopClient from "./ShopClient";

export const metadata = { title: "Shop — Sugandh Perfumes" };

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="wrap section">Loading…</div>}>
      <ShopClient />
    </Suspense>
  );
}
