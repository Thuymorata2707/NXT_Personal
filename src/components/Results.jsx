import { workTimeline, installationImages } from "../data/portfolio.js";

const metrics = [
  [workTimeline.length, "Bước trong lộ trình học việc"],
  [3, "Nhóm thiết bị đã tiếp cận"],
  [installationImages.length, "Mẫu X-CUBE có ảnh thực tế"],
];

const skills = [
  ["Điểm mạnh", "Chủ động học hỏi và phối hợp với đồng nghiệp.", "Ứng dụng công nghệ vào công việc kỹ thuật."],
  ["Cần cải thiện", "Còn ít kinh nghiệm xử lý sự cố độc lập.", "Rèn kỹ năng kiểm tra máy, giao tiếp và tư vấn cấu hình."],
  ["Cơ hội", "Được học từ kỹ sư có kinh nghiệm trên nhiều dòng máy.", "Tham gia đào tạo của hãng và thêm các dự án thực tế."],
  ["Thách thức", "Áp lực về thời gian và độ chính xác.", "Đáp ứng tiến độ và bảo đảm an toàn thiết bị."],
];

export default function Results({ standalone = false }) {
  return <div className="results" id={standalone ? "results" : undefined}>
    <dl>{metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <table>
      <caption>Tự đánh giá sau thời gian thử việc</caption>
      <thead><tr><th scope="col">Khía cạnh</th><th scope="col">Nhận định của tôi</th><th scope="col">Hướng phát triển</th></tr></thead>
      <tbody>{skills.map(([name, level, goal]) => <tr key={name}>
        <th scope="row">{name}</th><td>{level}</td><td>{goal}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}
