import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { labels } from "@/content/site";
export function PageHeader({
  title,
  introduction,
}: {
  title: string;
  introduction: string;
}) {
  return (
    <div className="page-head">
      <div className="wrap">
        <div className="crumb">
          <Link href="/">{labels.home}</Link>
          <ChevronRight size={15} />
          <span>{title}</span>
        </div>
        <h1>{title}</h1>
        <p>{introduction}</p>
      </div>
    </div>
  );
}
