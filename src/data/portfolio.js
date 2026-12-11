export const companyFacts = [
  { label: "Phong cách làm việc", value: "Chuyên nghiệp · Tin cậy · Uy tín" },
  { label: "Đội ngũ", value: "Nhiệt tình, chuyên nghiệp và thân thiện" },
  { label: "Sản phẩm", value: "Danh mục phân phối đa dạng trong lĩnh vực thiết bị y tế" },
  { label: "Quy trình", value: "Hoạt động theo quy trình hoàn thiện" },
  { label: "Tiêu chuẩn", value: "ISO 9001:2015 · ISO 13485" },
  { label: "Lĩnh vực", value: "Chẩn đoán hình ảnh · Nội soi · Xét nghiệm · VLTL–PHCN" },
];

export const companyPhoto = {
  src: "/images/vietmed-hanoi-campus.webp",
  alt: "Ảnh dọc tòa nhà và khu vực Vietmed Hà Nội, gồm Vietmed Service Center",
};

export const companyBrands = [
  {
    name: "Alpinion",
    focus: "Siêu âm",
    logo: "https://www.alpinion.co.kr/uploadImage/event/202602/1768154026000000012.jpg",
    href: "https://vietmed.vn/collections/alpinion",
  },
  {
    name: "SonoScape",
    focus: "Nội soi",
    logo: "https://sonoscapeindia.in/img/logo/sonoscape-logo.png",
    href: "https://vietmed.vn/collections/sonoscape",
  },
  {
    name: "Mindray",
    focus: "Xét nghiệm",
    logo: "https://maysieuammindray.com/wp-content/uploads/2022/11/223.jpg",
    href: "https://vietmed.vn/collections/may-xet-nghiem",
  },
  {
    name: "Minato",
    focus: "VLTL – PHCN",
    logo: "https://media.licdn.com/dms/image/v2/C4D0BAQFywqPKNXGfeA/company-logo_200_200/company-logo_200_200/0/1636986215766/minatoplatform_logo?e=2147483647&v=beta&t=zWkojbLzxeVlp22FbRl5r9v8OJoB8v5G4HCg40x6Rgc",
    href: "https://vietmed.vn/collections/thiet-bi-phuc-hoi-chuc-nang-vat-ly-tri-lieu",
  },
  {
    name: "Fujirebio",
    focus: "Xét nghiệm miễn dịch",
    logo: "https://www.triolab.no/media/r1glienn/fujirebio-logo-png.png",
    href: "https://vietmed.vn/collections/may-xet-nghiem",
  },
];

export const hospitalPartners = [
  { name: "Bệnh viện Bạch Mai", logo: "bv_b_ch_mai.jpg" },
  { name: "Bệnh viện Hữu nghị Việt Đức", logo: "bv_h_u_ngh__vi_t_d_c.jpg" },
  { name: "Bệnh viện Trung ương Quân đội 108", logo: "bv_trung___ng_qu_n_d_i_108.jpg" },
  { name: "Bệnh viện Phụ sản Trung ương", logo: "bv_ph__s_n__trung___ng.jpg" },
  { name: "Hệ thống Y tế Vinmec", logo: "bv_vinmec.jpg" },
  { name: "Bệnh viện Đa khoa Tâm Anh", logo: "bv_tam_anh.jpg" },
  { name: "Bệnh viện Mặt Trời · Sun Group", logo: "bv_m_t_tr_i_sun_group.jpg" },
  { name: "Bệnh viện Đa khoa Hợp Lực", logo: "bv_da_khoa_h__d_ng.jpg" },
  { name: "Bệnh viện Đa khoa tỉnh Thanh Hóa", logo: "bv_da_khoa_t_nh_thanh_h_a.jpg" },
  { name: "Bệnh viện Đa khoa Hải Phòng", logo: "bv_da_khoa_h_i_ph_ng.jpg" },
].map((hospital) => ({
  ...hospital,
  logo: `https://cdn.hstatic.net/files/200001042017/file/${hospital.logo}`,
}));

export const vietmedLogo = "https://cdn.hstatic.net/themes/200001042017/1001404866/14/logo.png?v=1256";

export const installationImages = [
  {
    src: "/images/installations/xcube-50-support.jpg",
    alt: "Kỹ sư Vietmed hỗ trợ hướng dẫn vận hành máy siêu âm Alpinion X-CUBE 50 tại cơ sở y tế",
    title: "Hỗ trợ tại cơ sở y tế",
    model: "Alpinion X-CUBE 50",
  },
  {
    src: "/images/installations/xcube-60-support.jpg",
    alt: "Hỗ trợ kỹ sư trong quá trình hướng dẫn sử dụng máy siêu âm Alpinion X-CUBE 60",
    title: "Đồng hành hướng dẫn sử dụng",
    model: "Alpinion X-CUBE 60",
  },
  {
    src: "/images/installations/xcube-70-support.jpg",
    alt: "Máy siêu âm Alpinion X-CUBE 70 sau khi được lắp đặt tại cơ sở y tế",
    title: "Làm quen cấu hình thiết bị",
    model: "Alpinion X-CUBE 70",
  },
];

export const workTimeline = [
  {
    date: "04/2025",
    label: "Tốt nghiệp",
    title: "Tốt nghiệp loại Giỏi",
    description: "Hoàn thành chương trình đào tạo và nhận bằng tốt nghiệp loại Giỏi.",
  },
  {
    date: "12/2025",
    label: "Phòng Hành chính",
    title: "Bắt đầu tìm hiểu hoạt động công ty",
    description: "Học về danh mục sản phẩm Vietmed, quy trình đóng hàng và các bước tiếp nhận, nhập hàng.",
  },
  {
    date: "03/2026 — 10/2026",
    label: "Phòng Kỹ thuật",
    title: "Học việc và đi cùng các anh kỹ thuật",
    description:
      "Hỗ trợ các chuyến lắp đặt, tìm hiểu thêm về sản phẩm và quy trình triển khai; tích lũy kinh nghiệm thực tế tại cơ sở y tế.",
  },
  {
    date: "11–12/2026",
    label: "Thử việc",
    title: "Bắt đầu giai đoạn thử việc",
    description:
      "Tiếp tục phát triển chuyên môn tại Vietmed và thực hiện các công việc được phân công trong giai đoạn thử việc.",
  },
];

export const sectionNavigation = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "person" },
  { id: "vietmed", label: "Vietmed", icon: "building" },
  { id: "journey", label: "Experience", icon: "timeline" },
  { id: "capabilities", label: "Skills & Products", icon: "code" },
  { id: "education", label: "Growth", icon: "book" },
  { id: "contact", label: "Contact", icon: "mail" },
];
