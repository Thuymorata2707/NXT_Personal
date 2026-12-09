import { useState } from "react";
import { sectionNavigation } from "../data/portfolio.js";

export default function SiteHeader({ activeSection = "home", isProductPage = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a className="flex min-w-0 items-center gap-3" href={isProductPage ? "/#home" : "#home"} aria-label="Về trang chủ báo cáo">
          <img className="h-9 w-auto max-w-[150px] object-contain sm:h-10" src="https://cdn.hstatic.net/themes/200001042017/1001404866/14/logo.png?v=1256" alt="Vietmed" fetchPriority="high" />
          <span className="hidden border-l border-slate-200 pl-3 text-[10px] font-semibold uppercase leading-4 tracking-[.12em] text-slate-500 lg:block">Personal development<br />report · 2025–2026</span>
        </a>

        {isProductPage ? (
          <a className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-vietmed-200 hover:bg-vietmed-50 hover:text-vietmed-800" href="/#products">← Quay lại báo cáo</a>
        ) : (
          <>
            <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Điều hướng chính">
              {sectionNavigation.map((item) => <a className={`rounded-full px-2.5 py-2 text-xs font-semibold transition ${activeSection === item.id ? "bg-vietmed-50 text-vietmed-800" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`} href={`#${item.id}`} aria-current={activeSection === item.id ? "location" : undefined} key={item.id}>{item.label}</a>)}
            </nav>
            <div className="relative xl:hidden">
              <button className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50" type="button" aria-expanded={menuOpen} aria-controls="mobile-report-navigation" onClick={() => setMenuOpen((open) => !open)}><span>Menu</span><span aria-hidden="true">☰</span></button>
              <nav id="mobile-report-navigation" className={`absolute right-0 top-[calc(100%+.6rem)] min-w-48 gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl ${menuOpen ? "grid" : "hidden"}`} aria-label="Điều hướng chính trên màn hình nhỏ">
                {sectionNavigation.map((item) => <a className={`rounded-xl px-3 py-2.5 text-sm font-medium ${activeSection === item.id ? "bg-vietmed-50 text-vietmed-800" : "text-slate-700 hover:bg-slate-50"}`} href={`#${item.id}`} onClick={() => setMenuOpen(false)} key={item.id}>{item.label}</a>)}
              </nav>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
