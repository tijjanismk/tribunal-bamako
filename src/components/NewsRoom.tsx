"use client";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { categories, type Publication } from "@/content/news";
import { PageHeader } from "./PageHeader";
import { NewsList, Story } from "./NewsParts";

// Page Actualités : filtre, recherche et lecture d'une publication
// (?article=…) dans le navigateur, sur la liste lue par le serveur.
export function NewsRoom({ items }: { items: Publication[] }) {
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
      </div>
    </>
  );
}
