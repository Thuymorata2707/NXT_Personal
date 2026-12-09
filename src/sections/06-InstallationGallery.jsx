import { installationImages } from "../data/portfolio.js";
import SectionHeading from "../components/SectionHeading.jsx";

export default function InstallationGallery() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-16 md:py-20" id="experience">
      <div data-reveal>
        <SectionHeading kicker="06 / Practical experience" description="Từ học quy trình hàng hóa đến đồng hành cùng các anh kỹ thuật trong những chuyến lắp đặt và hỗ trợ tại cơ sở.">
          Có mặt tại hiện trường,<br />học từ công việc thật.
        </SectionHeading>
      </div>
      <div className="mb-6 grid gap-3 sm:grid-cols-2" data-reveal>
        <article className="rounded-2xl border border-slate-200 bg-white p-5"><span className="text-xs font-semibold uppercase tracking-[.13em] text-red-700">12/2025 · Hành chính</span><p className="mt-2 leading-6 text-slate-600">Tìm hiểu sản phẩm, quy trình đóng hàng và tiếp nhận, nhập hàng.</p></article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5"><span className="text-xs font-semibold uppercase tracking-[.13em] text-red-700">03–10/2026 · Kỹ thuật</span><p className="mt-2 leading-6 text-slate-600">Hỗ trợ các anh kỹ thuật đi lắp đặt, học sản phẩm và tích lũy trải nghiệm thực tế.</p></article>
      </div>
      <div className="grid gap-4 md:grid-cols-3" data-reveal>
        {installationImages.map((photo) => (
          <figure className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm" key={photo.src}>
            <div className="aspect-[.94] overflow-hidden bg-slate-100 sm:aspect-[1.08]">
              <img className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" src={photo.src} alt={photo.alt} loading="lazy" />
            </div>
            <figcaption className="p-5">
              <span className="text-xs font-semibold uppercase tracking-[.13em] text-red-700">{photo.model}</span>
              <span className="mt-1.5 block font-medium text-slate-900">{photo.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
