import SectionHeading from "../components/SectionHeading.jsx";

const stages = [
  { label: "Short-term", period: "Trước mắt", goals: ["Củng cố kiến thức các nhóm thiết bị đang tiếp xúc.", "Hệ thống hóa nội dung học theo model và tài liệu được cung cấp."] },
  { label: "Mid-term", period: "Tiếp theo", goals: ["Tăng trải nghiệm với thiết bị thực tế và công việc hiện trường.", "Phát triển năng lực hỗ trợ chuyên môn dưới hướng dẫn của đội ngũ."] },
  { label: "Long-term", period: "Dài hạn", goals: ["Xây dựng nền tảng chuyên môn vững chắc.", "Hướng tới khả năng xử lý công việc độc lập và đóng góp cho Vietmed."] },
];

export default function DirectionSection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-16 md:py-20" id="roadmap">
      <div data-reveal><SectionHeading kicker="12 / Định hướng nghề nghiệp" description="Kế hoạch phát triển trong thời gian tới, gắn với chuyên môn chẩn đoán hình ảnh và yêu cầu công việc tại Vietmed.">Học sâu hơn.<br />Đóng góp vững vàng hơn.</SectionHeading></div>
      <div className="grid gap-4 md:grid-cols-3" data-reveal>
        {stages.map((stage, index) => <article className={`flex min-h-72 flex-col border-t-2 p-6 sm:p-7 ${index === 1 ? "border-vietmed-700 bg-vietmed-50/60" : "border-slate-300 bg-slate-50/70"}`} key={stage.label}>
          <span className="font-mono text-xs font-semibold uppercase tracking-[.14em] text-vietmed-800">0{index + 1} / {stage.label}</span><h3 className="mt-3 text-xl font-semibold text-slate-950">{stage.period}</h3><ul className="mt-5 space-y-3">{stage.goals.map((goal) => <li className="flex gap-3 text-sm leading-6 text-slate-600" key={goal}><span className="text-vietmed-700">—</span><span>{goal}</span></li>)}</ul>
        </article>)}
      </div>
      <p className="mt-5 text-xs text-slate-500">Các mốc là định hướng tham khảo, có thể điều chỉnh theo kế hoạch thực tế và yêu cầu công việc.</p>
    </section>
  );
}
