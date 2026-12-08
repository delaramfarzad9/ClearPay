
import { Link } from "react-router";
import { ArrowUp } from "lucide-react";

import Logo from "../ui/Logo";
import EngravedRibbon from "../ui/EngravedRibbon";

const footerLinks = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/features" },
  { label: "Plans", path: "/pricing" },
  { label: "Contact", path: "/contact" },
];

export default function Footer() {
  function scrollToTop() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-background">

      {/* Signature engraved ribbon */}

      <EngravedRibbon
        className="absolute -right-32 top-0 -z-10 h-full w-[500px] text-primary opacity-15 sm:-right-20 sm:w-[650px] lg:-right-12 lg:w-[800px] lg:opacity-25"
      />

      {/* Footer content */}

      <div className="content-container py-12">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_auto]">

          {/* Brand */}

          <div className="min-w-0">

            <Logo />

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">

              Smarter payments, powerful insights and
              simpler financial management for modern
              businesses.

            </p>

          </div>

          {/* Footer navigation */}

          <nav aria-label="Footer navigation">

            <h2 className="mb-5 text-sm font-semibold text-foreground">

              Explore ClearPay

            </h2>

            <ul className="space-y-3">

              {footerLinks.map((link) => (
                <li key={link.path}>

                  <Link
                    to={link.path}
                    className="interactive-link inline-block text-sm text-muted transition-colors hover:text-primary"
                  >

                    {link.label}

                  </Link>

                </li>
              ))}

            </ul>

          </nav>

          {/* Back to top button */}

          <div className="lg:justify-self-end">

            <button
              type="button"
              onClick={scrollToTop}
              className="interactive-button group inline-flex min-h-11 items-center gap-3 rounded-pill border border-line bg-surface px-5 py-3 text-sm font-semibold text-foreground hover:border-primary hover:bg-primary-soft"
            >

              Back to top

              <ArrowUp
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
              />

            </button>

          </div>

        </div>

        {/* Copyright */}

        <div className="mt-12 border-t border-line pt-6 text-center">

          <p className="text-sm text-muted">

            © {new Date().getFullYear()} ClearPay.
            All rights reserved.

          </p>

        </div>

      </div>

    </footer>
  );
}
