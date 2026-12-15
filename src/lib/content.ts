import { pages } from "@/content/pages";
import { audiences } from "@/content/audiences";
import { tarifs } from "@/content/tarifs";
// Pour connecter WordPress, interroger /wp-json/wp/v2/ ici et convertir les réponses dans les types locaux.
export function getPage(slug: keyof typeof pages) {
  return pages[slug];
}
export function getTarifs() {
  return tarifs;
}
export function getAudiences() {
  return audiences;
}
