
import { useId, useState } from "react";

import {
  Check,
  ChartNoAxesCombined,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";

import { plans, analyticsFee } from "../../data/pricing";

import {
  calculatePricing,
  formatCurrency,
} from "../../utils/calculatePricing";

import RangeInput from "../ui/RangeInput";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";

export default function PricingCalculator({
  selectedPlan,
  onPlanChange,
}) {
  const [monthlyVolume, setMonthlyVolume] = useState(10000);
  const [transactions, setTransactions] = useState(200);
  const [includeAnalytics, setIncludeAnalytics] = useState(false);

  const analyticsDescriptionId = useId();
  const estimateLabelId = useId();

  const currentPlan = plans.find(
    (plan) => plan.id === selectedPlan
  );

  /* Calculate estimated monthly costs */

  const costs = calculatePricing({
    monthlyVolume,
    transactions,
    plan: currentPlan,
    includeAnalytics,
  });

  /* Detailed cost breakdown */

  const breakdown = [
    {
      label: `Processing fees (${currentPlan.rate}%)`,
      value: costs.processingCost,
    },
    {
      label: `Transaction fees (${Math.round(
        currentPlan.transactionFee * 100
      )}p each)`,
      value: costs.transactionCost,
    },
    {
      label: "Monthly subscription",
      value: costs.subscriptionCost,
    },
    {
      label: "Advanced analytics",
      value: costs.analyticsCost,
    },
  ];

  /* Reset calculator to its default values */

  function resetCalculator() {
    setMonthlyVolume(10000);
    setTransactions(200);
    setIncludeAnalytics(false);
    onPlanChange("growth");
  }

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="section-spacing"
    >
      <div className="content-container">

        {/* Section introduction */}

        <Reveal className="mb-10 max-w-3xl sm:mb-12">


          {/* Eyebrow */}

          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">

            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-primary"
            />

            Fee calculator

          </p>

          {/* Heading */}

          <h2
            id="calculator-heading"
            className="text-section font-semibold leading-[1.1] tracking-[-0.045em] text-foreground"
          >

            Find your{" "}

            <span className="hero-heading-gradient">
              monthly cost.
            </span>

          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">

            Adjust the calculator to match your business
            activity and discover what ClearPay could cost you.

          </p>

        </Reveal>

        {/* =========================
            CALCULATOR LAYOUT
        ========================= */}

        <div className="grid items-stretch gap-5 lg:grid-cols-[1.15fr_0.85fr]">

          {/* Calculator controls */}

          <Reveal className="min-w-0 rounded-panel border border-line bg-surface p-5 sm:p-9">

            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">

              <h3 className="text-xl font-semibold tracking-tight text-foreground">

                Your business

              </h3>

              {/* Reset button */}

              <button
                type="button"
                onClick={resetCalculator}
                className="group inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft"
              >

                <RotateCcw
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:-rotate-45"
                />

                Reset calculator

              </button>

            </div>

            {/* Plan selection */}

            <fieldset className="min-w-0">

              <legend className="mb-3 text-sm font-semibold text-foreground">

                Choose your plan

              </legend>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">

                {plans.map((plan) => (
                  <label
                    key={plan.id}
                    className="relative min-w-0 cursor-pointer"
                  >

                    <input
                      type="radio"
                      name="pricing-plan"
                      value={plan.id}
                      checked={selectedPlan === plan.id}
                      onChange={() => onPlanChange(plan.id)}
                      className="peer sr-only"
                    />

                    <span className="flex min-h-12 items-center justify-center rounded-lg border border-line px-3 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-primary-soft peer-checked:border-primary peer-checked:bg-primary-soft peer-checked:text-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-primary motion-reduce:transition-none">

                      {plan.name}

                    </span>

                  </label>
                ))}

              </div>

            </fieldset>

            {/* Monthly sales volume */}

            <div className="mt-8 sm:mt-9">

              <RangeInput
                label="Monthly sales volume"
                value={monthlyVolume}
                min={0}
                max={100000}
                step={500}
                prefix="£"
                onChange={setMonthlyVolume}
              />

            </div>

            <div className="my-7 border-t border-line sm:my-8" />

            {/* Monthly transactions */}

            <RangeInput
              label="Monthly transactions"
              value={transactions}
              min={0}
              max={2000}
              step={10}
              onChange={setTransactions}
            />

            <div className="my-7 border-t border-line sm:my-8" />

            {/* Optional analytics add-on */}

            <label
              className={`group flex cursor-pointer items-start gap-3 rounded-card border p-4 transition-colors duration-300 sm:gap-4 sm:p-5 ${
                includeAnalytics
                  ? "border-primary bg-primary-soft"
                  : "border-line hover:bg-surface-muted"
              }`}
            >

              <input
                type="checkbox"
                checked={includeAnalytics}
                onChange={(event) =>
                  setIncludeAnalytics(event.target.checked)
                }
                aria-label="Advanced analytics"
                aria-describedby={analyticsDescriptionId}
                className="pricing-checkbox mt-1 shrink-0"
              />

              <span className="min-w-0 flex-1">

                <span className="flex flex-wrap items-center justify-between gap-2">

                  <span className="flex items-center gap-2 font-semibold text-foreground">

                    <ChartNoAxesCombined
                      size={18}
                      className="shrink-0 text-primary transition-transform duration-300 motion-safe:group-hover:scale-110"
                      aria-hidden="true"
                    />

                    Advanced analytics

                  </span>

                  <span className="whitespace-nowrap text-sm font-semibold text-primary">

                    +£{analyticsFee}/month

                  </span>

                </span>

                <span
                  id={analyticsDescriptionId}
                  className="mt-2 block text-sm leading-relaxed text-muted"
                >

                  Additional £{analyticsFee} per month.
                  Unlock more detailed reports and
                  deeper insights into your business.

                </span>

              </span>

            </label>

          </Reveal>

          {/* =========================
              ESTIMATED COST PANEL
          ========================= */}

          <Reveal
            delay={100}
            className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-panel bg-[#142d40] p-5 text-[#f3f1e9] sm:p-9"
          >

            {/* Decorative lighting */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 -z-10 h-64 w-64 rounded-full bg-[#78b2d3]/10 blur-3xl"
            />

            {/* Estimated total */}

            <p
              id={estimateLabelId}
              className="text-xs font-semibold uppercase tracking-[0.15em] text-[#b5c3cb]"
            >

              Estimated monthly cost

            </p>

            <output
              aria-labelledby={estimateLabelId}
              aria-live="polite"
              aria-atomic="true"
              className="dark-heading-gradient mt-5 block break-words text-4xl font-semibold tracking-[-0.05em] tabular-nums sm:text-5xl"
            >

              {formatCurrency(costs.total)}

            </output>

            <p className="mt-3 text-sm text-[#b5c3cb]">

              Based on the {currentPlan.name} plan

            </p>

            <div className="my-8 border-t border-white/15" />

            {/* Detailed breakdown */}

            <h3 className="mb-6 text-lg font-semibold tracking-tight">

              Cost breakdown

            </h3>

            <dl className="space-y-5">

              {breakdown.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-wrap items-center justify-between gap-2"
                >

                  <dt className="text-sm leading-relaxed text-[#b5c3cb]">

                    {item.label}

                  </dt>

                  <dd className="text-sm font-semibold tabular-nums">

                    {formatCurrency(item.value)}

                  </dd>

                </div>
              ))}

            </dl>

            <div className="my-8 border-t border-white/15" />

            {/* Pricing reassurance */}

            <div className="flex items-start gap-3 rounded-lg bg-white/5 p-4">

              <Check
                size={20}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[#a5d6b5]"
              />

              <p className="text-sm leading-relaxed">

                Transparent pricing. No hidden fees
                in this estimate.

              </p>

            </div>

            {/* CTA */}

            <div className="mt-auto pt-8">

              <Button
                to="/contact"
                size="lg"
                className="w-full bg-[#78b2d3]! text-[#142d40]! hover:bg-[#a2cce3]!"
              >

                Get started

                <ArrowUpRight
                  size={19}
                  aria-hidden="true"
                  className="interactive-arrow shrink-0"
                />

              </Button>

              <p className="mt-5 text-xs leading-relaxed text-[#b5c3cb]">

                Illustrative estimate only.
                Not a financial quotation.

              </p>

            </div>

          </Reveal>

        </div>

      </div>
    </section>
  );
}
