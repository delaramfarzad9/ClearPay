
import {
  UserRoundPlus,
  Settings2,
  Wallet,
} from "lucide-react";

import Reveal from "../ui/Reveal";

/* =========================
   ONBOARDING STEPS
========================= */

const steps = [
  {
    number: "01",
    icon: UserRoundPlus,
    title: "Create your account",
    description:
      "Tell us about your business and discover the right solution for your needs.",
  },
  {
    number: "02",
    icon: Settings2,
    title: "Connect your business",
    description:
      "Choose your payment tools and connect them to the way you already work.",
  },
  {
    number: "03",
    icon: Wallet,
    title: "Start getting paid",
    description:
      "Accept payments, monitor transactions and manage your business in one place.",
  },
];

/* =========================
   HOW IT WORKS SECTION
========================= */

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="steps-heading"
      className="section-spacing"
    >
      <div className="content-container">

        {/* Section introduction */}

        <Reveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">

          {/* Eyebrow */}

          <p className="mb-6 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">

            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-primary"
            />

            Simple by design

            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-primary"
            />

          </p>

          {/* Section heading */}

          <h2
            id="steps-heading"
            className="text-section font-semibold leading-[1.1] tracking-[-0.045em] text-foreground"
          >

            From day one,{" "}

            <span className="hero-heading-gradient">
              you're ready.
            </span>

          </h2>

          {/* Section description */}

          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">

            Three simple steps to smarter payments.

          </p>

        </Reveal>

        {/* Onboarding cards */}

        <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal
                key={step.number}
                as="li"
                delay={index * 100}
                className="interactive-card group flex h-full min-w-0 flex-col rounded-panel border border-line bg-surface p-6 sm:p-8"
              >

                {/* Step icon and number */}

                <div className="flex items-center justify-between gap-4">

                  <div className="interactive-icon-filled flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">

                    <Icon
                      size={26}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                  </div>

                  <span
                    aria-hidden="true"
                    className="text-3xl font-medium tabular-nums text-muted opacity-60 transition-[color,opacity] duration-300 group-hover:text-primary group-hover:opacity-100 motion-reduce:transition-none"
                  >

                    {step.number}

                  </span>

                </div>

                {/* Step title */}

                <h3 className="mt-7 text-xl font-semibold tracking-tight text-foreground">

                  {step.title}

                </h3>

                {/* Step description */}

                <p className="mt-3 leading-relaxed text-muted">

                  {step.description}

                </p>

              </Reveal>
            );
          })}

        </ol>

      </div>
    </section>
  );
}
