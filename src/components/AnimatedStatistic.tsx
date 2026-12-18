"use client";

import { useEffect, useRef } from "react";

const format = new Intl.NumberFormat("fr-FR");

export function AnimatedStatistic({ value }: { value: number }) {
  const number = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = number.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const showValue = () => {
      cancelAnimationFrame(frame);
      element.textContent = format.format(value);
    };

    if (motion.matches || !("IntersectionObserver" in window)) {
      showValue();
      return;
    }

    element.textContent = "0";
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (time: number) => {
        const progress = Math.min((time - start) / 1600, 1);
        element.textContent = format.format(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    observer.observe(element);
    const finish = () => {
      observer.disconnect();
      showValue();
    };
    const onMotionChange = () => { if (motion.matches) finish(); };
    motion.addEventListener("change", onMotionChange);
    return () => {
      finish();
      motion.removeEventListener("change", onMotionChange);
    };
  }, [value]);

  return <span className="statistics-value">
    <span className="sr-only">{format.format(value)}</span>
    <span ref={number} aria-hidden="true">{format.format(value)}</span>
  </span>;
}
