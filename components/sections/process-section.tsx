import { processSteps } from "@/data/site-data";
import { SectionHeading } from "@/components/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/motion-wrapper";

export function ProcessSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="How It Works"
          title="From Inquiry to Installation"
          description="Our streamlined process ensures you get the perfect machine delivered and operational with zero hassle."
        />

        <StaggerContainer className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {processSteps.map((step, i) => (
            <StaggerItem key={i}>
              <div className="relative rounded-2xl bg-white p-8 border border-border card-hover">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white font-heading font-bold text-lg">
                  {step.step}
                </div>
                <h3 className="mt-5 text-lg font-heading font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
