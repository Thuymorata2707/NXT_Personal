export default function SiteFooter({ isProductPage = false }) {
  return (
    <footer className="mx-auto flex max-w-[1160px] flex-col justify-between gap-3 border-t border-slate-200 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center">
      <span>© 2026 Nguyễn Xuân Thuỷ · Kỹ sư Chẩn đoán hình ảnh</span>
      <a className="font-medium text-vietmed-800 hover:text-vietmed-900" href={isProductPage ? "/#home" : "#home"}>Về đầu trang ↑</a>
    </footer>
  );
}
