// 03 · Vietmed
import { companyBrands, companyPhoto, hospitalPartners, vietmedLogo } from "../data/portfolio.js";
import SectionHeading from "../components/SectionHeading.jsx";

const content = {
  kicker: "Môi trường làm việc",
  description: "Bộ phận thử việc là phòng Kỹ thuật tại Hà Nội, chuyên môn chính là thiết bị chẩn đoán hình ảnh.",
  company: "Công ty TNHH Thiết bị và Công nghệ Y tế Việt Nam",
  overview: "Vietmed được thành lập ngày 17 tháng 6 năm 2005 tại Hà Nội. Công ty phân phối thiết bị chẩn đoán hình ảnh, nội soi, xét nghiệm và phục hồi chức năng.",
  brands: "Các thương hiệu thiết bị",
  partners: "Bệnh viện và cơ sở y tế",
};

const companyFacts = [
  { label: "Siêu âm", value: "Máy siêu âm Alpinion X-CUBE" },
  { label: "Nội soi", value: "Hệ thống nội soi tiêu hóa SonoScape" },
  { label: "Phục hồi chức năng", value: "Thiết bị vật lý trị liệu Minato và Vishee" },
  { label: "Xét nghiệm", value: "Máy xét nghiệm Mindray và Fujirebio" },
  { label: "Bộ phận", value: "Phòng Kỹ thuật" },
  { label: "Vị trí của tôi", value: "Kỹ sư Chẩn đoán hình ảnh" },
];

const sources = [
  ["Giới thiệu Vietmed", "https://vietmed.vn/pages/about-us"],
  ["Danh mục sản phẩm", "https://vietmed.vn/collections/all"],
];

export default function CompanyOverviewSection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12 md:py-16" id="vietmed">
      <div data-reveal>
        <SectionHeading
          kicker={content.kicker}
          description={content.description}
        >
          Vietmed
        </SectionHeading>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[.72fr_1.28fr]" data-reveal>
        <figure className="overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 shadow-sm">
          <img
            className="block h-auto w-full"
            src={companyPhoto.src}
            alt={companyPhoto.alt}
            loading="lazy"
          />
          <figcaption className="border-t border-slate-200 bg-white px-5 py-4">
            <span className="block font-mono text-[10px] uppercase tracking-[.16em] text-red-700">
              Vietmed · Hà Nội
            </span>
            <span className="mt-1 block text-sm text-slate-600">
              Trụ sở và Trung tâm Dịch vụ kỹ thuật
            </span>
          </figcaption>
        </figure>

        <div className="space-y-7">
          <article className="company-profile-panel rounded-[28px] border border-slate-200 border-l-[5px] border-l-vietmed-700 bg-vietmed-50 p-7 sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <span className="pt-2 font-mono text-[11px] font-semibold tracking-[.16em] text-vietmed-800">
                THIẾT BỊ VÀ GIẢI PHÁP Y TẾ
              </span>
              <img className="w-24 shrink-0 rounded-lg bg-white p-2 sm:w-32" src={vietmedLogo} alt="Vietmed" loading="lazy" />
            </div>
            <h3 className="mt-5 max-w-2xl text-2xl font-semibold leading-snug tracking-tight text-slate-950 sm:text-[28px]">
              {content.company}
            </h3>
            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
              {content.overview}
            </p>
            <div className="mt-7 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-[.8fr_1.2fr] sm:gap-8">
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-semibold tracking-tight text-red-700">2005</span>
                <span className="text-sm text-slate-600">Thành lập tại Hà Nội</span>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[.14em] text-slate-500">Hệ thống quản lý</span>
                <span className="mt-1 block text-sm font-semibold text-slate-900">ISO 9001:2015 <span className="px-1 text-red-700">·</span> ISO 13485</span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {sources.map(([label, href]) => (
                <a
                  className="rounded-full border border-red-700/30 px-4 py-2 text-sm font-medium text-red-800 transition hover:border-red-700 hover:bg-red-50"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  key={label}
                >
                  {label} ↗
                </a>
              ))}
            </div>
          </article>

          <div className="grid gap-x-8 sm:grid-cols-2">
            {companyFacts.map((fact) => (
              <article className="grid grid-cols-[minmax(92px,.72fr)_minmax(0,1.28fr)] items-baseline gap-3 border-b border-slate-200 py-4" key={fact.label}>
                <h4 className="text-[11px] font-semibold uppercase tracking-[.08em] text-red-800">{fact.label}</h4>
                <p className="text-sm leading-6 text-slate-600">{fact.value}</p>
              </article>
            ))}
          </div>

          <div className="border-t border-slate-200 pt-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-slate-950">
                  {content.brands}
                </h3>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
              <a
                className="flex min-h-[100px] items-center justify-center rounded-lg bg-white px-3 py-3 transition hover:bg-red-50/40"
                href="https://vietmed.vn/pages/about-us"
                target="_blank"
                rel="noreferrer"
                aria-label="Vietmed"
              >
                <img className="max-h-16 max-w-full object-contain" src={vietmedLogo} alt="" loading="lazy" />
              </a>
              {companyBrands.map((brand) => (
                <a
                  className="flex min-h-[100px] items-center justify-center rounded-lg bg-white px-3 py-3 transition hover:bg-red-50/40"
                  href={brand.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${brand.name} · ${brand.focus} · xem trên Vietmed.vn`}
                  key={brand.name}
                >
                  {brand.logo ? <img
                    className="max-h-16 max-w-full object-contain"
                    src={brand.logo}
                    alt=""
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.hidden = true;
                    }}
                  /> : <strong className="text-lg text-red-700">MINATO</strong>}
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-200 pt-5">
            <h3 className="text-lg font-semibold tracking-tight text-slate-950">{content.partners}</h3>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 xl:grid-cols-5">
              {hospitalPartners.map((hospital) => (
                <a
                  className="flex min-h-[100px] items-center justify-center rounded-lg bg-white px-3 py-3 transition hover:bg-red-50/40"
                  href="https://vietmed.vn/pages/about-us"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${hospital.name} · khách hàng Vietmed`}
                  key={hospital.name}
                >
                  <img className="max-h-16 max-w-full object-contain" src={hospital.logo} alt="" loading="lazy" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
