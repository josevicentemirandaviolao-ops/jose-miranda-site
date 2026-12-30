"use client";
import { motion, useInView, Variants } from "framer-motion";
import { useRef, ReactNode } from "react";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
  xOffset?: number;
  inView?: boolean;
  inViewMargin?: string;
  blur?: string;
}

export function BlurFade({
  children,
  className,
  duration = 0.9,
  delay = 0,
  yOffset = 36,
  xOffset = 0,
  inView = false,
  inViewMargin = "-80px",
  blur = "0px",
}: BlurFadeProps) {
  const ref = useRef(null);
  const inViewResult = useInView(ref, { once: true, margin: inViewMargin as `${number}px` });
  const isVisible = !inView || inViewResult;

  const variants: Variants = {
    hidden: { x: xOffset, y: yOffset, opacity: 0, ...(blur !== "0px" && { filter: `blur(${blur})` }) },
    visible: { x: 0, y: 0, opacity: 1, ...(blur !== "0px" && { filter: "blur(0px)" }) },
  };

  return (
    <motion.div
        ref={ref}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        variants={variants}
        transition={{ delay: 0.05 + delay, duration, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
    </motion.div>
  );
}
