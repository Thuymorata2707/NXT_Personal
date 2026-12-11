import SectionHeading from "../components/SectionHeading.jsx";

const areas = [
  ["Kiến thức chuyên môn", "Hệ thống hóa kiến thức theo nhóm thiết bị, cấu hình, nguyên lý và quy trình triển khai."],
  ["Kỹ năng kỹ thuật", "Tiếp tục tích lũy trải nghiệm qua công việc được phân công và những lần đồng hành cùng đội kỹ thuật."],
  ["Giao tiếp & phối hợp", "Rèn luyện trao đổi rõ ràng, tiếp nhận hướng dẫn và phối hợp trong công việc với đồng nghiệp."],
  ["Tư duy hệ thống", "Kết nối cấu trúc thiết bị, quy trình triển khai và nhu cầu sử dụng khi tiếp cận một công việc."],
  ["Tác phong", "Duy trì sự cẩn trọng, chuẩn bị đầy đủ và tinh thần trách nhiệm trong các nhiệm vụ được giao."],
  ["Khả năng tự học", "Ghi chép câu hỏi, tra cứu tài liệu và tổng hợp kiến thức sau mỗi trải nghiệm."],
];

const lessons = [
  ["Điều cần củng cố", "Kiến thức thiết bị cần được đào sâu theo từng dòng máy, cấu hình và tình huống triển khai thực tế."],
  ["Cách tiếp tục học", "Ghi chép quy trình, chủ động hỏi khi chưa rõ và đối chiếu nội dung đã học với tài liệu sản phẩm."],
  ["Bài học rút ra", "Công việc kỹ thuật đòi hỏi sự chuẩn bị, phối hợp và cẩn trọng từ khâu sản phẩm đến hỗ trợ tại cơ sở."],
];

const stages = [
  { period: "Trước mắt", goals: ["Củng cố kiến thức các nhóm thiết bị đang tiếp xúc.", "Hệ thống hóa nội dung học theo model và tài liệu được cung cấp."] },
  { period: "Tiếp theo", goals: ["Tăng trải nghiệm với thiết bị thực tế và công việc hiện trường.", "Phát triển năng lực hỗ trợ chuyên môn dưới hướng dẫn của đội ngũ."] },
  { period: "Dài hạn", goals: ["Xây dựng nền tảng chuyên môn vững chắc.", "Hướng tới khả năng xử lý công việc độc lập và đóng góp cho Vietmed."] },
];

export default function EducationSection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-16 md:py-20" id="education">
      <div data-reveal>
        <SectionHeading kicker="Học vấn và phát triển" description="Nền tảng đã có, kỹ năng đang rèn luyện và định hướng chuyên môn tại Vietmed.">
          Học tập, trưởng thành<br />và định hướng.
        </SectionHeading>
      </div>

      <div className="grid gap-3 md:grid-cols-[.8fr_1.2fr]" data-reveal>
        <article className="flex min-h-40 flex-col justify-between bg-red-700 p-5 text-white sm:p-6">
          <span className="font-mono text-xs uppercase tracking-[.16em] text-red-100">Học vấn · 04/2025</span>
          <div className="mt-6">
            <h3 className="text-xl font-semibold tracking-tight">Tốt nghiệp loại Giỏi</h3>
            <p className="mt-1 text-sm text-red-100">Bằng tốt nghiệp · Tháng 04/2025</p>
          </div>
        </article>
        <article className="flex min-h-40 flex-col justify-between border border-slate-200 bg-white p-5 sm:p-6">
          <span className="font-mono text-xs uppercase tracking-[.16em] text-red-700">Đào tạo chuyên môn</span>
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-slate-950">Chứng nhận và đào tạo thiết bị</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">Bổ sung khóa học, đơn vị đào tạo và thời gian theo chứng nhận thực tế.</p>
          </div>
        </article>
      </div>

      <div id="growth" className="scroll-mt-28 pt-9" data-reveal>
        <h3 className="mb-4 text-xl font-semibold tracking-tight text-slate-950">Năng lực đang rèn luyện</h3>
        <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map(([title, text]) => (
            <article className="border-t border-slate-200 pt-3" key={title}>
              <h4 className="font-semibold text-slate-950">{title}</h4>
              <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>

      <div id="roadmap" className="scroll-mt-28 pt-9" data-reveal>
        <h3 className="mb-4 text-xl font-semibold tracking-tight text-slate-950">Định hướng nghề nghiệp</h3>
        <div className="grid gap-3 md:grid-cols-3">
          {stages.map((stage, index) => (
            <article className={`border-t-2 p-5 ${index === 1 ? "border-vietmed-700 bg-vietmed-50/60" : "border-slate-300 bg-slate-50/70"}`} key={stage.period}>
              <h4 className="font-semibold text-slate-950">{stage.period}</h4>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                {stage.goals.map((goal) => <li className="flex gap-2" key={goal}><span className="text-vietmed-700">•</span><span>{goal}</span></li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <details id="lessons" className="scroll-mt-28 mt-5 border-y border-slate-200 py-4">
        <summary className="cursor-pointer font-semibold text-slate-900">Bài học kinh nghiệm</summary>
        <div className="grid gap-4 pt-4 md:grid-cols-3">
          {lessons.map(([title, text]) => (
            <article key={title}>
              <h4 className="font-semibold text-slate-950">{title}</h4>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </details>
    </section>
  );
}
