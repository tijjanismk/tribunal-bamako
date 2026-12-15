import Link from "next/link";
import { Landmark } from "lucide-react";
import { site, labels } from "@/content/site";
export function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <Landmark size={30} />
          <h2>{site.brand}</h2>
          <p>{site.city}</p>
        </div>
        <div>
          <h3>{labels.space}</h3>
          <p>{labels.spaceText}</p>
          <a href={site.portal} target="_blank" rel="noopener noreferrer">
            {labels.portal}
          </a>
        </div>
        <div>
          <h3>{labels.contact}</h3>
          <p>
            {site.address}
            <br />
            <a href={site.tel}>{site.phone}</a>
            <br />
            <a href={"mailto:" + site.email}>{site.email}</a>
          </p>
          <Link href="/contact">{labels.contactForm}</Link>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>
          © {new Date().getUTCFullYear()} · {site.name}
        </span>
        <a href={site.creditUrl}>{site.credit}</a>
      </div>
    </footer>
  );
}
