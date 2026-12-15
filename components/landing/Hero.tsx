
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-6 py-24 sm:py-32">

      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--primary)/12%,transparent_65%)]"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">

        {/* Product label */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-primary">
          <Sparkles size={15} aria-hidden="true" />
          Smarter AI spending
        </div>

        {/* Main heading */}
        <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          The right model.
          <span className="block text-primary">
            The right cost.
          </span>
        </h1>

        {/* Product description */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Compare AI models, optimize your workloads, and
          discover potential savings without compromising
          quality.
        </p>

        {/* Call-to-action buttons */}
        <div className="mt-10 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">

          <Link
            href="/calculator"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Calculate my savings
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

          <Link
            href="/#how-it-works"
            className="inline-flex items-center justify-center rounded-lg border border-input px-6 py-3 font-medium transition-colors hover:bg-secondary"
          >
            How it works
          </Link>

        </div>

        {/* Supporting information */}
        <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <CheckCircle2
            size={16}
            className="text-success"
            aria-hidden="true"
          />
          Free to use. No account required.
        </div>

      </div>
    </section>
  );
}
