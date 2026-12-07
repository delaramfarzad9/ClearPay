
import {
  Sprout,
  TrendingUp,
  Layers,
  Check,
  ArrowUpRight,
} from "lucide-react";

import Button from "./Button";

const planStyles = {
  starter: {
    icon: Sprout,
    tagline: "Make your first move.",
  },

  growth: {
    icon: TrendingUp,
    tagline: "Ready for more.",
  },

  scale: {
    icon: Layers,
    tagline: "Built for bigger things.",
  },
};

export default function PricingCard({
  plan,
  selected,
  onSelect,
}) {
  const featured = plan.popular;

  const { icon: Icon, tagline } = planStyles[plan.id];

  return (
    <article
      className={`interactive-card group relative flex h-full flex-col rounded-panel border p-6 sm:p-7 ${
        featured
          ? "bg-[#142d40] text-[#f3f1e9]"
          : "bg-surface text-foreground"
      } ${
        selected
          ? "border-primary"
          : featured
            ? "border-transparent"
            : "border-line"
      }`}
    >

      {/* Plan icon and badge */}

      <div className="flex items-center justify-between gap-3">

        <div
          className={`interactive-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
            featured
              ? "bg-[#294b60] text-[#78b2d3]"
              : "bg-primary-soft text-primary"
          }`}
        >

          <Icon
            size={25}
            strokeWidth={1.5}
            aria-hidden="true"
          />

        </div>

        {featured && (
          <span className="rounded-pill bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#b9def3]">
            Popular choice
          </span>
        )}

      </div>

      {/* Plan name and tagline */}

      <h3 className="mt-5 text-2xl font-semibold tracking-tight">
        {plan.name}
      </h3>

      <p
        className={`mt-1.5 text-sm ${
          featured
            ? "text-[#b5c3cb]"
            : "text-muted"
        }`}
      >
        {tagline}
      </p>

      {/* Monthly price */}

      <div className="mt-6 flex items-baseline gap-2">

        <span className="text-5xl font-semibold tracking-[-0.06em]">
          £{plan.monthlyFee}
        </span>

        <span
          className={`text-sm ${
            featured
              ? "text-[#b5c3cb]"
              : "text-muted"
          }`}
        >
          / month
        </span>

      </div>

      {/* Transaction fee panel */}

      <div
        className={`mt-5 rounded-xl p-4 transition-colors duration-300 ${
          featured
            ? "bg-white/5 group-hover:bg-white/10"
            : "bg-background group-hover:bg-primary-soft"
        }`}
      >

        <p
          className={`text-xl font-semibold tracking-tight ${
            featured
              ? "text-[#78b2d3]"
              : "text-primary"
          }`}
        >
          {plan.rate}% + {Math.round(plan.transactionFee * 100)}p
        </p>

        <p
          className={`mt-1 text-xs ${
            featured
              ? "text-[#b5c3cb]"
              : "text-muted"
          }`}
        >
          Per successful transaction
        </p>

      </div>

      {/* Three essential benefits */}

      <ul className="mb-6 mt-6 flex-1 space-y-3">

        {plan.features.slice(0, 3).map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-3 text-sm"
          >

            <Check
              size={17}
              strokeWidth={2}
              aria-hidden="true"
              className={`mt-0.5 shrink-0 transition-transform duration-300 motion-safe:group-hover:scale-110 ${
                featured
                  ? "text-[#a5d6b5]"
                  : "text-success"
              }`}
            />

            <span>{feature}</span>

          </li>
        ))}

      </ul>

      {/* Plan selection button */}

      <Button
        onClick={() => onSelect(plan.id)}
        variant={featured ? "primary" : "secondary"}
        aria-pressed={selected}
        aria-label={`Choose plan: ${plan.name}`}
        className={`w-full ${
          featured
            ? "bg-[#78b2d3]! text-[#142d40]! hover:bg-[#a2cce3]!"
            : ""
        }`}
      >

        {selected ? "Selected plan" : "Choose plan"}

        {selected ? (
          <Check
            size={18}
            aria-hidden="true"
          />
        ) : (
          <ArrowUpRight
            size={18}
            aria-hidden="true"
            className="interactive-arrow"
          />
        )}

      </Button>

    </article>
  );
}
