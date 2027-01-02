import { useState } from 'react';
import { QUEUE_FILTERS, findNextPending, findStatus } from '../../data/validator.js';
import ScenarioPanel from './ScenarioPanel.jsx';

/* Every scenario, with filters by review status. */
export default function ReviewQueue({ scenarios, defaultFilter }) {
  const [filter, setFilter] = useState(defaultFilter);
  const inFilter = (id) => scenarios.filter((scenario) => id === 'all' || scenario.status === id);

  return (
    <ScenarioPanel
      id="vd-queue-title"
      title="Scenario review queue"
      detail="Inspect cases and see what students can access."
      scenarios={inFilter(filter)}
      statusHeading="Review status"
      emptyText="No scenarios with this status."
      summary={(count) => `Showing ${count} of ${scenarios.length} scenarios`}
      searchScope={filter === 'all' ? 'across all review statuses' : `in “${findStatus(filter).label}”`}
      onSearch={() => setFilter('all')} // a search looks through every status; filters can narrow it after
      nextId={findNextPending(scenarios)?.id}
    >
      <div className="vd-filters" role="group" aria-label="Filter by review status">
        {QUEUE_FILTERS.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {label} · {inFilter(id).length}
          </button>
        ))}
      </div>
    </ScenarioPanel>
  );
}
