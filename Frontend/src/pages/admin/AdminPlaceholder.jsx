import { useEffect } from 'react';
import { Link } from 'react-router-dom';

/* Stand-in for admin sections that are not built yet. */
export default function AdminPlaceholder({ title }) {
  useEffect(() => {
    document.title = `${title} · Medicina Ludus`;
  }, [title]);

  return (
    <section className="ad-card ad-placeholder">
      <h1>{title}</h1>
      <Link to="/admin">Back to Dashboard</Link>
    </section>
  );
}
