export const companyFacts = [
  { label: "Phong cách làm việc", value: "Chuyên nghiệp · Tin cậy" },
  { label: "Đội ngũ", value: "Nhiệt tình, tận tâm và thân thiện" },
  { label: "Sản phẩm", value: "Danh mục phân phối đa dạng trong lĩnh vực thiết bị y tế" },
  { label: "Quy trình", value: "Quy trình vận hành rõ ràng" },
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
    title: "Hỗ trợ hướng dẫn sử dụng",
    model: "Alpinion X-CUBE 60",
  },
  {
    src: "/images/installations/xcube-70-support.jpg",
    alt: "Máy siêu âm Alpinion X-CUBE 70 sau khi được lắp đặt tại cơ sở y tế",
    title: "Tìm hiểu cấu hình thiết bị",
    model: "Alpinion X-CUBE 70",
  },
];

export const journeyGallery = [
  ...[
    "0A295700-702D-4FE6-8153-1B8F183B2375_1_105_c.jpeg",
    "525E7714-D729-4F19-A1A3-D3673034E031_4_5005_c.jpeg",
    "5682B2EF-C310-492E-A06E-414E6015B958_1_105_c.jpeg",
    "678F70BA-4AA9-4E09-B599-B312E472FF9E_4_5005_c.jpeg",
    "68D077A8-A161-47AF-9844-A4DC54383F34_1_105_c.jpeg",
    "89B1056D-1DEB-4042-8F64-94899A77E1B3_4_5005_c.jpeg",
    "92929813-5BB1-4ACC-B60E-DFAE880B10F2_1_105_c.jpeg",
    "9E215633-FB37-439E-9889-701EDC99220C_4_5005_c.jpeg",
    "A361BAF6-11CB-447F-B40C-C1853A0317C5_4_5005_c.jpeg",
    "D88F5CA4-191E-4586-93F3-D844CF48D9E5_4_5005_c.jpeg",
    "E65EE9E7-CA50-49FA-A0CF-D0D5194A8408_1_105_c.jpeg",
    "F25070DE-33D5-4C2A-90A3-A873F66AD672_1_105_c.jpeg",
    "57E142EC-A04A-4A25-8F16-E7EFFE989EA7_4_5005_c.jpeg",
    "A85D21C7-660A-4865-A933-0ACEA78077A6_4_5005_c.jpeg",
  ].map((file, index) => ({
    src: `/images/${file}`,
    alt: `Khoảnh khắc ${index + 1} trong quá trình làm việc tại Vietmed`,
  })),
  {
    src: "/images/academic-achievement-2026.jpeg",
    alt: "Giấy vinh danh Nguyễn Xuân Thủy là sinh viên giỏi toàn khóa năm 2026 của Trường Đại học Điện lực",
  },
  {
    src: "/images/mobile-xray-community-outreach.jpeg",
    alt: "Tham gia hỗ trợ hoạt động chụp X-quang lưu động phục vụ người dân tại cộng đồng",
  },
  ...installationImages.map((image) => ({
    src: image.src,
    alt: image.alt,
    caption: image.title,
  })),
];

export const workTimeline = [
  {
    date: "12/2025",
    label: "Phòng Hành chính",
    title: "Bắt đầu tìm hiểu hoạt động công ty",
    description: "Làm quen với danh mục sản phẩm Vietmed, quy trình đóng gói, tiếp nhận và nhập hàng.",
  },
  {
    date: "03/2026 — 10/2026",
    label: "Phòng Kỹ thuật",
    title: "Học việc và đồng hành cùng đội Kỹ thuật",
    description:
      "Đồng hành trong các chuyến lắp đặt, tìm hiểu thiết bị và quy trình triển khai, đồng thời tích lũy trải nghiệm tại cơ sở y tế.",
  },
  {
    date: "04/2026",
    label: "Tốt nghiệp",
    title: "Tốt nghiệp loại Giỏi",
    description: "Hoàn thành chương trình học và tốt nghiệp loại Giỏi.",
  },
  {
    date: "11–12/2026",
    label: "Thử việc",
    title: "Bắt đầu giai đoạn thử việc",
    description:
      "Tiếp tục phát triển chuyên môn tại Vietmed và đảm nhiệm các công việc được giao trong giai đoạn thử việc.",
  },
];

export const sectionNavigation = [
  { id: "home", label: "Trang chủ", icon: "home" },
  { id: "about", label: "Giới thiệu", icon: "person" },
  { id: "vietmed", label: "Vietmed", icon: "building" },
  { id: "journey", label: "Hành trình", icon: "timeline" },
  { id: "capabilities", label: "Thiết bị", icon: "code" },
  { id: "education", label: "Phát triển", icon: "book" },
  { id: "contact", label: "Liên hệ", icon: "mail" },
];
