const areas = [
  ["Kiến thức chuyên môn", "Hệ thống hóa kiến thức về từng nhóm thiết bị, cấu hình, nguyên lý và quy trình triển khai."],
  ["Kỹ năng kỹ thuật", "Tích lũy kinh nghiệm qua nhiệm vụ được giao và những lần đồng hành cùng đội Kỹ thuật."],
  ["Giao tiếp & phối hợp", "Trao đổi rõ ràng, tiếp nhận hướng dẫn và phối hợp hiệu quả với đồng nghiệp."],
  ["Tư duy hệ thống", "Xem xét mối liên hệ giữa thiết bị, quy trình triển khai và nhu cầu sử dụng."],
  ["Tác phong", "Chuẩn bị chu đáo, làm việc cẩn trọng và có trách nhiệm với từng nhiệm vụ."],
  ["Khả năng tự học", "Ghi lại câu hỏi, tra cứu tài liệu và hệ thống hóa kiến thức sau mỗi trải nghiệm."],
];

const lessons = [
  ["Điều cần củng cố", "Đào sâu kiến thức về từng dòng máy, cấu hình và tình huống triển khai thực tế."],
  ["Cách tiếp tục học", "Ghi chép quy trình, chủ động trao đổi khi cần làm rõ và đối chiếu kiến thức với tài liệu sản phẩm."],
  ["Bài học rút ra", "Công việc kỹ thuật cần sự chuẩn bị chu đáo, phối hợp nhịp nhàng và cẩn trọng ở mỗi khâu."],
];

const stages = [
  { period: "Trước mắt", goals: ["Củng cố kiến thức về các nhóm thiết bị đang tìm hiểu.", "Hệ thống hóa nội dung theo từng mẫu máy và tài liệu hướng dẫn."] },
  { period: "Trung hạn", goals: ["Mở rộng trải nghiệm với thiết bị và công việc tại hiện trường.", "Nâng cao khả năng hỗ trợ chuyên môn cùng đội ngũ."] },
  { period: "Dài hạn", goals: ["Xây dựng nền tảng chuyên môn vững chắc.", "Từng bước đảm nhận công việc độc lập và đóng góp cho Vietmed."] },
];

export default function EducationSection() {
  return (
    <section className="education-section mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12 md:py-16" id="education">
      <div data-reveal>
        <header className="education-intro">
          <div className="education-intro__title">
            <p className="education-intro__kicker">Học vấn và phát triển</p>
            <h2>Học tập, trưởng thành<br /><span>và định hướng.</span></h2>
          </div>
          <p className="education-intro__description">Nền tảng học vấn và những kỹ năng tôi đang phát triển trên hành trình làm việc tại Vietmed.</p>
        </header>
      </div>

      <div className="education-credentials" data-reveal>
        <article className="education-credential education-credential--primary">
          <div className="education-credential__date"><span>Học vấn</span><strong>04<span>/</span>2026</strong></div>
          <div className="education-credential__copy">
            <h3>Tốt nghiệp loại Giỏi</h3>
            <p>Trường Đại học Điện lực · 04/2026</p>
          </div>
        </article>
        <article className="education-credential education-credential--secondary">
          <div className="education-credential__date"><span>Đào tạo chuyên môn</span></div>
          <div className="education-credential__copy">
            <h3>Chứng nhận và đào tạo thiết bị</h3>
            <p>Thông tin các khóa học và chứng nhận chuyên môn sẽ được cập nhật theo hồ sơ thực tế.</p>
          </div>
        </article>
      </div>

      <div id="growth" className="scroll-mt-28 pt-9" data-reveal>
        <h3 className="education-subheading">Năng lực đang rèn luyện</h3>
        <div className="education-areas">
          {areas.map(([title, text], index) => (
            <article className="education-area" key={title}>
              <span className="education-area__number">0{index + 1}</span>
              <h4>{title}</h4>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>

      <div id="roadmap" className="scroll-mt-28 pt-9" data-reveal>
        <h3 className="education-subheading">Định hướng nghề nghiệp</h3>
        <div className="education-roadmap">
          {stages.map((stage, index) => (
            <article className={`education-stage ${index === 1 ? "is-current" : ""}`} key={stage.period}>
              <div className="education-stage__heading"><span>0{index + 1}</span><h4>{stage.period}</h4></div>
              <ul>
                {stage.goals.map((goal) => <li key={goal}>{goal}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <details id="lessons" className="education-lessons scroll-mt-28">
        <summary>Bài học kinh nghiệm <span aria-hidden="true">+</span></summary>
        <div className="education-lessons__grid">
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
