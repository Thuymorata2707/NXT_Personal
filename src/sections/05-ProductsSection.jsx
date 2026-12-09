import { productCards } from "../data/productDetails.js";
import SectionHeading from "../components/SectionHeading.jsx";

export default function ProductsSection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-16 md:py-20" id="products">
      <div data-reveal>
        <SectionHeading kicker="05 / Product knowledge" description="Bốn nhóm thiết bị trong hệ sinh thái Vietmed. Nội dung thể hiện phạm vi đang tìm hiểu, không thay cho đánh giá mức độ thành thạo.">
          Hiểu sản phẩm,<br />tích lũy từ thực tế.
        </SectionHeading>
      </div>
      <div className="grid gap-5 lg:grid-cols-2" data-reveal>
        {productCards.map((product) => (
          <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl hover:shadow-red-900/5" key={product.number}>
            <div className="relative aspect-[1.8] overflow-hidden bg-gradient-to-br from-red-50 via-white to-rose-100">
              {product.image ? <img className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" src={product.image} alt={product.imageAlt} loading="lazy" /> : <div className="absolute inset-0 flex items-center justify-center"><div className="text-center"><div className="font-mono text-5xl font-light tracking-[-.06em] text-vietmed-200">{product.number.slice(0, 2)}</div><p className="mt-3 text-xs font-medium text-slate-500">Ảnh thiết bị sẽ được bổ sung</p></div><span className="absolute bottom-5 right-6 font-mono text-[10px] uppercase tracking-[.22em] text-vietmed-800/60">Vietmed / Product file</span></div>}
            </div>
            <div className="p-6 sm:p-7">
              <span className="font-mono text-xs font-semibold tracking-[.12em] text-red-700">{product.number}</span>
              <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-slate-950">{product.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{product.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {product.tags.map((tag) => <span className="rounded-full border border-red-100 bg-red-50/60 px-3 py-1.5 text-xs font-medium text-red-800" key={tag}>{tag}</span>)}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <a className="inline-flex items-center gap-2 text-sm font-semibold text-red-800 transition hover:gap-3" href={product.path}>
                  Khám phá chi tiết<span aria-hidden="true">→</span>
                </a>
                <a className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-red-800" href={product.sourceHref} target="_blank" rel="noreferrer">
                  Danh mục Vietmed ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
