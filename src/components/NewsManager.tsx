"use client";
import { useState, type ChangeEvent } from "react";
import Link from "next/link";
import { Eye, Plus, PenLine, Save, ImagePlus } from "lucide-react";
import { type Publication, categories } from "@/content/news";
import { newsDate, saveNews, useNews } from "@/lib/news";
import { Story } from "./News";

function newPublication(): Publication {
  return {
    id: crypto.randomUUID(),
    title: "",
    category: "Article",
    body: "",
    summary: "",
    published: false,
    date: new Date().toISOString().slice(0, 10),
  };
}
function checkItem(item: Publication) {
  if (!item.title.trim()) return "Donnez un titre à votre publication.";
  if (!item.date) return "Indiquez une date de publication.";
  if (item.source) {
    try {
      const url = new URL(item.source);
      if (!["http:", "https:"].includes(url.protocol))
        return "Utilisez une adresse web commençant par https://.";
    } catch {
      return "Vérifiez le lien de la source.";
    }
  }
  if (item.published) {
    if (!item.body.trim() || !item.summary.trim())
      return "Ajoutez un résumé et le contenu avant de publier.";
    if (
      item.category === "Événement" &&
      (!item.start || !item.location?.trim())
    )
      return "Indiquez la date et le lieu de l’événement.";
    if (item.image && !item.alt?.trim())
      return "Décrivez l’image pour les lecteurs d’écran.";
  }
  if (
    item.category === "Événement" &&
    item.start &&
    item.end &&
    item.start > item.end
  )
    return "La fin de l’événement doit suivre sa date de début.";
  return "";
}

export function NewsManager() {
  const list = useNews();
  const [editing, setEditing] = useState<Publication | null>(null);
  const [original, setOriginal] = useState<Publication | null>(null);
  const [preview, setPreview] = useState(false);
  const [status, setStatus] = useState("Toutes");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  function edit(item: Publication | null) {
    setOriginal(item);
    setEditing(item || newPublication());
    setPreview(false);
    setMessage("");
    window.scrollTo(0, 0);
  }
  function exitEditor() {
    setEditing(null);
    setPreview(false);
    setMessage("");
    window.scrollTo(0, 0);
  }
  function change(patch: Partial<Publication>) {
    setEditing((current) => (current ? { ...current, ...patch } : null));
    setMessage("");
  }
  function store(previous: Publication | null, next: Publication | null) {
    try {
      if (!saveNews(previous, next)) {
        setMessage(
          "Cette publication a été modifiée ailleurs. Rouvrez-la pour continuer.",
        );
        return;
      }
      exitEditor();
      setStatus("Toutes");
      setMessage(
        !next
          ? "Publication supprimée."
          : next.published
            ? "Publication visible dans les actualités de ce navigateur."
            : "Brouillon enregistré dans ce navigateur.",
      );
    } catch {
      setMessage(
        "Enregistrement impossible. Vérifiez le stockage du navigateur ou choisissez une image plus légère.",
      );
    }
  }
  function save(published: boolean) {
    if (!editing) return;
    const next = {
      ...editing,
      published,
      title: editing.title.trim(),
      source: editing.source?.trim(),
    };
    const error = checkItem(next);
    if (error) {
      setMessage(error);
      return;
    }
    store(original, next);
  }
  async function upload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 1024 * 1024
    ) {
      setMessage("Choisissez une image JPG, PNG ou WebP de 1 Mo maximum.");
      return;
    }
    setLoading(true);
    try {
      const bitmap = await createImageBitmap(file);
      bitmap.close();
      const reader = new FileReader();
      reader.onload = () => {
        change({ image: String(reader.result), alt: "" });
        setLoading(false);
      };
      reader.onerror = () => {
        setMessage("Impossible de lire cette image.");
        setLoading(false);
      };
      reader.readAsDataURL(file);
    } catch {
      setLoading(false);
      setMessage("Ce fichier image est illisible.");
    }
  }
  const filtered = list.filter(
    (item) => status === "Toutes" || item.published === (status === "Publiées"),
  );
  return (
    <div className="wrap manager">
      <Link className="textlink" href="/actualites">
        Voir les actualités
      </Link>
      <div className="news-heading">
        <h1>
          {editing
            ? preview
              ? "Prévisualisation"
              : original
                ? "Modifier la publication"
                : "Nouvelle publication"
            : "Gestion des publications"}
        </h1>
        {!editing && (
          <button className="button blue" onClick={() => edit(null)}>
            <Plus />
            Nouvelle publication
          </button>
        )}
      </div>
      <p className="local-note">
        Aperçu local · Les brouillons et les publications sont enregistrés
        uniquement dans ce navigateur.
      </p>
      {!editing ? (
        <>
          <div className="news-tabs">
            {["Toutes", "Publiées", "Brouillons"].map((name) => (
              <button
                key={name}
                aria-pressed={status === name}
                onClick={() => setStatus(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="publication-rows">
            {filtered.map((item) => (
              <div className="publication-row" key={item.id}>
                <div>
                  <small>
                    {item.category} · {newsDate(item.date)}
                  </small>
                  <h2>{item.title}</h2>
                </div>
                <span className={item.published ? "published" : "draft"}>
                  {item.published ? "Publiée" : "Brouillon"}
                </span>
                <button className="edit-link" onClick={() => edit(item)}>
                  <PenLine size={16} />
                  Modifier
                </button>
              </div>
            ))}
            {!filtered.length && (
              <p className="empty">Aucune publication dans cette liste.</p>
            )}
          </div>
        </>
      ) : (
        <>
          {preview ? (
            <Story item={editing} />
          ) : (
            <div className="news-editor">
              <div className="writing">
                <label>
                  Titre
                  <input
                    maxLength={180}
                    value={editing.title}
                    onChange={(e) => change({ title: e.target.value })}
                  />
                </label>
                <label>
                  Résumé
                  <textarea
                    rows={3}
                    maxLength={400}
                    value={editing.summary}
                    onChange={(e) => change({ summary: e.target.value })}
                  />
                </label>
                <label>
                  Contenu
                  <textarea
                    rows={12}
                    value={editing.body}
                    onChange={(e) => change({ body: e.target.value })}
                  />
                </label>
                <label>
                  Source (facultatif)
                  <input
                    type="url"
                    placeholder="https://"
                    value={editing.source || ""}
                    onChange={(e) => change({ source: e.target.value })}
                  />
                </label>
              </div>
              <div className="publishing">
                <label>
                  Type de publication
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      change({
                        category: e.target.value as Publication["category"],
                      })
                    }
                  >
                    {categories.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Date de publication
                  <input
                    type="date"
                    value={editing.date}
                    onChange={(e) => change({ date: e.target.value })}
                  />
                </label>
                {editing.category === "Événement" && (
                  <>
                    <label>
                      Début de l’événement
                      <input
                        type="date"
                        value={editing.start || ""}
                        onChange={(e) => change({ start: e.target.value })}
                      />
                    </label>
                    <label>
                      Fin (facultatif)
                      <input
                        type="date"
                        value={editing.end || ""}
                        min={editing.start}
                        onChange={(e) => change({ end: e.target.value })}
                      />
                    </label>
                    <label>
                      Lieu
                      <input
                        value={editing.location || ""}
                        onChange={(e) => change({ location: e.target.value })}
                      />
                    </label>
                  </>
                )}
                <label>
                  <span className="edit-link">
                    <ImagePlus size={18} />
                    Image de couverture
                  </span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    disabled={loading}
                    onChange={upload}
                  />
                  <small>JPG, PNG ou WebP · 1 Mo maximum</small>
                </label>
                {editing.image && (
                  <>
                    <label>
                      Description de l’image
                      <input
                        value={editing.alt || ""}
                        onChange={(e) => change({ alt: e.target.value })}
                      />
                    </label>
                    <button
                      className="textlink"
                      onClick={() =>
                        change({ image: undefined, alt: undefined })
                      }
                    >
                      Retirer l’image
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
          <div className="editor-actions">
            <button
              disabled={loading}
              onClick={() => {
                if (
                  JSON.stringify(editing) === JSON.stringify(original) ||
                  window.confirm(
                    "Quitter la rédaction et abandonner les modifications ?",
                  )
                )
                  exitEditor();
              }}
            >
              Annuler
            </button>
            <button
              className="button outline-button"
              disabled={loading}
              onClick={() => {
                if (!preview) {
                  const error = checkItem({ ...editing, published: false });
                  if (error) {
                    setMessage(error);
                    return;
                  }
                }
                setMessage("");
                setPreview(!preview);
                window.scrollTo(0, 0);
              }}
            >
              <Eye />
              {preview ? "Revenir à la rédaction" : "Prévisualiser"}
            </button>
            <button
              className="button outline-button"
              disabled={loading}
              onClick={() => save(false)}
            >
              <Save />
              {original?.published
                ? "Repasser en brouillon"
                : "Enregistrer le brouillon"}
            </button>
            <button
              className="button blue"
              disabled={loading}
              onClick={() => save(true)}
            >
              {original?.published ? "Mettre à jour" : "Publier"}
            </button>
          </div>
          {original && (
            <button
              className="remove-post"
              disabled={loading}
              onClick={() => {
                if (
                  window.confirm(
                    "Supprimer définitivement cette publication de ce navigateur ?",
                  )
                )
                  store(original, null);
              }}
            >
              Supprimer la publication
            </button>
          )}
        </>
      )}
      <p role="status" className="manager-status">
        {message}
      </p>
    </div>
  );
}
