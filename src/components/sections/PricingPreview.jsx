
import {
  ArrowUpRight,
  Check,
  Sprout,
} from "lucide-react";

import Button from "../ui/Button";
import Reveal from "../ui/Reveal";

import { plans } from "../../data/pricing";

const starterPlan = plans.find(
  (plan) => plan.id === "starter"
);

const benefits = [
  "No setup fees",
  "Transparent transaction costs",
  "Flexible business plans",
];

export default function PricingPreview() {
  return (
    <section
      aria-labelledby="pricing-preview-heading"
      className="section-spacing"
    >
      <div className="content-container">

        <Reveal className="blue-gradient overflow-hidden rounded-hero p-6 sm:p-10 lg:p-16">

          <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">

            {/* Left content */}

            <div className="min-w-0">

              {/* Eyebrow */}

              <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">

                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-primary"
                />

                Transparent pricing

              </p>

              {/* Section heading */}

              <h2
                id="pricing-preview-heading"
                className="text-section font-semibold leading-[1.1] tracking-[-0.045em] text-foreground"
              >

                Clear pricing.

                <br />

                <span className="hero-heading-gradient">
                  No surprises.
                </span>

              </h2>

              {/* Description */}

              <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">

                Understand your payment costs before you
                get started. Simple, transparent pricing
                that grows with your business.

              </p>

              {/* CTA */}

              <Button
                to="/pricing#calculator"
                size="lg"
                className="mt-8"
              >

                Calculate your fees

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="interactive-arrow shrink-0"
                />

              </Button>

            </div>

            {/* Pricing preview card */}

            <article className="interactive-card group min-w-0 rounded-panel border border-line bg-surface p-6 shadow-floating sm:p-8">

              {/* Plan icon and badge */}

              <div className="flex flex-wrap items-center justify-between gap-3">

                <div className="interactive-icon-filled flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">

                  <Sprout
                    size={25}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                </div>

                <span className="rounded-pill bg-accent-soft px-3 py-1.5 text-xs font-semibold text-success">

                  Pay as you go

                </span>

              </div>

              {/* Plan heading */}

              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">

                {starterPlan.name}

              </h3>

              <p className="mt-1.5 text-sm text-muted">

                Make your first move.

              </p>

              {/* Monthly price */}

              <div className="mt-6 flex items-baseline gap-2">

                <span className="text-5xl font-semibold tracking-[-0.06em] text-foreground">

                  £{starterPlan.monthlyFee}

                </span>

                <span className="text-sm text-muted">

                  / month

                </span>

              </div>

              {/* Transaction fee panel */}

              <div className="mt-5 rounded-xl bg-background p-4 transition-colors duration-300 group-hover:bg-primary-soft">

                <p className="text-xl font-semibold tracking-tight text-primary">

                  {starterPlan.rate}% +{" "}
                  {Math.round(starterPlan.transactionFee * 100)}p

                </p>

                <p className="mt-1 text-xs text-muted">

                  Per successful transaction

                </p>

              </div>

              {/* Key benefits */}

              <ul className="mt-6 space-y-3">

                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-sm text-foreground"
                  >

                    <Check
                      size={17}
                      strokeWidth={2}
                      className="mt-0.5 shrink-0 text-success transition-transform duration-300 motion-safe:group-hover:scale-110"
                      aria-hidden="true"
                    />

                    <span>{benefit}</span>

                  </li>
                ))}

              </ul>

              {/* Pricing disclaimer */}

              <p className="mt-6 text-xs text-muted">

                Illustrative pricing for this demo.

              </p>

            </article>

          </div>

        </Reveal>

      </div>
    </section>
  );
}
