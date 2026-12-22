import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard.jsx';

export default function ResultsPage() {
  return (
    <section className="relative z-10 mx-auto max-w-2xl px-8 py-16">
      <GlassCard>
        <p className="text-sm font-bold uppercase text-emerald-600">Scenario complete</p>
        <h1 className="mt-2 text-3xl font-black">Good work practicing</h1>
        <p className="mt-3 text-slate-500">Your demo session is complete. Continue with another clinical scenario.</p>
        <Link className="mt-6 inline-block rounded-lg bg-emerald-700 px-5 py-3 font-bold text-white" to="/scenarios">Choose another scenario</Link>
      </GlassCard>
    </section>
  );
}
