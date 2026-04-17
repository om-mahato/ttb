import {
  Shield,
  IndianRupee,
  Clock,
  Headphones,
  CheckCircle,
  Heart,
} from "lucide-react";
import { whyChooseUs } from "@/data/site-data";
import { SectionHeading } from "@/components/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/motion-wrapper";

const iconMap = { Shield, IndianRupee, Clock, Headphones, CheckCircle, Heart };

export function WhyChooseUsSection() {
  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Why Choose Us"
          title="Built Different, Built Better"
          description="We don't just sell machines — we deliver complete manufacturing solutions backed by expertise and unwavering support."
        />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <StaggerItem key={i}>
                <div className="group rounded-2xl p-8 transition-all hover:bg-surface border border-transparent hover:border-border">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-primary-dark">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-heading font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
