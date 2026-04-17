import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { allProducts } from "@/data/site-data";
import { SectionHeading } from "@/components/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/motion-wrapper";

export function FeaturedProductsSection() {
  const featured = allProducts.slice(0, 6);

  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Featured Machines"
          title="Our Best-Selling Equipment"
          description="These are the machines trusted by hundreds of businesses across India for their reliability and performance."
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <StaggerItem key={product.slug}>
              <Link
                href={`/products/${product.category}/${product.slug}`}
                className="group block rounded-2xl bg-surface border border-border overflow-hidden card-hover"
              >
                <div className="aspect-[4/3] bg-surface-dark relative overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-base font-heading font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">
                      {product.price}
                    </span>
                    <span className="text-xs text-muted">/Piece</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {Object.entries(product.specs)
                      .slice(0, 2)
                      .map(([key, val]) => (
                        <span
                          key={key}
                          className="inline-block rounded-md bg-white px-2 py-1 text-[11px] text-muted border border-border"
                        >
                          {key}: {val}
                        </span>
                      ))}
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light transition-colors"
          >
            View All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
