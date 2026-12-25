import SiteIcon from '../Icon';

const PATHS = {
  today: <><path d="M4 11.5 12 5l8 6.5" /><path d="M6.5 10v9.5h11V10" /></>,
  settings: <><path d="M4 8h9M18 8h2M4 16h2M11 16h9" /><circle cx="15.5" cy="8" r="2.4" /><circle cx="8.5" cy="16" r="2.4" /></>,
  pages: <><path d="M6.5 4h8l3.5 3.5V20h-11.5z" /><path d="M9.5 11h6M9.5 14.5h6" /></>,
  people: <><circle cx="9.5" cy="8.5" r="3.2" /><path d="M3.5 19c.4-3.6 2.7-5.4 6-5.4s5.6 1.8 6 5.4M15.5 5.7a3.2 3.2 0 0 1 0 5.6M17.5 14c1.8.700 2.8 2.3 3 5" /></>,
  out: <><path d="M13.5 5h-8v14h8" /><path d="M10 12h10M16.5 8.5 20 12l-3.5 3.5" /></>,
  back: <path d="M14.5 6 8.5 12l6 6" />,
  go: <path d="m9.5 6 6 6-6 6" />,
  up: <path d="m6 14.5 6-6 6 6" />,
  down: <path d="m6 9.5 6 6 6-6" />,
  copy: <><rect x="8.5" y="8.5" width="11" height="11" rx="2.5" /><path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" /></>,
  tick: <path d="m5.5 12.5 4.5 4.5 9-10" />,
  sort: <path d="M8 5v14M4.5 8.5 8 5l3.5 3.5M16 19V5M12.5 15.5 16 19l3.5-3.5" />,
  eye: <><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.7" /></>,
};
export default function Icon({ name }) {
  return PATHS[name] ? <svg className="i" viewBox="0 0 24 24" aria-hidden="true">{PATHS[name]}</svg> : <SiteIcon name={name} />;
}
