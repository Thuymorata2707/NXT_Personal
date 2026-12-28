import Album from "../components/Album.jsx";
import { workTimeline } from "../data/portfolio.js";
import { ProjectCards } from "./07-ProjectsSection.jsx";
import { BlogTopics } from "./13-TechnicalBlogSection.jsx";

export default function WorkTimeline() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12 md:py-16" id="journey">
      <div data-reveal>
        <div className="mb-10 max-w-3xl sm:mb-14">
            <p className="font-mono text-xs font-semibold uppercase tracking-[.17em] text-red-700">03/2026 – 12/2026</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-.045em] text-slate-950 sm:text-5xl">Lộ trình học việc và thực hành</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Trong thời gian học việc và thử việc, tôi theo sát quá trình đưa thiết bị từ kho đến cơ sở y tế và học cách sử dụng máy dưới sự hướng dẫn của các kỹ sư.
          </p>
        </div>
      </div>
      <ol className="work-timeline" data-reveal>
        {workTimeline.map((stage, index) => (
          <li className={`work-timeline-item ${index % 2 === 0 ? "is-left" : "is-right"}`} key={stage.step}>
            <span
              className={`work-timeline-marker ${index === workTimeline.length - 1 ? "is-current" : ""}`}
              aria-hidden="true"
            />
            <div className="work-timeline-card">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-700">{stage.step}</span>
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
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Năm đầu tiên của tôi tại Vietmed</h3>
          </div>
        </div>
        <Album />
      </div>
      <div className="mt-9 border-t border-slate-200 pt-8 md:mt-12 md:pt-10">
        <ProjectCards />
      </div>
      <BlogTopics />

    </section>
  );
}
