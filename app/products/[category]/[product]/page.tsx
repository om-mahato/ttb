import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  CheckCircle,
  IndianRupee,
} from "lucide-react";
import { productCategories, siteConfig } from "@/data/site-data";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MotionWrapper } from "@/components/motion-wrapper";
import { ContactFormSection } from "@/components/sections/contact-form-section";

interface Props {
  params: Promise<{ category: string; product: string }>;
}

export async function generateStaticParams() {
  const params: { category: string; product: string }[] = [];
  for (const cat of productCategories) {
    for (const prod of cat.products) {
      params.push({ category: cat.slug, product: prod.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: catSlug, product: prodSlug } = await params;
  const category = productCategories.find((c) => c.slug === catSlug);
  const product = category?.products.find((p) => p.slug === prodSlug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { category: catSlug, product: prodSlug } = await params;
  const category = productCategories.find((c) => c.slug === catSlug);
  const product = category?.products.find((p) => p.slug === prodSlug);
  if (!category || !product) notFound();

  const relatedProducts = category.products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-primary-dark pt-32 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Products", href: "/products" },
              { label: category.name, href: `/products/${category.slug}` },
              { label: product.name },
            ]}
          />
        </div>
      </section>

      {/* Product Detail */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image */}
            <MotionWrapper animation="slideRight">
              <div className="rounded-2xl bg-surface border border-border aspect-square relative overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </MotionWrapper>

            {/* Info */}
            <MotionWrapper animation="slideLeft">
              <Link
                href={`/products/${category.slug}`}
                className="inline-flex items-center gap-1 text-sm text-primary hover:text-primary-light transition-colors mb-4"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to {category.name}
              </Link>

              <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                {product.name}
              </h1>

              <div className="mt-4 flex items-center gap-2">
                <IndianRupee className="h-6 w-6 text-primary" />
                <span className="text-3xl font-heading font-bold text-primary">
                  {product.price}
                </span>
                <span className="text-sm text-muted">/Piece</span>
              </div>

              <p className="mt-6 text-muted leading-relaxed">
                {product.description}
              </p>

              {/* Specs */}
              <div className="mt-8">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-4">
                  Specifications
                </h3>
                <div className="rounded-xl border border-border overflow-hidden">
                  {Object.entries(product.specs).map(([key, val], i) => (
                    <div
                      key={key}
                      className={`flex items-center justify-between p-4 ${
                        i > 0 ? "border-t border-border" : ""
                      } ${i % 2 === 0 ? "bg-surface" : "bg-white"}`}
                    >
                      <span className="text-sm text-muted">{key}</span>
                      <span className="text-sm font-semibold text-foreground">
                        {val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key features */}
              <div className="mt-8 space-y-3">
                {[
                  "Premium Build Quality",
                  "Professional Installation",
                  "Technical Training Included",
                  "Warranty Covered",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                    `Hi, I'm interested in the ${product.name} (${product.price}). Please share more details.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg bg-green-500 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-green-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Inquiry
                </a>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-primary-light"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 rounded-lg border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition-all hover:bg-surface"
                >
                  Request Quote
                </Link>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section-padding bg-surface">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/products/${category.slug}/${rp.slug}`}
                  className="group block rounded-2xl bg-white border border-border overflow-hidden card-hover"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={rp.image}
                      alt={rp.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-base font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                      {rp.name}
                    </h3>
                    <p className="mt-2 text-lg font-bold text-primary">
                      {rp.price}
                    </p>
                    <p className="mt-2 text-sm text-muted line-clamp-2">
                      {rp.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactFormSection />
    </>
  );
}
