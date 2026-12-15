import { useEffect, useRef, useState } from "react";
import { journeyGallery, workTimeline } from "../data/portfolio.js";
import { ProjectCards } from "./07-ProjectsSection.jsx";
import { BlogTopics } from "./13-TechnicalBlogSection.jsx";

export default function WorkTimeline() {
  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const activeImage = activeImageIndex === null ? null : journeyGallery[activeImageIndex];

  useEffect(() => {
    if (activeImageIndex === null) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveImageIndex(null);
      if (event.key === "ArrowRight") setActiveImageIndex((index) => (index + 1) % journeyGallery.length);
      if (event.key === "ArrowLeft") setActiveImageIndex((index) => (index - 1 + journeyGallery.length) % journeyGallery.length);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImageIndex]);

  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12 md:py-16" id="journey">
      <div data-reveal>
        <div className="mb-10 max-w-3xl sm:mb-14">
            <p className="font-mono text-xs font-semibold uppercase tracking-[.17em] text-red-700">Hành trình · 2025–2026</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-.045em] text-slate-950 sm:text-5xl">Từ tìm hiểu đến thực hành</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Từ những ngày đầu làm quen với Vietmed đến khi đồng hành cùng đội Kỹ thuật trong các công việc thực tế.
          </p>
        </div>
      </div>
      <ol className="work-timeline" data-reveal>
        {workTimeline.map((stage, index) => (
          <li className={`work-timeline-item ${index % 2 === 0 ? "is-left" : "is-right"}`} key={stage.date}>
            <span
              className={`work-timeline-marker ${index === workTimeline.length - 1 ? "is-current" : ""}`}
              aria-hidden="true"
            />
            <div className="work-timeline-card">
              <div className="flex flex-wrap items-center gap-2.5">
                <time className="rounded-full bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-700">{stage.date}</time>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-red-700">{stage.label}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">{stage.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{stage.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-9 border-t border-slate-200 pt-8 md:mt-12 md:pt-10" data-reveal>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[.17em] text-red-700">Hình ảnh thực tế</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Một vài khoảnh khắc trên hành trình</h3>
          </div>
          <span className="text-sm text-slate-500">Công việc · Học tập · Hiện trường</span>
        </div>
        <div className="columns-2 gap-3 sm:columns-3 lg:columns-4">
          {journeyGallery.map((image, imageIndex) => (
            <figure className="mb-3 inline-block w-full break-inside-avoid overflow-hidden rounded-xl border border-slate-200 bg-slate-100" key={`journey-photo-${imageIndex}`}>
              <button className="block w-full cursor-zoom-in" type="button" onClick={() => setActiveImageIndex(imageIndex)} aria-label={`Mở ảnh: ${image.alt}`}>
                <img className="h-auto w-full transition-transform duration-300 hover:scale-[1.02]" src={image.src} alt={image.alt} loading="lazy" />
              </button>
            </figure>
          ))}
        </div>
      </div>
      <div className="mt-9 border-t border-slate-200 pt-8 md:mt-12 md:pt-10">
        <ProjectCards />
      </div>
      <BlogTopics />

      {activeImage && (
        <div className="journey-lightbox" role="dialog" aria-modal="true" aria-label="Xem ảnh quá trình">
          <button className="journey-lightbox__backdrop" type="button" aria-label="Đóng ảnh" onClick={() => setActiveImageIndex(null)} />
          <div className="journey-lightbox__content">
            <div className="journey-lightbox__toolbar">
              <span>{activeImageIndex + 1} / {journeyGallery.length}</span>
              <button ref={closeButtonRef} type="button" aria-label="Đóng ảnh" onClick={() => setActiveImageIndex(null)}>×</button>
            </div>
            <div className="journey-lightbox__viewer">
              <button type="button" aria-label="Ảnh trước" onClick={() => setActiveImageIndex((index) => (index - 1 + journeyGallery.length) % journeyGallery.length)}>‹</button>
              <img src={activeImage.src} alt={activeImage.alt} />
              <button type="button" aria-label="Ảnh tiếp theo" onClick={() => setActiveImageIndex((index) => (index + 1) % journeyGallery.length)}>›</button>
            </div>
            <p className="journey-lightbox__caption">{activeImage.caption || activeImage.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
}
