import Link from "next/link";
import { Home, ArrowRight, Search } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-surface">
      <div className="mx-auto max-w-lg px-4 text-center">
        <div className="rounded-2xl bg-white p-12 shadow-lg border border-border">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <Search className="h-10 w-10 text-primary" />
          </div>
          <h1 className="mt-6 text-6xl font-heading font-bold text-primary">
            404
          </h1>
          <h2 className="mt-2 text-xl font-heading font-semibold text-foreground">
            Page Not Found
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved. Let us help you find what you need.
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
