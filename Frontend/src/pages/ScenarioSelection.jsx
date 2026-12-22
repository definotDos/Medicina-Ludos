import { Link } from 'react-router-dom';
import scenarios from '../data/scenarios.js';
import GlassCard from '../components/GlassCard.jsx';

export default function ScenarioSelection() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-8 py-16">
      <p className="text-sm font-bold uppercase text-emerald-600">Practice</p>
      <h1 className="mt-2 text-3xl font-black">Choose a scenario</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {scenarios.map((scenario) => (
          <GlassCard key={scenario.id}>
            <p className="text-xs font-bold uppercase text-emerald-700">{scenario.level}</p>
            <h2 className="mt-2 text-xl font-black">{scenario.title}</h2>
            <p className="mt-2 text-sm text-slate-500">{scenario.description}</p>
            <Link className="mt-5 inline-block font-bold text-emerald-700" to={`/simulation/${scenario.id}`}>Start scenario →</Link>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
