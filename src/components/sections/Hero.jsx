
import { ArrowUpRight } from "lucide-react";

import Button from "../ui/Button";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex min-h-[calc(85svh-var(--navbar-height))] items-center py-12 lg:py-16"
    >
      <div className="content-container">

        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-10">

          {/* Hero content */}

          <div className="min-w-0">

            {/* Eyebrow */}

            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">

              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-primary"
              />

              Business cards &amp; payments

            </p>

            {/* Main heading */}

            <h1
              id="hero-heading"
              className="text-hero font-semibold leading-[1.05] tracking-[-0.055em] text-foreground"
            >

              Move money.

              <br />

              <span className="hero-heading-gradient">
                Move forward.
              </span>

            </h1>

            {/* Description */}

            <p className="mt-7 max-w-[490px] text-base leading-relaxed text-muted sm:text-lg">

              Take your business further with smarter payments,
              powerful insights, and simpler financial management.

            </p>

            {/* Primary CTA */}

            <div className="mt-9">

              <Button to="/contact" size="lg">

                Get started

                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                  className="interactive-arrow shrink-0"
                />

              </Button>

            </div>

          </div>

          {/* Floating metallic card */}

          <HeroVisual />

        </div>

      </div>
    </section>
  );
}
