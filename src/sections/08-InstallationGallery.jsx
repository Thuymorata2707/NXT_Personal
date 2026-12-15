import { installationImages } from "../data/portfolio.js";

export default function InstallationGalleryGrid() {
  return (
    <div id="installation-gallery" className="scroll-mt-28 pt-10 md:pt-12">
      <h3 className="mb-5 text-xl font-semibold tracking-tight text-slate-950">Một số hình ảnh tại hiện trường</h3>
      <div className="grid gap-4 md:grid-cols-3" data-reveal>
        {installationImages.map((photo) => (
          <figure className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm" key={photo.src}>
            <div className="aspect-[.94] overflow-hidden bg-slate-100 sm:aspect-[1.08]">
              <img className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" src={photo.src} alt={photo.alt} loading="lazy" />
            </div>
            <figcaption className="p-5">
              <span className="text-xs font-semibold uppercase tracking-[.13em] text-red-700">{photo.model}</span>
              <span className="mt-1.5 block font-medium text-slate-900">{photo.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
