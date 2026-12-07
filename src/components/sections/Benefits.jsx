
import {
  CreditCard,
  ShieldCheck,
  ChartNoAxesCombined,
  ArrowUpRight,
  Check,
  TrendingUp,
} from "lucide-react";

import Button from "../ui/Button";
import Reveal from "../ui/Reveal";

/* =========================
   PAYMENT VISUAL
========================= */

function PaymentVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative flex min-h-52 items-center justify-center py-5"
    >

      {/* Terminal shadow */}

      <div className="absolute bottom-3 h-7 w-36 rounded-full bg-black/15 blur-xl" />

      {/* Payment terminal */}

      <div className="relative w-36 rotate-12 rounded-[24px] bg-[#142d40] p-3 shadow-floating transition-transform duration-500 motion-safe:group-hover:rotate-6">

        {/* Terminal screen */}

        <div className="rounded-xl bg-[#f3f1e9] px-3 py-5 text-center text-[#142d40]">

          <p className="text-[10px] font-medium">
            Payment received
          </p>

          <p className="mt-2 text-2xl font-bold">
            £49.00
          </p>

          <div className="mx-auto mt-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#445a4e] text-white">

            <Check size={20} />

          </div>

          <p className="mt-3 text-[10px] font-semibold">
            Successful
          </p>

        </div>

        {/* Terminal keypad */}

        <div className="mt-3 grid grid-cols-3 gap-1.5">

          {Array.from({ length: 9 }).map((_, index) => (
            <span
              key={index}
              className="h-2.5 rounded-sm bg-[#91a9b9]/50"
            />
          ))}

        </div>

      </div>

    </div>
  );
}

/* =========================
   SECURITY VISUAL
========================= */

function SecurityVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative flex min-h-52 items-center justify-center"
    >

      {/* Background glow */}

      <div className="absolute h-44 w-44 rounded-full bg-white/15 blur-3xl" />

      {/* Security shield */}

      <div className="relative transition-transform duration-500 motion-safe:group-hover:-translate-y-2">

        <ShieldCheck
          size={140}
          strokeWidth={1.1}
          className="text-accent drop-shadow-xl"
        />

        <div className="absolute -bottom-1 -right-3 flex h-12 w-12 items-center justify-center rounded-full bg-surface text-success shadow-card">

          <Check size={26} strokeWidth={2.5} />

        </div>

      </div>

    </div>
  );
}

/* =========================
   REVENUE VISUAL
========================= */

function RevenueVisual() {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
  ];

  return (
    <div className="w-full min-w-0 rounded-card border border-white/10 bg-white/5 p-4 transition-colors duration-300 group-hover:bg-white/10 sm:p-6">

      {/* Revenue summary */}

      <div className="flex flex-wrap items-start justify-between gap-3">

        <div>

          <p className="text-sm text-[#b5c3cb]">
            Total revenue
          </p>

          <p className="mt-2 text-3xl font-semibold tracking-tight text-[#f3f1e9] sm:text-4xl">
            £24,850
          </p>

        </div>

        {/* Growth indicator */}

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#a5d6b5]/10 px-3 py-1.5 text-xs font-semibold text-[#a5d6b5]">

          <TrendingUp
            size={14}
            aria-hidden="true"
            className="transition-transform duration-300 motion-safe:group-hover:scale-125"
          />

          +18.6%

        </span>

      </div>

      {/* Revenue chart */}

      <svg
        viewBox="0 0 320 120"
        className="mt-8 w-full"
        aria-hidden="true"
      >

        <defs>

          <linearGradient
            id="revenueGradient"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >

            <stop
              offset="0%"
              stopColor="#78b2d3"
              stopOpacity="0.35"
            />

            <stop
              offset="100%"
              stopColor="#78b2d3"
              stopOpacity="0"
            />

          </linearGradient>

        </defs>

        {/* Chart grid lines */}

        {[30, 60, 90, 120].map((y) => (
          <line
            key={y}
            x1="0"
            x2="320"
            y1={y}
            y2={y}
            stroke="white"
            strokeOpacity="0.08"
            strokeDasharray="4 5"
          />
        ))}

        {/* Gradient chart area */}

        <path
          d="M0 108 C25 105 35 80 60 86
             S95 62 120 69
             S155 40 180 48
             S215 20 240 29
             S280 15 320 5
             V120 H0 Z"
          fill="url(#revenueGradient)"
        />

        {/* Chart line */}

        <path
          d="M0 108 C25 105 35 80 60 86
             S95 62 120 69
             S155 40 180 48
             S215 20 240 29
             S280 15 320 5"
          stroke="#78b2d3"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          className="transition-colors duration-300 group-hover:stroke-[#b9def3]"
        />

      </svg>

      {/* Month labels */}

      <div
        aria-hidden="true"
        className="mt-3 flex justify-between text-[10px] text-[#b5c3cb] sm:text-xs"
      >

        {months.map((month) => (
          <span key={month}>{month}</span>
        ))}

      </div>

      <p className="mt-4 text-xs text-[#b5c3cb]">
        Illustrative business data
      </p>

    </div>
  );
}

/* =========================
   BENEFITS SECTION
========================= */

export default function Benefits() {
  return (
    <section
      id="why-clearpay"
      aria-labelledby="benefits-heading"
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

            Why ClearPay

            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-primary"
            />

          </p>

          {/* Section heading */}

          <h2
            id="benefits-heading"
            className="text-section font-semibold leading-[1.1] tracking-[-0.045em] text-foreground"
          >

            Everything your business needs to{" "}

            <span className="hero-heading-gradient">
              move forward.
            </span>

          </h2>

          {/* Section description */}

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">

            Powerful tools designed to simplify the way
            you run your business.

          </p>

        </Reveal>

        {/* =========================
            BENTO GRID
        ========================= */}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* Payments card */}

          <Reveal
            as="article"
            delay={100}
            className="interactive-card group blue-gradient flex min-w-0 flex-col overflow-hidden rounded-panel p-6 sm:p-9"
          >

            <CreditCard
              size={30}
              strokeWidth={1.5}
              className="interactive-icon text-primary"
              aria-hidden="true"
            />

            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
              Get paid anywhere.
            </h3>

            <p className="mt-3 max-w-sm leading-relaxed text-muted">

              Accept payments online, in-store and on
              the go with one seamless solution.

            </p>

            <div className="interactive-visual mt-auto pt-4">

              <PaymentVisual />

            </div>

          </Reveal>

          {/* Security card */}

          <Reveal
            as="article"
            delay={180}
            className="interactive-card group mint-gradient flex min-w-0 flex-col overflow-hidden rounded-panel p-6 sm:p-9"
          >

            <ShieldCheck
              size={30}
              strokeWidth={1.5}
              className="interactive-icon text-accent"
              aria-hidden="true"
            />

            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
              Security comes first.
            </h3>

            <p className="mt-3 max-w-sm leading-relaxed text-muted">

              Protect your business with intelligent
              security tools and fraud prevention.

            </p>

            <div className="interactive-visual mt-auto pt-4">

              <SecurityVisual />

            </div>

          </Reveal>

          {/* Analytics card */}

          <Reveal
            as="article"
            delay={100}
            className="interactive-card group min-w-0 overflow-hidden rounded-panel bg-[#142d40] p-6 sm:p-9 md:col-span-2 lg:p-12"
          >

            <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-14">

              {/* Analytics content */}

              <div className="min-w-0">

                <ChartNoAxesCombined
                  size={32}
                  strokeWidth={1.5}
                  className="interactive-icon text-[#78b2d3]"
                  aria-hidden="true"
                />

                <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-[#f3f1e9] sm:text-3xl">

                  See the bigger picture.

                </h3>

                <p className="mt-4 max-w-sm leading-relaxed text-[#b5c3cb]">

                  Understand your revenue, track
                  transactions and make smarter decisions
                  with meaningful business insights.

                </p>

              </div>

              {/* Analytics visual */}

              <div className="interactive-visual min-w-0">

                <RevenueVisual />

              </div>

            </div>

          </Reveal>

        </div>

        {/* Section CTA */}

        <Reveal className="mt-10 text-center">

          <Button
            to="/features"
            size="lg"
            variant="secondary"
          >

            Explore our products

            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="interactive-arrow shrink-0"
            />

          </Button>

        </Reveal>

      </div>
    </section>
  );
}
