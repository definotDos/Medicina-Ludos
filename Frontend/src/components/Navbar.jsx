import { HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="relative z-10 flex items-center justify-between px-8 py-6 md:px-16">
      <Link to="/" className="flex items-center gap-3 text-slate-800 no-underline">
        <span className="rounded-xl bg-emerald-100 p-3"><HeartPulse className="text-emerald-600" size={25} /></span>
        <span><strong className="block text-lg font-black tracking-tight">MEDICINA LUDUS</strong><span className="text-xs text-slate-500">Virtual Patient Simulation</span></span>
      </Link>
      <Link to="/login" className="rounded-full border border-slate-200 bg-white/70 px-6 py-2.5 text-sm font-semibold text-slate-800 no-underline backdrop-blur-lg hover:bg-white">Student Login</Link>
    </nav>
  );
}
