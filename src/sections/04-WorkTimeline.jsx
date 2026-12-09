import { workTimeline } from "../data/portfolio.js";
import SectionHeading from "../components/SectionHeading.jsx";

export default function WorkTimeline() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-16 md:py-20" id="journey">
      <div data-reveal>
        <SectionHeading kicker="04 / Learning journey · 2025–2026" description="Từ tốt nghiệp, làm quen hoạt động công ty, tham gia công việc kỹ thuật đến giai đoạn thử việc.">
          Hành trình học việc<br />và thử việc.
        </SectionHeading>
      </div>
      <ol className="relative mx-auto max-w-4xl border-l border-red-200 pl-7 sm:pl-9" data-reveal>
        {workTimeline.map((stage, index) => (
          <li className="relative pb-7 last:pb-0 sm:pb-8" key={stage.date}>
            <span
              className={`absolute -left-[34px] top-1.5 grid size-3.5 place-items-center rounded-full border-[3px] border-white ring-1 ring-red-200 sm:-left-[42px] ${index === workTimeline.length - 1 ? "bg-red-700" : "bg-red-300"}`}
              aria-hidden="true"
            />
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <time className="text-sm font-bold text-red-800">{stage.date}</time>
              <span className="rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-800">{stage.label}</span>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="font-semibold tracking-tight text-slate-950">{stage.title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{stage.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
