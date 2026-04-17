import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { productCategories } from "@/data/site-data";
import { Breadcrumbs } from "@/components/breadcrumbs";
import {
  MotionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-wrapper";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return productCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = productCategories.find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = productCategories.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <>
      {/* Hero */}
      <section className="bg-primary-dark pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Products", href: "/products" },
              { label: category.name },
            ]}
          />
          <MotionWrapper className="mt-8">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white">
              {category.name}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/70">
              {category.description}
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.products.map((product) => (
              <StaggerItem key={product.slug}>
                <Link
                  href={`/products/${category.slug}/${product.slug}`}
                  className="group block rounded-2xl bg-surface border border-border overflow-hidden card-hover"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                    <div className="absolute top-4 right-4 rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary-dark">
                      {product.price}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-base font-heading font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {Object.entries(product.specs)
                        .slice(0, 3)
                        .map(([key, val]) => (
                          <span
                            key={key}
                            className="rounded-md bg-white px-2.5 py-1 text-[11px] text-muted border border-border"
                          >
                            {key}: {val}
                          </span>
                        ))}
                    </div>
                    <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary">
                      View Details
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
