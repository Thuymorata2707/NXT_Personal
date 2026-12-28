import Results from "../components/Results.jsx";
import { productCards } from "../data/productDetails.js";
import SectionHeading from "../components/SectionHeading.jsx";
import { CapabilityCards } from "./05-CapabilitiesSection.jsx";

export default function ProductsSection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12 md:py-16" id="capabilities">
      <div data-reveal>
        <SectionHeading kicker="Chuyên môn" description="Tôi tập trung vào siêu âm, nội soi và thiết bị phục hồi chức năng. Thiết bị xét nghiệm là lĩnh vực tôi muốn tìm hiểu tiếp theo.">
          Kiến thức và kỹ năng đã tiếp cận
        </SectionHeading>
      </div>
      <CapabilityCards />
      <Results standalone />
      <div id="products" className="scroll-mt-28 pt-10 md:pt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">Danh mục thiết bị và hướng tìm hiểu tiếp theo</h3>
          <span className="font-mono text-xs text-slate-500">4 nhóm thiết bị</span>
        </div>
        <div className="divide-y divide-slate-200 border-y border-slate-200" data-reveal>
          {productCards.map((product) => (
            <article className="grid gap-5 py-6 sm:py-7 md:grid-cols-[5rem_minmax(0,1fr)_13rem] md:items-center md:gap-7" key={product.number}>
              <div className="flex items-baseline gap-3 md:block">
                <span className="font-mono text-2xl font-light tracking-tight text-red-700">{product.number.slice(0, 2)}</span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500 md:mt-2 md:block">{product.number.split("/")[1]?.trim()}</span>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h4 className="text-lg font-semibold leading-snug tracking-tight text-slate-950 sm:text-xl">{product.title}</h4>
                  <span className="text-sm text-slate-500">{product.brand}</span>
                </div>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{product.description}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                  {product.tags.map((tag) => <span className="text-xs leading-5 text-slate-500" key={tag}><span className="mr-1.5 text-red-700">·</span>{tag}</span>)}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a className="inline-flex items-center gap-2 text-sm font-semibold text-red-800 transition-colors hover:text-red-950" href={product.path}>
                    Xem chi tiết <span aria-hidden="true">→</span>
                  </a>
                  <a className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-red-800" href={product.sourceHref} target="_blank" rel="noreferrer">
                    Danh mục Vietmed ↗
                  </a>
                </div>
              </div>
              <div className="hidden overflow-hidden rounded-2xl bg-slate-50 md:block">
                {product.image ? (
                  <img className="aspect-[4/3] w-full bg-white object-contain" src={product.image} alt={product.imageAlt} loading="lazy" />
                ) : (
                  <div className="grid aspect-[4/3] place-items-center border border-slate-100 px-4 text-center">
                    <span className="text-sm font-medium text-slate-500">{product.brand}</span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
