import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ChevronRight, CalendarDays } from "lucide-react";
import { site, nav, labels } from "@/content/site";
import { newsDate } from "@/lib/news";
import { getPublishedNews } from "@/lib/news-reader";
import { HiddenInAdmin } from "./AdminAware";

export async function Footer() {
  const latest = (await getPublishedNews()).slice(0, 3);
  return (
    <HiddenInAdmin>
    <footer className="institutional-footer">
      <div className="wrap footer-grid">
        <section className="footer-identity">
          <div className="footer-brand">
            <Image src="/images/logo.png" alt="" width={48} height={48} />
            <h2>{site.name}</h2>
          </div>
          <p>Juridiction chargée des litiges commerciaux et de la tenue du Registre du commerce et du crédit mobilier.</p>
          <address>
            <span><MapPin size={18} />{site.address}</span>
            <a href={site.tel}><Phone size={18} />{site.phone}</a>
            <a href={"mailto:" + site.email}><Mail size={18} />{site.email}</a>
          </address>
        </section>
        <section>
          <h3>Navigation</h3>
          <nav aria-label="Navigation de pied de page" className="footer-nav">
            {nav.map(item => <Link key={item.href} href={item.href}><ChevronRight size={15} />{item.label}</Link>)}
          </nav>
          {site.portalOpen
            ? <a className="footer-portal" href={site.portal} target="_blank" rel="noopener noreferrer">{labels.space} <ChevronRight size={16} /></a>
            : <Link className="footer-portal" href={site.portalSoon}>{labels.space} <ChevronRight size={16} /></Link>}
        </section>
        <section>
          <h3>Horaires de dépôt</h3>
          <p>Déposez vos dossiers auprès du greffe ou du secrétariat du président.</p>
          <div className="footer-hours"><span>Horaires indiqués</span><strong>{site.hours}</strong></div>
          <Link className="footer-portal" href="/contact#localisation">Localiser le tribunal <ChevronRight size={16} /></Link>
        </section>
        <section>
          <h3>Dernières actualités</h3>
          {latest.map(item => <Link className="footer-story" key={item.id} href={{pathname:"/actualites",query:{article:item.id}}}>
            <strong>{item.title}</strong>
            <span><CalendarDays size={14} />{newsDate(item.date)}</span>
          </Link>)}
          <Link className="footer-portal" href="/actualites">Toutes les actualités <ChevronRight size={16} /></Link>
        </section>
      </div>
      <div className="footer-bottom">
        <div className="wrap">© {new Date().getUTCFullYear()} · {site.name}</div>
      </div>
    </footer>
    </HiddenInAdmin>
  );
}
