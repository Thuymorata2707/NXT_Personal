export default function ThankYouSection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 pb-20 pt-10 md:pb-24" id="thank-you">
      <div className="grid gap-8 border-y border-slate-200 py-10 md:grid-cols-[1fr_auto] md:items-end md:py-14" data-reveal>
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[.18em] text-vietmed-800">15 / Lời cảm ơn</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-[-.045em] text-slate-950 sm:text-5xl">Trân trọng cảm ơn<br />Vietmed và các anh chị.</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">Xin cảm ơn Ban Giám đốc, người hướng dẫn và các đồng nghiệp đã tận tình đồng hành, chia sẻ kinh nghiệm cùng tôi trong quá trình học việc và thử việc.</p>
        </div>
        <div className="md:text-right"><p className="text-sm font-semibold text-slate-950">Nguyễn Xuân Thuỷ</p><p className="mt-1 text-sm text-slate-500">Kỹ sư Chẩn đoán hình ảnh · Vietmed</p><a className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-vietmed-800 hover:text-vietmed-900" href="#home">Trở về đầu trang ↑</a></div>
      </div>
    </section>
  );
}
