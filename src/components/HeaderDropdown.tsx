"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDown, type LucideIcon } from "lucide-react";

type Item = { href: string; label: string; Icon: LucideIcon };
export function HeaderDropdown({ id, label, items, expanded, active, onOpen, onClose, onNavigate }: {
  id: string; label: string; items: Item[]; expanded: boolean; active: boolean;
  onOpen: () => void; onClose: () => void; onNavigate: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function cancelClose() { if (timer.current) clearTimeout(timer.current); }
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return <div ref={root} className="nav-dropdown"
    onPointerEnter={event => {
      cancelClose();
      if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1251px)").matches) onOpen();
    }}
    onPointerLeave={event => {
      if (event.pointerType !== "mouse" || !window.matchMedia("(min-width: 1251px)").matches) return;
      timer.current = setTimeout(() => {
        if (!root.current?.contains(document.activeElement)) onClose();
      }, 160);
    }}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) onClose();
    }}
    onKeyDown={event => {
      if (event.key === "Escape" && expanded) {
        event.stopPropagation(); event.preventDefault(); onClose();
        root.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const last = event.key === "ArrowUp";
        if (!expanded) {
          onOpen();
          requestAnimationFrame(() => {
            const links = root.current?.querySelectorAll<HTMLAnchorElement>(".dropdown-panel a");
            if (links?.length) links[last ? links.length - 1 : 0].focus();
          });
        } else {
          const links = Array.from(root.current?.querySelectorAll<HTMLAnchorElement>(".dropdown-panel a") || []);
          const index = links.findIndex(link => link === document.activeElement);
          links[index < 0 ? (last ? links.length - 1 : 0) : (index + (last ? -1 : 1) + links.length) % links.length]?.focus();
        }
      }
    }}>
    <button id={id + "-trigger"} type="button" className="dropdown-trigger" data-active={active || undefined}
      aria-expanded={expanded} aria-controls={id} onClick={() => { cancelClose(); if (expanded) onClose(); else onOpen(); }}>
      {label}<ChevronDown size={15} aria-hidden />
    </button>
    <div id={id} className="dropdown-panel" hidden={!expanded} aria-labelledby={id + "-trigger"}>
      <ul>{items.map(({ href, label: title, Icon }) => <li key={href}>
        <Link href={href} onClick={onNavigate}><span className="dropdown-icon"><Icon size={19} aria-hidden /></span>{title}</Link>
      </li>)}</ul>
    </div>
  </div>;
}
