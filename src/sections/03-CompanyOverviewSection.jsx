import { companyFacts } from "../data/portfolio.js";
import SectionHeading from "../components/SectionHeading.jsx";

const sources = [
  ["Giới thiệu Vietmed", "https://vietmed.vn/pages/about-us"],
  ["Sản phẩm Alpinion", "https://vietmed.vn/collections/alpinion"],
];

export default function CompanyOverviewSection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-16 md:py-20" id="vietmed">
      <div data-reveal>
        <SectionHeading kicker="03 / About Vietmed" description="Một bức tranh khái quát về môi trường làm việc và các nhóm giải pháp y tế mà tôi đang tìm hiểu.">
          Vietmed trong hệ sinh thái<br />thiết bị y tế.
        </SectionHeading>
      </div>
      <div className="grid gap-5 lg:grid-cols-[.85fr_1.15fr]" data-reveal>
        <article className="rounded-3xl bg-red-700 p-7 text-white sm:p-9">
          <span className="font-mono text-xs tracking-[.16em] text-red-100">VIETNAM MEDICAL EQUIPMENT & TECHNOLOGY</span>
          <h3 className="mt-5 text-2xl font-semibold leading-snug tracking-tight">Công ty TNHH Thiết bị và Công nghệ Y tế Việt Nam</h3>
          <p className="mt-4 leading-7 text-red-50">Vietmed hoạt động trong lĩnh vực thiết bị y tế, kết nối sản phẩm, giải pháp và hỗ trợ kỹ thuật cho cơ sở y tế.</p>
          <p className="mt-4 border-l border-white/40 pl-3 text-sm leading-6 text-red-100">Thông tin giới thiệu trên Vietmed.vn cho biết doanh nghiệp có lịch sử hoạt động hơn 20 năm.</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {sources.map(([label, href]) => <a className="rounded-full border border-white/30 px-4 py-2 text-sm font-medium transition hover:bg-white/10" href={href} target="_blank" rel="noreferrer" key={label}>{label} ↗</a>)}
          </div>
          <p className="mt-5 text-xs text-red-100">Thông tin khái quát tham khảo từ các trang giới thiệu và danh mục Vietmed.vn.</p>
        </article>
        <div className="grid gap-3 sm:grid-cols-3">
          {companyFacts.map((fact, index) => <article className="flex min-h-48 flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm" key={fact.label}>
            <span className="font-mono text-xs text-red-700">0{index + 1} / VIETMED</span>
            <div><h3 className="font-semibold text-slate-950">{fact.label}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{fact.value}</p></div>
          </article>)}
          <div className="rounded-3xl border border-red-100 bg-red-50/70 p-6 sm:col-span-3">
            <p className="text-sm font-semibold text-red-800">Các thương hiệu, nhóm sản phẩm đang được tìm hiểu</p>
            <div className="mt-4 flex flex-wrap gap-2">{["Alpinion · Siêu âm", "SonoScape · Nội soi", "Mindray · Xét nghiệm", "Fujirebio · Miễn dịch", "Minato · VLTL–PHCN"].map((brand) => <span className="rounded-full border border-red-100 bg-white px-3 py-2 text-sm text-slate-700" key={brand}>{brand}</span>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
