"use client";
import { useState } from "react";
import { CalendarDays } from "lucide-react";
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
  return (
    <section className="calendar">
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
      </div>
      <div aria-live="polite">
        {demo && <p className="notice">{t.warning}</p>}
        {!selected.length ? (
          <div className="empty">
            <CalendarDays />
            <h2>{t.empty}</h2>
            <p>{t.explain}</p>
          </div>
        ) : (
          Array.from(new Set(selected.map((x) => x.date))).map((date) => (
            <section key={date} className="schedule">
              <h2>
                {new Intl.DateTimeFormat("fr-FR", {
                  dateStyle: "full",
                  timeZone: "Africa/Bamako",
                }).format(new Date(date + "T12:00:00Z"))}
              </h2>
              {selected
                .filter((x) => x.date === date)
                .map((x, i) => (
                  <div key={i}>
                    <b>{x.heure}</b>
                    <span>
                      {x.nature}
                      <small>
                        {x.chambre} · {x.salle}
                      </small>
                      {x.observations}
                    </span>
                  </div>
                ))}
            </section>
          ))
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
