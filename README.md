# Vietmed · Personal Development Report

Website portfolio cá nhân kết hợp báo cáo hành trình học việc và thử việc tại Vietmed.

## Công nghệ

- React 19 + Vite 8
- Tailwind CSS 4
- Motion 15
- Định tuyến trang sản phẩm bằng pathname, không thêm thư viện router

## Chạy dự án

```sh
npm install
npm run dev
```

## Build và xem bản production

```sh
npm run build
npm run preview
```

## Chỉnh câu chữ trên trang chủ

Mỗi mục trên menu tương ứng với một file trong `src/sections/`. Mở file và sửa nội dung trong dấu ngoặc kép ở đầu file. Các tiêu đề và đoạn giới thiệu chính nằm trong `content`. Các danh sách và đoạn dùng chung nằm ngay bên cạnh.

| Mục | File | Nội dung cần tìm |
| --- | --- | --- |
| 01 · Trang chủ | [01-HeroSection.jsx](src/sections/01-HeroSection.jsx) | Tiêu đề, lời mở đầu và liên kết. Ảnh chân dung dùng `/optimized/avt.webp` |
| 02 · Giới thiệu | [02-AboutSection.jsx](src/sections/02-AboutSection.jsx) | `aboutProfile` chứa hồ sơ, chức danh, thời gian, thế mạnh và lĩnh vực quan tâm |
| 03 · Vietmed | [03-CompanyOverviewSection.jsx](src/sections/03-CompanyOverviewSection.jsx) | `companyFacts` chứa các đặc điểm của công ty |
| 04 · Hành trình | [04-JourneySection.jsx](src/sections/04-JourneySection.jsx) | `workTimeline` là các bước học việc, `projects` là công việc, `topics` là ghi chép |
| 05 · Thiết bị | [05-EquipmentSection.jsx](src/sections/05-EquipmentSection.jsx) | `capabilities` là chuyên môn, `metrics` là số liệu, `skills` là tự đánh giá. Mô hình X-CUBE 50 và chú thích nằm trong `src/components/DeviceViewer.jsx` |
| Phần mềm | [SoftwareSection.jsx](src/sections/SoftwareSection.jsx) | `project` dùng chung với trình chiếu. Ảnh Tổng quan dựng từ DashboardPage với dữ liệu minh họa |
| Album | [04-JourneySection.jsx](src/sections/04-JourneySection.jsx) | `WorkAlbum` chứa clip ảnh 16 giây và bộ lọc ảnh |
| 06 · Phát triển | [06-EducationSection.jsx](src/sections/06-EducationSection.jsx) | `areas` là đề xuất, `stages` là lộ trình, `lessons` là bài học |
| 07 · Liên hệ | [07-ContactSection.jsx](src/sections/07-ContactSection.jsx) | `contactDetails` là thông tin liên hệ, `closing` là tổng kết và cam kết |

Chú thích ảnh dùng chung nằm trong [portfolio.js](src/data/portfolio.js) ở `fieldwork` và `journeyGallery`. Tên, mô tả và nội dung tóm tắt từng nhóm máy nằm trong [productDetails.js](src/data/productDetails.js). Tiêu đề riêng của bản trình chiếu và bản in nằm trong [Report.jsx](src/components/Report.jsx).

## Cấu trúc chính

- `src/App.jsx`: ghép trang báo cáo và phân phối các đường dẫn chi tiết sản phẩm.
- `src/sections/`: các phần trên trang chủ. Thứ tự hiển thị nằm trong App.jsx.
- `src/components/`: component dùng chung, navigation, footer và template chi tiết sản phẩm.
- `src/data/portfolio.js`: ảnh hoạt động, logo và điều hướng.
- `src/data/productDetails.js`: nội dung từng trang sản phẩm và các chủ đề cần bổ sung.
- `styles.css`: Tailwind CSS và design tokens.
- `public/images/`: ảnh chân dung, thiết bị và hoạt động thực tế.

## Trang sản phẩm

- `/products/ultrasound`
- `/products/endoscopy`
- `/products/rehabilitation`
- `/products/laboratory`

Thông tin mẫu máy và đường dẫn tài liệu nằm trong `src/data/studies.js`. Ảnh minh họa có nguồn tại `imageSource` trong `src/data/productDetails.js`.

## Trình bày và lưu báo cáo

- Tại trang chủ, chọn **Trình chiếu**. Phím trái và phải chuyển trang. Phím Esc hoặc nút Thoát kết thúc trình chiếu.
- Chọn **In / Lưu PDF**, chọn khổ A4 và tắt đầu trang, chân trang của trình duyệt. Bản in và trình chiếu dùng chung nội dung từ `src/components/Report.jsx`.
- Các số đếm trong `05-EquipmentSection.jsx` gồm số nhóm thực hành có hướng dẫn, số mẫu X-CUBE có ảnh và số nhóm trong tài liệu. Chỉ cập nhật năng lực cá nhân theo ghi chép đã xác nhận.
- Khi thêm ảnh vào `journeyGallery`, khai báo `group`, `src`, `alt` và nếu có thì thêm `location`, `date`. Lưu bản WebP thu nhỏ trong `public/optimized` và ghi kích thước vào `src/data/previews.json`.
- Chạy `npm test` để kiểm tra dữ liệu và tệp ảnh, sau đó chạy `npm run build`.
- Đặt `SITE_URL` thành URL công khai đầy đủ khi build nếu dùng tên miền riêng. Trên Vercel, ảnh chia sẻ mặc định dùng `VERCEL_PROJECT_PRODUCTION_URL` nếu có. Mã QR sử dụng địa chỉ HTTPS công khai này hoặc địa chỉ HTTPS của trang đang mở. Bản chạy trên localhost không tạo mã QR.
