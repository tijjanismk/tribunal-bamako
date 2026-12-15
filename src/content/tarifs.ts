export const rccmRates = [
  { act: "Société", amount: "15 000 FCFA" },
  { act: "Personne physique", amount: "6 000 FCFA" },
  {
    act: "Commerçants import-export et entreprises soumises à agrément",
    amount: "9 000 FCFA",
  },
];
export const tarifs = [
  {
    act: "La grosse",
    amount: "1 000 FCFA (+ 250 FCFA par rôle supplémentaire)",
  },
  ...[
    "L’expédition",
    "L’extrait du plumitif",
    "L’acte d’appel",
    "L’acte d’opposition",
    "L’acte de contredit",
    "Certificat de non-appel",
    "Certificat de non-opposition",
    "Certificat de non-pourvoi",
  ].map((act) => ({ act, amount: "2 000 FCFA" })),
  ...rccmRates.map((row) => ({
    act: "Immatriculation au RCCM — " + row.act,
    amount: row.amount,
  })),
  { act: "Certificat de non-faillite", amount: "5 000 FCFA" },
];
