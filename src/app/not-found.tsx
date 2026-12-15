import Link from "next/link";
import { labels } from "@/content/site";
export default function Missing() {
  return (
    <div className="wrap missing">
      <small>404</small>
      <h1>{labels.notFound}</h1>
      <p>{labels.missing}</p>
      <Link className="button blue" href="/">
        {labels.back}
      </Link>
    </div>
  );
}
