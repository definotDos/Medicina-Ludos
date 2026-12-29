/* Three lines that turn into an X while `open`. */
export default function HamburgerButton({ open, ...props }) {
  return (
    <button type="button" className={`ad-hamburger${open ? ' is-open' : ''}`} {...props}>
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span aria-hidden="true" />
    </button>
  );
}
