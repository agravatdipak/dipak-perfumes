import { notFound } from "next/navigation";

const POLICIES: Record<string, { title: string; body: string[] }> = {
  shipping: {
    title: "Shipping Policy",
    body: [
      "Orders are processed and dispatched within 1–2 business days.",
      "Complimentary shipping on all orders above ₹3,000. Below that, a flat ₹99 applies.",
      "Delivery typically takes 3–7 business days depending on your location in India.",
      "A tracking link is shared by email and SMS once your order ships.",
    ],
  },
  returns: {
    title: "Returns Policy",
    body: [
      "Unopened items in their original packaging may be returned within 7 days of delivery.",
      "For hygiene reasons, opened fragrances cannot be returned unless damaged or defective.",
      "If an item arrives damaged, contact us within 48 hours with photos for a replacement.",
      "Refunds are issued to the original payment method within 5–7 business days of receipt.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "We collect only the information needed to process your order and improve your experience.",
      "Your details are never sold. Payment data is handled securely by our payment partner.",
      "You may request access to or deletion of your data at any time by contacting us.",
      "This is placeholder policy text — replace with your reviewed legal copy before launch.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    body: [
      "By using this website you agree to these terms. Prices are in INR and include applicable taxes unless stated.",
      "We reserve the right to refuse or cancel orders in case of pricing errors or stock issues.",
      "All brand content, imagery and fragrance names are the property of Sugandh Perfumes.",
      "This is placeholder text — replace with your reviewed legal copy before launch.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(POLICIES).map((slug) => ({ slug }));
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = POLICIES[slug];
  if (!p) notFound();
  return (
    <div className="wrap section !pt-16 max-w-2xl">
      <p className="eyebrow mb-3">Policies</p>
      <h1 className="serif text-5xl mb-8">{p.title}</h1>
      <div className="flex flex-col gap-4 text-stone leading-relaxed">
        {p.body.map((line, i) => <p key={i}>{line}</p>)}
      </div>
    </div>
  );
}
