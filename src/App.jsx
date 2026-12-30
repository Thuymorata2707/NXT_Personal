import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { animate, inView } from "motion/react";
import HeroSection from "./sections/01-HeroSection.jsx";
import AboutSection from "./sections/02-AboutSection.jsx";
import CompanyOverviewSection from "./sections/03-CompanyOverviewSection.jsx";
import SoftwareSection from "./sections/SoftwareSection.jsx";
import JourneySection, { WorkAlbum } from "./sections/04-JourneySection.jsx";
import EquipmentSection, { Results } from "./sections/05-EquipmentSection.jsx";
import EducationSection from "./sections/06-EducationSection.jsx";
import ContactSection from "./sections/07-ContactSection.jsx";
import CursorSpotlight from "./components/CursorSpotlight.jsx";
import SectionNavigation from "./components/SectionNavigation.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import { sectionNavigation } from "./data/portfolio.js";
import { productDetails } from "./data/productDetails.js";

const ProductDetailPage = lazy(() => import("./components/ProductDetailPage.jsx"));

export default function App() {
  const pageRef = useRef(null);
  const [activeSection, setActiveSection] = useState("home");
  const productRoute = window.location.pathname.match(/^\/products\/([^/]+)\/?$/)?.[1];
  const selectedProduct = Object.hasOwn(productDetails, productRoute) ? productDetails[productRoute] : null;
  const isUnknownProductRoute = window.location.pathname.startsWith("/products/") && !selectedProduct;

  useEffect(() => {
    if (selectedProduct) document.title = selectedProduct.title + " · Nguyễn Xuân Thuỷ | Vietmed";
    if (isUnknownProductRoute) document.title = "Không tìm thấy thiết bị | Vietmed";
    if (selectedProduct || isUnknownProductRoute) return;
    let frame = 0;
    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const activationPoint = window.innerHeight * 0.42;
        let current = sectionNavigation[0].id;
        sectionNavigation.forEach(({ id }) => {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= activationPoint) current = id;
        });
        setActiveSection(current);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!root || reduceMotion) return undefined;

    const controls = [];
    const stopObserving = [];
    const heroCopy = root.querySelector(".hero-copy");
    const heroArt = root.querySelector(".hero-art");

    if (heroCopy) controls.push(animate(heroCopy, { opacity: [0, 1], y: [20, 0] }, { duration: 0.7, ease: "easeOut" }));
    if (heroArt) controls.push(animate(heroArt, { opacity: [0, 1], y: [20, 0] }, { duration: 0.8, delay: 0.1, ease: "easeOut" }));

    root.querySelectorAll(".ring-outer, .ring-inner").forEach((ring, index) => {
      controls.push(animate(ring, { scale: [0.97, 1.03, 0.97], opacity: [0.45, 0.9, 0.45] }, { duration: 5, delay: index, repeat: Infinity, ease: "easeInOut" }));
    });

    root.querySelectorAll("[data-reveal]").forEach((item) => {
      stopObserving.push(
        inView(item, () => {
          const reveal = animate(item, { opacity: [0, 1], y: [18, 0] }, { duration: 0.6, ease: "easeOut" });
          return () => reveal.stop();
        }, { amount: 0.14, margin: "0px 0px -35px 0px" }),
      );
    });

    return () => {
      controls.forEach((control) => control.stop());
      stopObserving.forEach((stop) => stop());
    };
  }, []);

  if (selectedProduct) {
    return (
      <div ref={pageRef} className="report-canvas min-h-screen text-slate-900 selection:bg-vietmed-100 selection:text-vietmed-900">
        <CursorSpotlight />
        <SiteHeader isProductPage />
        <Suspense fallback={<main className="min-h-screen p-10" role="status">Đang tải thiết bị…</main>}>
          <ProductDetailPage product={selectedProduct} />
        </Suspense>
        <SiteFooter isProductPage />
      </div>
    );
  }

  if (isUnknownProductRoute) {
    return (
      <div className="report-canvas min-h-screen text-slate-900">
        <SiteHeader isProductPage />
        <main className="mx-auto grid min-h-[65vh] max-w-3xl place-items-center px-5 text-center">
          <div><p className="font-mono text-xs uppercase tracking-[.16em] text-vietmed-800">404 / Không tìm thấy trang</p><h1 className="mt-4 text-3xl font-semibold">Không tìm thấy nhóm thiết bị này.</h1><a className="mt-6 inline-flex rounded-full bg-vietmed-700 px-5 py-3 font-semibold text-white hover:bg-vietmed-800" href="/#products">Quay lại danh sách thiết bị</a></div>
        </main>
        <SiteFooter isProductPage />
      </div>
    );
  }

  return (
    <div ref={pageRef} className="report-canvas min-h-screen overflow-hidden text-slate-900 selection:bg-red-100 selection:text-red-950">
      <CursorSpotlight />
      <SiteHeader activeSection={activeSection} />
      <SectionNavigation activeSection={activeSection} />
      <main>
        <HeroSection />
        <AboutSection />
        <CompanyOverviewSection />
        <JourneySection />
        <EquipmentSection />
        <SoftwareSection />
        <WorkAlbum />
        <section className="mx-auto max-w-[1160px] px-4" aria-label="Kết quả và tự đánh giá"><Results standalone /></section>
        <EducationSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
