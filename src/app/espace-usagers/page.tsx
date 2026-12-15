import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, Phone } from "lucide-react";
import { labels, site } from "@/content/site";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: labels.space,
  description: labels.soonText,
};
// Page d’attente affichée tant que site.portalOpen vaut false.
export default function EspaceUsagers() {
  return (
    <>
      <PageHeader title={labels.space} introduction={labels.spaceText} />
      <div className="wrap detail">
        <section className="soon">
          <span className="soon-badge">
            <Clock size={16} aria-hidden />
            {labels.soon}
          </span>
          <h2>{labels.soonTitle}</h2>
          <p>{labels.soonText}</p>
          <div className="actions">
            <Link className="button blue" href="/contact">
              <Mail aria-hidden />
              {labels.contact}
            </Link>
            <a className="button outline" href={site.tel}>
              <Phone aria-hidden />
              {site.phone}
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
