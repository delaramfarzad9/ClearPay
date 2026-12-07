
import { Plus, ArrowUpRight } from "lucide-react";

import { faqs } from "../../data/faqs";

import Reveal from "../ui/Reveal";
import Button from "../ui/Button";

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-spacing"
    >
      <div className="content-container">

        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

          {/* Left content */}

          <Reveal className="min-w-0">

            {/* Eyebrow */}

            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">

              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-primary"
              />

              FAQ

            </p>

            {/* Section heading */}

            <h2
              id="faq-heading"
              className="text-section font-semibold leading-[1.1] tracking-[-0.045em] text-foreground"
            >

              Good questions.

              <br />

              <span className="hero-heading-gradient">
                Clear answers.
              </span>

            </h2>

            {/* Description */}

            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted sm:text-lg">

              Everything you need to know before
              taking your next step.

            </p>

            {/* Contact CTA */}

            <Button
              to="/contact"
              variant="secondary"
              className="mt-7"
            >

              Still have questions?

              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="interactive-arrow shrink-0"
              />

            </Button>

          </Reveal>

          {/* FAQ accordion */}

          <Reveal
            delay={100}
            className="min-w-0"
          >

            <div className="border-t border-line">

              {faqs.map((faq) => (
                <details
                  key={faq.id ?? faq.question}
                  name="clearpay-faq"
                  className="group border-b border-line"
                >

                  {/* Question */}

                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold leading-relaxed text-foreground transition-colors duration-300 hover:text-primary group-open:text-primary motion-reduce:transition-none [&::-webkit-details-marker]:hidden">

                    <span className="min-w-0">

                      {faq.question}

                    </span>

                    {/* Animated toggle */}

                    <span
                      aria-hidden="true"
                      className="faq-toggle flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary"
                    >

                      <Plus
                        size={19}
                        strokeWidth={1.8}
                        className="transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                      />

                    </span>

                  </summary>

                  {/* Answer */}

                  <div className="max-w-xl pb-6 pr-4">

                    <p className="text-sm leading-relaxed text-muted sm:text-base">

                      {faq.answer}

                    </p>

                  </div>

                </details>
              ))}

            </div>

          </Reveal>

        </div>

      </div>
    </section>
  );
}
