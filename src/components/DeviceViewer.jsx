import { useEffect, useRef, useState } from "react";

const parts = [
  ["Màn hình", "0.16m 1.47m 0m", "Đối chiếu độ rõ và độ sâu của hình ảnh trước và sau khi điều chỉnh thông số."],
  ["Bảng điều khiển", "-0.12m 1.03m 0.3m", "Thực hành chọn bộ thông số cài sẵn và sử dụng Doppler dưới sự hướng dẫn của kỹ sư."],
  ["Đầu dò", "0.247m 1.09m 0.14m", "Đối chiếu đầu dò với cấu hình bàn giao và tìm hiểu vùng khảo sát phù hợp."],
];

export default function DeviceViewer() {
  const viewer = useRef(null);
  const [state, setState] = useState("loading");
  const [part, setPart] = useState(null);

  useEffect(() => {
    const element = viewer.current;
    const loaded = () => setState("ready");
    const failed = () => setState("failed");
    element.addEventListener("load", loaded);
    element.addEventListener("error", failed);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (element.loaded) loaded();
      else if (document.createElement("canvas").getContext("webgl2")) {
        import("@google/model-viewer").catch(failed);
      } else failed();
    }, { rootMargin: "500px" });
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.removeEventListener("load", loaded);
      element.removeEventListener("error", failed);
    };
  }, []);

  return <figure className="device-view">
    <div className="device-stage">
      {state !== "ready" && <img className="device-poster" loading="lazy" src="/optimized/xcube-50-support.webp" alt="Hướng dẫn vận hành X-CUBE 50" />}
      {state !== "failed" && <model-viewer ref={viewer} src="/xcube50.glb" alt="Máy siêu âm Alpinion X-CUBE 50"
        camera-controls="" disable-zoom="" camera-orbit="-28deg 75deg 98%" shadow-intensity="1" interaction-prompt="none"
        style={{opacity: state === "ready" ? 1 : 0}}>
        {parts.map(([name, position], i) => <button key={name} slot={'hotspot-'+i}
          data-visibility-attribute="visible" data-position={position} data-normal="0 0 1" aria-label={name} aria-pressed={part === i}
          title={name} onClick={() => setPart(part === i ? null : i)}>{i+1}</button>)}
      </model-viewer>}
    </div>
    <figcaption aria-live="polite">
      <strong>{part === null ? "Alpinion X-CUBE 50" : parts[part][0]}</strong>
      <p>{part !== null ? parts[part][2] : state === "ready" ? "Kéo để xoay máy · Chọn một số để xem nội dung thực hành" : state === "loading" ? "Đang tải mô hình 3D…" : "Hướng dẫn vận hành tại cơ sở y tế"}</p>
      {part !== null && <button onClick={() => setPart(null)} aria-label="Đóng chú thích">×</button>}
    </figcaption>
  </figure>;
}
