const capabilities = [
  { number: "01", category: "Chẩn đoán hình ảnh", title: "Từ đầu dò đến hình ảnh",
    description: "Tôi tìm hiểu nguyên lý áp điện, quá trình phát và thu sóng siêu âm, kỹ thuật tạo chùm tia và các yếu tố ảnh hưởng đến độ phân giải, độ xuyên sâu." },
  { number: "02", category: "Thực hành siêu âm", title: "Tối ưu hình ảnh",
    description: "Tôi thực hành chọn bộ thông số cài sẵn, điều chỉnh hình ảnh và sử dụng chế độ Doppler khi khảo sát giải phẫu dưới sự hướng dẫn của kỹ sư." },
  { number: "03", category: "Vật lý trị liệu", title: "Nguyên lý và vận hành",
    description: "Tôi tìm hiểu tác động của các tác nhân vật lý lên mô, cơ và thần kinh, sau đó thực hành chọn chương trình và thiết lập thông số trên thiết bị." },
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

