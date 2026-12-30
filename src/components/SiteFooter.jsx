import { aboutProfile } from "../sections/02-AboutSection.jsx";
import { sectionNavigation, vietmedLogo } from "../data/portfolio.js";

export default function SiteFooter({ isProductPage = false }) {
  const sectionHref = (id) => isProductPage ? `/#${id}` : `#${id}`;

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__main">
          <div>
            <a className="site-footer__brand" href={sectionHref("home")} aria-label="Về đầu trang">
              <img className="site-brand-logo" src={vietmedLogo} alt="Vietmed" width="128" height="36" loading="lazy" />
              <span className="site-footer__divider" aria-hidden="true" />
              <span className="site-footer__name">{aboutProfile.name}</span>
            </a>
            <p className="site-footer__description">
              {aboutProfile.role}
            </p>
            <p className="site-footer__meta">Báo cáo kết thúc thử việc · {aboutProfile.period}</p>
          </div>

          <nav className="site-footer__nav" aria-label="Liên kết chân trang">
            <h2 className="site-footer__heading">Nội dung báo cáo</h2>
            <div className="site-footer__links">
              {sectionNavigation.map((item) => (
                <a href={sectionHref(item.id)} key={item.id}>
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="site-footer__connect">
            <h2 className="site-footer__heading">Kết nối</h2>
            <p className="site-footer__description">Trao đổi về thiết bị y tế và công việc tại Vietmed.</p>
            <a className="site-footer__contact" href={sectionHref("contact")}>
              Thông tin liên hệ <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 {aboutProfile.name} · Vietmed</span>
          <a href={sectionHref("home")}>Về đầu trang ↑</a>
        </div>
      </div>
    </footer>
  );
}
