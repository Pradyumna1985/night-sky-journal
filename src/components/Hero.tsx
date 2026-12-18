import { useRef } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Dispatch, SetStateAction } from "react";
import type { TextSize } from "../lib/constants";
import { GlobalSettings } from "./GlobalSettings";
import { ParallaxLayer } from "./ParallaxLayer";
import { Starfield } from "./Starfield";

interface HeroProps {
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  starBrightness: number;
  setStarBrightness: (value: number) => void;
  highContrast: boolean;
  setHighContrast: Dispatch<SetStateAction<boolean>>;
  reduceMotion: boolean;
  setReduceMotion: Dispatch<SetStateAction<boolean>>;
}

export function Hero({
  textSize,
  setTextSize,
  starBrightness,
  setStarBrightness,
  highContrast,
  setHighContrast,
  reduceMotion,
  setReduceMotion,
}: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const systemReduceMotion = useReducedMotion() ?? false;
  const shouldReduceMotion = reduceMotion || systemReduceMotion;
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const smoothContentY = useSpring(contentY, {
    stiffness: 85,
    damping: 25,
    mass: 0.5,
  });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, 0.65]);

  return (
    <section
      ref={heroRef}
      className="hero-section"
      aria-labelledby="hero-title"
    >
      <motion.div
        className="sky-rotation"
        animate={shouldReduceMotion ? { rotate: 0 } : { rotate: 360 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 260, repeat: Infinity, ease: "linear" }
        }
        aria-hidden="true"
      >
        <Starfield
          reduceMotion={shouldReduceMotion}
          brightness={starBrightness}
        />
      </motion.div>

      <ParallaxLayer
        className="hero-haze hero-haze-one"
        depth={0.35}
        reduceMotion={shouldReduceMotion}
      >
        <div />
      </ParallaxLayer>
      <ParallaxLayer
        className="hero-haze hero-haze-two"
        depth={0.16}
        reduceMotion={shouldReduceMotion}
      >
        <div />
      </ParallaxLayer>
      <div className="hero-vignette" aria-hidden="true" />

      <header className="hero-header">
        <a className="brand-mark" href="#main-content" aria-label="Night Sky Journal home">
          <span className="brand-star" aria-hidden="true">
            ✦
          </span>
          <span className="brand-name">Night Sky Journal</span>
        </a>
        <GlobalSettings
          textSize={textSize}
          setTextSize={setTextSize}
          starBrightness={starBrightness}
          setStarBrightness={setStarBrightness}
          highContrast={highContrast}
          setHighContrast={setHighContrast}
          reduceMotion={reduceMotion}
          setReduceMotion={setReduceMotion}
          systemReduceMotion={systemReduceMotion}
          shouldReduceMotion={shouldReduceMotion}
        />
      </header>

      <motion.div
        className="hero-copy"
        style={{
          y: shouldReduceMotion ? 0 : smoothContentY,
          opacity: shouldReduceMotion ? 1 : contentOpacity,
        }}
      >
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 1, delay: 0.2 }}
        >
          A field guide to the night
        </motion.p>
        <motion.h1
          id="hero-title"
          className="hero-title"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 1.1, delay: 0.3, ease: [0.2, 0.75, 0.25, 1] }
          }
        >
          <span>Night Sky</span>
          <span className="hero-title-accent">Journal</span>
        </motion.h1>

        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            className="hero-tagline"
            key="tagline"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.9, delay: 0.55 }}
          >
            Look up. Every star has a story.
          </motion.p>
        </AnimatePresence>

        <motion.div
          className="hero-rule"
          initial={{ scaleX: shouldReduceMotion ? 1 : 0.2, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 1.1, delay: 0.7 }}
          aria-hidden="true"
        />

        <motion.p
          className="hero-intro"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 9 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.9, delay: 0.8 }}
        >
          A quiet place to wander through constellations, old stories, and the
          little wonders waiting above.
        </motion.p>
      </motion.div>

      <footer className="hero-footer">
        <div className="hero-footnote">
          <span className="footnote-dot" aria-hidden="true" />
          <span>14 constellations · many ways to read the sky</span>
        </div>
        <div className="scroll-cue">
          <span>Scroll to begin your journey</span>
          <motion.svg
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            animate={shouldReduceMotion ? { y: 0 } : { y: [0, 5, 0] }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <path
              d="M10 3v13m0 0-5-5m5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </div>
        <div className="hero-footnote hero-footnote-right">
          <span>Take your time</span>
          <span className="footnote-star" aria-hidden="true">
            ✧
          </span>
        </div>
      </footer>
    </section>
  );
}
