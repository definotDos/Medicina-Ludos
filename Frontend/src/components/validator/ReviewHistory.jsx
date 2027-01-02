import ScenarioPanel from './ScenarioPanel.jsx';

/* Newest first. Sample decisions have no date, so they stay below in their own order. */
const byNewest = (a, b) => (b.decidedAt ?? '').localeCompare(a.decidedAt ?? '');

/* Scenarios that already have a decision. */
export default function ReviewHistory({ scenarios }) {
  const decided = scenarios.filter((scenario) => scenario.status !== 'pending').sort(byNewest);

  return (
    <ScenarioPanel
      id="vd-history-title"
      title="Review history"
      detail="Past review decisions and current game visibility."
      scenarios={decided}
      statusHeading="Latest decision"
      emptyText="No decisions yet. Reviewed scenarios will show up here."
      summary={(count) => `Showing ${count} past ${count === 1 ? 'decision' : 'decisions'}`}
      searchScope="in past decisions"
      fromHistory
    />
  );
}
