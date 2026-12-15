import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Tarif, TarifGroup } from "@/content/tarifs";
function Rows({ rows }: { rows: Tarif[] }) {
  return (
    <dl>
      {rows.map((row) => (
        <div key={row.act} className="fee-row">
          <dt>{row.act}</dt>
          <dd>
            <span className="fee-amount">{row.amount}</span>
            {row.note && <span className="fee-note">{row.note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
// Bloc seul, dont le bandeau reprend les intitulés de colonnes.
export function TarifsCard({
  rows,
  columns,
}: {
  rows: Tarif[];
  columns: [string, string];
}) {
  return (
    <div className="fee-group">
      <div className="fee-head" aria-hidden>
        <span>{columns[0]}</span>
        <span>{columns[1]}</span>
      </div>
      <Rows rows={rows} />
    </div>
  );
}
export function TarifsGroups({ groups }: { groups: TarifGroup[] }) {
  return (
    <div className="fee-groups">
      {groups.map((group) => (
        <section key={group.title} className="fee-group">
          <h3>{group.title}</h3>
          <Rows rows={group.rows} />
          {group.link && (
            <Link className="card-link fee-link" href={group.link.href}>
              {group.link.label}
              <ChevronRight size={16} aria-hidden />
            </Link>
          )}
        </section>
      ))}
    </div>
  );
}
