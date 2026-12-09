import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

function PortraitCard() {
  const reduceMotion = useReducedMotion();
  const tiltX = useSpring(useMotionValue(0), {
    stiffness: 130,
    damping: 18,
    mass: 0.5,
  });
  const tiltY = useSpring(useMotionValue(0), {
    stiffness: 130,
    damping: 18,
    mass: 0.5,
  });

  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    tiltX.set(y * -5);
    tiltY.set(x * 6);
  };

  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div
      className="hero-art relative mx-auto grid min-h-[390px] w-full max-w-[500px] place-items-center [perspective:1100px] lg:min-h-[470px]"
      aria-label="Chân dung Nguyễn Xuân Thuỷ, kỹ sư chẩn đoán hình ảnh tại Vietmed"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="absolute size-[82%] rounded-full bg-red-100 blur-3xl" />
      <motion.div
        className="relative aspect-[.82] w-[min(82%,380px)] overflow-hidden rounded-[30px] border border-red-100 bg-white shadow-[0_28px_80px_rgba(127,29,29,.13)]"
        style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1100 }}
      >
        <img
          className="absolute inset-0 h-full w-full object-cover object-[center_38%]"
          src="/images/avt.png"
          alt="Chân dung kỹ sư Nguyễn Xuân Thuỷ"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/15" />
        <div className="absolute left-5 top-5 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.12em] text-red-800 shadow-sm backdrop-blur sm:left-6 sm:top-6 sm:text-xs">
          Vietmed · Hà Nội
        </div>
        <div className="absolute inset-x-5 bottom-5 text-white sm:inset-x-6 sm:bottom-6">
          <span className="text-xs text-white/80">
            Kỹ sư Chẩn đoán hình ảnh
          </span>
          <strong className="mt-1 block text-xl font-semibold sm:text-2xl">
            Nguyễn Xuân Thuỷ
          </strong>
        </div>
      </motion.div>
      <motion.div
        className="absolute bottom-7 left-0 flex items-center gap-3 rounded-2xl border border-red-100 bg-white p-2.5 shadow-[0_14px_40px_rgba(127,29,29,.12)] sm:-left-3 sm:bottom-12"
        animate={reduceMotion ? false : { y: [0, -6, 0] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <img
          className="h-14 w-16 rounded-xl object-cover object-[center_58%]"
          src="/images/alpinion-xcube-90.jpg"
          alt="Thiết bị chẩn đoán hình ảnh"
        />
        <span className="pr-2">
          <strong className="block text-xs text-slate-900">
            Chẩn đoán hình ảnh
          </strong>
          <small className="text-[11px] text-slate-500">
            Kỹ thuật thiết bị y tế
          </small>
        </span>
      </motion.div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Giới thiệu báo cáo"
      className="relative mx-auto grid min-h-[680px] max-w-[1160px] scroll-mt-28 grid-cols-1 items-center gap-8 px-4 py-16 lg:grid-cols-[1.07fr_.93fr] lg:gap-[72px] lg:py-20"
    >
      <div className="pointer-events-none absolute -left-48 top-24 size-96 rounded-full bg-red-50 blur-3xl" />
      <div className="hero-copy relative">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-red-100 bg-red-50/80 px-3.5 py-2 text-xs font-semibold uppercase tracking-[.12em] text-red-800">
          <span className="size-2 rounded-full bg-red-700" />
          01 / Personal development report · 2025–2026
        </div>
        <h1 className="mt-6 max-w-3xl text-[clamp(2.8rem,6.6vw,5rem)] font-semibold leading-[.99] tracking-[-.065em] text-slate-950">
          Nguyễn Xuân
          <br />
          <span className="text-red-700">Thuỷ.</span>
        </h1>
        <p className="mt-5 text-lg font-medium text-slate-700 sm:text-xl">
          Báo cáo tổng kết học việc – thử việc
        </p>
        <p className="mt-2 text-sm font-medium text-slate-500">
          Kỹ sư Chẩn đoán hình ảnh · Vietmed · Hà Nội
        </p>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
          Trong một năm qua tại Vietmed, tôi từng bước xây dựng nền tảng chuyên
          môn về thiết bị y tế — từ tìm hiểu nguyên lý, cấu tạo, chức năng đến
          tiếp cận quy trình vận hành và trải nghiệm thực tế. Mỗi kiến thức và
          trải nghiệm đều là một bước tích lũy, giúp tôi hoàn thiện tư duy kỹ
          thuật và trưởng thành hơn trên hành trình nghề nghiệp.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-red-700 px-5 font-semibold text-white shadow-md shadow-red-900/10 transition hover:-translate-y-0.5 hover:bg-red-800"
            href="#journey"
          >
            Khám phá hành trình <span aria-hidden="true">↘</span>
          </a>
          <a
            className="inline-flex min-h-12 items-center rounded-full border border-slate-300 px-5 font-semibold text-slate-800 transition hover:border-red-200 hover:bg-red-50 hover:text-red-800"
            href="#products"
          >
            Tìm hiểu sản phẩm
          </a>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[.13em] text-slate-500 sm:gap-3">
          <span>LEARN</span>
          <span className="text-red-500">/</span>
          <span>EXPLORE</span>
          <span className="text-red-500">/</span>
          <span>GROW</span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[.13em] text-slate-500 sm:gap-3">
          <span>HỌC HỎI</span>
          <span className="text-red-500">/</span>
          <span>KHÁM PHÁ</span>
          <span className="text-red-500">/</span>
          <span>PHÁT TRIỂN</span>
        </div>
      </div>
      <PortraitCard />
    </section>
  );
}
