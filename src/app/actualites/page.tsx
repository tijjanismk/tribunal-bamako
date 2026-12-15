import { Suspense } from "react";
import { NewsPage } from "@/components/News";
export const metadata = {
  title: "Actualités",
  description: "Articles, communiqués et événements de la justice à Bamako.",
};
export default function Actualites() {
  return (
    <Suspense
      fallback={<div className="wrap detail">Chargement des actualités…</div>}
    >
      <NewsPage />
    </Suspense>
  );
}
