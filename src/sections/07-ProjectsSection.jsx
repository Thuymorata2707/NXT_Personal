import InstallationGalleryGrid from "./08-InstallationGallery.jsx";

const projects = [
  { number: "01", title: "Đóng gói và giao hàng",
    description: "Tôi tham gia chuẩn bị thiết bị tại kho và phối hợp với đồng nghiệp trong quá trình giao hàng." },
  { number: "02", title: "Hỗ trợ lắp đặt",
    description: "Tại cơ sở y tế, tôi hỗ trợ kỹ sư lắp đặt và tìm hiểu cấu hình máy, đầu dò và phụ kiện đi kèm." },
  { number: "03", title: "Thực hành trên máy",
    description: "Tôi học cách nhận biết những bất thường kỹ thuật và đối chiếu khả năng của thiết bị với nhu cầu của từng chuyên khoa." },
];

export function ProjectCards() {
  return (
    <>
      <div id="projects" className="scroll-mt-28">
        <h3 className="mb-5 text-xl font-semibold tracking-tight text-slate-950">Công việc tôi đã tham gia</h3>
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

