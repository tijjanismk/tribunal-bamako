// Éléments d'affichage partagés par les composants serveur (accueil) et
// client (page Actualités) : pas de directive "use client" ici.
import Link from "next/link";
import Image from "next/image";
import { CalendarDays, MapPin } from "lucide-react";
import type { Publication } from "@/content/news";
import { eventDate, newsDate } from "@/lib/news";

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

export function NewsList({ items }: { items: Publication[] }) {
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
