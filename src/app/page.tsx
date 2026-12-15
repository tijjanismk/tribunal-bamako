import Image from "next/image";
import Link from "next/link";
import {
  Landmark,
  MapPin,
  BriefcaseBusiness,
  BookOpen,
  CalendarDays,
  Files,
  ChevronRight,
} from "lucide-react";
import { site, home, labels } from "@/content/site";
import { getTarifs } from "@/lib/content";
import { TarifsTable } from "@/components/TarifsTable";
const icons = [BookOpen, CalendarDays, Files];
export default function Home() {
  return (
    <>
      <section className="hero">
        <Image
          fill
          priority
          sizes="100vw"
          src="/images/bamako_city_6516521.jpg"
          alt={site.photoAlt}
          className="hero-photo"
        />
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="republic">
              <i className="flag" aria-hidden />
              {site.republic}
            </div>
            <h1>
              {home.title[0]}
              <br />
              {home.title[1]}
            </h1>
            <p>{home.intro}</p>
            <div className="actions">
              <Link href="/services" className="button light">
                <BriefcaseBusiness />
                {home.services}
              </Link>
              <Link href="/presentation" className="button glass">
                <Landmark />
                {home.about}
              </Link>
            </div>
          </div>
          <div className="caption">
            <MapPin size={14} />
            {home.caption}
          </div>
        </div>
      </section>
      <section className="quick">
        <div className="wrap">
          <div className="section-heading">
            <h2>{home.access}</h2>
            <span />
          </div>
          <div className="quick-grid">
            {home.accessList.map((c, i) => {
              const Icon = icons[i];
              return (
                <Link
                  key={c.href}
                  href={c.href}
                  className={"quick-card tone-" + i}
                >
                  <div className="tile-icon">
                    <Icon strokeWidth={1.6} />
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <span className="card-link">
                    {c.link}
                    <ChevronRight size={16} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="wrap president">
        <div className="portrait">
          <Image
            src="/images/tcom_president.jpg"
            alt={site.presidentAlt}
            fill
            sizes="(max-width:700px) 90vw, 300px"
          />
        </div>
        <div>
          <h2>{home.president}</h2>
          {home.speech.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <strong>{home.presidentName}</strong>
          <small>{home.role}</small>
          <Link className="textlink" href="/presentation#president">
            {home.more}
          </Link>
        </div>
      </section>
      <section id="tarifs" className="fees">
        <div className="wrap">
          <h2>{labels.tariffTitle}</h2>
          <TarifsTable rows={getTarifs()} />
        </div>
      </section>
    </>
  );
}
