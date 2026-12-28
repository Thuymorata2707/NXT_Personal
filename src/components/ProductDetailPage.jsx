import { studies } from "../data/studies.js";
import previews from "../data/previews.json";
import { installationImages } from "../data/portfolio.js";
import { productDetailSections } from "../data/productDetails.js";

function Breadcrumb({ title }) {
  return <nav className="mb-8 text-sm text-slate-500" aria-label="Breadcrumb"><a className="hover:text-vietmed-800" href="/#home">Trang chủ</a><span className="mx-2 text-slate-300">/</span><a className="hover:text-vietmed-800" href="/#products">Nhóm sản phẩm</a><span className="mx-2 text-slate-300">/</span><span className="font-medium text-slate-800" aria-current="page">{title}</span></nav>;
}

export default function ProductDetailPage({ product }) {
  const study = studies[product.category];
  const evidence = product.category === "ultrasound" ? installationImages : [];
  return (
    <main className="mx-auto max-w-[1160px] px-4 pb-20 pt-8 sm:px-6">
      <Breadcrumb title={product.title} />
      <section className="grid gap-8 border-b border-slate-200 pb-12 lg:grid-cols-[1fr_.9fr] lg:items-center" aria-labelledby="product-title">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[.16em] text-vietmed-800">Tìm hiểu thiết bị · {product.brand}</p>
          <h1 id="product-title" className="mt-4 text-4xl font-semibold leading-tight tracking-[-.045em] text-slate-950 sm:text-5xl">{product.title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">{product.subtitle}</p>
          <div className="mt-7 flex flex-wrap gap-2">{product.models.map((model) => <span className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700" key={model}>{model}</span>)}</div>
          <a className="mt-7 inline-flex items-center gap-2 border-b border-vietmed-300 pb-1 text-sm font-semibold text-vietmed-800 hover:border-vietmed-800" href={product.sourceHref} target="_blank" rel="noreferrer">Xem danh mục trên Vietmed ↗</a>
        </div>
        <figure>
          <img className="mx-auto max-h-96 rounded-xl object-contain" src={product.image} alt={product.imageAlt} />
          <figcaption className="mt-3 text-center text-sm text-slate-500"><a href={product.imageSource} target="_blank" rel="noreferrer">{product.imageAlt} · Ảnh Vietmed ↗</a></figcaption>
        </figure>
      </section>

      <div className="grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          <section id="overview" className="scroll-mt-28 border-b border-slate-200 pb-10">
            <p className="font-mono text-xs uppercase tracking-[.15em] text-vietmed-800">01 / Tổng quan</p><h2 className="mt-3 text-2xl font-semibold text-slate-950">Tổng quan nhóm thiết bị</h2><p className="mt-4 max-w-3xl leading-7 text-slate-600">{product.overview}</p>
          </section>
          <div className="mt-8 border-l-2 border-red-700 pl-5">
            <p className="text-sm text-slate-600">Mẫu máy tham khảo</p>
            <h2 className="my-2 text-2xl font-semibold text-slate-950">{study.model}</h2>
            <a className="text-sm font-medium text-red-800" href={study.source} target="_blank" rel="noreferrer">Tài liệu sản phẩm ↗</a>
          </div>
          <div className="divide-y divide-slate-200">
            {productDetailSections.slice(1, 5).map((section, index) => <section className="scroll-mt-28 py-8" id={section.id} key={section.id}>
              <p className="font-mono text-xs uppercase tracking-[.15em] text-vietmed-800">0{index + 2} / Tìm hiểu thiết bị</p><h2 className="mt-3 text-xl font-semibold text-slate-950">{section.title}</h2>
              <p className="mt-3 max-w-prose leading-7 text-slate-600">{study[section.id]}</p>
            </section>)}
          </div>

          <section className="scroll-mt-28 border-y border-slate-200 py-9" id="learning">
            <p className="font-mono text-xs uppercase tracking-[.15em] text-vietmed-800">06 / Nội dung đang tìm hiểu</p><h2 className="mt-3 text-2xl font-semibold text-slate-950">Chủ đề tự học</h2><p className="mt-3 leading-7 text-slate-600">Tôi tập trung vào các nội dung sau khi đọc tài liệu của từng mẫu máy.</p>
            <ol className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">{product.topics.map((topic, index) => <li className="flex gap-3 text-sm leading-6 text-slate-700" key={topic}><span className="font-mono text-xs text-vietmed-800">0{index + 1}</span><span>{topic}</span></li>)}</ol>
          </section>
          <section className="scroll-mt-28 py-9" id="assessment">
            <h2 className="text-2xl font-semibold text-slate-950">Tự đánh giá</h2>
            <p className="mt-3 leading-7 text-slate-600">{study.experience ?? "Đến nay, tôi chủ yếu tìm hiểu nhóm thiết bị này qua tài liệu. Bước tiếp theo là thực hành trên máy dưới sự hướng dẫn của kỹ sư phụ trách."}</p>
          </section>
          {evidence.length > 0 && <section className="scroll-mt-28 border-t border-slate-200 py-9" id="evidence">
            <h2 className="text-2xl font-semibold text-slate-950">Minh chứng tại hiện trường</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {evidence.map(photo => <figure key={photo.src}>
                <a href={photo.src}><img className="aspect-square w-full rounded-lg object-cover" src={previews[photo.src]?.src ?? photo.src} alt={photo.alt} loading="lazy" /></a>
                <figcaption className="mt-3 text-sm text-slate-600">{photo.model} · {photo.title}</figcaption>
              </figure>)}
            </div>
          </section>}
        </div>

        <aside className="h-fit border-t-2 border-medical-navy bg-slate-50 p-5 lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-[.12em] text-slate-500">Trong trang này</p><nav className="mt-4 grid gap-1">{productDetailSections.map((section) => <a className="px-2 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-vietmed-800" href={`#${section.id}`} key={section.id}>{section.title}</a>)}<a className="px-2 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-vietmed-800" href="#assessment">Tự đánh giá</a>{evidence.length > 0 && <a className="px-2 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-vietmed-800" href="#evidence">Minh chứng</a>}</nav>
          <div className="mt-5 border-t border-slate-200 pt-4"><p className="text-xs leading-5 text-slate-500">Thông số trên trang áp dụng cho mẫu máy tham khảo. Cấu hình tại từng cơ sở có thể khác nhau.</p></div>
        </aside>
      </div>

      <nav className="flex flex-wrap justify-between gap-4 border-t border-slate-200 pt-6" aria-label="Điều hướng nhóm sản phẩm">
        <a className="text-sm font-semibold text-vietmed-800 hover:text-vietmed-900" href="/#products">← Tất cả nhóm thiết bị</a>
        <a className="text-sm font-semibold text-vietmed-800 hover:text-vietmed-900" href="/#thank-you">Về cuối báo cáo ↓</a>
      </nav>
    </main>
  );
}
