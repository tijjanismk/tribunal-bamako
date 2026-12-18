"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  MapPin,
  Mail,
  Phone,
  CalendarDays,
  UserRound,
} from "lucide-react";
import { site, nav, labels } from "@/content/site";
import { isAdminPath } from "./AdminAware";

export function Header() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  if (isAdminPath(path)) return null;
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          document.getElementById("menu-trigger")?.focus();
        }
      }}
    >
      <a className="skip" href="#contenu">
        {labels.skip}
      </a>
      <div className="utility">
        <div className="wrap flex items-center justify-between">
          <div className="utility-group">
            <a href={site.tel}>
              <Phone />
              {site.phone}
            </a>
            <a className="email-link" href={"mailto:" + site.email}>
              <Mail />
              {site.email}
            </a>
          </div>
          <div className="utility-group">
            <Link href="/audiences">
              <CalendarDays />
              {labels.calendar}
            </Link>
            <Link href="/contact#localisation">
              <MapPin />
              {labels.location}
            </Link>
          </div>
        </div>
      </div>
      <div className="wrap navrow">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <Image
            width={56}
            height={56}
            src="/images/logo.png"
            alt={site.logoAlt}
          />
          <span>
            <strong>{site.brand}</strong>
            <small>{site.city}</small>
          </span>
        </Link>
        <button
          id="menu-trigger"
          className="burger"
          onClick={() => setOpen(!open)}
          aria-label={labels.menu}
          aria-expanded={open}
          aria-controls="navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          aria-label={labels.nav}
          className={open ? "open" : ""}
        >
          {nav.map((n) => (
            <Link
              key={n.href}
              onClick={() => setOpen(false)}
              href={n.href}
              aria-current={path === n.href ? "page" : undefined}
            >
              {n.label}
            </Link>
          ))}
          {site.portalOpen ? (
            <a
              className="portal"
              href={site.portal}
              target="_blank"
              rel="noopener noreferrer"
              title={labels.requests}
            >
              <UserRound size={17} />
              {labels.space}
            </a>
          ) : (
            <Link
              className="portal"
              href={site.portalSoon}
              onClick={() => setOpen(false)}
              title={labels.soon}
            >
              <UserRound size={17} />
              {labels.space}
            </Link>
          )}
        </nav>
      </div>
      <div className="mali-stripe" aria-hidden="true" />
    </header>
  );
}
