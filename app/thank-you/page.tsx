import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thank you for your inquiry. Our team will contact you shortly.",
};

export default function ThankYouPage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-surface">
      <div className="mx-auto max-w-lg px-4 text-center">
        <div className="rounded-2xl bg-white p-12 shadow-lg border border-border">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-10 w-10 text-green-500" />
          </div>
          <h1 className="mt-6 text-3xl font-heading font-bold text-foreground">
            Thank You!
          </h1>
          <p className="mt-4 text-muted leading-relaxed">
            We&apos;ve received your inquiry and our team will get back to you
            within 24 hours. In the meantime, feel free to explore our products
            or contact us directly.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-light"
            >
              <Home className="h-4 w-4" />
              Go Home
            </Link>
            <Link
              href="/products"
              className="flex items-center justify-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition-all hover:bg-surface"
            >
              Browse Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
