const capabilities = [
  {
    number: "01",
    title: "Chẩn đoán hình ảnh",
    category: "Thiết bị y tế",
    description:
      "Tìm hiểu sản phẩm, cấu hình và quy trình hỗ trợ triển khai các thiết bị chẩn đoán hình ảnh.",
  },
  {
    number: "02",
    title: "Hỗ trợ thiết bị xét nghiệm",
    category: "Hỗ trợ chuyên môn",
    description:
      "Mở rộng hiểu biết về nhóm thiết bị xét nghiệm và phối hợp trong các công việc liên quan theo phân công.",
  },
  {
    number: "03",
    title: "Web quản lý phòng Kỹ thuật",
    category: "Ứng dụng CNTT",
    description:
      "Vận dụng nền tảng công nghệ thông tin vào web hỗ trợ quản lý hoạt động của phòng Kỹ thuật Vietmed.",
  },
];

export function CapabilityCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3" data-reveal>
      {capabilities.map((item) => (
        <article className="flex min-h-56 flex-col border-t-2 border-red-700 bg-slate-50/70 p-5 sm:p-6" key={item.number}>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs font-semibold text-red-700">{item.category}</span>
            <span aria-hidden="true" className="text-lg text-red-700">↗</span>
          </div>
          <h3 className="mt-7 text-lg font-semibold tracking-tight text-slate-950">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
        </article>
      ))}
    </div>
  );
}

