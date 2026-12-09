import SectionHeading from "../components/SectionHeading.jsx";

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-16 md:py-20" id="about">
      <div data-reveal>
        <SectionHeading kicker="02 / About me" description="Nguyễn Xuân Thuỷ · Kỹ sư Chẩn đoán hình ảnh · Vietmed, Hà Nội · Giai đoạn học việc và thử việc 2025–2026.">
          Hiểu hệ thống.<br />Học từ hiện trường.
        </SectionHeading>
      </div>
      <div className="grid gap-5 md:grid-cols-[.82fr_1.18fr]" data-reveal>
        <div className="flex min-h-60 flex-col justify-between rounded-3xl border border-red-100 bg-red-50/70 p-7">
          <p className="text-2xl leading-snug tracking-tight text-slate-900 sm:text-3xl">“Quan sát cấu trúc. Nắm quy trình. Học từ trải nghiệm thực tế.”</p>
          <span className="mt-8 block text-sm font-medium text-slate-500">Nguyễn Xuân Thuỷ · Vietmed</span>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-7 text-slate-600 shadow-sm">
          <p>Tôi quan tâm đến cách các thành phần kết nối thành một hệ thống và cách quy trình giúp thiết bị được triển khai hiệu quả. Cách nhìn có cấu trúc này định hình hành trình học kỹ thuật của tôi tại Vietmed.</p>
          <p className="mt-4">Từ việc tìm hiểu sản phẩm và quy trình hàng hóa đến hỗ trợ các anh kỹ thuật trong những chuyến lắp đặt, tôi đang tích lũy kiến thức về thiết bị chẩn đoán hình ảnh và VLTL–PHCN.</p>
          <p className="mt-4 font-medium text-red-800">Tốt nghiệp loại Giỏi · Tháng 04/2025</p>
          <div className="mt-5 rounded-2xl bg-slate-50 p-4"><span className="text-xs font-semibold uppercase tracking-[.12em] text-red-700">Mục tiêu ban đầu</span><p className="mt-2 text-sm leading-6 text-slate-600">Làm quen với sản phẩm và quy trình Vietmed, sau đó từng bước tích lũy trải nghiệm trong công việc kỹ thuật.</p></div>
        </div>
      </div>
    </section>
  );
}
