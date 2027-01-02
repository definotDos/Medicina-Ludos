import { Clock, ShieldCheck, SquarePen } from 'lucide-react';
import { REVIEW_STATUSES } from '../../data/validator.js';

const ICONS = { pending: Clock, revision: SquarePen, validated: ShieldCheck };

/* One card per review status with the number of scenarios in it. */
export default function ReviewStats({ scenarios }) {
  return (
    <section className="vd-stats" aria-label="Review totals">
      {REVIEW_STATUSES.map(({ id, label, detail }) => {
        const Icon = ICONS[id];
        const count = scenarios.filter((scenario) => scenario.status === id).length;
        return (
          <article key={id} className="vd-card vd-stat">
            <span className={`vd-stat-icon is-${id}`}><Icon size={20} aria-hidden="true" /></span>
            <div>
              <h2>{label}</h2>
              <p>{detail}</p>
            </div>
            <strong>{String(count).padStart(2, '0')}</strong>
          </article>
        );
      })}
    </section>
  );
}
