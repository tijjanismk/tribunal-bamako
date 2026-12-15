"use client";

import { useEffect, useState } from "react";

type Entry = { id: string; title: string };
// Une rubrique devient courante quand son titre passe sous cette hauteur.
const line = 140;

export function Toc({ title, sections }: { title: string; sections: Entry[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      let current = sections[0]?.id;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= line)
          current = section.id;
      }
      const page = document.documentElement;
      if (window.innerHeight + window.scrollY >= page.scrollHeight - 4)
        current = sections[sections.length - 1]?.id;
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  // Le titre visé s’illumine brièvement pour montrer où l’on arrive.
  function flash(id: string) {
    const heading = document.getElementById(id)?.querySelector("h2");
    if (!heading) return;
    heading.classList.remove("flash");
    void heading.offsetWidth;
    heading.classList.add("flash");
    heading.addEventListener(
      "animationend",
      () => heading.classList.remove("flash"),
      { once: true },
    );
  }

  return (
    <aside className="toc">
      <h2>{title}</h2>
      {sections.map((section) => (
        <a
          key={section.id}
          href={"#" + section.id}
          aria-current={active === section.id ? "location" : undefined}
          onClick={() => flash(section.id)}
        >
          {section.title}
        </a>
      ))}
    </aside>
  );
}
