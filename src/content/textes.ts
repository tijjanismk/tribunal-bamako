import donnees from "./donnees/textes.json";

export type Texte = {
  id: string;
  type: "Loi" | "Ordonnance" | "Décret" | "Acte OHADA" | "Code";
  title: string;
  date: string;
  theme: "Mali" | "OHADA";
  summary: string;
  pdf: string;
  source: string;
  page?: number;
  note?: string;
};

// Textes gérés dans /keystatic (Textes juridiques). Un PDF déposé sur le
// site commence par /textes-juridiques/ ; sinon c’est un lien externe.
export const textes: Texte[] = donnees.textes.map(({ pdf, page, note, ...t }) => ({
  ...t,
  type: t.type as Texte["type"],
  theme: t.theme as Texte["theme"],
  pdf: pdf.value,
  page: page ?? undefined,
  note: note || undefined,
}));
