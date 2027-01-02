import { useState } from 'react';
import { Search } from 'lucide-react';
import ReviewRow from './ReviewRow.jsx';

/*
 * Card with a searchable scenario table, used by ReviewQueue.jsx and ReviewHistory.jsx.
 *   children: optional filters between the title and the table
 *   summary:  footer text, called with the number of rows showing
 *   nextId:   scenario to highlight as the next one to review
 *   fromHistory: rows are past decisions, opened to look at
 */
export default function ScenarioPanel({
  id, title, detail, scenarios, statusHeading, emptyText, summary, nextId, fromHistory = false, children,
}) {
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const visible = scenarios.filter((scenario) => (
    `${scenario.id} ${scenario.title} ${scenario.domain}`.toLowerCase().includes(term)
  ));

  return (
    <section className="vd-card vd-queue" aria-labelledby={id}>
      <header className={`vd-queue-header${children ? '' : ' is-plain'}`}>
        <div>
          <h2 id={id}>{title}</h2>
          <p>{detail}</p>
        </div>
        <label className="vd-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search scenarios"
            placeholder="Search scenarios"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </header>

      {children}

      <table className="vd-table">
        <thead>
          <tr>
            <th scope="col">Scenario</th>
            <th scope="col">Domain</th>
            <th scope="col">{statusHeading}</th>
            <th scope="col">Game visibility</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((scenario) => (
            <ReviewRow key={scenario.id} scenario={scenario} isNext={scenario.id === nextId} fromHistory={fromHistory} />
          ))}
          {!visible.length && (
            <tr className="vd-empty"><td colSpan={5}>{term ? 'No scenarios match your search.' : emptyText}</td></tr>
          )}
        </tbody>
      </table>

      <footer className="vd-queue-footer">
        <p role="status">{summary(visible.length)}</p>
        <p>Visibility reflects the latest review decision.</p>
      </footer>
    </section>
  );
}
