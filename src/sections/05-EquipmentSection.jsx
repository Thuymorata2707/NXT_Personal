// 05 · Thiết bị và tự đánh giá
import DeviceViewer from "../components/DeviceViewer.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { productCards } from "../data/productDetails.js";
import { installationImages } from "../data/portfolio.js";


const content = {
  kicker: "Chuyên môn",
  title: "Kiến thức và kỹ năng thực hành",
  intro: "Phần thực hành gồm siêu âm và vật lý trị liệu. Với thiết bị nội soi, nội dung học chủ yếu dựa trên tài liệu kỹ thuật của hãng.",
  assessment: "Tự đánh giá sau thử việc",
  products: "Nội dung học theo nhóm thiết bị",
};

const capabilities = [
  { number: "01", category: "Siêu âm", title: "Nguyên lý tạo ảnh",
    description: "Tìm hiểu nguyên lý áp điện, quá trình phát và thu sóng của đầu dò, kỹ thuật tạo chùm tia và cách máy xử lý tín hiệu để tạo ảnh." },
  { number: "02", category: "Thực hành siêu âm", title: "Điều chỉnh chất lượng hình ảnh",
    description: "Thực hành chọn bộ thông số cài sẵn theo vùng khảo sát. Theo dõi sự thay đổi về độ rõ và độ sâu của hình ảnh khi điều chỉnh máy." },
  { number: "03", category: "Vật lý trị liệu", title: "Cấu tạo và vận hành thiết bị",
    description: "Phân biệt các thiết bị theo tác nhân vật lý và tác động lên cơ, mô và thần kinh. Thực hành chọn chương trình và cài đặt thông số trên máy." },
];

const metrics = [
  [2, "Nhóm đã thực hành có hướng dẫn"],
  [new Set(installationImages.map(item => item.model)).size, "Mẫu X-CUBE tại cơ sở (50, 60, 70)"],
  [productCards.length, "Nhóm thiết bị trong báo cáo"],
];

const skills = [
  ["Tự học", "Có thể tra cứu tài liệu kỹ thuật theo từng mẫu máy.", "Lập bảng so sánh cấu hình, đầu dò và phụ kiện."],
  ["Thực hành", "Đã hỗ trợ lắp đặt và thực hành trên máy dưới sự hướng dẫn của kỹ sư.", "Rèn kỹ năng kiểm tra máy sau lắp đặt."],
  ["Xử lý sự cố", "Còn ít kinh nghiệm xác định nguyên nhân khi máy hoạt động bất thường.", "Tham gia bảo trì, ghi lại hiện tượng và kết quả từng bước kiểm tra."],
  ["Tư vấn", "Cần hiểu rõ hơn nhu cầu sử dụng của từng chuyên khoa.", "Tập đề xuất cấu hình và trao đổi với kỹ sư phụ trách."],
];

export default function EquipmentSection() {
  return (
    <section className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-12 md:py-16" id="capabilities">
      <div data-reveal>
        <SectionHeading kicker={content.kicker} description={content.intro}>
          {content.title}
        </SectionHeading>
      </div>
      <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr]">
        <CapabilityCards />
        <DeviceViewer />
      </div>
      <WorkMetrics />
      <div id="products" className="scroll-mt-28 pt-10 md:pt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">{content.products}</h3>
          <span className="font-mono text-xs text-slate-500">{productCards.length} nhóm thiết bị</span>
        </div>
        <div className="divide-y divide-slate-200 border-y border-slate-200" data-reveal>
          {productCards.map((product) => (
            <article className="grid gap-5 py-6 sm:py-7 md:grid-cols-[5rem_minmax(0,1fr)_13rem] md:items-center md:gap-7" key={product.number}>
              <div className="flex items-baseline gap-3 md:block">
                <span className="font-mono text-2xl font-light tracking-tight text-red-700">{product.number.slice(0, 2)}</span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500 md:mt-2 md:block">{product.number.split("/")[1]?.trim()}</span>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h4 className="text-lg font-semibold leading-snug tracking-tight text-slate-950 sm:text-xl">{product.title}</h4>
                  <span className="text-sm text-slate-500">{product.brand}</span>
                </div>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{product.description}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                  {product.tags.map((tag) => <span className="text-xs leading-5 text-slate-500" key={tag}><span className="mr-1.5 text-red-700">·</span>{tag}</span>)}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a className="inline-flex items-center gap-2 text-sm font-semibold text-red-800 transition-colors hover:text-red-950" href={product.path}>
                    Xem chi tiết <span aria-hidden="true">→</span>
                  </a>
                  <a className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-red-800" href={product.sourceHref} target="_blank" rel="noreferrer">
                    Danh mục Vietmed ↗
                  </a>
                </div>
              </div>
              <div className="hidden overflow-hidden rounded-2xl bg-slate-50 md:block">
                {product.image ? (
                  <img className="aspect-[4/3] w-full bg-white object-contain" src={product.image} alt={product.imageAlt} loading="lazy" />
                ) : (
                  <div className="grid aspect-[4/3] place-items-center border border-slate-100 px-4 text-center">
                    <span className="text-sm font-medium text-slate-500">{product.brand}</span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CapabilityCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1" data-reveal>
      {capabilities.map((item) => (
        <article className="border-t border-slate-200 py-4" key={item.number}>
          <div>
            <span className="font-mono text-xs font-semibold text-red-700">{item.category}</span>
          </div>
          <h3 className="mt-2 text-lg font-semibold tracking-tight text-slate-950">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
        </article>
      ))}
    </div>
  );
}

function WorkMetrics() {
  return <div className="results"><dl>{metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>;
}

export function Results({ standalone = false }) {
  return <div className="results" id={standalone ? "results" : undefined}>
    {!standalone && <WorkMetrics />}
    <table>
      <caption>{content.assessment}</caption>
      <thead><tr><th scope="col">Kỹ năng</th><th scope="col">Tự đánh giá</th><th scope="col">Nội dung cần rèn luyện</th></tr></thead>
      <tbody>{skills.map(([name, level, goal]) => <tr key={name}>
        <th scope="row">{name}</th><td>{level}</td><td>{goal}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}
