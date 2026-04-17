import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { productCategories } from "@/data/site-data";
import { Breadcrumbs } from "@/components/breadcrumbs";
import {
  MotionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-wrapper";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Explore our complete range of CNC Router Machines, Laser Cutting Machines, Engraving Systems, and more. Built for precision, performance, and reliability.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary-dark pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Products" }]} />
          <MotionWrapper className="mt-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white">
              Our Products
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/70">
              Precision-engineered CNC and Laser machines for every industrial
              need. Browse our categories to find the perfect solution.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productCategories.map((category) => {
              return (
                <StaggerItem key={category.slug}>
                  <Link
                    href={`/products/${category.slug}`}
                    className="group block rounded-2xl bg-surface border border-border overflow-hidden card-hover"
                  >
                    <div className="aspect-[16/9] relative overflow-hidden">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                      <div className="absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary">
                        {category.products.length} Products
                      </div>
                    </div>
                    <div className="p-6">
                      <h2 className="text-xl font-heading font-bold text-foreground group-hover:text-primary transition-colors">
                        {category.name}
                      </h2>
                      <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                        {category.description}
                      </p>
                      <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
                        Browse Category
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
