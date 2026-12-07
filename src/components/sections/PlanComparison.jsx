
import {
  Check,
  Minus,
  Sprout,
  TrendingUp,
  Layers,
} from "lucide-react";

import {
  plans,
  comparisonFeatures,
} from "../../data/pricing";

import Reveal from "../ui/Reveal";

const planIcons = {
  starter: Sprout,
  growth: TrendingUp,
  scale: Layers,
};

function FeatureAvailability({ available }) {
  return (
    <span className="inline-flex items-center justify-center">

      {available ? (
        <Check
          size={20}
          strokeWidth={2}
          className="text-success transition-transform duration-300 motion-safe:group-hover:scale-110"
          aria-hidden="true"
        />
      ) : (
        <Minus
          size={18}
          className="text-muted"
          aria-hidden="true"
        />
      )}

      <span className="sr-only">
        {available ? "Included" : "Not included"}
      </span>

    </span>
  );
}

export default function PlanComparison() {
  return (
    <section
      aria-labelledby="comparison-heading"
      className="section-spacing"
    >
      <div className="content-container">

        {/* Section introduction */}

        <Reveal className="mx-auto mb-10 max-w-3xl text-center">

          <p className="mb-6 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">

            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-primary"
            />

            Side by side

            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-primary"
            />

          </p>

          <h2
            id="comparison-heading"
            className="text-section font-semibold leading-[1.1] tracking-[-0.045em] text-foreground"
          >

            Compare{" "}

            <span className="hero-heading-gradient">
              your options.
            </span>

          </h2>

          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">

            Find the right tools for every stage
            of your business.

          </p>

        </Reveal>

        {/* Comparison table */}

        <Reveal className="min-w-0">

          <p className="mb-3 text-xs text-muted md:hidden">

            Swipe or scroll horizontally to compare all plans.

          </p>

          <div
            role="region"
            aria-label="Scrollable pricing comparison"
            tabIndex={0}
            className="overflow-x-auto rounded-panel border border-line bg-surface shadow-card"
          >

            <table className="w-full min-w-[620px] border-collapse text-sm">

              <caption className="sr-only">

                Comparison of features included in
                ClearPay pricing plans.

              </caption>

              {/* Table headings */}

              <thead className="bg-primary-soft">

                <tr>

                  <th
                    scope="col"
                    className="px-6 py-6 text-left font-semibold text-foreground"
                  >
                    Features
                  </th>

                  {plans.map((plan) => {
                    const Icon = planIcons[plan.id];

                    return (
                      <th
                        key={plan.id}
                        scope="col"
                        className={`px-6 py-6 text-center font-semibold ${
                          plan.popular
                            ? "bg-[#142d40] text-[#f3f1e9]"
                            : "text-foreground"
                        }`}
                      >

                        <span className="flex flex-col items-center gap-3">

                          <Icon
                            size={25}
                            strokeWidth={1.5}
                            aria-hidden="true"
                            className={
                              plan.popular
                                ? "text-[#78b2d3]"
                                : "text-primary"
                            }
                          />

                          {plan.name}

                        </span>

                      </th>
                    );
                  })}

                </tr>

              </thead>

              <tbody>

                {/* Monthly subscription */}

                <tr className="border-b border-line transition-colors hover:bg-surface-muted">

                  <th
                    scope="row"
                    className="px-6 py-5 text-left font-medium text-foreground"
                  >
                    Monthly subscription
                  </th>

                  {plans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`px-6 py-5 text-center font-semibold tabular-nums text-primary ${
                        plan.popular ? "bg-primary-soft/30" : ""
                      }`}
                    >

                      £{plan.monthlyFee}

                    </td>
                  ))}

                </tr>

                {/* Transaction fees */}

                <tr className="border-b border-line transition-colors hover:bg-surface-muted">

                  <th
                    scope="row"
                    className="px-6 py-5 text-left font-medium text-foreground"
                  >
                    Transaction fee
                  </th>

                  {plans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`whitespace-nowrap px-6 py-5 text-center tabular-nums text-foreground ${
                        plan.popular ? "bg-primary-soft/30" : ""
                      }`}
                    >

                      {plan.rate}% +{" "}
                      {Math.round(plan.transactionFee * 100)}p

                    </td>
                  ))}

                </tr>

                {/* Feature availability */}

                {comparisonFeatures.map((feature) => (
                  <tr
                    key={feature.name}
                    className="group border-b border-line transition-colors last:border-0 hover:bg-surface-muted"
                  >

                    <th
                      scope="row"
                      className="px-6 py-5 text-left font-medium text-foreground"
                    >

                      {feature.name}

                    </th>

                    {plans.map((plan) => (
                      <td
                        key={plan.id}
                        className={`px-6 py-5 text-center ${
                          plan.popular ? "bg-primary-soft/30" : ""
                        }`}
                      >

                        <FeatureAvailability
                          available={feature[plan.id]}
                        />

                      </td>
                    ))}

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </Reveal>

      </div>
    </section>
  );
}
