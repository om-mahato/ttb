import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site-data";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MotionWrapper } from "@/components/motion-wrapper";
import { ContactFormSection } from "@/components/sections/contact-form-section";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name}. Request a quote, schedule a demo, or reach out for technical support. Located in ${siteConfig.address.city}, ${siteConfig.address.state}.`,
};

const contactInfo = [
  {
    icon: MapPin,
    label: "Visit Us",
    value: siteConfig.address.full,
    href: siteConfig.address.mapUrl,
  },
  {
    icon: Phone,
    label: "Call Us",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
  },
  {
    icon: Mail,
    label: "Email Us",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon–Sat: 9:00 AM – 7:00 PM",
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary-dark pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />
          <MotionWrapper className="mt-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white">
              Get In Touch
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/70">
              Have questions about our machines? Need a custom quote? Our team
              is ready to help you find the perfect solution for your business.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="relative -mt-8 z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactInfo.map((info, i) => (
              <MotionWrapper key={i} delay={i * 0.1}>
                <div className="rounded-xl bg-white p-6 shadow-lg border border-border">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-foreground">
                    {info.label}
                  </h3>
                  {info.href ? (
                    <a
                      href={info.href}
                      target={
                        info.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        info.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="mt-1 block text-sm text-muted hover:text-primary transition-colors"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-muted">{info.value}</p>
                  )}
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      <ContactFormSection />

      {/* Map Section */}
      <section className="bg-surface py-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <MotionWrapper>
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-heading font-bold text-foreground">
                  Visit Our Facility
                </h2>
                <p className="mt-4 text-muted leading-relaxed">
                  We welcome you to visit our manufacturing facility and
                  warehouse in North Guwahati. See our machines in action and
                  discuss your requirements with our technical team.
                </p>
                <div className="mt-6 space-y-4">
                  <a
                    href={siteConfig.address.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-light"
                  >
                    <MapPin className="h-4 w-4" />
                    Get Directions
                  </a>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi, I'd like to schedule a visit to your facility.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-3 inline-flex items-center gap-2 rounded-lg bg-green-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-green-600"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Schedule Visit
                  </a>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-border h-80 bg-surface-dark flex items-center justify-center">
                <iframe
                  src={`https://maps.google.com/maps?q=${siteConfig.address.lat},${siteConfig.address.lng}&z=15&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="TTB Technologies Location"
                />
              </div>
            </div>
          </MotionWrapper>
        </div>
      </section>
    </>
  );
}
