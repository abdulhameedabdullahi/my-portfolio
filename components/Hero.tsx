"use client";

import { useRef, type PointerEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/data/site";

const headline = "Building scalable products with code, AI & creativity.";

const ease = [0.22, 1, 0.36, 1] as const;

function Word({ children, index }: { children: string; index: number }) {
  return (
    <span className="inline-block overflow-hidden pb-1 align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 + index * 0.045, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 140, damping: 18, mass: 0.5 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 140, damping: 18, mass: 0.5 });
  const portraitX = useTransform(smoothPointerX, [-1, 1], [-9, 9]);
  const portraitY = useTransform(smoothPointerY, [-1, 1], [-7, 7]);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yVisual = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = headline.split(" ");

  const handlePortraitPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const resetPortraitPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden pt-16"
      aria-label="Introduction"
    >
      {/* backdrop */}
      <div className="bg-grid bg-grid-fade pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full opacity-25 blur-3xl dark:opacity-30"
        style={{
          background:
            "radial-gradient(circle, var(--accent) 0%, var(--violet) 45%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-8 lg:pb-28 lg:pt-24">
        {/* Left — copy */}
        <motion.div style={{ y: yText, opacity }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-1.5"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                site.availability.status === "available"
                  ? "bg-accent animate-pulse-dot"
                  : "bg-muted"
              }`}
              aria-hidden
            />
            <span className="text-xs font-medium tracking-wide text-muted">
              {site.availability.label}
            </span>
          </motion.div>

          <h1 className="font-serif-display mt-7 text-[2.6rem] font-medium leading-[1.04] tracking-tight text-balance sm:text-6xl lg:text-[4.4rem]">
            {words.map((word, i) => (
              <span key={i}>
                <Word index={i}>{word}</Word>{" "}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
          >
            {site.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="/#work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-all hover:scale-[1.03] hover:shadow-[0_8px_30px_var(--glow)]"
            >
              View My Work
              <ArrowDown size={15} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
            >
              Let&apos;s Connect
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-10 flex items-center gap-2 text-xs text-faint"
          >
            <MapPin size={13} />
            <span>{site.location} — working worldwide</span>
          </motion.div>
        </motion.div>

        {/* Right — portrait composition */}
        <motion.div
          style={{ y: yVisual }}
          onPointerMove={handlePortraitPointer}
          onPointerLeave={resetPortraitPointer}
          className="relative mx-auto w-full max-w-[22rem] sm:max-w-md lg:max-w-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease }}
            className="relative aspect-[4/5] w-full"
          >
            {/* main panel */}
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-line bg-surface">
              <div
                className="absolute inset-0 opacity-90"
                style={{
                  background:
                    "linear-gradient(160deg, color-mix(in srgb, var(--accent) 22%, transparent) 0%, transparent 45%), linear-gradient(200deg, color-mix(in srgb, var(--violet) 20%, transparent) 0%, transparent 50%), linear-gradient(340deg, color-mix(in srgb, var(--blue) 16%, transparent) 0%, transparent 55%)",
                }}
                aria-hidden
              />
              <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />

              {/* portrait */}
              <motion.div className="absolute -inset-5" style={{ x: portraitX, y: portraitY }}>
                <Image
                  src="/images/portrait.webp"
                  alt={`Portrait of ${site.fullName}`}
                  fill
                  sizes="(min-width: 1024px) 32vw, (min-width: 640px) 28rem, 22rem"
                  className="object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                />
              </motion.div>

              {/* orbiting ring */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden>
                <div className="animate-spin-slow h-56 w-56 rounded-full border border-dashed border-line-strong sm:h-72 sm:w-72" />
              </div>
              <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line sm:h-52 sm:w-52" aria-hidden />

              {/* floating detail chips */}
              <motion.div
                className="animate-float-slow absolute left-5 top-6 rounded-xl border border-line bg-bg/80 px-3 py-2 font-mono text-[10px] tracking-wider text-muted backdrop-blur"
                aria-hidden
              >
                TS · STRICT
              </motion.div>
              <motion.div
                className="animate-float-slow absolute bottom-24 right-5 rounded-xl border border-line bg-bg/80 px-3 py-2 font-mono text-[10px] tracking-wider text-muted backdrop-blur"
                style={{ animationDelay: "1.4s" }}
                aria-hidden
              >
                AI / ML
              </motion.div>
              <motion.div
                className="animate-float-slow absolute bottom-6 left-8 rounded-xl border border-line bg-bg/80 px-3 py-2 font-mono text-[10px] tracking-wider text-muted backdrop-blur"
                style={{ animationDelay: "2.6s" }}
                aria-hidden
              >
                0 → 1 PRODUCT
              </motion.div>
            </div>

            {/* accent card behind */}
            <div
              className="absolute -right-4 -top-4 -z-10 h-full w-full rounded-[2rem] border border-line"
              style={{ background: "var(--accent-soft)" }}
              aria-hidden
            />
          </motion.div>

          {/* side annotation */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-faint lg:text-left"
          >
            Software Engineer — Product-minded
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
