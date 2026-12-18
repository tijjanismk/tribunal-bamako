import { BriefcaseBusiness, Scale, BookOpen, Files, ChartNoAxesCombined } from "lucide-react";
import { tribunalStatistics } from "@/content/statistics";
import { AnimatedStatistic } from "./AnimatedStatistic";

const icons = { cases: BriefcaseBusiness, decisions: Scale, register: BookOpen, acts: Files };

export function TribunalStatistics() {
  const { items, period, source, demonstration } = tribunalStatistics;
  const pending = items.some(item => item.value === null);

  return (
    <section id="chiffres-cles" className="tribunal-statistics" aria-labelledby="statistics-title">
      <div className="wrap">
        <div className="statistics-heading">
          <span className="statistics-eyebrow"><ChartNoAxesCombined size={18} aria-hidden /> Notre activité</span>
          <h2 id="statistics-title">Le Tribunal de commerce <span>en chiffres</span></h2>
          <p>Des repères pour mieux connaître l’activité de la juridiction et du greffe.</p>
          {(demonstration || period) && <span className="statistics-period">{demonstration ? "Chiffres de démonstration" : period}</span>}
        </div>
        <dl className="statistics-grid">
          {items.map(({ id, label, value }) => {
            const Icon = icons[id];
            return (
              <div className="statistics-item" key={id}>
                <dt><span className="statistics-icon"><Icon size={27} strokeWidth={1.6} aria-hidden /></span>{label}</dt>
                <dd>
                  {value === null ? <><span className="statistics-value" aria-hidden>—</span><span className="statistics-pending">À renseigner</span></> : <AnimatedStatistic value={value} />}
                </dd>
              </div>
            );
          })}
        </dl>
        {demonstration ? <p className="statistics-note">Valeurs fictives présentées à titre d’illustration, à remplacer par les statistiques officielles du tribunal.</p> : (pending || source) && <p className="statistics-note">{pending && "Les données chiffrées seront publiées après validation par le tribunal."}{pending && source && " "}{source && `Source : ${source}`}</p>}
      </div>
    </section>
  );
}
