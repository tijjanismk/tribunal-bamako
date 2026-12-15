export type Tarif = { act: string; amount: string; note?: string };
export type TarifGroup = {
  title: string;
  rows: Tarif[];
  link?: { href: string; label: string };
};
export const rccmRates: Tarif[] = [
  { act: "Société", amount: "15 000 FCFA" },
  { act: "Personne physique", amount: "6 000 FCFA" },
  {
    act: "Commerçants import-export et entreprises soumises à agrément",
    amount: "9 000 FCFA",
  },
];
// Les familles s’affichent dans cet ordre sur l’accueil, deux par ligne.
export const tarifGroups: TarifGroup[] = [
  {
    title: "Décisions et copies",
    rows: [
      {
        act: "La grosse",
        amount: "1 000 FCFA",
        note: "+ 250 FCFA par rôle supplémentaire",
      },
      { act: "L’expédition", amount: "2 000 FCFA" },
      { act: "L’extrait du plumitif", amount: "2 000 FCFA" },
    ],
  },
  {
    title: "Voies de recours",
    rows: [
      { act: "L’acte d’appel", amount: "2 000 FCFA" },
      { act: "L’acte d’opposition", amount: "2 000 FCFA" },
      { act: "L’acte de contredit", amount: "2 000 FCFA" },
    ],
  },
  {
    title: "Certificats",
    rows: [
      { act: "Certificat de non-appel", amount: "2 000 FCFA" },
      { act: "Certificat de non-opposition", amount: "2 000 FCFA" },
      { act: "Certificat de non-pourvoi", amount: "2 000 FCFA" },
      { act: "Certificat de non-faillite", amount: "5 000 FCFA" },
    ],
  },
  {
    title: "Immatriculation au RCCM",
    rows: rccmRates,
    link: { href: "/rccm", label: "Voir les pièces à fournir" },
  },
];
