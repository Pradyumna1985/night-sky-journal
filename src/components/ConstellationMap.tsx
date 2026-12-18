import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { motion, useReducedMotion } from "framer-motion";
import type { Constellation } from "../data/constellations";

interface ConstellationMapProps {
  constellation: Constellation;
  seasonName: string;
  index: number;
  reduceMotion: boolean;
  onSelect: (constellation: Constellation, trigger: HTMLButtonElement) => void;
}

function moveMapFocus(
  event: KeyboardEvent<HTMLButtonElement>,
  index: number,
  count: number,
) {
  const offsets: Record<string, number> = {
    ArrowRight: 1,
    ArrowLeft: -1,
    ArrowDown: 2,
    ArrowUp: -2,
  };
  const offset = offsets[event.key];
  if (offset === undefined || count < 1) return;

  const grid = event.currentTarget.closest(".constellation-grid");
  const buttons = grid?.querySelectorAll<HTMLButtonElement>(
    ".constellation-map-button",
  );
  if (!buttons?.length) return;

  event.preventDefault();
  const nextIndex = (index + offset + count * 2) % count;
  buttons[nextIndex]?.focus();
}

export function ConstellationMap({
  constellation,
  seasonName,
  index,
  reduceMotion,
  onSelect,
}: ConstellationMapProps) {
  const [isActive, setIsActive] = useState(false);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const clearTap = useRef(false);
  const systemReduceMotion = useReducedMotion() ?? false;
  const shouldReduceMotion = reduceMotion || systemReduceMotion;
  const starById = new Map(
    constellation.stars.map((star) => [star.id, star]),
  );
  const paths = constellation.lines.flatMap((line) => {
    const from = starById.get(line.from);
    const to = starById.get(line.to);
    return from && to
      ? [
          {
            d: "M " + from.x + " " + from.y + " L " + to.x + " " + to.y,
            length: Math.hypot(to.x - from.x, to.y - from.y),
          },
        ]
      : [];
  });
  const gradientId = "glow-" + constellation.id;

  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <motion.button
          type="button"
          className="constellation-map-button"
          aria-label={
            constellation.name +
            ", " +
            seasonName.toLowerCase() +
            " constellation. Open its story"
          }
          onPointerDown={(event) => {
            pointerStart.current = { x: event.clientX, y: event.clientY };
            clearTap.current = false;
          }}
          onPointerUp={(event) => {
            const start = pointerStart.current;
            pointerStart.current = null;
            clearTap.current =
              start !== null && Math.hypot(event.clientX - start.x, event.clientY - start.y) <= 10;
          }}
          onPointerCancel={() => {
            pointerStart.current = null;
            clearTap.current = false;
          }}
          onClick={(event) => {
            const wasKeyboardClick = event.detail === 0;
            if (!wasKeyboardClick && !clearTap.current) return;
            clearTap.current = false;
            onSelect(constellation, event.currentTarget);
          }}
          onPointerEnter={() => setIsActive(true)}
          onPointerLeave={() => setIsActive(false)}
          onFocus={() => setIsActive(true)}
          onBlur={() => setIsActive(false)}
          onKeyDown={(event) => {
            const count = document.querySelectorAll(
              "#map-" + constellation.season + " .constellation-map-button",
            ).length;
            moveMapFocus(event, index, count);
          }}
          whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.012 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
          data-active={isActive ? "true" : "false"}
        >
          <span className="constellation-map-art" aria-hidden="true">
            <svg
              className="constellation-svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <radialGradient id={gradientId}>
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle
                className="constellation-map-glow"
                cx="50"
                cy="50"
                r={isActive ? "47" : "41"}
                fill={"url(#" + gradientId + ")"}
              />
              {paths.map((path, pathIndex) => (
                <motion.path
                  key={constellation.id + "-line-" + pathIndex}
                  className="constellation-line"
                  d={path.d}
                  strokeDasharray={path.length}
                  initial={{
                    strokeDashoffset: shouldReduceMotion ? 0 : path.length,
                    opacity: shouldReduceMotion ? 0.75 : 0.3,
                  }}
                  whileInView={{ strokeDashoffset: 0, opacity: 0.82 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 1.2,
                          delay: index * 0.04 + pathIndex * 0.06,
                          ease: "easeOut",
                        }
                  }
                />
              ))}
              {constellation.stars.map((star, starIndex) => (
                <g key={star.id}>
                  {isActive && (
                    <motion.circle
                      className="constellation-pulse"
                      cx={star.x}
                      cy={star.y}
                      r={star.brightness * 2.2 + 2.5}
                      initial={{ opacity: 0.8, scale: 0.75 }}
                      animate={
                        shouldReduceMotion
                          ? { opacity: 0.7, scale: 1 }
                          : {
                              opacity: [0.72, 0, 0.72],
                              scale: [0.8, 1.8, 0.8],
                            }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 2.6,
                              repeat: Infinity,
                              delay: starIndex * 0.12,
                              ease: "easeOut",
                            }
                      }
                    />
                  )}
                  <circle
                    className="constellation-star"
                    cx={star.x}
                    cy={star.y}
                    r={1.35 + star.brightness * 1.7}
                    style={{ opacity: 0.58 + star.brightness * 0.42 }}
                  />
                  <circle
                    className="constellation-hit-glow"
                    cx={star.x}
                    cy={star.y}
                    r={Math.max(4.5, star.brightness * 6)}
                  />
                </g>
              ))}
            </svg>
          </span>
          <span className="constellation-map-caption">
            <span className="constellation-map-name">{constellation.name}</span>
            <span className="constellation-map-alt">{constellation.alternateName}</span>
          </span>
          <span className="constellation-tap-hint" aria-hidden="true">
            Open story <span>↗</span>
          </span>
        </motion.button>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content className="sky-tooltip constellation-tooltip" sideOffset={8}>
          {constellation.name} · {seasonName}
          <Tooltip.Arrow className="sky-tooltip-arrow" />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
