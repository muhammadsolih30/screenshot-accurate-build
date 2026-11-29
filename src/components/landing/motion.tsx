import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useInView,
  animate,
} from "framer-motion";
import Lenis from "lenis";
import { Droplets } from "lucide-react";
export function Reveal({
  children,
  kind = "up",
  className = "",
}: {
  children: ReactNode;
  kind?: "up" | "left" | "right" | "scale";
  className?: string;
}) {
  const reduced = useReducedMotion();
  const start =
    kind === "left"
      ? { x: -35, y: 0, scale: 1 }
      : kind === "right"
        ? { x: 35, y: 0, scale: 1 }
        : kind === "scale"
          ? { x: 0, y: 0, scale: 0.94 }
          : { x: 0, y: 25, scale: 1 };
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, ...start }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function Counter({ value, suffix = "+" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [number, setNumber] = useState(value);
  useEffect(() => {
    if (!visible || reduced) return;
    const control = animate(0, value, { duration: 1.6, onUpdate: (v) => setNumber(Math.round(v)) });
    return () => control.stop();
  }, [visible, value, reduced]);
  return (
    <>
      <span ref={ref}>{number}</span>
      <span>{suffix}</span>
    </>
  );
}
export function WaterEffects() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const water = useTransform(progress, [0, 1], [1, 0]);
  const [loading, setLoading] = useState(true);
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), reduced ? 0 : 1050);
    if (reduced) return () => clearTimeout(timer);
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: true });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    const move = (e: MouseEvent) => {
      if (cursor.current)
        cursor.current.style.transform = `translate(${e.clientX + 13}px,${e.clientY + 12}px)`;
    };
    window.addEventListener("mousemove", move);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      lenis.destroy();
      window.removeEventListener("mousemove", move);
    };
  }, [reduced]);
  return (
    <>
      <motion.div className="flow-bar" style={{ scaleX: progress }} />
      <div className="page-pipe" aria-hidden="true">
        <svg className="pipe-svg" viewBox="0 0 28 1000" preserveAspectRatio="none">
          <path
            className="pipe-metal"
            d="M14 0 V70 Q14 80 24 80 V130 Q24 140 14 140 V300 Q14 310 4 310 V390 Q4 400 14 400 V620 Q14 630 24 630 V700 Q24 710 14 710 V960 Q14 980 24 980"
            fill="none"
            strokeWidth="9"
          />
          <motion.path
            className="pipe-water"
            d="M14 0 V70 Q14 80 24 80 V130 Q24 140 14 140 V300 Q14 310 4 310 V390 Q4 400 14 400 V620 Q14 630 24 630 V700 Q24 710 14 710 V960 Q14 980 24 980"
            fill="none"
            strokeWidth="3"
            pathLength="1"
            strokeDasharray="1"
            style={{ strokeDashoffset: water }}
          />
        </svg>
      </div>
      <div ref={cursor} className="cursor-drop" aria-hidden="true" />
      <AnimatePresence>
        {loading && (
          <motion.div
            className="preloader"
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            <Droplets size={40} className="text-aqua water-drop" />
            <div className="load-pipe">
              <div className="load-water" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
