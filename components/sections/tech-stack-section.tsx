import { SectionHeading } from "@/components/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/motion-wrapper";

const techStack = [
  { name: "Stepper Motors", desc: "High-torque NEMA motors" },
  { name: "DSP Controllers", desc: "Precision digital control" },
  { name: "CO2 Laser Tubes", desc: "Long-life RECI tubes" },
  { name: "Linear Guides", desc: "Taiwan-made rail systems" },
  { name: "HSD Spindles", desc: "Italian spindle technology" },
  { name: "Ball Screws", desc: "Zero-backlash drives" },
  { name: "Fiber Sources", desc: "IPG / Raycus fiber lasers" },
  { name: "Servo Drives", desc: "High-speed servo systems" },
];

export function TechStackSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Technology"
          title="Powered by World-Class Components"
          description="We use only premium, industry-proven components to ensure every machine delivers exceptional performance and durability."
        />

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {techStack.map((tech, i) => (
            <StaggerItem key={i}>
              <div className="rounded-xl bg-white p-6 border border-border text-center card-hover">
                <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-lg font-heading font-bold text-primary">
                    {tech.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-foreground">
                  {tech.name}
                </h3>
                <p className="mt-1 text-xs text-muted">{tech.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
