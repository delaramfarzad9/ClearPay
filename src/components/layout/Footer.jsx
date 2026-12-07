
import { Link } from "react-router";
import { ArrowUp } from "lucide-react";

import Logo from "../ui/Logo";

const footerLinks = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/features" },
  { label: "Plans", path: "/pricing" },
  { label: "Contact", path: "/contact" },
];

export default function Footer() {
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <footer className="border-t border-line bg-background">

      <div className="content-container py-12">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_auto]">

          {/* Brand */}

          <div>

            <Logo />

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Smarter payments, powerful insights and
              simpler financial management for modern
              businesses.
            </p>

          </div>

          {/* Navigation */}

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

          {/* Back to top */}

          <div className="lg:justify-self-end">

            <button
              type="button"
              onClick={scrollToTop}
              className="interactive-button group inline-flex items-center gap-3 rounded-pill border border-line bg-surface px-5 py-3 text-sm font-semibold text-foreground hover:border-primary hover:bg-primary-soft"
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

        {/* Bottom footer */}

        <div className="mt-12 border-t border-line pt-6 text-center">

          <p className="text-sm text-muted">
            © {new Date().getFullYear()} ClearPay. All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}
