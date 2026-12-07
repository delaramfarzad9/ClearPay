
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";

import Logo from "../ui/Logo";
import Button from "../ui/Button";
import ThemeToggle from "../ui/ThemeToggle";

const navLinks = [
  { name: "Products", path: "/features" },
  { name: "Plans", path: "/pricing" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dialogRef = useRef(null);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  const { pathname } = useLocation();

  /* =========================
     SCROLL DETECTION
  ========================= */

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 10);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =========================
     OPEN / CLOSE MENU
  ========================= */

  function openMenu() {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
      setIsOpen(true);
      closeButtonRef.current?.focus();
    }
  }

  function closeMenu() {
    const dialog = dialogRef.current;

    if (dialog?.open) {
      dialog.close();
    }

    setIsOpen(false);
  }

  /* Restore focus when menu closes */

  function handleDialogClose() {
    setIsOpen(false);

    if (menuButtonRef.current?.offsetParent !== null) {
      menuButtonRef.current?.focus({
        preventScroll: true,
      });
    }
  }

  /* =========================
     CLOSE ON NAVIGATION
  ========================= */

  useEffect(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }

    setIsOpen(false);
  }, [pathname]);

  /* =========================
     LOCK BACKGROUND SCROLL
  ========================= */

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  /* =========================
     CLOSE AT DESKTOP WIDTH
  ========================= */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 768px)"
    );

    function handleResize(event) {
      if (event.matches) {
        closeMenu();
      }
    }

    mediaQuery.addEventListener(
      "change",
      handleResize
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  /* =========================
     KEYBOARD FOCUS TRAP
  ========================= */

  function handleMenuKeyDown(event) {
    if (event.key !== "Tab") return;

    const focusableElements =
      dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]'
      );

    if (!focusableElements?.length) return;

    const firstElement = focusableElements[0];

    const lastElement =
      focusableElements[focusableElements.length - 1];

    if (
      event.shiftKey &&
      document.activeElement === firstElement
    ) {
      event.preventDefault();
      lastElement.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === lastElement
    ) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  /* =========================
     BACKDROP CLICK
  ========================= */

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      closeMenu();
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-xl transition-shadow duration-300 ${
        isScrolled
          ? "border-line shadow-sm"
          : "border-transparent"
      }`}
    >

      <div className="content-container">

        <div className="flex min-h-20 items-center justify-between gap-3">

          {/* Logo and desktop navigation */}

          <div className="flex min-w-0 items-center gap-8 lg:gap-12">

            <Logo />

            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-6 md:flex lg:gap-8"
            >

              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `interactive-link whitespace-nowrap text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-primary"
                        : "text-muted hover:text-primary"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

            </nav>

          </div>

          {/* Navbar actions */}

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            <ThemeToggle />

            {/* Desktop-only CTA */}

            <div className="hidden md:block">

              <Button to="/contact" size="sm">
                Get started
              </Button>

            </div>

            {/* Mobile menu trigger */}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={openMenu}
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-primary-soft md:hidden"
            >

              <Menu
                size={25}
                strokeWidth={1.8}
                aria-hidden="true"
              />

            </button>

          </div>

        </div>

      </div>

      {/* =========================
          MOBILE NAVIGATION DIALOG
      ========================= */}

      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        aria-label="Mobile navigation menu"
        aria-modal="true"
        onClose={handleDialogClose}
        onKeyDown={handleMenuKeyDown}
        onClick={handleBackdropClick}
        className="mobile-navigation-dialog"
      >

        <div className="mobile-navigation-panel">

          {/* Mobile menu header */}

          <div className="border-b border-line">

            <div className="content-container">

              <div className="flex min-h-20 items-center justify-between gap-3">

                <div onClick={closeMenu}>
                  <Logo />
                </div>

                <div className="flex shrink-0 items-center gap-2 sm:gap-3">

                  <ThemeToggle />

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeMenu}
                    aria-label="Close navigation menu"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary transition-colors hover:bg-primary hover:text-on-primary"
                  >

                    <X
                      size={24}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />

                  </button>

                </div>

              </div>

            </div>

          </div>

          {/* Navigation links */}

          <nav
            aria-label="Mobile navigation"
            className="content-container py-8"
          >

            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Explore ClearPay
            </p>

            <ul>

              {navLinks.map((link) => (
                <li
                  key={link.path}
                  className="border-b border-line"
                >

                  <NavLink
                    to={link.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `mobile-navigation-link group flex min-h-20 items-center justify-between gap-4 py-5 text-2xl font-medium tracking-tight transition-colors sm:text-3xl ${
                        isActive
                          ? "text-primary"
                          : "text-foreground hover:text-primary"
                      }`
                    }
                  >

                    <span>{link.name}</span>

                    <ArrowUpRight
                      size={23}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="mobile-navigation-arrow shrink-0 text-primary"
                    />

                  </NavLink>

                </li>
              ))}

            </ul>

            {/* Brand tagline */}

            <p className="mt-8 text-sm font-medium text-muted">
              Move money. Move forward.
            </p>

          </nav>

        </div>

      </dialog>

    </header>
  );
}
