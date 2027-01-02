/* Page title with a small label above, a sentence below and an optional `action` on the right. */
export default function PageHeader({ label, title, detail, action }) {
  return (
    <header className="vd-review-header">
      <div>
        <p className="vd-eyebrow">{label}</p>
        <h1 className="vd-pixel">{title}</h1>
        <p>{detail}</p>
      </div>
      {action}
    </header>
  );
}
