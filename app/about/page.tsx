import type { Metadata } from "next";
import {
  Building2,
  Users,
  Calendar,
  Shield,
  Target,
  Eye,
  Award,
  Factory,
  Warehouse,
  CheckCircle,
} from "lucide-react";
import { siteConfig } from "@/data/site-data";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SectionHeading } from "@/components/section-heading";
import {
  MotionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-wrapper";
import { ContactFormSection } from "@/components/sections/contact-form-section";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} — a leading manufacturer of CNC Router Machines and Laser Cutting Systems based in Assam, India. Established in ${siteConfig.established}.`,
};

const companyFacts = [
  {
    icon: Building2,
    label: "Nature of Business",
    value: "Manufacturer, Importer & Wholesaler",
  },
  { icon: Users, label: "Team Size", value: "11–25 Professionals" },
  { icon: Calendar, label: "Established", value: "2024" },
  { icon: Shield, label: "Legal Status", value: "Private Limited Company" },
];

const whyUs = [
  "Financial Responsibility to Our Clients",
  "Superior Quality and Craftsmanship",
  "Quality and Value in Every Project",
  "Highest Standards in Cost Control",
  "On Time and On Budget Delivery",
  "Real Focus on Customer Satisfaction",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary-dark pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <MotionWrapper className="mt-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white">
              About TTB Technologies
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/70">
              Precision-engineered CNC and Laser machines — manufactured in
              India, trusted across the nation.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <MotionWrapper animation="slideRight">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary mb-4">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                Building the Future of Indian Manufacturing
              </h2>
              <p className="mt-6 text-muted leading-relaxed">
                Established in 2024 at Kamrup, Assam,{" "}
                <strong>TTB Technologies Private Limited</strong> is a rapidly
                growing manufacturer, importer, and wholesaler of
                high-performance CNC Router Machines, Laser Cutting Machines,
                Acrylic Laser Cutting Machines, CNC Wood Router Machines, and
                more.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                Under the visionary leadership of{" "}
                <strong>{siteConfig.founder}</strong>, our company has built a
                reputation for delivering machines that combine robust
                construction, precision engineering, and exceptional value. Our
                products are admired by customers for their ease of use, high
                performance, and long service life.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                From our state-of-the-art facility in North Guwahati, we serve
                businesses across India — helping them modernize their
                production capabilities with world-class CNC and laser
                technology at competitive prices.
              </p>
            </MotionWrapper>

            <MotionWrapper animation="slideLeft">
              <div className="grid grid-cols-2 gap-4">
                {companyFacts.map((fact, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-surface p-6 border border-border"
                  >
                    <fact.icon className="h-8 w-8 text-primary mb-3" />
                    <p className="text-xs text-muted uppercase tracking-wider mb-1">
                      {fact.label}
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <MotionWrapper delay={0}>
              <div className="rounded-2xl bg-white p-10 border border-border h-full">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-6 text-2xl font-heading font-bold text-foreground">
                  Our Mission
                </h3>
                <p className="mt-4 text-muted leading-relaxed">
                  To empower Indian businesses with world-class CNC and laser
                  manufacturing technology that is reliable, affordable, and
                  backed by exceptional service. We aim to be the bridge between
                  advanced manufacturing technology and growing Indian
                  enterprises.
                </p>
              </div>
            </MotionWrapper>

            <MotionWrapper delay={0.15}>
              <div className="rounded-2xl bg-white p-10 border border-border h-full">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                  <Eye className="h-7 w-7 text-accent" />
                </div>
                <h3 className="mt-6 text-2xl font-heading font-bold text-foreground">
                  Our Vision
                </h3>
                <p className="mt-4 text-muted leading-relaxed">
                  To become the most trusted CNC and laser machine manufacturer
                  in India — recognized for innovation, quality, and customer
                  success. We envision a future where every Indian workshop has
                  access to precision manufacturing technology.
                </p>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                label="Why Choose TTB"
                title="We Deliver More Than Just Machines"
                align="left"
              />
              <StaggerContainer className="space-y-4">
                {whyUs.map((item, i) => (
                  <StaggerItem key={i}>
                    <div className="flex items-center gap-3 p-4 rounded-lg hover:bg-surface transition-colors">
                      <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                      <span className="text-sm font-medium text-foreground">
                        {item}
                      </span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            <MotionWrapper animation="slideLeft">
              <div className="space-y-6">
                <div className="rounded-2xl bg-surface p-8 border border-border">
                  <Award className="h-8 w-8 text-accent mb-4" />
                  <h3 className="text-lg font-heading font-semibold">
                    Quality Assurance
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    We maintain the highest quality standards at every stage of
                    production. Each machine undergoes rigorous testing before
                    delivery to ensure peak performance.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-surface p-6 border border-border text-center">
                    <Factory className="h-8 w-8 text-primary mx-auto mb-3" />
                    <p className="text-sm font-semibold">Manufacturing Unit</p>
                  </div>
                  <div className="rounded-2xl bg-surface p-6 border border-border text-center">
                    <Warehouse className="h-8 w-8 text-primary mx-auto mb-3" />
                    <p className="text-sm font-semibold">Warehouse Facility</p>
                  </div>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="section-padding bg-primary-dark text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Leadership"
            title="Led by Experience, Driven by Innovation"
            description="Our team of expert technicians, experienced engineers, and dedicated professionals work together to deliver excellence."
          />

          <MotionWrapper className="mx-auto max-w-lg text-center">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-10">
              <div className="mx-auto h-20 w-20 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                <span className="text-2xl font-heading font-bold text-accent">
                  SR
                </span>
              </div>
              <h3 className="text-xl font-heading font-bold">
                {siteConfig.founder}
              </h3>
              <p className="text-white/60 text-sm mt-1">
                {siteConfig.founderRole}
              </p>
              <p className="mt-4 text-white/70 text-sm leading-relaxed">
                Under Mr. Roy&apos;s leadership, TTB Technologies has rapidly
                established a strong presence in the CNC and laser machine
                market. His deep industry knowledge and commitment to quality
                drive the company&apos;s growth and innovation.
              </p>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Statutory Info */}
      <section className="section-padding bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Statutory Information"
            title="Verified & Compliant"
            description="We operate with full transparency and regulatory compliance."
          />

          <MotionWrapper className="mx-auto max-w-3xl">
            <div className="rounded-2xl bg-white border border-border overflow-hidden">
              {[
                { label: "GST Number", value: siteConfig.gstin },
                { label: "CIN Number", value: siteConfig.cin },
                { label: "IEC Code", value: siteConfig.iec },
                { label: "Banker", value: siteConfig.banker },
                { label: "Registered Address", value: siteConfig.address.full },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between p-5 ${
                    i > 0 ? "border-t border-border" : ""
                  }`}
                >
                  <span className="text-sm font-medium text-muted">
                    {item.label}
                  </span>
                  <span className="text-sm font-semibold text-foreground mt-1 sm:mt-0">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </MotionWrapper>
        </div>
      </section>

      <ContactFormSection />
    </>
  );
}
