/* Solid icons for the admin cards (the navigation menu uses lucide outlines). 24px grid. */
const PATHS = {
  users: (
    <>
      <circle cx="12" cy="7.5" r="3.5" />
      <circle cx="4.8" cy="8.8" r="2.4" />
      <circle cx="19.2" cy="8.8" r="2.4" />
      <path d="M6.5 20v-3a5.5 5.5 0 0 1 11 0v3zM.8 18v-2.4a4 4 0 0 1 5.6-3.7A7.4 7.4 0 0 0 4.8 16.500V18zM23.2 18v-2.4a4 4 0 0 0-5.6-3.7 7.4 7.4 0 0 1 1.6 4.600V18z" />
    </>
  ),
  book: <path d="M1.5 5.5 7 3.500v15l-5.5 2zM8.5 3.5 11.3 5v15.500l-2.8-2zM22.5 5.5 17 3.500v15l5.5 2zM15.5 3.5 12.7 5v15.500l2.8-2z" />,
  shield: <path fillRule="evenodd" d="M12 1.5 21 5v6.500c0 5.3-3.7 9.3-9 11-5.3-1.7-9-5.7-9-11V5zm-1.2 14.7 6.4-6.4-1.7-1.7-4.7 4.7-2.3-2.3-1.7 1.700z" />,
  bars: <path d="M2 13h4.500v9H2zM9.75 8h4.500v14h-4.500zM17.5 2H22v20h-4.500z" />,
  bolt: <path d="M14.5 1 3.5 13.500H11L9.5 23l11-12.500H13z" />,
  file: <path fillRule="evenodd" d="M4 2h10l6 6v14H4zm9 1.800V9h5.200zM7.5 12v1.800h9V12zm0 4v1.800h6V16z" />,
  system: <path d="M8.5 2h7v6H13v3h7.500v4H23v6h-7v-6h2.500v-2h-13v2H8v6H1v-6h2.500v-4H11V8H8.500z" />,
  userAdd: <path d="M10 3.500a4 4 0 1 1 0 8 4 4 0 0 1 0-8M2.5 20.500v-2a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6v2zM18 4h2v2.500h2.500v2H20V11h-2V8.500h-2.500v-2H18z" />,
  gear: <path fillRule="evenodd" d="M10 1.500h4l.6 3 1.9.8 2.6-1.7 2.8 2.8-1.7 2.6.8 1.9 3 .6v4l-3 .6-.8 1.9 1.7 2.6-2.8 2.8-2.6-1.7-1.9.8-.6 3h-4l-.6-3-1.9-.8-2.6 1.7-2.8-2.8 1.7-2.6-.8-1.9-3-.600v-4l3-.6.8-1.9-1.7-2.6 2.8-2.8 2.6 1.7 1.9-.800zM12 8.500a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7" transform="translate(.6 .4) scale(.95)" />,
  pie: <path d="M10.5 3v10.500H21A9.5 9.5 0 1 1 10.5 3M13 1.500a9.5 9.5 0 0 1 9.5 9.500H13z" />,
};

export default function AdminIcon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
