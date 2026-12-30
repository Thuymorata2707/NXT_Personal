// 02 · Giới thiệu bản thân
import SectionHeading from "../components/SectionHeading.jsx";

export const aboutProfile = {
  name: "Nguyễn Xuân Thuỷ",
  role: "Kỹ sư Chẩn đoán hình ảnh",
  period: "03/2026 – 12/2026",
  location: "Vietmed · Hà Nội",
  portrait: "/optimized/avt_777.webp",
  introduction:
    "Khi học một mẫu máy, tôi bắt đầu từ tài liệu của hãng, đối chiếu từng bộ phận với thiết bị thực tế, sau đó quan sát kỹ sư thao tác và thực hành lại dưới sự hướng dẫn.",
  focus: [
    "Thiết bị chẩn đoán hình ảnh",
    "Hỗ trợ thiết bị xét nghiệm",
    "Ứng dụng CNTT cho quản lý kỹ thuật",
  ],
  strengths: [
    "Vận dụng tư duy hệ thống từ nền tảng công nghệ thông tin",
    "Chủ động tìm hiểu cấu tạo và quy trình vận hành của thiết bị",
    "Tìm kiếm cách ứng dụng công nghệ vào công việc thực tế",
  ],
  interests: "Thiết bị chẩn đoán hình ảnh · Công nghệ ứng dụng trong kỹ thuật y tế",
};

const content = {
  kicker: "Giới thiệu bản thân",
  title: "Từ công nghệ thông tin",
  accent: "đến thiết bị y tế",
  description: "Tốt nghiệp loại Giỏi tại Trường Đại học Điện lực vào tháng 4/2026. Hiện tôi tập trung vào thiết bị chẩn đoán hình ảnh tại Vietmed.",
  heading: "Tôi học cách vận hành máy siêu âm như thế nào?",
  focus: "Chẳng hạn, khi điều chỉnh hình ảnh siêu âm, tôi so sánh hình ảnh trước và sau mỗi lần thay đổi thông số để hiểu tác dụng của thao tác vừa thực hiện.",
  connect: "Trao đổi về chuyên môn, thiết bị y tế và công việc tại Vietmed.",
};

function ProfileLabel({ children }) {
  return (
    <span className="font-mono text-[10px] font-semibold uppercase tracking-[.16em] text-red-700">
      {children}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12 md:py-16" id="about">
      <div data-reveal>
        <SectionHeading
          kicker={content.kicker}
          description={content.description}
        >
          {content.title}
          <br />
          <span className="text-red-700">{content.accent}</span>
        </SectionHeading>
      </div>

      <div className="about-profile-layout" data-reveal>
        <figure className="about-profile-photo">
          <div className="about-profile-image-wrap relative aspect-[4/5] h-full w-full overflow-hidden rounded-[1.75rem] bg-slate-100">
            <img
              className="about-profile-image absolute inset-0 h-full w-full object-cover object-[center_36%]"
              src={aboutProfile.portrait}
              alt={`Chân dung ${aboutProfile.name}`}
              loading="lazy"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent px-5 pb-5 pt-16 text-white sm:px-6 sm:pb-6">
              <strong className="block text-2xl font-semibold tracking-tight sm:text-3xl">{aboutProfile.name}</strong>
              <span className="mt-1 block text-sm text-white/80">{aboutProfile.role}</span>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/35 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[.14em] text-white/90 backdrop-blur">
                <span className="size-1.5 rounded-full bg-emerald-400" />{aboutProfile.location}
              </span>
            </figcaption>
          </div>
        </figure>

        <div className="about-profile-copy">
          <article>
            <ProfileLabel>Giới thiệu</ProfileLabel>
            <h3 className="mt-3 max-w-3xl text-2xl font-semibold leading-snug tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
              {content.heading}
            </h3>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              {aboutProfile.introduction}
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              {content.focus}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {aboutProfile.focus.map((item) => (
                <span className="rounded-full border border-red-100 bg-red-50/70 px-3.5 py-2 text-xs font-medium text-red-900" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </article>

        </div>
      </div>

      <div className="mt-5 border-y border-slate-200 py-5" data-reveal>
            <article>
              <ProfileLabel>Thế mạnh</ProfileLabel>
              <ul className="mt-3 grid gap-3 text-sm leading-6 text-slate-600 md:grid-cols-3">
                {aboutProfile.strengths.map((item) => <li className="flex gap-2" key={item}><span className="text-red-700">•</span><span>{item}</span></li>)}
              </ul>
            </article>
      </div>

      <div className="mt-5" data-reveal>
        <a className="inline-flex items-center gap-2 font-semibold text-red-800 transition hover:text-red-950" href="#journey">
          Xem hành trình làm việc <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="mt-5 grid gap-5 border-t border-slate-200 pt-5 md:grid-cols-2" data-reveal>
        <article>
          <ProfileLabel>Hướng quan tâm</ProfileLabel>
          <p className="mt-3 text-sm leading-6 text-slate-600">{aboutProfile.interests}</p>
        </article>
        <article>
          <ProfileLabel>Kết nối</ProfileLabel>
          <p className="mt-3 text-sm leading-6 text-slate-600">{content.connect}</p>
          <a className="mt-4 inline-flex items-center gap-2 font-semibold text-red-800 transition hover:text-red-950" href="#contact">
            Thông tin liên hệ <span aria-hidden="true">↗</span>
          </a>
        </article>
      </div>
    </section>
  );
}
