
import {
  MessageCircle,
  CreditCard,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import ContactForm from "../components/sections/ContactForm";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";

/* =========================
   CONTACT BENEFITS
========================= */

const contactBenefits = [
  {
    icon: MessageCircle,
    title: "Let's talk business.",
    description:
      "Explore how our payment solutions could support your business.",
  },
  {
    icon: CreditCard,
    title: "Find the right solution.",
    description:
      "Discover payment tools and flexible plans that fit your requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy comes first.",
    description:
      "Your enquiry stays in your browser and is not transmitted externally.",
  },
];

/* =========================
   CONTACT PAGE
========================= */

export default function Contact() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="pb-16 pt-12 sm:pt-20 lg:pb-24 lg:pt-24"
    >
      <div className="content-container">

        <div className="grid items-start gap-10 sm:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* Left content */}

          <Reveal className="min-w-0 lg:py-6">

            {/* Eyebrow */}

            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">

              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-primary"
              />

              Get in touch

            </p>

            {/* Page heading */}

            <h1
              id="contact-heading"
              className="text-page font-semibold leading-[1.05] tracking-[-0.055em] text-foreground"
            >

              Good business starts with{" "}

              <span className="hero-heading-gradient">
                a conversation.
              </span>

            </h1>

            {/* Introduction */}

            <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">

              Tell us about your business.
              Let's explore what ClearPay could do for you.

            </p>

            {/* Contact benefits */}

            <ul className="mt-9 space-y-7 sm:mt-12 sm:space-y-8">

              {contactBenefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <li
                    key={benefit.title}
                    className="contact-benefit interactive-card group flex items-start gap-4 rounded-lg"
                  >

                    {/* Animated icon */}

                    <div className="interactive-icon-filled flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">

                      <Icon
                        size={24}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />

                    </div>

                    {/* Benefit content */}

                    <div className="min-w-0">

                      <h2 className="font-semibold text-foreground transition-colors duration-300 group-hover:text-primary motion-reduce:transition-none">

                        {benefit.title}

                      </h2>

                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">

                        {benefit.description}

                      </p>

                    </div>

                  </li>
                );
              })}

            </ul>

            {/* Pricing link */}

            <div className="mt-9 border-t border-line pt-7 sm:mt-12 sm:pt-8">

              <p className="font-semibold text-foreground">

                Want to explore our plans first?

              </p>

              <Button
                to="/pricing#calculator"
                variant="secondary"
                className="mt-4"
              >

                Calculate your fees

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="interactive-arrow shrink-0"
                />

              </Button>

            </div>

          </Reveal>

          {/* Right contact form */}

          <Reveal
            delay={100}
            className="min-w-0"
          >

            <ContactForm />

          </Reveal>

        </div>

      </div>
    </section>
  );
}
