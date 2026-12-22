import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard.jsx';

export default function LoginPage() {
  return (
    <section className="relative z-10 mx-auto max-w-xl px-8 py-16">
      <GlassCard>
        <p className="text-sm font-bold uppercase text-emerald-600">Welcome back</p>
        <h1 className="mt-2 text-3xl font-black">Student login</h1>
        <p className="mt-3 text-slate-500">Sign-in will be connected when authentication is configured.</p>
        <Link className="mt-6 inline-block font-bold text-emerald-700" to="/dashboard">Continue to demo dashboard →</Link>
      </GlassCard>
    </section>
  );
}
