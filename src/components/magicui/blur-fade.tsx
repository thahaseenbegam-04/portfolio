"use client";

import { motion, type Variants } from "framer-motion";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  variant?: {
    hidden: { y: number; opacity: number; filter: string };
    visible: { y: number; opacity: number; filter: string };
  };
  delay?: number;
  yOffset?: number;
  duration?: number;
  blur?: string;
}

export default function BlurFade({
  children,
  className,
  variant,
  delay = 0,
  yOffset = 20,
  duration = 0.6,
  blur = "4px",
}: BlurFadeProps) {
  const defaultVariants: Variants = {
    hidden: { y: yOffset, opacity: 0, filter: `blur(${blur})` },
    visible: { y: 0, opacity: 1, filter: "blur(0px)" },
  };

  const combinedVariants = variant || defaultVariants;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        delay: delay,
        duration: duration,
        ease: "easeOut",
      }}
      variants={combinedVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}