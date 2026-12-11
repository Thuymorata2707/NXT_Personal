import InstallationGalleryGrid from "./08-InstallationGallery.jsx";

const projects = [
  {
    number: "01",
    title: "Lắp đặt thiết bị y tế",
    description:
      "Đồng hành cùng đội kỹ thuật trong các chuyến lắp đặt và hỗ trợ tại cơ sở y tế.",
  },
  {
    number: "02",
    title: "Bảo trì thiết bị",
    description:
      "Tiếp tục tích lũy kinh nghiệm bảo trì theo từng thiết bị và phạm vi công việc được phân công.",
  },
  {
    number: "03",
    title: "Sửa chữa thiết bị",
    description:
      "Phối hợp kiểm tra và hỗ trợ xử lý thiết bị theo hướng dẫn chuyên môn.",
  },
];

export function ProjectCards() {
  return (
    <>
      <div id="projects" className="scroll-mt-28">
        <h3 className="mb-5 text-xl font-semibold tracking-tight text-slate-950">Công việc kỹ thuật</h3>
        <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 md:grid-cols-3" data-reveal>
          {projects.map((project) => (
            <article className="flex min-h-64 flex-col bg-white p-6 sm:p-7" key={project.number}>
              <h3 className="text-xl font-semibold tracking-tight text-slate-950">{project.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{project.description}</p>
            </article>
          ))}
        </div>
      </div>
      <InstallationGalleryGrid />
    </>
  );
}

