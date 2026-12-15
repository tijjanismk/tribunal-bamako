"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play, Landmark, BriefcaseBusiness, MapPin } from "lucide-react";
import { home, site } from "@/content/site";

const slides = [
  { src: "/images/banner/justice.webp", title: "Justice et République du Mali", alt: "Balance de justice, livre et marteau devant le drapeau du Mali" },
  { src: "/images/banner/djenne.webp", title: "Grande Mosquée de Djenné", alt: "Architecture en terre de la Grande Mosquée de Djenné" },
  { src: "/images/banner/monument.webp", title: "Patrimoine de Bamako", alt: "Monument de Bamako et drapeau du Mali" },
  { src: "/images/banner/toguna.webp", title: "Toguna, patrimoine du Mali", alt: "Toguna traditionnel en terre et en bois dans un village malien" },
  { src: "/images/banner/paysage.webp", title: "Paysages du Mali", alt: "Formations rocheuses et paysage sahélien" },
  { src: "/images/banner/segou.webp", title: "Patrimoine de Ségou", alt: "Architecture traditionnelle en terre à Ségou" },
  { src: "/images/bamako_city_6516521.jpg", title: home.caption, alt: site.photoAlt },
];
const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
const getMotion = () => window.matchMedia(motionQuery).matches;

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeMotion, getMotion, () => true);
  const playing = !paused && !reducedMotion;
  const choose = (index: number) => {
    setActive((index + slides.length) % slides.length);
    setPaused(true);
  };

  useEffect(() => {
    if (!playing || hovered) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    function syncTimer() {
      clearInterval(timer);
      if (!document.hidden) timer = setInterval(() => setActive(value => (value + 1) % slides.length), 6500);
    }
    syncTimer();
    document.addEventListener("visibilitychange", syncTimer);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", syncTimer);
    };
  }, [playing, hovered]);

  return (
    <section className="hero hero-carousel" aria-label="Bienvenue au Tribunal de Commerce de Bamako"
      aria-roledescription="carrousel"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={event => {
        if (!(event.target as HTMLElement).closest("[data-playback]")) setPaused(true);
      }}>
      <div className="wrap carousel-layout">
        <div className="hero-copy">
          <div className="republic"><i className="flag" aria-hidden />{site.republic}</div>
          <h1>{home.title[0]}<br />{home.title[1]}</h1>
          <p>{home.intro}</p>
          <div className="actions">
            <Link href="/services" className="button light"><BriefcaseBusiness />{home.services}</Link>
            <Link href="/presentation" className="button glass"><Landmark />{home.about}</Link>
          </div>
        </div>
        <div className="carousel-gallery">
          <div className="carousel-stage" aria-live={playing ? "off" : "polite"}>
            {slides.map((slide, index) => (
              <div key={slide.src} className={"carousel-slide" + (active === index ? " is-active" : "")}
                aria-hidden={active !== index} role="group" aria-roledescription="diapositive"
                aria-label={`${index + 1} sur ${slides.length} — ${slide.title}`}>
                <Image fill src={slide.src} alt={slide.alt} sizes="(max-width: 900px) 90vw, 55vw"
                  preload={index === 0} loading={index === 0 ? undefined : "lazy"}
                  className="carousel-photo" />
              </div>
            ))}
          </div>
          <div className="carousel-toolbar">
            <div className="carousel-caption"><MapPin size={15} aria-hidden /><span>{slides[active].title}</span></div>
            <div className="carousel-arrows">
              <button type="button" onClick={() => choose(active - 1)} aria-label="Image précédente"><ArrowLeft size={18} /></button>
              <button type="button" data-playback onClick={() => setPaused(value => !value)} disabled={reducedMotion}
                aria-label={reducedMotion ? "Défilement automatique désactivé pour réduire les animations" : playing ? "Mettre le diaporama en pause" : "Lancer le diaporama"}>
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <button type="button" onClick={() => choose(active + 1)} aria-label="Image suivante"><ArrowRight size={18} /></button>
            </div>
          </div>
          <div className="carousel-dots" role="group" aria-label="Choisir une image">
            {slides.map((slide, index) => <button type="button" key={slide.src} onClick={() => choose(index)}
              aria-label={`Afficher ${slide.title}`} aria-current={active === index ? "true" : undefined}><span /></button>)}
          </div>
        </div>
      </div>
    </section>
  );
}

