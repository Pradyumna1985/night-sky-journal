import { useEffect, useRef } from "react";
import { BREAKPOINTS, STAR_COUNTS } from "../lib/constants";
import { useMediaQuery } from "../hooks/useMediaQuery";

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  phase: number;
  speed: number;
}

interface ShootingStar {
  startedAt: number;
  x: number;
  y: number;
}

interface StarfieldProps {
  reduceMotion: boolean;
  brightness: number;
}

export function Starfield({ reduceMotion, brightness }: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isMobile = useMediaQuery(BREAKPOINTS.mobile);
  const isTablet = useMediaQuery(BREAKPOINTS.tablet);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let shootingStar: ShootingStar | null = null;
    let nextShootingStarAt = performance.now() + 12_000;

    const starColor =
      getComputedStyle(canvas).getPropertyValue("--starfield-star").trim() ||
      "#FFD98A";

    const createStars = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const starCount = isMobile
        ? STAR_COUNTS.mobile
        : isTablet
          ? STAR_COUNTS.tablet
          : STAR_COUNTS.desktop;

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.15 + 0.35,
        opacity: Math.random() * 0.45 + 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.45 + 0.15,
      }));
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);

      for (const star of stars) {
        const twinkle = reduceMotion
          ? 1
          : 0.68 + Math.sin(time * 0.001 * star.speed + star.phase) * 0.32;
        context.globalAlpha = star.opacity * twinkle * brightness;
        context.fillStyle = starColor;
        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fill();
      }

      context.globalAlpha = 1;

      if (!reduceMotion) {
        if (!shootingStar && time >= nextShootingStarAt) {
          shootingStar = {
            startedAt: time,
            x: Math.random() * width * 0.62 + width * 0.08,
            y: Math.random() * height * 0.38 + height * 0.08,
          };
        }

        if (shootingStar) {
          const progress = (time - shootingStar.startedAt) / 1_350;
          if (progress >= 1) {
            shootingStar = null;
            nextShootingStarAt = time + 12_000;
          } else {
            const fade = Math.sin(Math.PI * progress);
            const headX = shootingStar.x + progress * width * 0.42;
            const headY = shootingStar.y + progress * height * 0.26;
            const tailLength = Math.min(width * 0.16, height * 0.24);

            context.save();
            context.globalAlpha = Math.max(0, fade * 0.62 * brightness);
            context.lineWidth = 1.5;
            context.lineCap = "round";
            const trail = context.createLinearGradient(
              headX - tailLength,
              headY - tailLength * 0.45,
              headX,
              headY,
            );
            trail.addColorStop(0, "transparent");
            trail.addColorStop(1, starColor);
            context.strokeStyle = trail;
            context.beginPath();
            context.moveTo(headX - tailLength, headY - tailLength * 0.45);
            context.lineTo(headX, headY);
            context.stroke();
            context.restore();
          }
        }
      }

      if (!reduceMotion) frame = window.requestAnimationFrame(draw);
    };

    createStars();
    const resizeObserver = new ResizeObserver(createStars);
    resizeObserver.observe(canvas);
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
    };
  }, [brightness, isMobile, isTablet, reduceMotion]);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
