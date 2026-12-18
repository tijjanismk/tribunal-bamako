import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  Files,
  ChevronRight,
  ReceiptText,
} from "lucide-react";
import { site, home, labels } from "@/content/site";
import { getTarifGroups } from "@/lib/content";
import { TarifsGroups } from "@/components/TarifsGroups";
import { LatestNews } from "@/components/News";
import { HeroCarousel } from "@/components/HeroCarousel";
import { TribunalStatistics } from "@/components/TribunalStatistics";
const icons = [BookOpen, CalendarDays, Files];
export default function Home() {
  return (
    <>
      <HeroCarousel />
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
      <LatestNews />
      <section id="tarifs" className="fees">
        <div className="wrap">
          <div className="fees-panel">
            <div className="fees-heading">
              <div className="fees-icon"><ReceiptText size={25} aria-hidden /></div>
              <div>
                <h2>{labels.tariffTitle}</h2>
                <p>{labels.tariffIntro}</p>
              </div>
            </div>
            <TarifsGroups groups={getTarifGroups()} />
          </div>
        </div>
      </section>
      <TribunalStatistics />
    </>
  );
}
