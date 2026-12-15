import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useState } from "react";

const HERO_ROLE = "Thiết bị chẩn đoán hình ảnh";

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
    <div className="hero-art relative mx-auto grid min-h-[430px] w-full max-w-[520px] place-items-center [perspective:1100px] sm:min-h-[560px] lg:min-h-[680px]">
      <motion.div
        className="hero-portrait relative aspect-[.76] w-[min(76%,390px)] overflow-hidden rounded-[30px] border border-white/15 bg-slate-950 shadow-2xl shadow-black/40 sm:w-[min(74%,430px)]"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={{ rotateX, rotateY, transformPerspective: 1100 }}
      >
        <img
          className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
          src="/images/avt.png"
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
        className="hero-code-panel absolute bottom-10 left-0 z-10 hidden max-w-[285px] rounded-2xl border border-white/15 bg-[#0a0e13]/90 p-4 shadow-xl backdrop-blur-xl sm:block lg:bottom-16 lg:left-[-18px]"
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

      <div className="hero-open-badge absolute bottom-2 right-0 z-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/70 px-4 py-3 shadow-xl backdrop-blur-xl sm:bottom-8 sm:right-[-8px] sm:px-5 sm:py-4">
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
          <small className="mt-0.5 block text-[10px] text-slate-400">Học hỏi · Khám phá · Phát triển</small>
        </span>
        <span className="ml-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">Vietmed</span>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Giới thiệu báo cáo"
      className="portfolio-hero relative isolate mx-auto grid min-h-[720px] max-w-[1160px] scroll-mt-28 grid-cols-1 items-center gap-8 px-4 py-14 text-slate-950 sm:py-16 lg:min-h-[calc(100dvh-76px)] lg:grid-cols-[1.05fr_.95fr] lg:gap-12 lg:items-start lg:pt-10 lg:pb-0"
    >
      <div className="hero-copy relative z-10 py-4 lg:py-0">
        <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white/75 px-4 py-2.5 text-xs text-slate-600 shadow-[0_8px_28px_rgba(22,50,79,.08)] backdrop-blur-md">
          <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
          <span className="font-medium">Kỹ sư Chẩn đoán hình ảnh</span>
          <span className="text-slate-300">|</span>
          <span>Vietmed · Hà Nội 🇻🇳</span>
        </div>

        <p className="mt-12 font-mono text-sm tracking-[.12em] text-vietmed-700 sm:mt-14">XIN CHÀO, TÔI LÀ</p>
        <h1 className="mt-3 max-w-3xl text-[clamp(3rem,4.4vw,4.5rem)] font-semibold leading-[.98] tracking-[-.065em] text-slate-950">
          Nguyễn Xuân <span className="hero-name-accent">Thuỷ</span>
        </h1>
        <p className="hero-terminal mt-6 font-mono text-lg text-slate-600 sm:text-xl" aria-label={HERO_ROLE}>
          <span className="text-vietmed-700" aria-hidden="true">&gt;</span> <TypedRole />
        </p>
        <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
          Tôi đang phát triển chuyên môn về thiết bị y tế tại Vietmed, kết hợp nền tảng công nghệ thông tin với trải nghiệm thực tế trong lĩnh vực chẩn đoán hình ảnh.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a className="hero-primary-button inline-flex min-h-12 items-center gap-3 rounded-full px-6 font-semibold text-slate-950 transition hover:-translate-y-0.5" href="#journey">
            Xem hành trình <span aria-hidden="true">↗</span>
          </a>
          <a className="inline-flex min-h-12 items-center gap-3 rounded-full border border-slate-300 bg-white/70 px-6 font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-white" href="#products">
            Khám phá thiết bị <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[.18em] text-slate-500 sm:mt-14">
          <span>Thiết bị y tế</span><span className="text-vietmed-500">/</span>
          <span>Chẩn đoán hình ảnh</span><span className="text-vietmed-500">/</span>
          <span>Vietmed</span>
        </div>
      </div>
      <PortraitCard />
      <span className="hero-scroll-cue pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 font-mono text-[9px] uppercase tracking-[.3em] text-slate-500 lg:block">Cuộn để khám phá <span className="mt-2 block text-center text-base">↓</span></span>
    </section>
  );
}
