export const categories = ["Article", "Communiqué", "Événement"] as const;
export type Publication = {
  id: string;
  title: string;
  category: (typeof categories)[number];
  summary: string;
  body: string;
  published: boolean;
  date: string;
  start?: string;
  end?: string;
  location?: string;
  source?: string;
  image?: string;
  alt?: string;
};
export const initialNews: Publication[] = [
  {
    id: "semaine-justice-bamako-2026",
    title: "Bamako accueille la 5ᵉ Semaine de la Justice",
    category: "Événement",
    summary:
      "Neuf activités sont au programme pour ouvrir le dialogue entre les citoyens et les professionnels de la justice.",
    body: "La cérémonie d’ouverture a eu lieu le lundi 14 décembre au Centre international de conférences de Bamako. Le ministère de la Justice et des Droits de l’Homme y a présenté les réformes engagées pour faciliter l’accès aux services judiciaires.\n\nParmi les sujets abordés figurent la dématérialisation des procédures et la formation des professionnels de la justice. Créée en 2022, cette semaine permet aussi aux citoyens de mieux comprendre le rôle des juridictions.",
    date: "2026-12-14",
    start: "2026-12-14",
    end: "2026-12-19",
    location: "Bamako, Mali",
    source:
      "https://justice.gouv.ml/actualites/5-edition-de-la-semaine-de-la-justice-le-renouveau-de-la-justice-au-coeur-de-la-refondation-de-letat",
    image: "/images/bamako_city_6516521.jpg",
    alt: "Vue du fleuve Niger à Bamako",
    published: true,
  },
  {
    id: "concours-auditeurs-cour-des-comptes",
    title: "Premier concours d’auditeurs de justice pour la Cour des comptes",
    category: "Article",
    summary:
      "Le ministère de la Justice a annoncé le lancement du premier concours de recrutement pour cette juridiction.",
    body: "Le ministre de la Justice, Mamoudou Kassogué, a lancé le concours le dimanche 13 décembre 2026. Cette première session concerne le recrutement des auditeurs de justice destinés à la Cour des comptes.\n\nLe ministère a rendu compte de cette ouverture dans ses actualités du 14 décembre.",
    date: "2026-12-14",
    source: "https://justice.gouv.ml/",
    published: true,
  },
  {
    id: "livre-bilan-justice",
    title:
      "Le ministère de la Justice présente le bilan de cinq années de réformes",
    category: "Article",
    summary:
      "Un ouvrage présenté à Bamako retrace les transformations du secteur de la justice au Mali.",
    body: "Le 2 décembre 2026, le ministère de la Justice et des Droits de l’Homme a présenté un ouvrage de 314 pages consacré à ses activités des cinq dernières années.\n\nLa présentation de cet ouvrage figure dans les actualités du ministère publiées le 9 décembre.",
    date: "2026-12-09",
    source: "https://justice.gouv.ml/",
    published: true,
  },
];
