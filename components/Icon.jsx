const PATHS = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  heart: <path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20Z" />,
  parcel: <><path d="M12 3.5 20 7.6v8.8l-8 4.1-8-4.1V7.6l8-4.1Z" /><path d="m4 7.6 8 4.1 8-4.1M12 11.7v8.8" /></>,
  bag: <><path d="M5.5 8.5h13l1 12h-15l1-12Z" /><path d="M8.8 8.5V7a3.2 3.2 0 0 1 6.4 0v1.5" /></>,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  more: <path d="M12 6v12M6 12h12" />,
  less: <path d="M6 12h12" />,
  bottle: <path d="M9 3h6v4H9zM7 10h10a2 2 0 0 1 2 2v9H5v-9a2 2 0 0 1 2-2ZM8.5 14h7" />,
  pin: <><path d="M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.4" /></>,
  chat: <><path d="M4 20l1.3-4A8 8 0 1 1 8.3 19L4 20Z" /><path d="M9 9.5c.3 3 2.5 5 5.5 5.5" /></>,
  card: <path d="M3.5 7h17v11h-17zM3.5 11h17M7 15h3" />,
};
export default function Icon({ name, ...rest }) {
  return <svg className="i" viewBox="0 0 24 24" aria-hidden="true" {...rest}>{PATHS[name]}</svg>;
}
