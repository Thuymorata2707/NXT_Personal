import InstallationGalleryGrid from "./08-InstallationGallery.jsx";

const projects = [
  {
    number: "01",
    title: "Lắp đặt thiết bị y tế",
    description:
      "Đồng hành cùng đội Kỹ thuật trong các chuyến lắp đặt và hỗ trợ thiết bị tại cơ sở y tế.",
  },
  {
    number: "02",
    title: "Bảo trì thiết bị",
    description:
      "Tìm hiểu quy trình bảo trì từng thiết bị và tích lũy kinh nghiệm theo phạm vi công việc được giao.",
  },
  {
    number: "03",
    title: "Sửa chữa thiết bị",
    description:
      "Phối hợp kiểm tra thiết bị và hỗ trợ xử lý theo hướng dẫn chuyên môn.",
  },
];

export function ProjectCards() {
  return (
    <>
      <div id="projects" className="scroll-mt-28">
        <h3 className="mb-5 text-xl font-semibold tracking-tight text-slate-950">Công việc kỹ thuật tại Vietmed</h3>
        <div className="grid gap-8 md:grid-cols-3" data-reveal>
          {projects.map((project) => (
            <article className="flex flex-col" key={project.number}>
              <h3 className="text-xl font-semibold tracking-tight text-slate-950">{project.title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{project.description}</p>
            </article>
          ))}
        </div>
      </div>
      <InstallationGalleryGrid />
    </>
  );
}

