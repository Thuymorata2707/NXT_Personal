const topics = [
  "Ghi chép quá trình tìm hiểu thiết bị chẩn đoán hình ảnh",
  "Những điều học được khi đồng hành cùng đội kỹ thuật tại cơ sở y tế",
  "Kinh nghiệm tiếp nhận và hệ thống hóa thông tin kỹ thuật",
];

export function BlogTopics() {
  return (
    <details id="blog" className="scroll-mt-28 mt-5 border-y border-slate-200 py-4">
      <summary className="cursor-pointer font-semibold text-slate-900">Chủ đề ghi chép kỹ thuật</summary>
      <ol className="grid gap-2 pt-3 text-sm leading-6 text-slate-600 md:grid-cols-3">
        {topics.map((topic) => <li className="border-l-2 border-red-200 pl-3" key={topic}>{topic}</li>)}
      </ol>
    </details>
  );
}

