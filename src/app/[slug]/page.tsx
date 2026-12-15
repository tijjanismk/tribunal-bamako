import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, Phone, Mail, MapPin, Clock } from "lucide-react";
import { labels, site } from "@/content/site";
import { documents, pages, type Page } from "@/content/pages";
import { rccmRates } from "@/content/tarifs";
import { getPage, getAudiences } from "@/lib/content";
import { PageHeader } from "@/components/PageHeader";
import { TarifsTable } from "@/components/TarifsTable";
import { AudiencesList } from "@/components/AudiencesList";
import { ContactForm } from "@/components/ContactForm";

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
      <section>
        <h2>{documents.title}</h2>
        <div className="doc-grid">
          {documents.groups.map((g) => (
            <div key={g.title} className="doc-card">
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((i) => (
                  <li key={i}>
                    <Check size={17} />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p>{documents.deposit}</p>
      </section>
      <section>
        <h2>{documents.rates}</h2>
        <TarifsTable rows={rccmRates} />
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
        <h2>{labels.contact}</h2>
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
            <Icon size={20} />
            <div>
              <strong>{label}</strong>
              {href ? <a href={href}>{value}</a> : <span>{value}</span>}
            </div>
          </div>
        ))}
        <iframe
          src={labels.mapUrl}
          title={labels.map}
          loading="lazy"
          referrerPolicy="no-referrer"
        />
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
          <aside className="toc">
            <h2>{labels.contents}</h2>
            {p.sections.map((s) => (
              <a key={s.id} href={"#" + s.id}>
                {s.title}
              </a>
            ))}
          </aside>
        )}
        <div className="article">
          {p.sections.map((s) => (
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
