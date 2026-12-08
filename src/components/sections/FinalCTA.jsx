
import { useId } from "react";
import { ArrowUpRight } from "lucide-react";

import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import EngravedRibbon from "../ui/EngravedRibbon";

export default function FinalCTA({
  eyebrow = "Ready when you are",
  title = "Your next move",
  accent = "starts here.",
  description = "Discover a simpler way to manage your business payments and move forward with confidence.",
  buttonText = "Get started",
  buttonTo = "/contact",
}) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="section-spacing"
    >
      <div className="content-container">

        <Reveal className="relative isolate overflow-hidden rounded-hero bg-[#142d40] px-6 py-14 text-center sm:px-12 sm:py-20 lg:py-24">

          {/* Decorative blue lighting */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#78b2d3]/15 blur-3xl"
          />

          {/* Decorative sage lighting */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-80 w-80 rounded-full bg-[#9db6a6]/15 blur-3xl"
          />

          {/* Signature engraved ribbon */}

          <EngravedRibbon
            className="absolute left-1/2 top-1/2 -z-10 h-full w-[900px] -translate-x-1/2 -translate-y-1/2 text-[#78b2d3] opacity-25 sm:w-[1200px] lg:w-[1600px] lg:opacity-35"
          />

          {/* Fade behind the content */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,#142d40_15%,transparent_75%)]"
          />

          {/* Eyebrow */}

          <p className="mb-6 flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#78b2d3] sm:text-xs">

            <span
              aria-hidden="true"
              className="h-px w-6 shrink-0 bg-[#78b2d3] sm:w-8"
            />

            {eyebrow}

            <span
              aria-hidden="true"
              className="h-px w-6 shrink-0 bg-[#78b2d3] sm:w-8"
            />

          </p>

          {/* Main heading */}

          <h2
            id={headingId}
            className="mx-auto max-w-3xl text-page font-semibold leading-[1.05] tracking-[-0.055em] text-[#f3f1e9]"
          >

            {title}{" "}

            <span className="dark-heading-gradient">
              {accent}
            </span>

          </h2>

          {/* Description */}

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#b5c3cb] sm:text-lg">

            {description}

          </p>

          {/* CTA button */}

          <Button
            to={buttonTo}
            size="lg"
            className="mt-8 bg-[#78b2d3]! text-[#142d40]! hover:bg-[#a2cce3]!"
          >

            {buttonText}

            <ArrowUpRight
              size={20}
              aria-hidden="true"
              className="interactive-arrow shrink-0"
            />

          </Button>

        </Reveal>

      </div>
    </section>
  );
}
