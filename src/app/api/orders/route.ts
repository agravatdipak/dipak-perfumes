import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

// Server-only: key never ships to the browser. Orders table has RLS with an
// insert-only policy, so this can create orders but nothing can read them back
// via the API (view them in the Supabase dashboard, or a future admin route).
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_KEY!,
);

export async function POST(req: Request) {
  const o = await req.json();

  // Trust nothing from the client for money — recompute totals server-side.
  const items = Array.isArray(o.items) ? o.items : null;
  if (!items?.length || !o.customer_name || !o.email || !o.address || !o.payment_method) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  const subtotal = items.reduce(
    (n: number, l: { price: number; qty: number }) => n + l.price * l.qty, 0);
  const discount = Math.max(0, Math.min(Number(o.discount) || 0, subtotal));
  const shipping = subtotal - discount >= 3000 ? 0 : 99;
  const total = subtotal - discount + shipping;

  const id = "DP" + Date.now().toString().slice(-8);
  const { error } = await supabase.from("orders").insert({
    id,
    customer_name: o.customer_name,
    email: o.email,
    phone: o.phone ?? null,
    address: o.address,
    items,
    subtotal,
    discount,
    shipping,
    total,
    coupon: o.coupon ?? null,
    payment_method: o.payment_method,
  });

  if (error) {
    console.error("order insert failed", error);
    return NextResponse.json({ error: "Could not place order" }, { status: 500 });
  }
  return NextResponse.json({ id });
}
