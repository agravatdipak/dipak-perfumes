export const metadata = { title: "FAQs — Sugandh Perfumes" };

const FAQS = [
  ["How long do the fragrances last?", "Each product page lists an approximate longevity in hours and a projection rating, so you know what to expect before buying."],
  ["Are the perfumes long-lasting / strong?", "Intensity varies by scent. We publish honest intensity and projection figures rather than inflated claims."],
  ["Do you ship across India?", "Yes. Free shipping over ₹3,000, otherwise a flat ₹99. Delivery is typically 3–7 business days."],
  ["Can I return a fragrance?", "Unopened items can be returned within 7 days. Opened bottles are non-returnable for hygiene reasons unless damaged."],
  ["Which payment methods do you accept?", "UPI, credit/debit cards, net banking, wallets and Cash on Delivery. Online payments will be processed via Razorpay."],
  ["Are the bottles authentic and sealed?", "Every bottle is filled, sealed and packed by us before dispatch."],
];

export default function FaqPage() {
  return (
    <div className="wrap section !pt-16 max-w-2xl">
      <p className="eyebrow mb-3">Help</p>
      <h1 className="serif text-5xl mb-10">Frequently asked</h1>
      <div className="divide-y divide-obsidian/10">
        {FAQS.map(([q, a]) => (
          <details key={q} className="py-5 group">
            <summary className="serif text-xl cursor-pointer flex justify-between items-center">
              {q}<span className="text-champagne group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="text-stone mt-3 leading-relaxed">{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
