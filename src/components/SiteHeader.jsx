import { useEffect, useState } from "react";
import { sectionNavigation } from "../data/portfolio.js";

export default function SiteHeader({ activeSection = "home", isProductPage = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("vietmed-report-theme") === "dark" ? "dark" : "light"; }
    catch { return "light"; }
  });
  const homeHref = isProductPage ? "/#home" : "#home";
  const contactHref = isProductPage ? "/#contact" : "#contact";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("vietmed-report-theme", theme); } catch { /* Storage may be unavailable. */ }
  }, [theme]);

  return (
    <header className="sticky top-0 z-30 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex max-w-[1680px] items-center justify-between gap-3 rounded-full border border-transparent bg-transparent px-4 py-2.5 shadow-none backdrop-blur-none sm:px-6 sm:py-3">
        <a className="flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3.5" href={homeHref} aria-label="Về trang chủ báo cáo">
          <img className="site-brand-logo h-8 w-auto max-w-[118px] object-contain sm:h-9 sm:max-w-[145px]" src="https://cdn.hstatic.net/themes/200001042017/1001404866/14/logo.png?v=1256" alt="Vietmed" fetchPriority="high" />
          <span className="hidden border-l border-slate-200 pl-3 text-[9px] font-semibold uppercase leading-4 tracking-[.13em] text-slate-500 lg:block xl:text-[10px]">Báo cáo phát triển<br />cá nhân · 2025–2026</span>
        </a>

        {isProductPage ? (
          <div className="flex shrink-0 items-center gap-2">
            <button className="theme-toggle inline-flex min-h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-lg text-slate-700 transition hover:bg-slate-50" type="button" onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"} aria-pressed={theme === "dark"} title={theme === "dark" ? "Chế độ tối" : "Chế độ sáng"}>
              <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
            </button>
            <a className="inline-flex min-h-10 items-center gap-2 rounded-full bg-vietmed-700 px-4 text-xs font-semibold text-white transition hover:bg-vietmed-800 sm:px-5 sm:text-sm" href="/#products">
              <span className="hidden sm:inline">Quay lại báo cáo</span><span className="sm:hidden">Báo cáo</span><span aria-hidden="true">↗</span>
            </a>
          </div>
        ) : (
          <>
            <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Điều hướng chính">
              {sectionNavigation.map((item) => <a className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-semibold transition 2xl:px-3 2xl:text-xs ${activeSection === item.id ? "bg-vietmed-50 text-vietmed-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"}`} href={`#${item.id}`} aria-current={activeSection === item.id ? "location" : undefined} key={item.id}>{item.label}</a>)}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <button className="theme-toggle inline-flex min-h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-lg text-slate-700 transition hover:bg-slate-50" type="button" onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"} aria-pressed={theme === "dark"} title={theme === "dark" ? "Chế độ tối" : "Chế độ sáng"}>
                <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
              </button>
              <div className="relative xl:hidden">
                <button className="inline-flex min-h-10 items-center gap-2 rounded-full border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50" type="button" aria-expanded={menuOpen} aria-controls="mobile-report-navigation" onClick={() => setMenuOpen((open) => !open)}>
                  <span>Mục lục</span><span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
                </button>
                <nav id="mobile-report-navigation" className={`absolute right-0 top-[calc(100%+.65rem)] max-h-[70vh] min-w-52 gap-1 overflow-y-auto rounded-3xl border border-slate-200 bg-white/95 p-2.5 shadow-xl backdrop-blur-xl ${menuOpen ? "grid" : "hidden"}`} aria-label="Điều hướng chính trên màn hình nhỏ">
                  {sectionNavigation.map((item) => <a className={`rounded-2xl px-3.5 py-2.5 text-sm font-medium transition ${activeSection === item.id ? "bg-vietmed-50 text-vietmed-800" : "text-slate-700 hover:bg-slate-50"}`} href={`#${item.id}`} onClick={() => setMenuOpen(false)} key={item.id}>{item.label}</a>)}
                </nav>
              </div>
              <a className="inline-flex min-h-10 items-center gap-2 rounded-full bg-vietmed-700 px-4 text-xs font-semibold text-white transition hover:bg-vietmed-800 sm:px-5 sm:text-sm" href={contactHref}>
                <span className="hidden sm:inline">Liên hệ</span><span className="sm:hidden">Gặp tôi</span><span aria-hidden="true">↗</span>
              </a>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
