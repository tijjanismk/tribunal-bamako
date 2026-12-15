"use client";

import { useEffect, useRef } from "react";
import { Scale, ClipboardList, FolderDown } from "lucide-react";
import type { Section } from "@/content/pages";

const icons = { competences: Scale, procedures: ClipboardList, depot: FolderDown };

export function ServiceSections({ sections }: { sections: Section[] }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blocks = container.current?.querySelectorAll<HTMLElement>(".service-block");
    if (!blocks || !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    blocks.forEach(block => {
      if (block.getBoundingClientRect().top > window.innerHeight) {
        block.classList.add("will-reveal");
        observer.observe(block);
      }
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const visuals = container.current?.querySelectorAll<HTMLElement>(".service-visual");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!visuals) return;
    let frame = 0;

    function update() {
      frame = 0;
      visuals?.forEach(visual => {
        if (motion.matches) {
          visual.style.removeProperty("--parallax-y");
          return;
        }
        const rect = visual.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const distance = rect.top + rect.height / 2 - window.innerHeight / 2;
        const offset = Math.max(-16, Math.min(16, distance * -0.045));
        visual.style.setProperty("--parallax-y", offset + "px");
      });
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      visuals.forEach(visual => visual.style.removeProperty("--parallax-y"));
    };
  }, []);

  return (
    <div className="service-sections" ref={container}>
      {sections.map(section => {
        const Icon = icons[section.id as keyof typeof icons] || Scale;
        return (
          <section className="service-block" id={section.id} key={section.id}>
            <div className="service-copy">
              <h2>{section.title}</h2>
              {section.paragraphs?.map(text => <p key={text}>{text}</p>)}
              {section.items && <ul className="bullets">{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
            </div>
            <div className="service-visual" aria-hidden="true"><Icon strokeWidth={1.35} /></div>
          </section>
        );
      })}
    </div>
  );
}
