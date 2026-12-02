"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore, cartLines } from "@/lib/store";
import { inr } from "@/lib/products";

const COUPONS: Record<string, number> = { WELCOME10: 0.1, SUGANDH15: 0.15 };
const PAYMENTS = ["UPI", "Credit / Debit Card", "Net Banking", "Wallet", "Cash on Delivery"];

export default function CheckoutPage() {
  const { cart, clearCart } = useStore();
  const lines = cartLines(cart);
  const subtotal = lines.reduce((n, l) => n + l.lineTotal, 0);

  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState<{ code: string; rate: number } | null>(null);
  const [couponMsg, setCouponMsg] = useState("");
  const [pay, setPay] = useState(PAYMENTS[0]);
  const [placed, setPlaced] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const discount = applied ? Math.round(subtotal * applied.rate) : 0;
  const afterDisc = subtotal - discount;
  const shipping = afterDisc >= 3000 ? 0 : 99;
  const total = afterDisc + shipping;

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (COUPONS[code]) { setApplied({ code, rate: COUPONS[code] }); setCouponMsg(`${code} applied — ${COUPONS[code] * 100}% off`); }
    else { setApplied(null); setCouponMsg("Invalid code"); }
  };

  const placeOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // COD saves the order directly. shortcut: online payments still just save the
    // order (no charge) until Razorpay is wired — create a Razorpay order
    // server-side and verify the signature before marking paid.
    setError("");
    setSubmitting(true);
    const f = new FormData(e.currentTarget);
    const payload = {
      customer_name: f.get("name"),
      phone: f.get("phone"),
      email: f.get("email"),
      address: [f.get("address"), f.get("city"), f.get("state"), f.get("pin"), f.get("country")]
        .filter(Boolean).join(", "),
      payment_method: pay,
      coupon: applied?.code ?? null,
      discount,
      items: lines.map((l) => ({
        slug: l.item.slug, name: l.product.name, ml: l.item.ml,
        qty: l.item.qty, price: l.lineTotal / l.item.qty,
      })),
    };
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not place order");
      setPlaced(data.id);
      clearCart();
      window.scrollTo(0, 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not place order");
    } finally {
      setSubmitting(false);
    }
  };

  if (placed) {
    return (
      <div className="wrap section text-center max-w-xl mx-auto">
        <p className="eyebrow mb-4">Order confirmed</p>
        <h1 className="serif text-5xl mb-4">Thank you.</h1>
        <p className="text-stone">Your order <b className="text-obsidian">#{placed}</b> has been placed{pay === "Cash on Delivery" ? " for cash on delivery" : ""}. A confirmation will be sent to your email shortly.</p>
        <Link href="/shop" className="btn btn-solid mt-8">Continue shopping</Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="wrap section text-center">
        <h1 className="serif text-5xl mb-4">Your bag is empty</h1>
        <Link href="/shop" className="btn btn-solid mt-4">Explore fragrances</Link>
      </div>
    );
  }

  const field = "w-full border border-obsidian/20 px-4 py-3 bg-transparent outline-none focus:border-obsidian text-sm";

  return (
    <form onSubmit={placeOrder} className="wrap section !pt-14 grid lg:grid-cols-[1fr_380px] gap-12">
      <div>
        <h1 className="serif text-5xl mb-8">Checkout</h1>

        <p className="eyebrow !text-obsidian mb-4">Contact & delivery</p>
        <div className="grid sm:grid-cols-2 gap-3">
          <input required name="name" placeholder="Full name" className={field} />
          <input required name="phone" type="tel" placeholder="Phone number" className={field} />
          <input required name="email" type="email" placeholder="Email" className={`${field} sm:col-span-2`} />
          <input required name="address" placeholder="Address" className={`${field} sm:col-span-2`} />
          <input required name="city" placeholder="City" className={field} />
          <input required name="state" placeholder="State" className={field} />
          <input required name="pin" placeholder="PIN code" className={field} />
          <input name="country" defaultValue="India" placeholder="Country" className={field} />
          <textarea placeholder="Delivery instructions (optional)" className={`${field} sm:col-span-2`} rows={2} />
        </div>

        <p className="eyebrow !text-obsidian mt-10 mb-4">Payment method</p>
        <div className="flex flex-col gap-2">
          {PAYMENTS.map((m) => (
            <label key={m} className={`flex items-center gap-3 border px-4 py-3 cursor-pointer text-sm ${pay === m ? "border-obsidian" : "border-obsidian/20"}`}>
              <input type="radio" name="pay" checked={pay === m} onChange={() => setPay(m)} className="accent-[#171614]" />
              {m}
            </label>
          ))}
        </div>
        <p className="text-xs text-stone mt-3">Online payments are processed securely via Razorpay (integration pending). Demo checkout — no real charge is made.</p>
      </div>

      <aside className="h-fit lg:sticky lg:top-24 border border-obsidian/15 p-7">
        <p className="eyebrow !text-obsidian mb-5">Your order</p>
        <div className="flex flex-col gap-3 mb-5">
          {lines.map(({ item, product, lineTotal }) => (
            <div key={`${item.slug}-${item.ml}`} className="flex justify-between text-sm">
              <span className="text-stone">{product.name} · {item.ml}ml × {item.qty}</span>
              <span>{inr(lineTotal)}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mb-1">
          <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" className="flex-1 border border-obsidian/20 px-3 py-2 text-sm bg-transparent outline-none" />
          <button type="button" onClick={applyCoupon} className="btn btn-outline !py-2 !px-4 text-[0.7rem]">Apply</button>
        </div>
        {couponMsg && <p className={`text-xs mb-3 ${applied ? "text-cocoa" : "text-red-700"}`}>{couponMsg}</p>}

        <div className="border-t border-obsidian/10 pt-4 space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-stone">Subtotal</span><span>{inr(subtotal)}</span></div>
          {discount > 0 && <div className="flex justify-between text-cocoa"><span>Discount ({applied!.code})</span><span>−{inr(discount)}</span></div>}
          <div className="flex justify-between"><span className="text-stone">Shipping</span><span>{shipping === 0 ? "Free" : inr(shipping)}</span></div>
          <div className="flex justify-between font-semibold text-lg border-t border-obsidian/10 pt-3"><span>Total</span><span>{inr(total)}</span></div>
        </div>

        <button type="submit" disabled={submitting} className="btn btn-solid w-full mt-6 disabled:opacity-60">
          {submitting ? "Placing…" : pay === "Cash on Delivery" ? "Place order" : `Pay ${inr(total)}`}
        </button>
        {error && <p className="text-xs text-red-700 mt-3">{error}</p>}
      </aside>
    </form>
  );
}
