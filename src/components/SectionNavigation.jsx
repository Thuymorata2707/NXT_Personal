import { sectionNavigation } from "../data/portfolio.js";

function NavigationIcon({ name, active }) {
  const icons = {
    person: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></>,
    document: <><path d="M4 5.5h16v13H4z" /><path d="M8 9h8M8 13h5" /></>,
    briefcase: <><rect x="3.5" y="7" width="17" height="13" rx="2" /><path d="M8 7V5a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 5v2M3.5 12h17M10 12v2h4v-2" /></>,
    building: <><path d="M4 20h16M6 20V5l6-2 6 2v15M9 8h.01M15 8h.01M9 12h.01M15 12h.01M10 20v-4h4v4" /></>,
    scan: <><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10M12 7v10" /></>,
    chart: <><path d="M4 19V5M4 19h16M8 15l3-4 3 2 5-7" /><path d="M16 6h3v3" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5zM4 16a2.5 2.5 0 0 1 2.5-2.5H20M8 7h8M8 10h6" /></>,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z" /></>,
    home: <><path d="m3 10 9-7 9 7M5 9v11h14V9M9 20v-6h6v6" /></>,
    timeline: <><path d="M5 5v14M5 7h7M5 12h11M5 17h7" /><circle cx="14" cy="7" r="2" /><circle cx="18" cy="12" r="2" /><circle cx="14" cy="17" r="2" /></>,
    code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  };

  return (
    <svg className="size-[21px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.4 : 1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

export default function SectionNavigation({ activeSection }) {
  return (
    <nav
      className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2.5 rounded-full border border-slate-100 bg-white/95 p-2.5 shadow-[0_12px_40px_rgba(15,23,42,.12)] backdrop-blur-xl 2xl:flex"
      aria-label="Điều hướng nhanh theo mục"
    >
      {sectionNavigation.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-label={item.label}
            title={item.label}
            aria-current={isActive ? "location" : undefined}
            className={`grid size-11 place-items-center rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 ${
              isActive
                ? "bg-red-50 font-bold text-red-800 ring-1 ring-inset ring-red-100"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <NavigationIcon name={item.icon} active={isActive} />
          </a>
        );
      })}
    </nav>
  );
}
