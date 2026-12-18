import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { labels, site } from "@/content/site";
import { documents, pages, type Page } from "@/content/pages";
import { rccmRates } from "@/content/tarifs";
import { getPage, getAudiences } from "@/lib/content";
import { PageHeader } from "@/components/PageHeader";
import { TarifsCard } from "@/components/TarifsGroups";
import { AudiencesList } from "@/components/AudiencesList";
import { ContactForm } from "@/components/ContactForm";
import { ServiceSections } from "@/components/ServiceSections";
import { DocumentsAccordion } from "@/components/DocumentsAccordion";
import { Toc } from "@/components/Toc";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(pages).map((slug) => ({ slug }));
function findPage(slug: string): Page {
  if (!Object.hasOwn(pages, slug)) notFound();
  return getPage(slug as keyof typeof pages);
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findPage((await params).slug);
  return {
    title: p.title,
    description: p.introduction,
    openGraph: {
      title: p.title + " – " + site.name,
      description: p.introduction,
      images: ["/images/bamako_city_6516521.jpg"],
    },
  };
}
function Register() {
  return (
    <>
      <section id="pieces-a-fournir">
        <h2>{documents.title}</h2>
        <DocumentsAccordion />
        <p>{documents.deposit}</p>
      </section>
      <section>
        <h2>{documents.rates}</h2>
        <TarifsCard
          rows={rccmRates}
          columns={[labels.act, labels.tariff]}
        />
        <a className="textlink" href={site.api}>
          {documents.api}
        </a>
      </section>
    </>
  );
}
function Contact() {
  return (
    <div className="contact-grid">
      <ContactForm />
      <aside className="address-box" id="localisation">
        <h2>{labels.coordinates}</h2>
        {[
          { Icon: MapPin, label: labels.address, value: site.address },
          { Icon: Clock, label: labels.hours, value: site.hours },
          {
            Icon: Phone,
            label: labels.phone,
            value: site.phone,
            href: site.tel,
          },
          {
            Icon: Mail,
            label: labels.email,
            value: site.email,
            href: "mailto:" + site.email,
          },
        ].map(({ Icon, label, value, href }) => (
          <div className="address-row" key={label}>
            <span className="address-icon">
              <Icon size={19} aria-hidden />
            </span>
            <div>
              <strong>{label}</strong>
              {href ? <a href={href}>{value}</a> : <span>{value}</span>}
            </div>
          </div>
        ))}
        <div className="address-map">
          <iframe
            src={labels.mapUrl}
            title={labels.map}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <a
            className="textlink"
            href={labels.mapLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            {labels.openMap}
          </a>
        </div>
      </aside>
    </div>
  );
}
export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const p = findPage(slug);
  return (
    <>
      <PageHeader {...p} />
      <div
        className={"wrap detail " + (slug === "presentation" ? "with-toc" : "")}
      >
        {slug === "presentation" && (
          <Toc
            title={labels.contents}
            sections={p.sections.map((s) => ({ id: s.id, title: s.title }))}
          />
        )}
        <div className="article">
          {slug === "services" && <ServiceSections sections={p.sections} />}
          {slug !== "services" && p.sections.map((s) => (
            <section id={s.id} key={s.id}>
              <h2>{s.title}</h2>
              {s.paragraphs?.map((v) => (
                <p key={v}>{v}</p>
              ))}
              {s.items && (
                <ul className="bullets">
                  {s.items.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {slug === "rccm" && <Register />}
          {slug === "audiences" && <AudiencesList rows={getAudiences()} />}{" "}
          {slug === "contact" && <Contact />}
        </div>
      </div>
    </>
  );
}
