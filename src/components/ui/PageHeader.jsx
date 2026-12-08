
import { useId } from "react";

import Reveal from "./Reveal";
import EngravedRibbon from "./EngravedRibbon";

export default function PageHeader({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  showRibbon = false,
}) {
  const headingId = useId();

  const isCenter = align === "center";

  const alignment = isCenter
    ? "mx-auto text-center"
    : "text-left";

  return (
    <section
      aria-labelledby={headingId}
      className="relative isolate overflow-hidden pb-10 pt-12 sm:pb-12 sm:pt-20 lg:pb-16 lg:pt-24"
    >

      {/* Optional signature engraved ribbon */}

      {showRibbon && (
       <EngravedRibbon
  className="absolute left-1/2 top-1/2 h-full w-[1200px] -translate-x-1/2 -translate-y-1/2 text-primary opacity-15 dark:opacity-25 xl:w-[1600px]"
/>
      )}

      <div className="content-container">

        <Reveal
          className={`min-w-0 max-w-4xl ${alignment}`}
        >

          {/* Eyebrow */}

          {eyebrow && (
            <p
              className={`mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary ${
                isCenter ? "justify-center" : ""
              }`}
            >

              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-primary sm:w-8"
              />

              {eyebrow}

              {isCenter && (
                <span
                  aria-hidden="true"
                  className="h-px w-6 shrink-0 bg-primary sm:w-8"
                />
              )}

            </p>
          )}

          {/* Page heading */}

          <h1
            id={headingId}
            className="text-page font-semibold leading-[1.05] tracking-[-0.055em] text-foreground"
          >

            {title}

            {accent && (
              <>
                <br />

                <span className="hero-heading-gradient">
                  {accent}
                </span>
              </>
            )}

          </h1>

          {/* Page description */}

          {description && (
            <p
              className={`mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg ${
                isCenter ? "mx-auto" : ""
              }`}
            >

              {description}

            </p>
          )}

        </Reveal>

      </div>

    </section>
  );
}
