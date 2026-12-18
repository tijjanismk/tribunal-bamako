import donnees from "./donnees/audiences.json";

export type Audience = {
  date: string;
  heure: string;
  chambre: string;
  salle: string;
  nature: string;
  observations?: string;
};
// Audiences publiées : gérées dans /keystatic (Calendrier des audiences).
const publiees: { audiences: Audience[] } = donnees;
export const audiences: Audience[] = publiees.audiences.map((a) => ({
  ...a,
  observations: a.observations || undefined,
}));
// EXEMPLE — à remplacer. Ces six entrées sont réservées à la démonstration.
export const exemples: Audience[] = [
  {
    date: "2027-01-05",
    heure: "09:00",
    chambre: "Première chambre",
    salle: "Salle A",
    nature: "Contentieux commercial",
  },
  {
    date: "2027-01-05",
    heure: "10:30",
    chambre: "Deuxième chambre",
    salle: "Salle B",
    nature: "Conciliation",
  },
  {
    date: "2027-01-07",
    heure: "09:00",
    chambre: "Première chambre",
    salle: "Salle A",
    nature: "Référé",
  },
  {
    date: "2027-01-12",
    heure: "09:00",
    chambre: "Deuxième chambre",
    salle: "Salle B",
    nature: "Procédure collective",
  },
  {
    date: "2027-01-14",
    heure: "09:30",
    chambre: "Première chambre",
    salle: "Salle A",
    nature: "Contentieux commercial",
  },
  {
    date: "2027-01-19",
    heure: "10:00",
    chambre: "Deuxième chambre",
    salle: "Salle B",
    nature: "Conciliation",
  },
];
export const calendar = {
  filter: "Chambre",
  all: "Toutes les chambres",
  past: "Inclure les audiences passées",
  demo: "Afficher le calendrier de démonstration",
  warning: "Démonstration · Audiences fictives",
  // Note affichée tant que le tableau audiences ci-dessus est vide.
  noteTitle: "Calendrier en cours de mise en ligne",
  note: "Le tribunal tient ses audiences, mais leur calendrier n’est pas encore publié sur ce site. Pour connaître la date et l’heure d’une audience, renseignez-vous auprès du greffe.",
  one: "audience",
  many: "audiences",
  empty: "Aucune audience programmée",
  explain: "Le greffe n’a publié aucune audience pour cette sélection.",
};
