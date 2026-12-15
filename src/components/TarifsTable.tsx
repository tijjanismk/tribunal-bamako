import { labels } from "@/content/site";
export function TarifsTable({
  rows,
}: {
  rows: { act: string; amount: string }[];
}) {
  return (
    <table className="tarifs">
      <thead>
        <tr>
          <th scope="col">{labels.act}</th>
          <th scope="col">{labels.tariff}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.act}>
            <th scope="row">{r.act}</th>
            <td>{r.amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
