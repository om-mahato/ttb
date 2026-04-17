"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, siteConfig } from "@/data/site-data";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const navBg =
    scrolled || !isHome
      ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
      : "bg-transparent";

  const textColor = scrolled || !isHome ? "text-foreground" : "text-white";
  const logoColor = scrolled || !isHome ? "text-primary" : "text-white";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        navBg,
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.jpg"
              alt="TTB Technologies Logo"
              width={40}
              height={40}
              className="rounded-lg"
              priority
            />
            <div>
              <span
                className={cn(
                  "text-lg font-heading font-bold tracking-tight",
                  logoColor,
                )}
              >
                TTB Technologies
              </span>
              <span
                className={cn(
                  "block text-[10px] font-medium uppercase tracking-widest",
                  scrolled || !isHome ? "text-muted" : "text-white/70",
                )}
              >
                Pvt. Ltd.
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-black/5",
                      textColor,
                      pathname.startsWith("/products") &&
                        (scrolled || !isHome ? "text-primary" : "text-accent"),
                    )}
                  >
                    {link.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        dropdownOpen && "rotate-180",
                      )}
                    />
                  </button>
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-1 w-72 rounded-xl bg-white p-2 shadow-xl border border-border"
                      >
                        <Link
                          href="/products"
                          className="block px-4 py-2.5 text-sm font-semibold text-primary hover:bg-surface rounded-lg transition-colors"
                        >
                          All Products
                        </Link>
                        <div className="my-1 h-px bg-border" />
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={cn(
                              "block px-4 py-2.5 text-sm text-foreground hover:bg-surface hover:text-primary rounded-lg transition-colors",
                              pathname === child.href &&
                                "bg-surface text-primary font-medium",
                            )}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-black/5",
                    textColor,
                    pathname === link.href &&
                      (scrolled || !isHome ? "text-primary" : "text-accent"),
                  )}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className={cn(
                "flex items-center gap-2 text-sm font-medium",
                textColor,
              )}
            >
              <Phone className="h-4 w-4" />
              <span className="hidden xl:inline">{siteConfig.phone}</span>
            </a>
            <Link
              href="/contact"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-primary-dark transition-all hover:bg-accent-light hover:shadow-lg"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn("lg:hidden p-2 rounded-lg", textColor)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white border-t border-border"
          >
            <nav className="mx-auto max-w-7xl px-4 py-4 space-y-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.href}>
                    <Link
                      href="/products"
                      className="block px-4 py-3 text-sm font-semibold text-foreground hover:bg-surface rounded-lg"
                    >
                      All Products
                    </Link>
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-8 py-2.5 text-sm text-muted hover:text-primary hover:bg-surface rounded-lg"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block px-4 py-3 text-sm font-medium text-foreground hover:bg-surface rounded-lg",
                      pathname === link.href && "text-primary bg-surface",
                    )}
                  >
                    {link.label}
                  </Link>
                ),
              )}
              <div className="pt-4 border-t border-border">
                <Link
                  href="/contact"
                  className="block w-full text-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white"
                >
                  Get a Free Quote
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
