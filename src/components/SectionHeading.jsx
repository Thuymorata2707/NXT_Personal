export default function SectionHeading({ kicker, children, description }) {
  return (
    <div className="section-heading mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[.17em] text-red-700">{kicker}</div>
        <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-[-.045em] text-slate-950 sm:text-4xl">
          {children}
        </h2>
      </div>
      <p className="max-w-md text-slate-600">{description}</p>
    </div>
  );
}
