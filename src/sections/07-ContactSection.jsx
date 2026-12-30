// 07 · Liên hệ, tổng kết và cam kết
import ReportLink from "../components/ReportLink.jsx";
import { aboutProfile } from "./02-AboutSection.jsx";

const content = {
  title: "Liên hệ",
  accent: "và góp ý",
  closingLabel: "Kết thúc thử việc",
  closingTitle: "Kết quả và nội dung cần bổ sung",
};

export const closing = {
  summary: "Đã tham gia chuẩn bị thiết bị, hỗ trợ lắp đặt và hướng dẫn sử dụng máy siêu âm. Phần thực hành có sự hướng dẫn của kỹ sư phụ trách. Cần tích lũy thêm kinh nghiệm bảo trì và xử lý sự cố trước khi đảm nhận công việc độc lập.",
  thanks: "Tôi xin cảm ơn Ban Lãnh đạo và các anh chị phòng Kỹ thuật đã hướng dẫn chuyên môn và tạo điều kiện cho tôi thực hành tại các cơ sở y tế.",
};

const contactDetails = [
  { label: "Email", value: "xuanthuy@vietmed.vn", href: "mailto:xuanthuy@vietmed.vn", icon: "mail" },
  { label: "Điện thoại", value: "0987967762", href: "tel:0987967762", icon: "phone" },
  { label: "Facebook", value: "facebook.com/thuy.morata", href: "https://www.facebook.com/thuy.morata", external: true, icon: "facebook" },
  { label: "Địa điểm", value: aboutProfile.location, icon: "location" },
];

const messageRecipient = "xuanthuy@vietmed.vn";

function openEmailDraft(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const subject = `Góp ý cho báo cáo thử việc: ${formData.get("subject")}`;
  const body = [
    `Họ và tên: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    "",
    "Lời nhắn:",
    formData.get("message"),
  ].join("\n");
  window.location.href = `mailto:${messageRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function ContactIcon({ name }) {
  const shared = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.7 };
  const paths = {
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    phone: <path d="M7.2 3.8h2.6l1.3 4-1.8 1.4a15 15 0 0 0 5.5 5.5l1.4-1.8 4 1.3v2.6a2 2 0 0 1-2.2 2A16 16 0 0 1 5.2 6a2 2 0 0 1 2-2.2Z" />,
    facebook: <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v2H6v4h3v5h4v-5h3l1-4h-4V9a1 1 0 0 1 1-1Z" />,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  };

  return <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" {...shared}>{paths[name]}</svg>;
}

export default function ContactSection() {
  return (
    <section className="contact-section mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12 md:py-16" id="contact">
      <div className="contact-layout" data-reveal>
        <div className="contact-intro">
          <p className="font-mono text-xs font-semibold uppercase tracking-[.17em] text-red-700">Liên hệ · {aboutProfile.name}</p>
          <h2 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-.045em] text-slate-950 sm:text-5xl">
            {content.title}<br />{content.accent}
          </h2>
          <p className="contact-intro__description">
            {aboutProfile.role} · {aboutProfile.location}
          </p>

          <div className="contact-list">
            {contactDetails.map((item) => (
              <div className="contact-card" key={item.label}>
                <span className="contact-card__icon">
                  <ContactIcon name={item.icon} />
                </span>
                <div className="contact-card__copy">
                  <span className="contact-card__label">{item.label}</span>
                  <p className="contact-card__value">
                  {item.href ? <a className="transition-colors hover:text-vietmed-800" href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined}>{item.value}</a> : item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <a className="mt-6 inline-flex w-fit items-center gap-2 font-semibold text-vietmed-800 transition-colors hover:text-vietmed-900" href="#about">
            Hồ sơ cá nhân <span aria-hidden="true">↗</span>
          </a>
        </div>

        <form className="contact-form rounded-[1.75rem] border border-slate-200 bg-white/60 p-5 shadow-sm sm:p-7 lg:p-8" onSubmit={openEmailDraft}>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Họ và tên
              <input className="min-h-12 rounded-xl border border-slate-200 bg-transparent px-4 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-vietmed-700 focus:ring-2 focus:ring-vietmed-100" name="name" autoComplete="name" required />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Email
              <input className="min-h-12 rounded-xl border border-slate-200 bg-transparent px-4 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-vietmed-700 focus:ring-2 focus:ring-vietmed-100" type="email" name="email" autoComplete="email" required />
            </label>
          </div>
          <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700">
            Chủ đề
            <input className="min-h-12 rounded-xl border border-slate-200 bg-transparent px-4 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-vietmed-700 focus:ring-2 focus:ring-vietmed-100" name="subject" required />
          </label>
          <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700">
            Lời nhắn
            <textarea className="min-h-44 resize-y rounded-xl border border-slate-200 bg-transparent px-4 py-3 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-vietmed-700 focus:ring-2 focus:ring-vietmed-100" name="message" required />
          </label>
          <button className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-vietmed-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-vietmed-800" type="submit">
            Mở bản nháp email <span aria-hidden="true">↗</span>
          </button>
        </form>
      </div>

      <div id="thank-you" className="mt-12 border-t border-slate-200 pt-7 md:mt-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[.18em] text-vietmed-800">{content.closingLabel}</p>
        <div className="mt-3 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h3 className="text-2xl font-semibold leading-tight tracking-[-.035em] text-slate-950 sm:text-3xl">{content.closingTitle}</h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">{closing.summary}</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">{closing.thanks}</p>
            <ReportLink />
          </div>
          <a className="font-semibold text-vietmed-800 transition-colors hover:text-vietmed-900 md:text-right" href="#home">Trở về đầu trang ↑</a>
        </div>
      </div>
    </section>
  );
}
