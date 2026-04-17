import Link from "next/link";
import {
  ArrowRight,
  Crosshair,
  Zap,
  Layers,
  Gem,
  Mountain,
  Wrench,
  ScanLine,
} from "lucide-react";
import { productCategories } from "@/data/site-data";
import { SectionHeading } from "@/components/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/motion-wrapper";

const categoryIcons: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  "laser-cutting-machines": Crosshair,
  "cnc-wood-router-machines": Zap,
  "cnc-router-machines": ScanLine,
  "laser-engraving-machines": Layers,
  "acrylic-laser-cutting-machines": Gem,
  "cnc-stone-engraving-machines": Mountain,
  "metal-engraving-machines": Wrench,
};

export function ProductsSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Products"
          title="Industrial CNC & Laser Solutions"
          description="From precision laser cutting to heavy-duty CNC routing — explore our complete range of manufacturing machines built for Indian industry."
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {productCategories.map((category) => {
            const Icon = categoryIcons[category.slug] || Zap;
            return (
              <StaggerItem key={category.slug}>
                <Link
                  href={`/products/${category.slug}`}
                  className="group block rounded-2xl bg-white p-6 card-hover border border-border"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-lg font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                    {category.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    View Products
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-primary-light hover:shadow-lg"
          >
            View All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
