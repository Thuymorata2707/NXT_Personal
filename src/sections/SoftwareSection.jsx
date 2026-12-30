import { useRef } from "react";
import SectionHeading from "../components/SectionHeading.jsx";

export const project = {
  title: "Phần mềm quản lý kỹ thuật Vietmed",
  intro: "Khi một máy đã được bàn giao, kỹ sư cần biết máy ở đâu, ai phụ trách và lần gần nhất đã xử lý việc gì. Tôi phát triển ứng dụng web để kết nối hồ sơ máy với các phiếu công việc.",
  image: "/optimized/dashboard-demo.webp",
  features: [
    ["Tra cứu thiết bị", "Tìm máy theo số sê-ri, xem cơ sở sử dụng, cấu hình và lịch sử lắp đặt, sửa chữa, bảo trì."],
    ["Điều phối công việc", "Giao phiếu cho kỹ sư, theo dõi tiến độ và duyệt báo cáo. Với máy demo, theo dõi cả ngày giao và hạn thu hồi."],
    ["Theo dõi khối lượng", "Lọc theo khoảng ngày để so sánh số phiếu theo nghiệp vụ và theo từng kỹ sư."],
  ],
};

export default function SoftwareSection() {
  const dialog = useRef(null);
  const video = useRef(null);
  const showDemo = () => {
    dialog.current.showModal();
    video.current.currentTime = 0;
    video.current.play().catch(() => { /* Trình duyệt có thể yêu cầu nhấn nút phát. */ });
  };
  return <section id="software" className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12 md:py-16">
    <SectionHeading kicker="Dự án đang phát triển" description={project.intro}>{project.title}</SectionHeading>
    <div className="grid items-center gap-8 lg:grid-cols-[1.65fr_1fr]" data-reveal>
      <figure>
        <button className="block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-slate-200" onClick={showDemo} aria-label="Xem demo màn hình Tổng quan">
          <img src={project.image} alt="Biểu đồ công việc theo ngày và theo kỹ sư" width="1366" height="830" loading="lazy"/>
        </button>
        <figcaption className="mt-3 flex flex-wrap gap-2 justify-between text-sm text-slate-500">Màn hình Tổng quan · Dữ liệu minh họa
          <button className="cursor-pointer font-semibold text-red-700" onClick={showDemo}>Xem demo ↗</button>
        </figcaption>
      </figure>
      <div>
        {project.features.map(([name, text]) => <article key={name} className="border-t border-slate-200 py-4">
          <h3 className="text-lg font-semibold text-slate-950">{name}</h3>
          <p className="mt-1 leading-7 text-slate-600">{text}</p>
        </article>)}
        <p className="font-mono text-sm text-red-700">React · NestJS · Prisma</p>
      </div>
    </div>
    <dialog ref={dialog} onClose={() => video.current.pause()} aria-label="Tổng quan với dữ liệu minh họa" className="m-auto max-w-[96vw] rounded-xl bg-white p-3 text-slate-900 backdrop:bg-black/70">
      <div className="mb-2 flex items-center justify-between gap-3 text-sm">Dữ liệu minh họa
        <button className="cursor-pointer p-2 font-semibold" onClick={() => dialog.current.close()}>Đóng ×</button>
      </div>
      <video ref={video} controls playsInline muted preload="none" src="/dashboard-demo.mp4" poster={project.image}
        aria-label="Xem số phiếu theo từng ngày trên biểu đồ công việc" className="max-h-[78dvh] w-[min(88vw,1366px)] object-contain" />
    </dialog>
  </section>;
}
