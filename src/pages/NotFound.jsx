
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex min-h-[65svh] items-center py-16 lg:py-24"
    >
      <div className="content-container">

        <Reveal className="mx-auto max-w-2xl text-center">

          {/* Error code */}

          <p
            aria-hidden="true"
            className="error-number select-none font-semibold leading-none tracking-[-0.08em]"
          >
            404
          </p>

          {/* Page heading */}

          <h1
            id="not-found-heading"
            className="mt-6 text-section font-semibold tracking-tight text-foreground"
          >
            <span className="sr-only">
              Error 404: Page not found.
            </span>

            A little off course.
          </h1>

          {/* Description */}

          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted">
            The page you're looking for may have moved
            or no longer exists. Let's get you moving
            in the right direction.
          </p>

          {/* Navigation buttons */}

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">

            <Button
              to="/"
              size="lg"
              className="group"
            >
              <ArrowLeft
                size={19}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:-translate-x-1"
              />

              Back to home

            </Button>

            <Button
              to="/contact"
              variant="secondary"
              size="lg"
              className="group"
            >
              Contact us

              <ArrowUpRight
                size={19}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />

            </Button>

          </div>

        </Reveal>

      </div>
    </section>
  );
}
