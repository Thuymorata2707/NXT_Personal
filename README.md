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

## Cấu trúc chính

- `src/App.jsx`: ghép trang báo cáo và phân phối các đường dẫn chi tiết sản phẩm.
- `src/sections/`: 7 mục chính trên trang chủ cùng các phần con, đặt tiền tố số theo thứ tự trình bày.
- `src/components/`: component dùng chung, navigation, footer và template chi tiết sản phẩm.
- `src/data/portfolio.js`: dữ liệu timeline, nhóm sản phẩm, ảnh hoạt động và navigation.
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
- Các số đếm trong `Results.jsx` lấy từ danh mục và album. Chỉ cập nhật năng lực cá nhân theo ghi chép đã xác nhận.
- Khi thêm ảnh vào `journeyGallery`, khai báo `group`, `src`, `alt` và nếu có thì thêm `location`, `date`. Lưu bản WebP thu nhỏ trong `public/optimized` và ghi kích thước vào `src/data/previews.json`.
- Chạy `npm test` để kiểm tra dữ liệu và tệp ảnh, sau đó chạy `npm run build`.
- Đặt `SITE_URL` thành URL công khai đầy đủ khi build nếu dùng tên miền riêng. Trên Vercel, ảnh chia sẻ mặc định dùng `VERCEL_PROJECT_PRODUCTION_URL` nếu có.
