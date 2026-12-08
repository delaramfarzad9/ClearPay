
import { useState } from "react";

import PageHeader from "../components/ui/PageHeader";
import CategoryFilter from "../components/ui/CategoryFilter";
import FeatureCard from "../components/ui/FeatureCard";
import Button from "../components/ui/Button";
import FinalCTA from "../components/sections/FinalCTA";

import { features, categories } from "../data/features";

export default function Features() {
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const filteredFeatures =
    selectedCategory === "All"
      ? features
      : features.filter(
          (feature) =>
            feature.category === selectedCategory
        );

  return (
    <>

      {/* Products hero */}

      <PageHeader
        eyebrow="Built around your business"
        title="More than payments."
        accent="More possibilities."
        description="Discover the tools that make managing your business simpler, smarter and more secure."
        showRibbon
      />

      {/* Filterable products */}

      <section
        aria-labelledby="features-heading"
        className="pb-8 lg:pb-12"
      >
        <div className="content-container">

          <h2
            id="features-heading"
            className="sr-only"
          >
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

      {/* Shared final CTA */}

      <FinalCTA
        eyebrow="Your next step"
        title="Find the right solution"
        accent="for your business."
        description="Explore flexible pricing plans designed around your business needs."
        buttonText="Explore our plans"
        buttonTo="/pricing"
      />

    </>
  );
}
