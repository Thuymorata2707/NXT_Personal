import { journeyGallery, workTimeline } from "../data/portfolio.js";
import { ProjectCards } from "./07-ProjectsSection.jsx";
import { BlogTopics } from "./13-TechnicalBlogSection.jsx";

export default function WorkTimeline() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-16 md:py-20" id="journey">
      <div data-reveal>
        <div className="mb-10 max-w-3xl sm:mb-14">
          <p className="font-mono text-xs font-semibold uppercase tracking-[.17em] text-red-700">Kinh nghiệm · 2025–2026</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-.045em] text-slate-950 sm:text-5xl">Hành trình của tôi</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Quá trình làm việc tại Vietmed, từ tìm hiểu hoạt động công ty đến học việc và tham gia công việc tại phòng Kỹ thuật.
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
      <div className="mt-12 border-t border-slate-200 pt-10 md:mt-16 md:pt-12" data-reveal>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[.17em] text-red-700">Hình ảnh thực tế</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Một vài khoảnh khắc trong quá trình</h3>
          </div>
          <span className="text-sm text-slate-500">Công việc · Học tập · Lắp đặt</span>
        </div>
        <div className="columns-2 gap-3 sm:columns-3 lg:columns-4">
          {journeyGallery.map((image, imageIndex) => (
            <figure className="mb-3 inline-block w-full break-inside-avoid overflow-hidden rounded-xl border border-slate-200 bg-slate-100" key={`journey-photo-${imageIndex}`}>
              <img className="h-auto w-full" src={image.src} alt={image.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
      <div className="mt-12 border-t border-slate-200 pt-10 md:mt-16 md:pt-12">
        <ProjectCards />
      </div>
      <BlogTopics />
    </section>
  );
}
