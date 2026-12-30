import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { aboutProfile } from "../sections/02-AboutSection.jsx";
import { companyPhoto, fieldwork, vietmedLogo } from "../data/portfolio.js";
import { productCards } from "../data/productDetails.js";
import previews from "../data/previews.json";
import { stages, lessons } from "../sections/06-EducationSection.jsx";
import { workTimeline } from "../sections/04-JourneySection.jsx";
import { Results } from "../sections/05-EquipmentSection.jsx";
import { closing } from "../sections/07-ContactSection.jsx";

import { project } from "../sections/SoftwareSection.jsx";
import ReportLink from "./ReportLink.jsx";

const pages = [
  { title: "Báo cáo kết thúc thử việc", image: "/optimized/avt.webp",
    content: <><h3>{aboutProfile.name}</h3><p>{aboutProfile.role}<br />{aboutProfile.location} · {aboutProfile.period}</p></> },
  { title: "Nội dung báo cáo", image: companyPhoto.src },
  { title: "Công việc trong thời gian thử việc", content: workTimeline.map(item =>
    <div key={item.step}><h3>{item.step} · {item.label}</h3><p>{item.title}</p></div>) },
  { title: project.title, image: project.image, content: <>
    <p>{project.intro}</p><h3>Giao diện với dữ liệu minh họa</h3><p>{project.features.map(([name]) => name).join(" · ")}</p>
  </> },
  { title: "Các nhóm thiết bị", content: productCards.map(item =>
    <div key={item.category}><h3>{item.title}</h3><p>{item.summary}</p></div>) },
  ...fieldwork.map(item => ({
    title: item.category, image: previews[item.src]?.src ?? item.src,
    content: <><h3>{item.title}</h3><p>{item.note}</p></>,
  })),
  { title: "Phương pháp tự học", content: lessons.map(([name, text]) =>
    <div key={name}><h3>{name}</h3><p>{text}</p></div>) },
  { title: "Kết quả và tự đánh giá", content: <Results /> },
  { title: "Lộ trình dự kiến sau thử việc", content: stages.map(item =>
    <div key={item.period}><h3>{item.period}</h3><p>{item.goals.join(" ")}</p></div>) },
  { title: "Kết quả thử việc", content: <><p>{closing.summary}</p><p className="mt-6">{closing.thanks}</p><ReportLink /></> },
];

function Slide({ index, go }) {
  const page = pages[index];
  return <article className="sheet">
    <header><img src={vietmedLogo} alt="Vietmed" />{aboutProfile.name} · {index + 1} / {pages.length}</header>
    <div className={page.image ? "sheet-body illustrated" : "sheet-body"}>
      <div>
        <h2>{page.title}</h2>
        {index === 1 ? pages.slice(2).map((item, i) =>
          <button className="contents-item" key={item.title} onClick={() => go?.(i + 2)}>
            {item.title}<span>{i + 3}</span>
          </button>) : page.content}
      </div>
      {page.image && <img key={page.image} src={page.image} alt={page.title} />}
    </div>
  </article>;
}

export default function Report() {
  const stage = useRef(null);
  const [index, setIndex] = useState(null);
  const active = index !== null;
  const go = i => setIndex(Math.max(0, Math.min(i, pages.length - 1)));
  const close = () => {
    setIndex(null);
    if (document.fullscreenElement === document.documentElement) document.exitFullscreen().catch(() => {});
  };

  useEffect(() => {
    if (!active) return;
    const root = document.getElementById("root");
    const previous = document.activeElement;
    root.inert = true;
    const change = () => { if (!document.fullscreenElement) setIndex(null); };
    document.addEventListener("fullscreenchange", change);
    return () => { root.inert = false; previous?.focus({preventScroll:true}); document.removeEventListener("fullscreenchange", change); };
  }, [active]);

  useEffect(() => {
    if (active) {
      stage.current.scrollTop = 0;
      stage.current.focus({preventScroll:true});
    }
  }, [index, active]);

  return <>
    <div className="report-actions mt-5">
      <button onClick={() => {
        setIndex(0);
        document.documentElement.requestFullscreen?.().catch(() => {});
      }}><span aria-hidden="true">▷</span> Trình chiếu</button>
      <button onClick={() => window.print()}>In / Lưu PDF</button>
    </div>
    {createPortal(<>
      {active && <div className="stage" ref={stage} role="dialog" aria-modal="true" aria-label="Trình chiếu" tabIndex={-1}
        onKeyDown={e => {
          if (e.key === "Escape") close();
          if (e.key === "ArrowLeft") go(index - 1);
          if (e.key === "ArrowRight") go(index + 1);
        }}>
        <Slide index={index} go={go} />
        <nav className="report-actions">
          <progress aria-label="Tiến độ" value={index + 1} max={pages.length} />
          <button disabled={!index} onClick={() => go(index - 1)}>← Trước</button>
          <button onClick={() => go(1)}>Mục lục</button>
          {index < pages.length - 1 && <button onClick={() => go(index + 1)}>Tiếp →</button>}
          <button onClick={close}>Thoát</button>
        </nav>
      </div>}
      <div className="print-report">{pages.map((page, i) => <Slide key={page.title} index={i} />)}</div>
    </>, document.body)}
  </>;
}
