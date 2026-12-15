import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { BibliothequeTextes } from "@/components/BibliothequeTextes";
export const metadata: Metadata = {
  title: "Textes juridiques",
  description: "Consultez les textes maliens et les actes uniformes OHADA utiles au Tribunal de Commerce de Bamako.",
};
export default function TextesJuridiques() {
  return <>
    <PageHeader title="Textes juridiques" introduction="Consultez les textes relatifs à l’organisation du tribunal et au droit des affaires au Mali." />
    <div className="wrap detail">
      <p className="legal-intro">Les documents proviennent du Journal officiel du Mali, de l’administration malienne et de l’OHADA. Les Journaux officiels peuvent contenir plusieurs textes. Les liens de lecture ouvrent la page indiquée.</p>
      <BibliothequeTextes />
    </div>
  </>;
}
