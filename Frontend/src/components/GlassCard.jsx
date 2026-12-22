export default function GlassCard({ children, className = '' }) {
  return <div className={`rounded-[32px] border border-white/80 bg-white/60 p-5 shadow-2xl shadow-slate-300/40 backdrop-blur-2xl ${className}`}>{children}</div>;
}
