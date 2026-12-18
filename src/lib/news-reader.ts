import { cache } from "react";
import { createReader } from "@keystatic/core/reader";
import type { Publication } from "@/content/news";
import keystaticConfig from "../../keystatic.config";

// Lecture côté serveur, au build (pages statiques) ou à chaque requête en
// développement : une publication enregistrée dans /keystatic apparaît au
// rechargement de la page.
const reader = createReader(process.cwd(), keystaticConfig);

export const getPublishedNews = cache(async (): Promise<Publication[]> => {
  const entries = await reader.collections.actualites.all();
  return entries
    .filter(({ entry }) => entry.published)
    .map(({ slug, entry }): Publication => {
      const event =
        entry.category.discriminant === "Événement"
          ? entry.category.value
          : null;
      return {
        id: slug,
        title: entry.title,
        category: entry.category.discriminant,
        summary: entry.summary,
        body: entry.body,
        date: entry.date,
        start: event?.start,
        // Keystatic ne compare pas deux champs : une fin antérieure au début
        // est ignorée plutôt qu'affichée à l'envers.
        end: event?.end && event.end >= event.start ? event.end : undefined,
        location: event?.location,
        source: entry.source ?? undefined,
        image: entry.image ?? undefined,
        alt: entry.alt,
      };
    })
    .sort(
      (a, b) =>
        b.date.localeCompare(a.date) || Number(!!b.image) - Number(!!a.image),
    );
});
