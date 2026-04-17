import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowRight, ExternalLink } from "lucide-react";
import { siteConfig, productCategories } from "@/data/site-data";

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-primary to-primary-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-white">
                Ready to Transform Your Production?
              </h2>
              <p className="mt-2 text-white/80 text-lg">
                Get a personalized quote for the perfect machine for your
                business.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded-lg bg-accent px-8 py-4 text-base font-semibold text-primary-dark transition-all hover:bg-accent-light hover:shadow-xl shrink-0"
            >
              Request a Quote
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image
                src="/images/logo.jpg"
                alt="TTB Technologies Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <div>
                <span className="text-lg font-heading font-bold">
                  TTB Technologies
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-widest text-white/60">
                  Pvt. Ltd.
                </span>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Leading manufacturer of CNC Router Machines and Laser Cutting
              Machines in Northeast India. Delivering precision engineering
              solutions since 2024.
            </p>
            <div className="flex items-center gap-3">
              {[
                { label: "Facebook", href: siteConfig.social.facebook },
                { label: "LinkedIn", href: siteConfig.social.linkedin },
                { label: "Twitter", href: siteConfig.social.twitter },
                { label: "YouTube", href: siteConfig.social.youtube },
              ].map(({ label, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white/70 transition-all hover:bg-accent hover:text-primary-dark"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-6">
              Company
            </h3>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Products", href: "/products" },
                { label: "Contact Us", href: "/contact" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-6">
              Products
            </h3>
            <ul className="space-y-3">
              {productCategories.slice(0, 7).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products/${cat.slug}`}
                    className="text-sm text-white/70 transition-colors hover:text-accent"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-6">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-white/70 leading-relaxed">
                  {siteConfig.address.full}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-accent transition-colors"
                >
                  <Phone className="h-5 w-5 text-accent shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-accent transition-colors"
                >
                  <Mail className="h-5 w-5 text-accent shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <div className="mt-6 p-4 rounded-lg bg-white/5 border border-white/10">
              <p className="text-xs text-white/50">GST: {siteConfig.gstin}</p>
              <p className="text-xs text-white/50 mt-1">
                CIN: {siteConfig.cin}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/50">
              © {new Date().getFullYear()} TTB Technologies Pvt. Ltd. All rights
              reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-xs text-white/50 hover:text-white/80 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-xs text-white/50 hover:text-white/80 transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/sitemap.xml"
                className="text-xs text-white/50 hover:text-white/80 transition-colors"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
