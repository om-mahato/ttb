import type { Metadata } from "next";
import { siteConfig } from "@/data/site-data";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MotionWrapper } from "@/components/motion-wrapper";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}. Learn how we collect, use, and protect your information.`,
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-primary-dark pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
          <MotionWrapper className="mt-8">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white">
              Privacy Policy
            </h1>
            <p className="mt-4 text-white/70">Last updated: January 2026</p>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-neutral max-w-none">
            <MotionWrapper>
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                    1. Information We Collect
                  </h2>
                  <p className="text-muted leading-relaxed">
                    We collect information you provide directly, including your
                    name, email address, phone number, company name, and details
                    about your machine requirements when you fill out our
                    contact forms, request quotes, or communicate with our team.
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                    2. How We Use Your Information
                  </h2>
                  <p className="text-muted leading-relaxed">
                    We use the information collected to respond to your
                    inquiries, provide quotes, process orders, deliver products
                    and services, send relevant updates about our products, and
                    improve our website and customer experience.
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                    3. Information Sharing
                  </h2>
                  <p className="text-muted leading-relaxed">
                    We do not sell, rent, or share your personal information
                    with third parties for marketing purposes. We may share
                    information with service providers who assist us in
                    operating our business, only as necessary to provide
                    services to you.
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                    4. Data Security
                  </h2>
                  <p className="text-muted leading-relaxed">
                    We implement appropriate technical and organizational
                    measures to protect your personal information against
                    unauthorized access, alteration, disclosure, or destruction.
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                    5. Cookies
                  </h2>
                  <p className="text-muted leading-relaxed">
                    Our website may use cookies to enhance your browsing
                    experience. You can control cookie preferences through your
                    browser settings.
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                    6. Your Rights
                  </h2>
                  <p className="text-muted leading-relaxed">
                    You have the right to access, correct, or delete your
                    personal information. You may also opt out of marketing
                    communications at any time by contacting us.
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                    7. Contact Us
                  </h2>
                  <p className="text-muted leading-relaxed">
                    If you have questions about this Privacy Policy, please
                    contact us at{" "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-primary hover:underline"
                    >
                      {siteConfig.email}
                    </a>{" "}
                    or call us at{" "}
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="text-primary hover:underline"
                    >
                      {siteConfig.phone}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>
    </>
  );
}
