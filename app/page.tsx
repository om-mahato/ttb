import { HeroSection } from "@/components/sections/hero-section";
import { StatsSection } from "@/components/sections/stats-section";
import { ProductsSection } from "@/components/sections/products-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";
import { IndustriesSection } from "@/components/sections/industries-section";
import { ProcessSection } from "@/components/sections/process-section";
import { FeaturedProductsSection } from "@/components/sections/featured-products-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TechStackSection } from "@/components/sections/tech-stack-section";
import { FAQSection } from "@/components/sections/faq-section";
import { ContactFormSection } from "@/components/sections/contact-form-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ProductsSection />
      <FeaturedProductsSection />
      <WhyChooseUsSection />
      <IndustriesSection />
      <ProcessSection />
      <TechStackSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactFormSection />
    </>
  );
}
