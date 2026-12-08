
import { useEffect, useRef, useState } from "react";

/* Check whether scroll animations should be disabled */

function shouldSkipAnimation() {
  if (typeof window === "undefined") {
    return true;
  }

  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  );
}

export default function useReveal() {
  const ref = useRef(null);

  const [isVisible, setIsVisible] = useState(
    shouldSkipAnimation
  );

  useEffect(() => {
    const element = ref.current;

    if (!element || shouldSkipAnimation()) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.08,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return {
    ref,
    isVisible,
  };
}
