import { ArrowRight, Clock, FilePenLine, ShieldCheck } from 'lucide-react';
import { findStatus } from '../../data/validator.js';

const CARDS = [
  { id: 'revision', Icon: FilePenLine },
  { id: 'pending', Icon: Clock },
  { id: 'validated', Icon: ShieldCheck },
];

/* One card per review status with the number of scenarios in it.
   "View all" calls `onViewAll` with the status, to list those scenarios. */
export default function ReviewStats({ scenarios, onViewAll }) {
  return (
    <section className="vd-stats" aria-label="Review totals">
      {CARDS.map(({ id, Icon }) => {
        const { label } = findStatus(id);
        const count = scenarios.filter((scenario) => scenario.status === id).length;
        return (
          <article key={id} className={`vd-card vd-stat is-${id}`}>
            <span className="vd-stat-icon"><Icon size={32} aria-hidden="true" /></span>
            <div>
              <strong>{String(count).padStart(2, '0')}</strong>
              <h2>{label}</h2>
            </div>
            <button type="button" className="vd-stat-link" aria-label={`View all: ${label}`} onClick={() => onViewAll(id)}>
              View all<ArrowRight size={16} aria-hidden="true" />
            </button>
          </article>
        );
      })}
    </section>
  );
}
