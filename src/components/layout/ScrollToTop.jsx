
import { useEffect } from "react";
import { useLocation } from "react-router";

const pageTitles = {
  "/": "ClearPay | Move money. Move forward.",
  "/features": "Features | ClearPay",
  "/pricing": "Pricing | ClearPay",
  "/contact": "Contact | ClearPay",
};

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title =
  pageTitles[pathname] || "404 - Page Not Found | ClearPay";

    const target = hash
      ? document.getElementById(hash.slice(1))
      : null;

    if (target) {
      target.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    }
  }, [pathname, hash]);

  return null;
}
