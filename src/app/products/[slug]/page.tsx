import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, productBySlug } from "@/lib/products";
import { ProductPage } from "@/components/pages/product-page";

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return { title: "Piece not found", description: "Explore the NØRVA sample collection." };
  return { title: `${product.name} — ${product.category}`, description: product.description, alternates: { canonical: `/products/${product.slug}` }, openGraph: { title: `${product.name} | NØRVA`, description: product.description, images: [{ url: product.images[0], alt: `${product.name} from the NØRVA sample collection` }] } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  const structuredProduct = { "@context": "https://schema.org", "@type": "Product", name: product.name, image: product.images, description: product.description, sku: product.sku, brand: { "@type": "Brand", name: "NØRVA" }, offers: { "@type": "Offer", priceCurrency: "INR", price: (product.price / 100).toFixed(2), availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock", url: `https://norva.example/products/${product.slug}` } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredProduct).replace(/</g, "\\u003c") }} /><ProductPage product={product} /></>;
}
