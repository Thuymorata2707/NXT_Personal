import { useEffect, useRef, useState } from "react";
import { journeyGallery } from "../data/portfolio.js";
import previews from "../data/previews.json";

const filters = ["Tất cả", ...new Set(journeyGallery.map(photo => photo.group))];

export default function Album() {
  const dialog = useRef(null);
  const touch = useRef(null);
  const [filter, setFilter] = useState(filters[0]);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [open, setOpen] = useState(false);
  const photos = journeyGallery.filter(photo => filter === filters[0] || photo.group === filter);
  const photo = photos[index];
  const move = step => {
    setZoom(false);
    setIndex(i => (i + step + photos.length) % photos.length);
  };

  useEffect(() => {
    if (open) dialog.current.showModal();
  }, [open]);

  return <>
    <div className="report-actions mb-5" aria-label="Lọc ảnh" role="group">
      {filters.map(name => <button key={name} aria-pressed={name === filter}
        onClick={() => { setIndex(0); setFilter(name); }}>{name}</button>)}
      <span className="text-sm text-slate-500" aria-live="polite">{photos.length} ảnh</span>
    </div>
    <div className="columns-2 gap-3 sm:columns-3 lg:columns-4">
      {photos.map((item, i) => <button key={item.src} className="mb-3 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-xl bg-slate-100"
        onClick={() => { setIndex(i); setOpen(true); }} aria-label={`Mở ảnh: ${item.alt}`}>
        <img {...(previews[item.src] ?? {src:item.src})} className="h-auto w-full transition-transform duration-300 hover:scale-[1.03]" alt={item.alt} loading="lazy" />
      </button>)}
    </div>
    <dialog ref={dialog} className="journey-lightbox" aria-label="Album hành trình"
      onClose={() => { setOpen(false); setZoom(false); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
      {open && <>
        <button className="journey-lightbox__backdrop" tabIndex={-1} aria-label="Đóng album" onClick={() => dialog.current.close()} />
        <div className="journey-lightbox__content">
          <div className="journey-lightbox__toolbar">
            <span aria-live="polite">{index + 1} / {photos.length}</span>
            <button aria-label={zoom ? "Thu nhỏ" : "Phóng to"} onClick={() => setZoom(!zoom)}>{zoom ? "−" : "+"}</button>
            <button aria-label="Đóng ảnh" onClick={() => dialog.current.close()}>×</button>
          </div>
          <div className="journey-lightbox__viewer">
            <button disabled={photos.length === 1} aria-label="Ảnh trước" onClick={() => move(-1)}>‹</button>
            <div key={photo.src} className={zoom ? "photo-frame enlarged" : "photo-frame"}
              onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
              onTouchEnd={e => {
                if (!touch.current || zoom) return;
                const dx = e.changedTouches[0].clientX - touch.current.clientX;
                const dy = e.changedTouches[0].clientY - touch.current.clientY;
                if (Math.abs(dx) > Math.max(50, Math.abs(dy))) move(dx < 0 ? 1 : -1);
              }}>
              <img src={photo.src} alt={photo.alt} />
            </div>
            <button disabled={photos.length === 1} aria-label="Ảnh tiếp theo" onClick={() => move(1)}>›</button>
          </div>
          <p className="journey-lightbox__caption">{[photo.caption || photo.alt, photo.location, photo.date].filter(Boolean).join(" · ")}</p>
        </div>
      </>}
    </dialog>
  </>;
}
