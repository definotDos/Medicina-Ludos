import { useRef, useState } from 'react';
import { Search } from 'lucide-react';
import ReviewRow from './ReviewRow.jsx';

/*
 * Card with a searchable scenario table, used by ReviewQueue.jsx and ReviewHistory.jsx.
 *   children:    optional filters between the title and the table
 *   summary:     footer text, called with the number of rows showing
 *   searchScope: what a search looks through, ends the sentence "Results for “…” …"
 *   onSearch:    optional, called when the search text changes
 *   nextId:      scenario to highlight as the next one to review
 *   fromHistory: rows are past decisions, opened to look at
 */
export default function ScenarioPanel({
  id, title, detail, scenarios, statusHeading, emptyText, summary, searchScope, onSearch, nextId, fromHistory = false, children,
}) {
  const [query, setQuery] = useState('');
  const searchRef = useRef(null);
  const search = query.trim();
  const visible = scenarios.filter((scenario) => (
    `${scenario.id} ${scenario.title} ${scenario.domain}`.toLowerCase().includes(search.toLowerCase())
  ));

  function handleSearch(event) {
    setQuery(event.target.value);
    onSearch?.();
  }

  function clearSearch() {
    setQuery('');
    searchRef.current.focus();
  }

  return (
    <section className="vd-card vd-queue" aria-labelledby={id}>
      <header className={`vd-queue-header${children ? '' : ' is-plain'}`}>
        <div>
          <h2 id={id}>{search ? 'Search results' : title}</h2>
          <p>{search ? `Results for “${search}” ${searchScope}.` : detail}</p>
        </div>
        <label className="vd-search">
          <Search size={18} aria-hidden="true" />
          <input
            ref={searchRef}
            type="search"
            aria-label="Search scenarios"
            placeholder="Search scenarios"
            value={query}
            onChange={handleSearch}
          />
        </label>
      </header>

      {children}

      {search && !visible.length ? (
        <div className="vd-no-results">
          <h3>No scenarios found</h3>
          <p>Try a different title, domain, or scenario ID.</p>
          <button type="button" className="vd-button is-primary" onClick={clearSearch}>Clear search</button>
        </div>
      ) : (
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
            {!visible.length && <tr className="vd-empty"><td colSpan={5}>{emptyText}</td></tr>}
          </tbody>
        </table>
      )}

      <footer className="vd-queue-footer">
        <p role="status">{summary(visible.length)}</p>
        <p>Visibility reflects the latest review decision.</p>
      </footer>
    </section>
  );
}
