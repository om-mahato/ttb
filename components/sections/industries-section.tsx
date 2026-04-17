import {
  Armchair,
  Megaphone,
  Mountain,
  Wrench,
  Layers,
  Home,
  Car,
  Gem,
} from "lucide-react";
import { industries } from "@/data/site-data";
import { SectionHeading } from "@/components/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/motion-wrapper";

const iconMap = {
  Armchair,
  Megaphone,
  Mountain,
  Wrench,
  Layers,
  Home,
  Car,
  Gem,
};

export function IndustriesSection() {
  return (
    <section className="section-padding bg-primary-dark text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Industries We Serve"
          title="Empowering Diverse Industries"
          description="Our machines power businesses across sectors — from artisan workshops to large-scale production facilities."
        />

        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {industries.map((industry, i) => {
            const Icon = iconMap[industry.icon as keyof typeof iconMap];
            return (
              <StaggerItem key={i}>
                <div className="group flex flex-col items-center rounded-2xl bg-white/5 p-8 text-center transition-all hover:bg-white/10 border border-white/10 hover:border-accent/30">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-primary-dark">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-white/90">
                    {industry.name}
                  </h3>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
