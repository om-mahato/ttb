import type { Metadata } from "next";
import { siteConfig } from "@/data/site-data";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MotionWrapper } from "@/components/motion-wrapper";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${siteConfig.name}. Read our terms of service and usage policies.`,
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-primary-dark pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
          <MotionWrapper className="mt-8">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white">
              Terms & Conditions
            </h1>
            <p className="mt-4 text-white/70">Last updated: January 2026</p>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <MotionWrapper>
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                  1. Acceptance of Terms
                </h2>
                <p className="text-muted leading-relaxed">
                  By accessing and using the TTB Technologies website and
                  services, you accept and agree to be bound by these Terms and
                  Conditions. If you do not agree, please do not use our
                  services.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                  2. Products & Pricing
                </h2>
                <p className="text-muted leading-relaxed">
                  All product prices listed are indicative and subject to
                  change. Final pricing will be confirmed in your quotation.
                  Prices are in Indian Rupees (INR) and exclude applicable taxes
                  and delivery charges unless specified otherwise.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                  3. Orders & Payment
                </h2>
                <p className="text-muted leading-relaxed">
                  Orders are confirmed upon receipt of the agreed advance
                  payment. We accept Cash, Credit Card, Cheque, DD, and Online
                  bank transfers. Full payment terms will be outlined in your
                  purchase order.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                  4. Delivery
                </h2>
                <p className="text-muted leading-relaxed">
                  Delivery timelines are estimates and may vary based on
                  customization requirements, availability, and location. We
                  deliver across India via road transport with appropriate
                  packaging and insurance.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                  5. Warranty
                </h2>
                <p className="text-muted leading-relaxed">
                  All machines come with a manufacturer warranty covering
                  defects in materials and workmanship. Warranty terms and
                  duration will be specified in your purchase agreement.
                  Warranty does not cover damage from misuse or unauthorized
                  modifications.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                  6. Limitation of Liability
                </h2>
                <p className="text-muted leading-relaxed">
                  TTB Technologies shall not be liable for any indirect,
                  incidental, or consequential damages arising from the use of
                  our products or services. Our liability is limited to the
                  purchase price of the product.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                  7. Intellectual Property
                </h2>
                <p className="text-muted leading-relaxed">
                  All content on this website, including text, images, logos,
                  and designs, is the property of TTB Technologies Pvt. Ltd. and
                  is protected by intellectual property laws. Unauthorized use
                  is prohibited.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                  8. Governing Law
                </h2>
                <p className="text-muted leading-relaxed">
                  These terms shall be governed by the laws of India. Any
                  disputes shall be subject to the exclusive jurisdiction of
                  courts in Kamrup, Assam.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-3">
                  9. Contact
                </h2>
                <p className="text-muted leading-relaxed">
                  For questions about these Terms, contact us at{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-primary hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                  .
                </p>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </section>
    </>
  );
}
