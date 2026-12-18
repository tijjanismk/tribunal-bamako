"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Blocs qui apparaissent en fondu à leur entrée à l’écran.
const targets = [
  ".president",
  ".statistics-item",
  ".quick-card",
  ".latest",
  ".fee-groups .fee-group",
  ".article > section",
  ".service-block",
].join(",");
const cleanupDelay = 1800;

export function ScrollEffects() {
  const pathname = usePathname();

  // iOS n’applique :active que si un écouteur tactile existe.
  useEffect(() => {
    const noop = () => {};
    document.addEventListener("touchstart", noop, { passive: true });
    return () => document.removeEventListener("touchstart", noop);
  }, []);

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timers: number[] = [];
    const reset = (element: HTMLElement) => {
      element.classList.remove("will-reveal", "is-visible");
      element.style.removeProperty("transition-delay");
    };
    const observer = new IntersectionObserver(
      (entries) => {
        let rank = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          // Les blocs entrés ensemble se suivent à 80 ms d’intervalle.
          element.style.transitionDelay = rank++ * 80 + "ms";
          element.classList.add("is-visible");
          timers.push(window.setTimeout(() => reset(element), cleanupDelay));
        });
      },
      { threshold: 0.1 },
    );
    const elements = document.querySelectorAll<HTMLElement>(targets);
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add("will-reveal");
        observer.observe(element);
      }
    });
    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      elements.forEach(reset);
    };
  }, [pathname]);

  return null;
}
