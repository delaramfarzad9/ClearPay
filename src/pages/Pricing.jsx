
import { useState } from "react";

import PageHeader from "../components/ui/PageHeader";
import PricingCard from "../components/ui/PricingCard";
import Reveal from "../components/ui/Reveal";

import PricingCalculator from "../components/sections/PricingCalculator";
import PlanComparison from "../components/sections/PlanComparison";
import FinalCTA from "../components/sections/FinalCTA";

import { plans } from "../data/pricing";

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] =
    useState("growth");

  function handlePlanSelect(planId) {
    setSelectedPlan(planId);

    const calculator =
      document.getElementById("calculator");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    requestAnimationFrame(() => {
      calculator
        ?.querySelector(
          `input[name="pricing-plan"][value="${planId}"]`
        )
        ?.focus({ preventScroll: true });

      calculator?.scrollIntoView({
        behavior: prefersReducedMotion
          ? "instant"
          : "smooth",
        block: "start",
      });
    });
  }

  return (
    <>

      {/* Plans page hero */}

      <PageHeader
        eyebrow="Simple and transparent"
        title="Clear pricing."
        accent="More possibilities."
        description="Flexible payment plans designed to support your business, wherever your next move takes you."
        align="center"
        showRibbon
      />

      {/* Pricing plans */}

      <section
        aria-labelledby="plans-heading"
        className="pb-12"
      >
        <div className="content-container">

          <h2
            id="plans-heading"
            className="sr-only"
          >
            Choose your pricing plan
          </h2>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

            {plans.map((plan, index) => (
              <Reveal
                key={plan.id}
                delay={index * 100}
                className="h-full min-w-0"
              >

                <PricingCard
                  plan={plan}
                  selected={selectedPlan === plan.id}
                  onSelect={handlePlanSelect}
                />

              </Reveal>
            ))}

          </div>

          <p className="mt-6 text-center text-xs text-muted">

            All prices shown are illustrative.

          </p>

        </div>
      </section>

      {/* Interactive calculator */}

      <PricingCalculator
        selectedPlan={selectedPlan}
        onPlanChange={setSelectedPlan}
      />

      {/* Plan comparison table */}

      <PlanComparison />

      {/* Final CTA */}

      <FinalCTA />

    </>
  );
}
