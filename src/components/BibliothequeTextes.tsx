"use client";
import { useState } from "react";
import { BookOpen, Download, ExternalLink, FileText, Search } from "lucide-react";
import { textes } from "@/content/textes";

const categories = ["Tous", "Mali", "OHADA"] as const;
export function BibliothequeTextes() {
  const [category, setCategory] = useState<typeof categories[number]>("Tous");
  const [query, setQuery] = useState("");
  const [type, setType] = useState("Tous");
  const [preview, setPreview] = useState<string | null>(null);
  const normalized = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const rows = textes.filter(t => (category === "Tous" || t.theme === category) &&
    (type === "Tous" || t.type === type) &&
    normalized([t.title, t.type, t.date, t.summary].join(" ")).includes(normalized(query.trim())));
  return <div className="legal-library">
    <div className="legal-filters">
      <div className="legal-tabs" role="group" aria-label="Origine des textes">
        {categories.map(c => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
      </div>
      <label className="legal-search"><Search size={18} aria-hidden />
        <span className="sr-only">Rechercher un texte</span>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher un texte" />
      </label>
      <label className="legal-type">Type de texte
        <select value={type} onChange={e => setType(e.target.value)}>
          {["Tous", "Loi", "Ordonnance", "Décret", "Acte OHADA", "Code"].map(t => <option key={t}>{t}</option>)}
        </select>
      </label>
    </div>
    <p className="legal-count" role="status">{rows.length} document{rows.length !== 1 ? "s" : ""}</p>
    <div className="legal-grid">
      {rows.map(t => <article className="legal-card" key={t.id}>
        <div className="legal-meta"><span>{t.type}</span><span>{t.theme}</span></div>
        <h2>{t.title}</h2><p className="legal-date">{t.date}</p><p>{t.summary}</p>
        {t.note && <p className="legal-note">{t.note}</p>}
        {t.page && <p className="legal-date">Journal officiel, page PDF {t.page}</p>}
        <div className="legal-actions">
          {t.pdf.startsWith("/")
            ? <button type="button" aria-expanded={preview === t.id} aria-controls={"preview-" + t.id}
                onClick={() => setPreview(preview === t.id ? null : t.id)}><BookOpen size={17} /> {preview === t.id ? "Fermer la lecture" : "Lire le PDF"}</button>
            : <a href={t.pdf} target="_blank" rel="noopener noreferrer"><BookOpen size={17} /> Lire le PDF</a>}
          {t.pdf.startsWith("/")
            ? <a href={t.pdf} download={t.id + ".pdf"}><Download size={17} /> Télécharger</a>
            : <a href={t.pdf} target="_blank" rel="noopener noreferrer"><Download size={17} /> PDF officiel</a>}
          <a href={t.source} target="_blank" rel="noopener noreferrer" aria-label={"Source officielle : " + t.title}><ExternalLink size={16} /> Source</a>
        </div>
        {preview === t.id && <div id={"preview-" + t.id} className="legal-preview">
          <iframe title={"Lecture de " + t.title} src={t.pdf + (t.page ? "#page=" + t.page : "")} />
          <a href={t.pdf + (t.page ? "#page=" + t.page : "")} target="_blank" rel="noopener noreferrer">Ouvrir dans un nouvel onglet <ExternalLink size={15} /></a>
        </div>}
      </article>)}
    </div>
    {!rows.length && <div className="empty"><FileText size={26} /><p>Aucun texte ne correspond à votre recherche.</p>
      <button className="textlink" onClick={() => { setQuery(""); setType("Tous"); setCategory("Tous"); }}>Effacer les filtres</button></div>}
  </div>;
}
