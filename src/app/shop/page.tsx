import { Suspense } from "react";
import ShopClient from "./ShopClient";

export const metadata = { title: "Shop — Dipak Perfumes" };

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="wrap section">Loading…</div>}>
      <ShopClient />
    </Suspense>
  );
}
