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
- `src/sections/`: 10 section trang chủ, đặt tiền tố số theo thứ tự trình bày.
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

Thông số, quy trình vận hành và đánh giá hiểu biết cần được bổ sung từ tài liệu thiết bị và ghi chép cá nhân đã xác nhận.
