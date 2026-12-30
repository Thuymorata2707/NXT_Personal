// 04 · Hành trình, công việc và ghi chép
import Album from "../components/Album.jsx";
import { aboutProfile } from "./02-AboutSection.jsx";

const content = {
  title: "Công việc trong thời gian thử việc",
  intro: "Phạm vi công việc gồm chuẩn bị máy tại kho, phối hợp giao hàng và hỗ trợ kỹ thuật tại bệnh viện, phòng khám.",
  album: "Hoạt động tại Vietmed và các cơ sở y tế",
  projects: "Phương pháp học tập chuyên môn",
  topics: "Nội dung tự học",
};

export const workTimeline = [
  { step: "01", label: "Nội quy", title: "Tìm hiểu quy trình làm việc",
    description: "Đọc nội quy, quy chế của công ty và tìm hiểu trách nhiệm của từng bộ phận trong quá trình giao hàng, lắp đặt thiết bị." },
  { step: "02", label: "Tại kho", title: "Chuẩn bị và đóng gói thiết bị",
    description: "Nhận diện thân máy, đầu dò và phụ kiện theo từng cấu hình. Tham gia đóng gói và giao thiết bị cho khách hàng." },
  { step: "03", label: "Tại cơ sở y tế", title: "Hỗ trợ lắp đặt và hướng dẫn sử dụng",
    description: "Hỗ trợ kỹ sư lắp đặt máy siêu âm. Quan sát cách giới thiệu các phím chức năng và phối hợp hướng dẫn người dùng thao tác trên máy." },
  { step: "04", label: "Thực hành", title: "Cài đặt và điều chỉnh thông số",
    description: "Thực hành chọn bộ thông số cài sẵn, điều chỉnh hình ảnh siêu âm và sử dụng Doppler. Trên máy vật lý trị liệu, thực hành chọn chương trình dưới sự hướng dẫn của kỹ sư." },
  { step: "05", label: "Báo cáo", title: "Tổng hợp kết quả thử việc",
    description: "Hệ thống lại kiến thức theo từng nhóm thiết bị, đánh giá mức độ thực hành và xác định các kỹ năng cần rèn thêm, đặc biệt là kiểm tra và xử lý sự cố." },
];

const projects = [
  { number: "01", title: "Đọc tài liệu theo từng mẫu máy",
    description: "Tra cứu cấu tạo và chức năng từng bộ phận trong tài liệu của hãng. Đối chiếu danh mục đầu dò, phụ kiện với cấu hình thực tế tại cơ sở." },
  { number: "02", title: "Quan sát và thực hành trên máy",
    description: "Quan sát kỹ sư thao tác, sau đó thực hành lại trên cùng thiết bị. Với máy siêu âm, đối chiếu hình ảnh trước và sau khi chỉnh thông số để hiểu tác dụng của từng chức năng." },
  { number: "03", title: "Liên hệ với ứng dụng lâm sàng",
    description: "Kết hợp học giải phẫu với tìm hiểu đầu dò. So sánh vùng cần khảo sát, độ sâu và yêu cầu về hình ảnh trong siêu âm tổng quát, tim mạch và sản khoa." },
];

const topics = [
  "Đặc tính đầu dò, độ phân giải và độ xuyên sâu",
  "Các chế độ tạo ảnh và thông số Doppler",
  "Nguyên lý và ứng dụng của thiết bị vật lý trị liệu",
];

export default function JourneySection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12 md:py-16" id="journey">
      <div data-reveal>
        <div className="mb-10 max-w-3xl sm:mb-14">
            <p className="font-mono text-xs font-semibold uppercase tracking-[.17em] text-red-700">{aboutProfile.period}</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-.045em] text-slate-950 sm:text-5xl">{content.title}</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            {content.intro}
          </p>
        </div>
      </div>
      <ol className="work-timeline" data-reveal>
        {workTimeline.map((stage, index) => (
          <li className={`work-timeline-item ${index % 2 === 0 ? "is-left" : "is-right"}`} key={stage.step}>
            <span
              className={`work-timeline-marker ${index === workTimeline.length - 1 ? "is-current" : ""}`}
              aria-hidden="true"
            />
            <div className="work-timeline-card">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-700">{stage.step}</span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-red-700">{stage.label}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">{stage.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{stage.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-9 border-t border-slate-200 pt-8 md:mt-12 md:pt-10">
        <ProjectCards />
      </div>
      <BlogTopics />
    </section>
  );
}

function ProjectCards() {
  return (
    <>
      <div id="projects" className="scroll-mt-28">
        <h3 className="mb-5 text-xl font-semibold tracking-tight text-slate-950">{content.projects}</h3>
        <div className="grid gap-8 md:grid-cols-3" data-reveal>
          {projects.map((project) => (
            <article className="flex flex-col" key={project.number}>
              <h3 className="text-xl font-semibold tracking-tight text-slate-950">{project.title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{project.description}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

export function WorkAlbum() {
  return <section id="album" className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12">
      <div>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[.17em] text-red-700">Hình ảnh thực tế</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{content.album}</h2>
          </div>
        </div>
        <video controls playsInline preload="none" poster="/optimized/fieldwork-cover.webp" aria-label="Ảnh công việc từ kho đến cơ sở y tế" className="mx-auto mb-10 aspect-video w-full max-w-3xl rounded-2xl" src="/fieldwork.mp4" />
        <Album />
      </div>
  </section>;
}

function BlogTopics() {
  return (
    <details id="blog" className="scroll-mt-28 mt-5 border-y border-slate-200 py-4">
      <summary className="cursor-pointer font-semibold text-slate-900">{content.topics}</summary>
      <ol className="grid gap-2 pt-3 text-sm leading-6 text-slate-600 md:grid-cols-3">
        {topics.map((topic) => <li className="border-l-2 border-red-200 pl-3" key={topic}>{topic}</li>)}
      </ol>
    </details>
  );
}
