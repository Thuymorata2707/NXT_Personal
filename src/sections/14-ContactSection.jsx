import SectionHeading from "../components/SectionHeading.jsx";

const contactMethods = ["Email", "Điện thoại", "Mạng xã hội"];

export default function ContactSection() {
  return (
    <section
      className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-16 md:py-20"
      id="contact"
    >
      <div data-reveal>
        <SectionHeading
          kicker="Liên hệ"
          description="Thông tin kết nối và hồ sơ nghề nghiệp của Nguyễn Xuân Thuỷ."
        >
          Cùng trao đổi<br />
          về kỹ thuật y tế.
        </SectionHeading>
      </div>
      <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-3" data-reveal>
        {contactMethods.map((method) => (
          <div className="bg-white p-6 sm:p-7" key={method}>
            <span className="font-mono text-xs uppercase tracking-[.14em] text-red-700">{method}</span>
            <p className="mt-6 text-sm text-slate-500">Thông tin sẽ được bổ sung</p>
          </div>
        ))}
      </div>
      <button
        className="mt-5 inline-flex cursor-not-allowed items-center gap-3 border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-400"
        type="button"
        disabled
      >
        Tải CV <span aria-hidden="true">↓</span><span className="text-xs font-normal">Sẽ cập nhật</span>
      </button>
      <div id="thank-you" className="scroll-mt-28 mt-10 border-t border-slate-200 pt-7 md:mt-12">
        <p className="font-mono text-xs font-semibold uppercase tracking-[.18em] text-vietmed-800">Lời cảm ơn</p>
        <div className="mt-3 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h3 className="text-2xl font-semibold leading-tight tracking-[-.035em] text-slate-950 sm:text-3xl">Trân trọng cảm ơn Vietmed và các anh chị.</h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Cảm ơn Ban Giám đốc, người hướng dẫn và đồng nghiệp đã đồng hành, chia sẻ kinh nghiệm trong hành trình học việc và thử việc.</p>
          </div>
          <a className="font-semibold text-vietmed-800 hover:text-vietmed-900 md:text-right" href="#home">Trở về đầu trang ↑</a>
        </div>
      </div>
    </section>
  );
}
