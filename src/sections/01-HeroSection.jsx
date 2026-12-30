import { aboutProfile } from "./02-AboutSection.jsx";
import Report from "../components/Report.jsx";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useState } from "react";

const HERO_ROLE = aboutProfile.role;

function TypedRole() {
  const reduceMotion = useReducedMotion();
  const [visibleText, setVisibleText] = useState(reduceMotion ? HERO_ROLE : "");

  useEffect(() => {
    if (reduceMotion) {
      setVisibleText(HERO_ROLE);
      return undefined;
    }

    let characterIndex = 0;
    let deleting = false;
    let timeoutId;

    const tick = () => {
      if (!deleting) {
        characterIndex += 1;
        setVisibleText(HERO_ROLE.slice(0, characterIndex));
        if (characterIndex === HERO_ROLE.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, 1500);
          return;
        }
      } else {
        characterIndex -= 1;
        setVisibleText(HERO_ROLE.slice(0, characterIndex));
        if (characterIndex === 0) {
          deleting = false;
          timeoutId = window.setTimeout(tick, 450);
          return;
        }
      }

      timeoutId = window.setTimeout(tick, deleting ? 42 : 88);
    };

    timeoutId = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timeoutId);
  }, [reduceMotion]);

  return <span aria-hidden="true">{visibleText}</span>;
}

function PortraitCard() {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });

  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rotateX.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -4);
    rotateY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 5);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className="hero-art relative mx-auto grid min-h-[460px] w-full max-w-[520px] place-items-center [perspective:1100px] sm:min-h-[560px] lg:min-h-[680px]">
      <motion.div
        className="hero-portrait relative aspect-[.76] w-[min(90%,390px)] overflow-hidden rounded-[30px] border border-white/15 bg-slate-950 shadow-2xl shadow-black/40 sm:w-[min(74%,430px)]"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={{ rotateX, rotateY, transformPerspective: 1100 }}
      >
        <img
          className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
          src="/optimized/avt.webp"
          alt="Chân dung Nguyễn Xuân Thuỷ"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/15 to-slate-950/20" />
        <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[.14em] text-white/90 backdrop-blur-md sm:left-6 sm:top-6">
          <span className="size-1.5 rounded-full bg-red-400 shadow-[0_0_12px_rgba(248,113,113,.9)]" />
          Vietmed · Hà Nội 🇻🇳
        </div>
      </motion.div>

      <motion.div
        className="hero-code-panel max-sm:origin-bottom-left max-sm:scale-[.84] absolute bottom-20 left-0 z-10 max-w-[285px] rounded-2xl border border-white/15 bg-[#0a0e13]/90 p-4 shadow-xl backdrop-blur-xl sm:bottom-24 lg:left-[-18px] xl:bottom-16"
        animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
        transition={reduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mb-3 flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-red-400" />
          <span className="size-2 rounded-full bg-amber-300" />
          <span className="size-2 rounded-full bg-emerald-400" />
        </div>
        <pre className="font-mono text-[11px] leading-5 text-slate-300"><span className="text-red-300">const</span> profile = {"{\n"}  role: <span className="text-emerald-300">"Kỹ sư thiết bị y tế"</span>,{"\n"}  focus: <span className="text-emerald-300">"Chẩn đoán hình ảnh"</span>,{"\n"}  base: <span className="text-emerald-300">"Hà Nội"</span>{"\n"}{"}"}</pre>
      </motion.div>

      <div className="hero-open-badge absolute bottom-2 right-0 z-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/70 px-4 py-3 shadow-xl backdrop-blur-xl sm:bottom-2 sm:right-[-8px] xl:bottom-8 sm:px-5 sm:py-4">
        <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-xl" aria-hidden="true">
          <img
            className="size-9 object-contain p-1"
            src="/favicon.svg"
            alt=""
            loading="lazy"
          />
        </span>
        <span>
          <strong className="block text-xs font-semibold text-white">Thiết bị y tế</strong>
          <small className="mt-0.5 block text-[10px] text-slate-400">Phòng Kỹ thuật · Hà Nội</small>
        </span>
        <span className="ml-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">Vietmed</span>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="home" aria-label="Giới thiệu báo cáo" className="profile-cover mx-auto grid max-w-[1160px] scroll-mt-28 items-center gap-8 px-4 py-10 lg:grid-cols-[1.15fr_1fr]">
      <div className="hero-copy">
        <p className="text-sm font-semibold text-vietmed-800">Phòng Kỹ thuật · Vietmed Hà Nội</p>
        <p className="mt-1 text-sm text-slate-500">{aboutProfile.period}</p>
        <p className="mt-9 text-xs font-semibold uppercase tracking-[.16em] text-slate-500">Báo cáo kết thúc thử việc</p>
        <h1 className="mt-3 text-[clamp(2rem,8.6vw,4.15rem)] font-semibold leading-[1.15] tracking-[-.055em] text-slate-950">
          Nguyễn Xuân <span className="hero-name-accent">Thuỷ</span>
        </h1>
        <p className="hero-terminal mt-6 font-mono text-base text-slate-600 sm:text-xl" aria-label={HERO_ROLE}>
          <span className="text-vietmed-700" aria-hidden="true">&gt;</span> <TypedRole />
        </p>
        <p className="mt-6 max-w-[48ch] leading-7 text-slate-600 sm:text-lg sm:leading-8">
          Tôi hỗ trợ lắp đặt và hướng dẫn sử dụng máy siêu âm tại cơ sở y tế. Với nền tảng công nghệ thông tin, tôi còn phát triển phần mềm giúp phòng Kỹ thuật theo dõi thiết bị và điều phối công việc.
        </p>
        <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold">
          <a className="rounded-full bg-vietmed-700 px-5 py-3.5 text-white transition hover:bg-vietmed-800" href="#journey">Xem công việc ↓</a>
          <a className="rounded-full border border-slate-300 px-5 py-3.5 text-slate-700 transition hover:bg-slate-100" href="#software">Dự án phần mềm ↗</a>
        </div>
        <Report />
      </div>
      <PortraitCard />
    </section>
  );
}
