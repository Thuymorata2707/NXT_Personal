import { QRCodeSVG } from "qrcode.react";

export default function ReportLink() {
  const origin = import.meta.env.VITE_REPORT_URL || location.origin;
  if (!origin.startsWith("https://") || /\/\/(localhost|127\.|\[::1\])/.test(origin)) return null;
  return <a className="my-4 inline-flex items-center gap-4 text-sm font-semibold" href={origin}>
    <QRCodeSVG value={origin} size={112} marginSize={4} title="Mã QR mở báo cáo" />
    Xem báo cáo trên điện thoại
  </a>;
}
