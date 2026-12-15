"use client";
import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Info, Mail, Phone } from "lucide-react";
import { labels, site } from "@/content/site";
import { type Audience, exemples, calendar as t } from "@/content/audiences";
export function AudiencesList({ rows }: { rows: Audience[] }) {
  const [demo, setDemo] = useState(false),
    [past, setPast] = useState(false),
    [room, setRoom] = useState("");
  const data = demo ? exemples : rows;
  const today = new Date().toISOString().slice(0, 10);
  const selected = data
    .filter((x) => (past || x.date >= today) && (!room || x.chambre === room))
    .sort((a, b) => (a.date + a.heure).localeCompare(b.date + b.heure));
  const count = (n: number) => n + " " + (n > 1 ? t.many : t.one);
  const day = new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "full",
    timeZone: "Africa/Bamako",
  });
  const title = (date: string) => {
    const text = day.format(new Date(date + "T12:00:00Z"));
    return text.charAt(0).toUpperCase() + text.slice(1);
  };
  return (
    <section className="calendar">
      {!rows.length && (
        <aside className="calendar-note" role="note">
          <Info size={22} aria-hidden />
          <div>
            <strong>{t.noteTitle}</strong>
            <p>{t.note}</p>
            <div className="calendar-note-links">
              <a href={site.tel}>
                <Phone size={16} aria-hidden />
                {site.phone}
              </a>
              <Link href="/contact">
                <Mail size={16} aria-hidden />
                {labels.contact}
              </Link>
            </div>
          </div>
        </aside>
      )}
      <div className="filters">
        <label>
          {t.filter}
          <select value={room} onChange={(e) => setRoom(e.target.value)}>
            <option value="">{t.all}</option>
            {Array.from(new Set(data.map((x) => x.chambre))).map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={past}
            onChange={(e) => setPast(e.target.checked)}
          />
          {t.past}
        </label>
        <p className="filters-count">{count(selected.length)}</p>
      </div>
      <div aria-live="polite">
        {demo && (
          <p className="notice">
            <Info size={18} aria-hidden />
            {t.warning}
          </p>
        )}
        {!selected.length ? (
          <div className="empty">
            <CalendarDays />
            <h2>{t.empty}</h2>
            <p>{t.explain}</p>
          </div>
        ) : (
          <div className="schedule-list">
            {Array.from(new Set(selected.map((x) => x.date))).map((date) => {
              const rows = selected.filter((x) => x.date === date);
              return (
                <section key={date} className="schedule">
                  <h2>
                    <CalendarDays size={18} aria-hidden />
                    {title(date)}
                    <span className="schedule-count">{count(rows.length)}</span>
                  </h2>
                  {rows.map((x, i) => (
                    <div key={i} className="schedule-row">
                      <b>{x.heure}</b>
                      <span>
                        <strong>{x.nature}</strong>
                        <small>
                          {x.chambre} · {x.salle}
                        </small>
                        {x.observations && <em>{x.observations}</em>}
                      </span>
                    </div>
                  ))}
                </section>
              );
            })}
          </div>
        )}
      </div>
      <label className="check">
        <input
          type="checkbox"
          checked={demo}
          onChange={(e) => {
            setDemo(e.target.checked);
            setRoom("");
          }}
        />
        {t.demo}
      </label>
    </section>
  );
}
