import { installationImages } from "../data/portfolio.js";
import { productDetailSections } from "../data/productDetails.js";

function Breadcrumb({ title }) {
  return <nav className="mb-8 text-sm text-slate-500" aria-label="Breadcrumb"><a className="hover:text-vietmed-800" href="/#home">Trang chủ</a><span className="mx-2 text-slate-300">/</span><a className="hover:text-vietmed-800" href="/#products">Nhóm sản phẩm</a><span className="mx-2 text-slate-300">/</span><span className="font-medium text-slate-800" aria-current="page">{title}</span></nav>;
}

function ImagePlaceholder({ compact = false }) {
  return <div className={`grid place-items-center border border-dashed border-slate-300 bg-slate-50 text-center ${compact ? "min-h-48" : "min-h-[340px]"}`}>
    <div className="max-w-xs px-6 py-8"><span className="font-mono text-xs uppercase tracking-[.15em] text-vietmed-800">Vietmed · Product file</span><p className="mt-3 text-sm font-medium text-slate-700">Ảnh thiết bị sẽ được bổ sung</p><p className="mt-1 text-xs leading-5 text-slate-500">Ưu tiên ảnh thực tế hoặc hình sản phẩm từ tài liệu chính thức.</p></div>
  </div>;
}

function PendingPanel({ title, description = "Chờ bổ sung theo tài liệu của model cụ thể." }) {
  return <div className="mt-5 border-l-2 border-vietmed-300 bg-vietmed-50/60 px-5 py-4"><p className="text-sm font-semibold text-slate-800">{title}</p><p className="mt-1 text-sm leading-6 text-slate-600">{description}</p></div>;
}

export default function ProductDetailPage({ product }) {
  const evidence = product.category === "ultrasound" ? installationImages : [];
  return (
    <main className="mx-auto max-w-[1160px] px-4 pb-20 pt-8 sm:px-6">
      <Breadcrumb title={product.title} />
      <section className="grid gap-8 border-b border-slate-200 pb-12 lg:grid-cols-[1fr_.9fr] lg:items-center" aria-labelledby="product-title">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[.16em] text-vietmed-800">Product knowledge · {product.brand}</p>
          <h1 id="product-title" className="mt-4 text-4xl font-semibold leading-tight tracking-[-.045em] text-slate-950 sm:text-5xl">{product.title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">{product.subtitle}</p>
          <div className="mt-7 flex flex-wrap gap-2">{product.models.map((model) => <span className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700" key={model}>{model}</span>)}</div>
          <a className="mt-7 inline-flex items-center gap-2 border-b border-vietmed-300 pb-1 text-sm font-semibold text-vietmed-800 hover:border-vietmed-800" href={product.sourceHref} target="_blank" rel="noreferrer">Đối chiếu danh mục Vietmed ↗</a>
        </div>
        <div className="overflow-hidden bg-white">{product.image ? <img className="max-h-[440px] w-full object-contain" src={product.image} alt={product.imageAlt} /> : <ImagePlaceholder />}</div>
      </section>

      <div className="grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          <section id="overview" className="scroll-mt-28 border-b border-slate-200 pb-10">
            <p className="font-mono text-xs uppercase tracking-[.15em] text-vietmed-800">01 / Overview</p><h2 className="mt-3 text-2xl font-semibold text-slate-950">Tổng quan nhóm thiết bị</h2><p className="mt-4 max-w-3xl leading-7 text-slate-600">{product.overview}</p>
          </section>
          <div className="divide-y divide-slate-200">
            {productDetailSections.slice(1, 5).map((section, index) => <section className="scroll-mt-28 py-8" id={section.id} key={section.id}>
              <p className="font-mono text-xs uppercase tracking-[.15em] text-vietmed-800">0{index + 2} / Product study</p><h2 className="mt-3 text-xl font-semibold text-slate-950">{section.title}</h2>
              <PendingPanel title="Cần tài liệu model cụ thể" description={`Bổ sung nội dung về ${product.topics[index + 1] ?? section.title.toLowerCase()} sau khi đối chiếu tài liệu hướng dẫn sử dụng hoặc tài liệu đào tạo.`} />
            </section>)}
          </div>

          <section className="scroll-mt-28 border-y border-slate-200 py-9" id="learning">
            <p className="font-mono text-xs uppercase tracking-[.15em] text-vietmed-800">06 / Learning agenda</p><h2 className="mt-3 text-2xl font-semibold text-slate-950">Nội dung cần tìm hiểu</h2><p className="mt-3 leading-7 text-slate-600">Danh sách câu hỏi học tập, chưa phải kết luận về mức độ nắm vững kiến thức.</p>
            <ol className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">{product.topics.map((topic, index) => <li className="flex gap-3 text-sm leading-6 text-slate-700" key={topic}><span className="font-mono text-xs text-vietmed-800">0{index + 1}</span><span>{topic}</span></li>)}</ol>
            <PendingPanel title="Ghi chép tiếp thu" description="Chờ bổ sung ghi chép cá nhân, ví dụ thực tế và nội dung đã được người hướng dẫn xác nhận." />
          </section>

          <section className="scroll-mt-28 py-9" id="assessment">
            <p className="font-mono text-xs uppercase tracking-[.15em] text-vietmed-800">07 / Self review</p><h2 className="mt-3 text-2xl font-semibold text-slate-950">Tự đánh giá mức độ tìm hiểu</h2><div className="mt-5 flex flex-wrap items-center gap-3"><span className="border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">Chưa tự đánh giá</span><span className="text-sm text-slate-500">Chờ bạn cung cấp ví dụ hoặc mức độ phù hợp.</span></div>
          </section>

          <section className="scroll-mt-28 border-t border-slate-200 py-9" id="evidence">
            <p className="font-mono text-xs uppercase tracking-[.15em] text-vietmed-800">08 / Evidence</p><h2 className="mt-3 text-2xl font-semibold text-slate-950">Hình ảnh & tài liệu minh chứng</h2>
            {evidence.length ? <div className="mt-6 grid gap-4 sm:grid-cols-3">{evidence.map((photo) => <figure className="overflow-hidden border border-slate-200 bg-white" key={photo.src}><img className="aspect-square w-full object-cover" src={photo.src} alt={photo.alt} loading="lazy" /><figcaption className="p-3 text-xs font-medium text-slate-600">{photo.model} · {photo.title}</figcaption></figure>)}</div> : <div className="mt-5"><ImagePlaceholder compact /></div>}
            <p className="mt-4 text-xs text-slate-500">Ảnh tại trang cá nhân được giữ làm minh chứng trải nghiệm. Tài liệu kỹ thuật cần bổ sung sau.</p>
          </section>
        </div>

        <aside className="h-fit border-t-2 border-medical-navy bg-slate-50 p-5 lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-[.12em] text-slate-500">Trong trang này</p><nav className="mt-4 grid gap-1">{productDetailSections.map((section) => <a className="px-2 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-vietmed-800" href={`#${section.id}`} key={section.id}>{section.title}</a>)}<a className="px-2 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-vietmed-800" href="#assessment">Tự đánh giá</a><a className="px-2 py-2 text-sm text-slate-600 transition hover:bg-white hover:text-vietmed-800" href="#evidence">Minh chứng</a></nav>
          <div className="mt-5 border-t border-slate-200 pt-4"><p className="text-xs leading-5 text-slate-500">Nội dung chuyên môn sẽ được hoàn thiện theo đúng tài liệu thiết bị và quá trình học thực tế.</p></div>
        </aside>
      </div>

      <nav className="flex flex-wrap justify-between gap-4 border-t border-slate-200 pt-6" aria-label="Điều hướng nhóm sản phẩm">
        <a className="text-sm font-semibold text-vietmed-800 hover:text-vietmed-900" href="/#products">← Tất cả nhóm thiết bị</a>
        <a className="text-sm font-semibold text-vietmed-800 hover:text-vietmed-900" href="/#thank-you">Về cuối báo cáo ↓</a>
      </nav>
    </main>
  );
}
