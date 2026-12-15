"use client";
import { useState, type FormEvent } from "react";
import { contact as t } from "@/content/contact";
import { site, labels } from "@/content/site";
import { contactSchema } from "@/lib/contact";
export function ContactForm() {
  const [busy, setBusy] = useState(false),
    [status, setStatus] = useState(""),
    [ok, setOk] = useState(false);
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
  const localDraft = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1" && !endpoint;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const parsed = contactSchema.safeParse(
      Object.fromEntries(new FormData(form)),
    );
    if (!parsed.success) {
      setOk(false);
      setStatus(t.invalid);
      return;
    }
    const d = parsed.data;
    if (localDraft) {
      window.location.href =
        "mailto:" +
        site.email +
        "?subject=" +
        encodeURIComponent(d.subject) +
        "&body=" +
        encodeURIComponent(
          d.first + " " + d.last + "\n" + d.email + "\n\n" + d.message,
        );
      setOk(true);
      setStatus(t.opened);
      return;
    }
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch(endpoint || "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(d),
      });
      const result = await res.json();
      setOk(res.ok);
      setStatus(result.message || t.error);
      if (res.ok) form.reset();
    } catch {
      setOk(false);
      setStatus(t.error);
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="contact-form" onSubmit={submit}>
      <h2>{labels.contactForm}</h2>
      <p className="form-required">{labels.required}</p>
      {localDraft && <p>{t.hint}</p>}
      <div className="form-pair">
        {(["first", "last"] as const).map((k) => (
          <label key={k}>
            {t[k]} *
            <input
              name={k}
              autoComplete={k === "first" ? "given-name" : "family-name"}
              required
              maxLength={100}
            />
          </label>
        ))}
      </div>
      <label>
        {t.email} *
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        {t.subject}
        <select name="subject">
          {t.subjects.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
      <label>
        {t.message} *
        <textarea name="message" required rows={5} maxLength={5000} />
      </label>
      <input
        type="text"
        name="website"
        aria-hidden
        tabIndex={-1}
        autoComplete="off"
        className="trap"
      />
      <button className="button blue" disabled={busy}>
        {busy ? t.sending : localDraft ? t.draft : t.send}
      </button>
      <div role="status" className={"form-status " + (ok ? "ok" : "error")}>
        {status}
      </div>
    </form>
  );
}
