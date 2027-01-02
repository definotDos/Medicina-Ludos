/* One old monitor: plastic shell, thick bezel, and the glass its children are shown on.
   `aside` sits on the shell, opposite the title. */
export default function CrtScreen({ title, aside, className = '', children }) {
  return (
    <section className={`sim-crt ${className}`.trim()} aria-label={title}>
      <div className="sim-crt-head">
        <h2>{title}</h2>
        {aside}
      </div>
      <div className="sim-bezel">
        <div className="sim-glass">{children}</div>
      </div>
      <div className="sim-crt-foot" aria-hidden="true">
        <i className="sim-led" />
        <i className="sim-vent" />
        <i className="sim-dials" />
      </div>
    </section>
  );
}
