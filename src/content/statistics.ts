type TribunalStatistic = {
  id: "cases" | "decisions" | "register" | "acts";
  label: string;
  value: number | null;
};

// Valeurs fictives pour la maquette. Passer demonstration à false uniquement
// après remplacement par des chiffres validés et ajout de leur période/source.
// null signifie « non renseigné » ; 0 reste une valeur réelle.
export const tribunalStatistics: {
  demonstration: boolean;
  period: string | null;
  source: string | null;
  items: TribunalStatistic[];
} = {
  demonstration: true,
  period: null,
  source: null,
  items: [
    { id: "cases", label: "Affaires enregistrées", value: 1250 },
    { id: "decisions", label: "Décisions rendues", value: 980 },
    { id: "register", label: "Immatriculations au RCCM", value: 2400 },
    { id: "acts", label: "Actes délivrés par le greffe", value: 3600 },
  ],
};
