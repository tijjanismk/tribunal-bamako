"use client";
import { useSyncExternalStore } from "react";
import { initialNews, type Publication } from "@/content/news";

const key = "tcb.publications.v1";
const changed = "tcb:publications";
function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener(changed, refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener(changed, refresh);
  };
}
function snapshot() {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function parse(raw: string | null): Publication[] {
  if (raw === null) return initialNews;
  const data = JSON.parse(raw);
  if (!Array.isArray(data)) throw new Error("Données illisibles");
  return data;
}
export function useNews() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  try {
    return parse(raw);
  } catch {
    return initialNews;
  }
}
export function saveNews(
  original: Publication | null,
  next: Publication | null,
) {
  const list = parse(localStorage.getItem(key));
  if (original) {
    const current = list.find((item) => item.id === original.id);
    if (JSON.stringify(current) !== JSON.stringify(original)) return false;
  }
  const updated = list.filter((item) => item.id !== original?.id);
  if (next) updated.unshift(next);
  localStorage.setItem(key, JSON.stringify(updated));
  window.dispatchEvent(new Event(changed));
  return true;
}
const formatter = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeZone: "Africa/Bamako",
});
export function newsDate(value: string) {
  return formatter.format(new Date(value + "T12:00:00Z"));
}
export function eventDate(item: Publication) {
  if (!item.start) return "";
  if (!item.end || item.start === item.end) return newsDate(item.start);
  const from =
    item.start.slice(0, 7) === item.end.slice(0, 7)
      ? Number(item.start.slice(-2))
      : newsDate(item.start);
  return "Du " + from + " au " + newsDate(item.end);
}
