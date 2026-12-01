import { notFound } from "next/navigation";
import { PRODUCTS, getProduct, related } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { Reveal } from "@/components/ui";
import ProductDetail from "./ProductDetail";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  return { title: p ? `${p.name} — Sugandh Perfumes` : "Not found" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const similar = related(product);

  return (
    <>
      <ProductDetail product={product} />

      <section className="section wrap">
        <Reveal className="mb-10">
          <p className="eyebrow mb-3">You may also like</p>
          <h2 className="serif text-4xl">Similar fragrances</h2>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {similar.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
    </>
  );
}
