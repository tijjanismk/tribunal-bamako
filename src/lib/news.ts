import type { Publication } from "@/content/news";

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
