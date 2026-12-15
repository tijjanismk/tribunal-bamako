"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { CalendarDays, MapPin, SquarePen, Search } from "lucide-react";
import { categories, type Publication } from "@/content/news";
import { eventDate, newsDate, useNews } from "@/lib/news";
import { PageHeader } from "./PageHeader";

function usePublished() {
  return useNews()
    .filter((item) => item.published)
    .sort((a, b) => b.date.localeCompare(a.date));
}
function Byline({ item }: { item: Publication }) {
  return (
    <div className="news-meta">
      <strong>{item.category}</strong>
      <time dateTime={item.date}>{newsDate(item.date)}</time>
    </div>
  );
}
function EventInfo({ item }: { item: Publication }) {
  if (item.category !== "Événement") return null;
  return (
    <div className="event-info">
      {item.start && (
        <span>
          <CalendarDays size={17} />
          {eventDate(item)}
        </span>
      )}
      {item.location && (
        <span>
          <MapPin size={17} />
          {item.location}
        </span>
      )}
    </div>
  );
}

function NewsList({ items }: { items: Publication[] }) {
  return (
    <div className="news-list">
      {items.map((item, index) => (
        <Link
          key={item.id}
          className={
            "news-item " + (index === 0 && item.image ? "lead-story" : "")
          }
          href={{ pathname: "/actualites", query: { article: item.id } }}
        >
          {item.image && (
            <div className="story-pic">
              <Image
                unoptimized
                fill
                sizes="(max-width: 760px) 90vw, 44vw"
                src={item.image}
                alt={item.alt || ""}
              />
            </div>
          )}
          <div>
            <Byline item={item} />
            <h3>{item.title}</h3>
            <EventInfo item={item} />
            <p>{item.summary}</p>
            <span className="story-link">Lire la suite</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function LatestNews() {
  const items = usePublished().slice(0, 3);
  if (!items.length) return null;
  return (
    <section className="wrap latest">
      <div className="news-heading">
        <h2>Actualités</h2>
        <Link href="/actualites">Toutes les actualités</Link>
      </div>
      <NewsList items={items} />
    </section>
  );
}

export function Story({ item }: { item: Publication }) {
  return (
    <article className="story">
      <Byline item={item} />
      <h1>{item.title}</h1>
      <EventInfo item={item} />
      <p className="standfirst">{item.summary}</p>
      {item.image && (
        <div className="story-pic">
          <Image unoptimized fill src={item.image} alt={item.alt || ""} />
        </div>
      )}
      <div className="story-body">{item.body}</div>
      {item.source && /^https?:\/\//i.test(item.source) && (
        <a
          className="textlink"
          href={item.source}
          target="_blank"
          rel="noopener noreferrer"
        >
          Consulter la source · {new URL(item.source).hostname}
        </a>
      )}
    </article>
  );
}
export function NewsPage() {
  const items = usePublished();
  const id = useSearchParams().get("article");
  const [category, setCategory] = useState("Tout");
  const [search, setSearch] = useState("");
  if (id) {
    const item = items.find((i) => i.id === id);
    return (
      <div className="wrap reading">
        <Link className="textlink" href="/actualites">
          Toutes les actualités
        </Link>
        {item ? (
          <Story item={item} />
        ) : (
          <h1>Cette publication est indisponible.</h1>
        )}
      </div>
    );
  }
  const visible = items.filter(
    (item) =>
      (category === "Tout" || item.category === category) &&
      [item.title, item.summary, item.body, item.location]
        .join(" ")
        .toLocaleLowerCase("fr")
        .includes(search.trim().toLocaleLowerCase("fr")),
  );
  return (
    <>
      <PageHeader
        title="Actualités"
        introduction="Articles, communiqués et événements de la justice à Bamako."
      />
      <div className="wrap newsroom">
        <div className="news-toolbar">
          <div className="news-tabs">
            {["Tout", ...categories].map((value) => (
              <button
                key={value}
                aria-pressed={category === value}
                onClick={() => setCategory(value)}
              >
                {value === "Tout" ? "Tout" : value + "s"}
              </button>
            ))}
          </div>
          <label className="news-search">
            <Search size={18} />
            <input
              aria-label="Rechercher une publication"
              placeholder="Rechercher une publication"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="search"
            />
          </label>
        </div>
        {visible.length ? (
          <NewsList items={visible} />
        ) : (
          <div className="empty">
            <h2>Aucune publication trouvée</h2>
            <button
              className="textlink"
              onClick={() => {
                setSearch("");
                setCategory("Tout");
              }}
            >
              Voir toutes les actualités
            </button>
          </div>
        )}
        <Link href="/actualites/gestion" className="manage-link">
          <SquarePen size={16} />
          Gérer les publications
        </Link>
      </div>
    </>
  );
}
