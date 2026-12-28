const areas = [
  ["Đào tạo sản phẩm", "Tôi mong được tham gia các khóa đào tạo chuyên sâu do Vietmed và các hãng tổ chức."],
  ["Kinh nghiệm hiện trường", "Tôi muốn tham gia thêm các dự án lắp đặt, bảo trì và xử lý sự cố cùng kỹ sư phụ trách."],
  ["Tư vấn khách hàng", "Tôi cần rèn cách đặt câu hỏi để hiểu nhu cầu của từng chuyên khoa trước khi đề xuất cấu hình."],
  ["Thiết bị xét nghiệm", "Tôi muốn tìm hiểu nguyên lý và cấu tạo của máy xét nghiệm để mở rộng chuyên môn."],
  ["Ứng dụng công nghệ", "Tôi đề xuất phát triển phần mềm và website hỗ trợ các phòng ban theo dõi công việc."],
  ["Đánh giá định kỳ", "Tôi mong nhận được phản hồi định kỳ từ người phụ trách để biết mình cần cải thiện kỹ năng nào."],
];

export const lessons = [
  ["Hiểu thiết bị và ứng dụng", "Để tư vấn cấu hình phù hợp, tôi cần hiểu nguyên lý máy, kiến thức giải phẫu và cách từng chuyên khoa sử dụng thiết bị."],
  ["Lắng nghe khách hàng", "Tôi học được rằng hỗ trợ kỹ thuật bắt đầu từ việc lắng nghe người sử dụng và theo sát vấn đề họ gặp phải."],
  ["Giữ tác phong chuyên nghiệp", "Từ các anh chị đi trước, tôi học cách chuẩn bị chu đáo, phối hợp với đồng nghiệp và chủ động học hỏi khi gặp việc khó."],
];

export const stages = [
  { period: "Chuyên sâu về hình ảnh", goals: ["Học sâu về nguyên lý máy, giải phẫu và ứng dụng lâm sàng.", "Thực hành để từng bước làm việc độc lập."] },
  { period: "Mở rộng chuyên môn", goals: ["Học thêm về xét nghiệm, bảo trì và xử lý sự cố.", "Xin góp ý định kỳ từ kỹ sư phụ trách."] },
  { period: "Ứng dụng công nghệ số", goals: ["Khảo sát nhu cầu của các phòng ban.", "Phát triển phần mềm và website hỗ trợ quản lý công việc."] },
];

export default function EducationSection() {
  return (
    <section className="education-section mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12 md:py-16" id="education">
      <div data-reveal>
        <header className="education-intro">
          <div className="education-intro__title">
            <p className="education-intro__kicker">Định hướng và phát triển</p>
            <h2>Học vấn và<br /><span>mục tiêu tại Vietmed</span></h2>
          </div>
          <p className="education-intro__description">Tôi muốn trở thành kỹ sư chẩn đoán hình ảnh có thể làm việc độc lập, sau đó mở rộng sang thiết bị xét nghiệm và phát triển công cụ số cho Vietmed.</p>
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
          <div className="education-credential__date"><span>03/2026 – 12/2026</span></div>
          <div className="education-credential__copy">
            <h3>Học việc và thử việc tại Vietmed</h3>
            <p>Tham gia lắp đặt, tìm hiểu cấu hình máy siêu âm và hỗ trợ hướng dẫn sử dụng tại cơ sở y tế.</p>
          </div>
        </article>
      </div>

      <div id="growth" className="scroll-mt-28 pt-9" data-reveal>
        <h3 className="education-subheading">Đề xuất sau thời gian thử việc</h3>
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
        <h3 className="education-subheading">Lộ trình phát triển tại Vietmed</h3>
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
        <summary>Bài học từ Ban Lãnh đạo <span aria-hidden="true">+</span></summary>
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
