import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "../lib/cn";

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  depth?: number;
  reduceMotion: boolean;
}

export function ParallaxLayer({
  children,
  className,
  depth = 0.12,
  reduceMotion,
}: ParallaxLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: layerRef,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [depth * -30, depth * 30]);
  const smoothY = useSpring(rawY, { stiffness: 70, damping: 24, mass: 0.35 });

  return (
    <motion.div
      ref={layerRef}
      className={cn("parallax-layer", className)}
      style={{ y: reduceMotion ? 0 : smoothY }}
      aria-hidden="true"
    >
      {children}
    </motion.div>
  );
}
