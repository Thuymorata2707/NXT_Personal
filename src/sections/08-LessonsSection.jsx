import SectionHeading from "../components/SectionHeading.jsx";

const lessons = [
  { label: "Điều cần củng cố", text: "Kiến thức thiết bị cần được đào sâu theo từng dòng máy, cấu hình và tình huống triển khai thực tế." },
  { label: "Cách tiếp tục học", text: "Ghi chép quy trình, chủ động hỏi khi chưa rõ và đối chiếu nội dung đã học với tài liệu sản phẩm." },
  { label: "Bài học rút ra", text: "Công việc kỹ thuật đòi hỏi sự chuẩn bị, phối hợp và cẩn trọng xuyên suốt từ khâu sản phẩm đến hỗ trợ tại cơ sở." },
];

export default function LessonsSection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-16 md:py-20" id="lessons">
      <div data-reveal><SectionHeading kicker="08 / Lessons learned" description="Nêu đúng những nội dung còn cần hoàn thiện sẽ giúp báo cáo có tính tự nhìn nhận và kế hoạch khắc phục rõ ràng.">Nhìn lại để học<br />chắc hơn mỗi ngày.</SectionHeading></div>
      <div className="grid gap-4 md:grid-cols-3" data-reveal>
        {lessons.map((lesson, index) => <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm" key={lesson.label}>
          <span className="font-mono text-xs text-red-700">0{index + 1} / REFLECTION</span><h3 className="mt-5 font-semibold text-slate-950">{lesson.label}</h3><p className="mt-3 leading-7 text-slate-600">{lesson.text}</p>
        </article>)}
      </div>
      <p className="mt-4 text-xs text-slate-500">Các ý trên là gợi ý theo quá trình học việc đã chia sẻ; có thể thay bằng tình huống cụ thể của bạn.</p>
    </section>
  );
}
