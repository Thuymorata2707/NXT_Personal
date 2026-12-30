// 06 · Học vấn, đề xuất và định hướng
import { aboutProfile } from "./02-AboutSection.jsx";

const content = {
  kicker: "Học vấn và định hướng",
  title: "Kế hoạch bồi dưỡng",
  accent: "chuyên môn",
  intro: "Mục tiêu trước mắt là có thể tự lắp đặt và kiểm tra máy siêu âm trong phạm vi được giao. Hai kỹ năng cần ưu tiên là xác định nguyên nhân sự cố và tư vấn cấu hình theo nhu cầu sử dụng.",
  degree: "Tốt nghiệp loại Giỏi",
  school: "Trường Đại học Điện lực · 04/2026",
  placement: "Học việc và thử việc tại Vietmed",
  experience: "Hỗ trợ lắp đặt thiết bị chẩn đoán hình ảnh và thực hành trên máy siêu âm, máy vật lý trị liệu.",
  suggestions: "Đề xuất đào tạo và thực hành",
  roadmap: "Lộ trình dự kiến sau thử việc",
  lessons: "Phương pháp tự học sau mỗi lần thực hành",
};

const areas = [
  ["Đào tạo sản phẩm", "Tham gia các buổi đào tạo của công ty và hãng. Chuẩn bị câu hỏi từ những chức năng chưa rõ khi đọc tài liệu."],
  ["Bảo trì và sửa chữa", "Tham gia các ca bảo trì cùng kỹ sư phụ trách để học cách nhận diện bất thường và khoanh vùng nguyên nhân."],
  ["Tư vấn cấu hình", "Dựa trên yêu cầu của từng khoa, lập danh sách đầu dò và phần mềm cần thiết để kỹ sư phụ trách góp ý."],
  ["Thiết bị xét nghiệm", "Tìm hiểu máy sinh hóa tự động theo từng khâu, từ hút mẫu, trộn mẫu đến đo quang và trả kết quả."],
  ["Ứng dụng công nghệ thông tin", "Trao đổi với phòng Kỹ thuật về nhu cầu theo dõi lịch lắp đặt, bảo trì và tình trạng xử lý từng máy."],
  ["Đánh giá định kỳ", "Đề nghị kỹ sư phụ trách nhận xét từng thao tác, xác định phần có thể tự thực hiện và phần cần luyện thêm."],
];

export const lessons = [
  ["Ghi chép theo mẫu máy", "Ghi lại cấu hình, thao tác đã thực hiện, kết quả quan sát được và các điểm chưa giải thích được."],
  ["Đối chiếu với tài liệu", "Tra lại chức năng và thông số trong tài liệu của hãng. Đánh dấu các điểm khác với cấu hình máy thực tế."],
  ["Trao đổi và thực hành lại", "Nhờ kỹ sư phụ trách giải thích các điểm còn vướng, sau đó thực hiện lại thao tác và so sánh kết quả."],
];

export const stages = [
  { period: "3 tháng đầu", goals: ["Lập bảng đối chiếu đầu dò và cấu hình theo mẫu máy.", "Thực hành kiểm tra sau lắp đặt cùng kỹ sư phụ trách."] },
  { period: "Đến tháng thứ 6", goals: ["Tham gia các ca bảo trì, ghi nhận hiện tượng và từng bước kiểm tra.", "Trao đổi kết quả với kỹ sư hướng dẫn."] },
  { period: "Đến tháng thứ 12", goals: ["Đề nghị đánh giá khả năng lắp đặt độc lập trong phạm vi được giao.", "Hoàn thiện phần mềm theo góp ý của phòng Kỹ thuật."] },
];

export default function EducationSection() {
  return (
    <section className="education-section mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12 md:py-16" id="education">
      <div data-reveal>
        <header className="education-intro">
          <div className="education-intro__title">
            <p className="education-intro__kicker">{content.kicker}</p>
            <h2>{content.title}<br /><span>{content.accent}</span></h2>
          </div>
          <p className="education-intro__description">{content.intro}</p>
        </header>
      </div>

      <div className="education-credentials" data-reveal>
        <article className="education-credential education-credential--primary">
          <div className="education-credential__date"><span>Học vấn</span><strong>04<span>/</span>2026</strong></div>
          <div className="education-credential__copy">
            <h3>{content.degree}</h3>
            <p>{content.school}</p>
          </div>
        </article>
        <article className="education-credential education-credential--secondary">
          <div className="education-credential__date"><span>{aboutProfile.period}</span></div>
          <div className="education-credential__copy">
            <h3>{content.placement}</h3>
            <p>{content.experience}</p>
          </div>
        </article>
      </div>

      <div id="growth" className="scroll-mt-28 pt-9" data-reveal>
        <h3 className="education-subheading">{content.suggestions}</h3>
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
        <h3 className="education-subheading">{content.roadmap}</h3>
        <div className="education-roadmap">
          {stages.map((stage, index) => (
            <article className={`education-stage ${index === 0 ? "is-current" : ""}`} key={stage.period}>
              <div className="education-stage__heading"><span>0{index + 1}</span><h4>{stage.period}</h4></div>
              <ul>
                {stage.goals.map((goal) => <li key={goal}>{goal}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <details id="lessons" className="education-lessons scroll-mt-28">
        <summary>{content.lessons} <span aria-hidden="true">+</span></summary>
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
