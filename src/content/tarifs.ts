import donnees from "./donnees/tarifs.json";

export type Tarif = { act: string; amount: string; note?: string };
export type TarifGroup = {
  title: string;
  rows: Tarif[];
  link?: { href: string; label: string };
};
// Montants gérés dans /keystatic (Tarifs et frais).
const tarifs: { familles: TarifGroup[]; rccm: Tarif[] } = donnees;
export const rccmRates: Tarif[] = tarifs.rccm;
// Les familles s’affichent dans cet ordre sur l’accueil, deux par ligne.
export const tarifGroups: TarifGroup[] = [
  ...tarifs.familles,
  {
    title: "Immatriculation au RCCM",
    rows: rccmRates,
    link: { href: "/rccm", label: "Voir les pièces à fournir" },
  },
];
