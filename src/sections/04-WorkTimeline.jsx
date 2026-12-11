import { workTimeline } from "../data/portfolio.js";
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
      <div className="mt-12 border-t border-slate-200 pt-10 md:mt-16 md:pt-12">
        <ProjectCards />
      </div>
      <BlogTopics />
    </section>
  );
}
