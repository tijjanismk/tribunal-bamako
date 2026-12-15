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

const base = "/textes-juridiques/";
export const textes: Texte[] = [
  {
    id: "organisation", type: "Loi", title: "Organisation judiciaire au Mali",
    date: "13 décembre 2024", theme: "Mali",
    summary: "La loi n°2024-030 décrit notamment les compétences, la composition et les chambres du Tribunal de commerce. Les articles 37 à 41 portent sur cette juridiction.",
    pdf: base + "organisation-judiciaire-2024.pdf", page: 15,
    source: "https://sgg-mali.ml/JO/2024/mali-jo-2024-29.pdf#page=15",
    note: "Lire avec l’ordonnance n°2026-028 et sa loi de ratification.",
  },
  {
    id: "ordonnance", type: "Ordonnance", title: "Modification de l’organisation judiciaire",
    date: "16 septembre 2026", theme: "Mali",
    summary: "L’ordonnance n°2026-028/PT-RM modifie les articles 1 et 11 de la loi de 2024. Elle actualise la liste des juridictions et la composition des cours d’appel.",
    pdf: base + "ordonnance-2026-028.pdf", page: 8,
    source: "https://sgg-mali.ml/JO/2026/mali-jo-2026-24.pdf#page=8",
  },
  {
    id: "ratification", type: "Loi", title: "Ratification de l’ordonnance sur l’organisation judiciaire",
    date: "5 novembre 2026", theme: "Mali",
    summary: "La loi n°2026-038 ratifie l’ordonnance n°2026-028 du 16 septembre 2026.",
    pdf: base + "ratification-2026-038.pdf", page: 2,
    source: "https://sgg-mali.ml/JO/2026/mali-jo-2026-27-2.pdf#page=2",
  },
  {
    id: "creation", type: "Loi", title: "Création de juridictions",
    date: "15 juillet 2011", theme: "Mali",
    summary: "La loi n°2011-038 porte création de juridictions au Mali. Le Journal officiel permet de consulter le texte publié en 2011.",
    pdf: base + "creation-juridictions-2011.pdf", page: 14,
    source: "https://sgg-mali.ml/JO/2011/mali-jo-2011-35.pdf#page=14",
    note: "Publication d’origine. Vérifier les modifications ultérieures avant usage.",
  },
  {
    id: "ressort", type: "Décret", title: "Ressort des juridictions",
    date: "13 septembre 2011", theme: "Mali",
    summary: "Le décret n°2011-580/P-RM fixe le ressort des juridictions et les rattachements des parquets visés par le texte.",
    pdf: base + "ressort-juridictions-2011.pdf", page: 23,
    source: "https://sgg-mali.ml/JO/2011/mali-jo-2011-41.pdf#page=23",
    note: "Publication d’origine. Vérifier les modifications ultérieures avant usage.",
  },
  {
    id: "audcg", type: "Acte OHADA", title: "Droit commercial général",
    date: "15 décembre 2010", theme: "OHADA",
    summary: "L’Acte uniforme traite du statut du commerçant et de l’entreprenant, des actes de commerce et du RCCM.",
    pdf: "https://www.ohada.org/wp-content/uploads/2016/05/4.pdf",
    source: "https://www.ohada.org/droit-commercial-general/",
  },
  {
    id: "aupc", type: "Acte OHADA", title: "Procédures collectives d’apurement du passif",
    date: "10 septembre 2015", theme: "OHADA",
    summary: "L’Acte uniforme encadre notamment la conciliation, le règlement préventif, le redressement judiciaire et la liquidation des biens.",
    pdf: "https://www.ohada.org/wp-content/uploads/2016/05/document.pdf",
    source: "https://www.ohada.org/procedures-collectives-dapurement-du-passif/",
  },
  {
    id: "procedure", type: "Code", title: "Code de procédure civile, commerciale et sociale",
    date: "15 septembre 1999, mise à jour 2009", theme: "Mali",
    summary: "Le Code rassemble les règles de procédure applicables aux matières civiles, commerciales et sociales.",
    pdf: base + "code-procedure-mali.pdf",
    source: "https://sgg-mali.ml/codes/mali-code-1999-procedure-civile-maj-2009.pdf",
    note: "Vérifier les modifications ultérieures auprès du greffe.",
  },
];
