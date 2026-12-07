
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import PageHeader from "../components/ui/PageHeader";
import CategoryFilter from "../components/ui/CategoryFilter";
import FeatureCard from "../components/ui/FeatureCard";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";

import { features, categories } from "../data/features";

export default function Features() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredFeatures =
    selectedCategory === "All"
      ? features
      : features.filter(
          (feature) => feature.category === selectedCategory
        );

  return (
    <>

      {/* Page introduction */}

      <PageHeader
        eyebrow="Built around your business"
        title="More than payments."
        accent="More possibilities."
        description="Discover the tools that make managing your business simpler, smarter and more secure."
      />

      {/* Filterable products */}

      <section
        aria-labelledby="features-heading"
        className="pb-16 lg:pb-24"
      >
        <div className="content-container">

          <h2 id="features-heading" className="sr-only">
            Explore ClearPay products
          </h2>

          {/* Category filters */}

          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          {/* Results count */}

          <p
            role="status"
            aria-atomic="true"
            className="mb-6 mt-7 text-sm text-muted"
          >

            Showing {filteredFeatures.length} of{" "}
            {features.length} features

          </p>

          {/* Dynamic feature cards */}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {filteredFeatures.map((feature) => (
              <FeatureCard
                key={feature.id}
                feature={feature}
              />
            ))}

          </div>

          {/* Empty results fallback */}

          {filteredFeatures.length === 0 && (
            <div className="rounded-panel border border-line bg-surface p-8 text-center">

              <p className="font-semibold text-foreground">
                No features found.
              </p>

              <p className="mt-2 text-sm text-muted">
                Try selecting a different category.
              </p>

              <Button
                onClick={() => setSelectedCategory("All")}
                variant="secondary"
                className="mt-5"
              >
                Show all features
              </Button>

            </div>
          )}

        </div>
      </section>

      {/* Final CTA */}

      <section
        aria-labelledby="features-cta-heading"
        className="pb-16 lg:pb-24"
      >
        <div className="content-container">

          <Reveal className="blue-gradient rounded-hero px-6 py-14 text-center sm:px-12 sm:py-16 lg:py-20">

            {/* Eyebrow */}

            <p className="mb-6 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">

              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-primary sm:w-8"
              />

              Your next step

              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-primary sm:w-8"
              />

            </p>

            {/* Heading */}

            <h2
              id="features-cta-heading"
              className="mx-auto max-w-3xl text-section font-semibold leading-[1.1] tracking-[-0.045em] text-foreground"
            >

              Find the right solution{" "}

              <span className="hero-heading-gradient">
                for your business.
              </span>

            </h2>

            {/* Description */}

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">

              Explore flexible pricing plans designed around
              your business needs.

            </p>

            {/* CTA */}

            <Button
              to="/pricing"
              size="lg"
              className="mt-8"
            >

              Explore our plans

              <ArrowUpRight
                size={19}
                aria-hidden="true"
                className="interactive-arrow shrink-0"
              />

            </Button>

          </Reveal>

        </div>
      </section>

    </>
  );
}
