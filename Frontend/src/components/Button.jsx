import { Link } from 'react-router-dom';

export default function Button({ children, to, variant = 'primary', className = '', ...props }) {
  const styles = variant === 'secondary'
    ? 'border border-slate-200 bg-white/70 text-slate-800 hover:bg-white'
    : 'bg-emerald-500 text-white shadow-lg shadow-emerald-200 hover:bg-emerald-600';
  const classes = `inline-flex items-center justify-center gap-3 rounded-2xl px-7 py-4 font-bold transition hover:-translate-y-0.5 ${styles} ${className}`;

  return to
    ? <Link className={classes} to={to}>{children}</Link>
    : <button className={classes} {...props}>{children}</button>;
}
