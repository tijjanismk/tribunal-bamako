import Link from "next/link";
import { getPublishedNews } from "@/lib/news-reader";
import { NewsList } from "./NewsParts";
import { NewsRoom } from "./NewsRoom";

export async function LatestNews() {
  const items = (await getPublishedNews()).slice(0, 3);
  if (!items.length) return null;
  return (
    <section className="wrap latest">
      <div className="news-heading">
        <h2>Actualités</h2>
        <Link href="/actualites">Toutes les actualités</Link>
      </div>
      <NewsList items={items} />
    </section>
  );
}

export async function NewsPage() {
  return <NewsRoom items={await getPublishedNews()} />;
}
