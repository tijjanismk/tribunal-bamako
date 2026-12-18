// Les publications sont des fichiers JSON dans src/content/actualites/,
// gérés depuis /keystatic (schéma : keystatic.config.ts) et lus côté
// serveur par src/lib/news-reader.ts.
export const categories = ["Article", "Communiqué", "Événement"] as const;
export type Publication = {
  id: string;
  title: string;
  category: (typeof categories)[number];
  summary: string;
  body: string;
  date: string;
  start?: string;
  end?: string;
  location?: string;
  source?: string;
  image?: string;
  alt?: string;
};
