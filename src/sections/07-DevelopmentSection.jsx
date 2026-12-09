import SectionHeading from "../components/SectionHeading.jsx";

const areas = [
  { number: "01", title: "Kiến thức chuyên môn", text: "Hệ thống hóa kiến thức theo nhóm thiết bị, cấu hình, nguyên lý và quy trình triển khai." },
  { number: "02", title: "Kỹ năng kỹ thuật", text: "Tiếp tục tích lũy trải nghiệm qua công việc được phân công và những lần đồng hành cùng đội kỹ thuật." },
  { number: "03", title: "Giao tiếp & phối hợp", text: "Rèn luyện trao đổi rõ ràng, tiếp nhận hướng dẫn và phối hợp trong công việc với đồng nghiệp." },
  { number: "04", title: "Tư duy hệ thống", text: "Kết nối cấu trúc thiết bị, quy trình triển khai và nhu cầu sử dụng khi tiếp cận một công việc." },
  { number: "05", title: "Tác phong", text: "Duy trì sự cẩn trọng, chuẩn bị đầy đủ và tinh thần trách nhiệm trong các nhiệm vụ được giao." },
  { number: "06", title: "Khả năng tự học", text: "Ghi nhận câu hỏi, tra cứu tài liệu và tổng hợp lại kiến thức sau mỗi trải nghiệm." },
];

export default function DevelopmentSection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-16 md:py-20" id="growth">
      <div data-reveal><SectionHeading kicker="07 / Personal growth" description="Các trọng tâm phát triển trong giai đoạn đầu làm quen với công việc kỹ thuật thiết bị y tế.">Nền tảng đang hình thành,<br />năng lực tiếp tục bồi đắp.</SectionHeading></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
        {areas.map((area) => <article className="grid grid-cols-[52px_1fr] gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm" key={area.number}>
          <span className="font-mono text-sm font-semibold text-red-700">{area.number}</span>
          <div><h3 className="font-semibold text-slate-950">{area.title}</h3><p className="mt-2 leading-7 text-slate-600">{area.text}</p></div>
        </article>)}
      </div>
      <p className="mt-4 text-xs text-slate-500">Phần tự đánh giá này là khung nội dung để bổ sung ví dụ và kết quả cá nhân trước buổi trình bày.</p>
    </section>
  );
}
