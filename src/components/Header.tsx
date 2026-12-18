"use client";
import { useEffect, useRef, useState } from "react";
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
  Landmark, UsersRound, Scale, FolderOpen, BriefcaseBusiness, BookOpen, ListChecks, ReceiptText,
} from "lucide-react";
import { site, nav, labels } from "@/content/site";
import { isAdminPath } from "./AdminAware";
import { HeaderDropdown } from "./HeaderDropdown";

const dropdowns = [
  { id: "tribunal-menu", label: "Le Tribunal", paths: ["/presentation"], items: [
    { href: "/presentation", label: "Présentation", Icon: Landmark },
    { href: "/presentation#composition", label: "Composition du tribunal", Icon: UsersRound },
    { href: "/presentation#president", label: "Le président", Icon: Scale },
    { href: "/presentation#greffe", label: "Le greffe", Icon: FolderOpen },
  ] },
  { id: "demarches-menu", label: "Démarches", paths: ["/services", "/rccm"], items: [
    { href: "/services", label: "Services du tribunal", Icon: BriefcaseBusiness },
    { href: "/rccm", label: "Registre de commerce", Icon: BookOpen },
    { href: "/rccm#pieces-a-fournir", label: "Pièces à fournir", Icon: ListChecks },
    { href: "/#tarifs", label: "Frais des actes", Icon: ReceiptText },
  ] },
];

export function Header() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  function closeNavigation() { setOpen(false); setDropdown(null); }
  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) { setOpen(false); setDropdown(null); }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);
  // Pas d'en-tête du site dans l'espace administrateurs (/keystatic).
  // Après tous les hooks : React exige qu'ils soient appelés à chaque rendu.
  if (isAdminPath(path)) return null;
  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          closeNavigation();
          if (open) document.getElementById("menu-trigger")?.focus();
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
        <Link className="brand" href="/" onClick={closeNavigation}>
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
          onClick={() => { setOpen(!open); setDropdown(null); }}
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
          {nav.slice(0, 2).map((n) => (
            <Link
              key={n.href}
              onClick={closeNavigation}
              href={n.href}
              aria-current={path === n.href ? "page" : undefined}
            >
              {n.label}
            </Link>
          ))}
          {dropdowns.map(group => <HeaderDropdown key={group.id} {...group}
            active={group.paths.includes(path)} expanded={dropdown === group.id}
            onOpen={() => setDropdown(group.id)} onClose={() => setDropdown(value => value === group.id ? null : value)}
            onNavigate={closeNavigation} />)}
          {nav.filter(n => ["/audiences", "/textes-juridiques", "/contact"].includes(n.href)).map(n =>
            <Link key={n.href} href={n.href} onClick={closeNavigation} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>
          )}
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
              onClick={closeNavigation}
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
