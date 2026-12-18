import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { motion } from "framer-motion";
import type { Constellation } from "../data/constellations";
import { ReadAloudButton } from "./ReadAloudButton";

export type Hemisphere = "north" | "south";

interface ConstellationDialogProps {
  constellation: Constellation;
  previousConstellation: Constellation;
  nextConstellation: Constellation;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (constellation: Constellation) => void;
  isSpotted: boolean;
  onToggleSpotted: (id: string) => void;
  hemisphere: Hemisphere;
  onHemisphereChange: (hemisphere: Hemisphere) => void;
  reduceMotion: boolean;
  onRestoreFocus: () => void;
}

function ConstellationIllustration({ constellation }: { constellation: Constellation }) {
  const starsById = new Map(constellation.stars.map((star) => [star.id, star]));

  return (
    <div className="dialog-constellation-art" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="dialog-star-glow">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="47" fill="url(#dialog-star-glow)" />
        {constellation.lines.map((line, index) => {
          const from = starsById.get(line.from);
          const to = starsById.get(line.to);
          if (!from || !to) return null;
          return (
            <motion.path
              key={constellation.id + "-dialog-line-" + index}
              d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
              initial={{ strokeDashoffset: Math.hypot(to.x - from.x, to.y - from.y), opacity: 0.2 }}
              animate={{ strokeDashoffset: 0, opacity: 0.78 }}
              transition={{ duration: 0.8, delay: index * 0.05, ease: "easeOut" }}
              strokeDasharray={Math.hypot(to.x - from.x, to.y - from.y)}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.65"
              strokeLinecap="round"
            />
          );
        })}
        {constellation.stars.map((star) => (
          <g key={star.id}>
            <circle
              cx={star.x}
              cy={star.y}
              r={star.brightness * 2 + 1.2}
              fill="currentColor"
              opacity={0.6 + star.brightness * 0.4}
            />
          </g>
        ))}
      </svg>
      <p>{constellation.name} star pattern</p>
    </div>
  );
}

function DirectionDiagram({ hemisphere }: { hemisphere: Hemisphere }) {
  const direction = hemisphere === "north" ? "N" : "S";
  const arrowPath = hemisphere === "north" ? "M50 70V35m0 0-11 12m11-12 11 12" : "M50 30v35m0 0-11-12m11 12 11-12";

  return (
    <svg
      className="direction-diagram"
      viewBox="0 0 100 100"
      role="img"
      aria-label={hemisphere === "north" ? "Compass pointing north" : "Compass pointing south"}
    >
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" />
      <text x="50" y="17" textAnchor="middle">N</text>
      <text x="50" y="94" textAnchor="middle">S</text>
      <text x="14" y="54" textAnchor="middle">W</text>
      <text x="86" y="54" textAnchor="middle">E</text>
      <path d={arrowPath} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="50" cy="50" r="3.5" fill="currentColor" />
      <text className="direction-diagram-marker" x="50" y={hemisphere === "north" ? "31" : "78"} textAnchor="middle">
        {direction}
      </text>
    </svg>
  );
}

export function ConstellationDialog({
  constellation,
  previousConstellation,
  nextConstellation,
  open,
  onOpenChange,
  onNavigate,
  isSpotted,
  onToggleSpotted,
  hemisphere,
  onHemisphereChange,
  reduceMotion,
  onRestoreFocus,
}: ConstellationDialogProps) {
  const [readingMode, setReadingMode] = useState<"story" | "deep-dive">("story");
  const dragStartY = useRef<number | null>(null);
  const storyText = readingMode === "story" ? constellation.story : constellation.deepDive;

  useEffect(() => {
    setReadingMode("story");
  }, [constellation.id]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <motion.div
            className="constellation-dialog-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          />
        </Dialog.Overlay>
        <Dialog.Content
          asChild
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            onRestoreFocus();
          }}
        >
          <motion.div
            className="constellation-dialog glass-card"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18, scale: reduceMotion ? 1 : 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 27 }}
          >
            <div
              className="dialog-drag-handle"
              aria-hidden="true"
              onPointerDown={(event) => {
                if (event.pointerType === "mouse") return;
                dragStartY.current = event.clientY;
              }}
              onPointerUp={(event) => {
                const startY = dragStartY.current;
                dragStartY.current = null;
                if (startY !== null && event.clientY - startY > 72) onOpenChange(false);
              }}
              onPointerCancel={() => {
                dragStartY.current = null;
              }}
            />
            <header className="constellation-dialog-header">
              <div>
                <p className="dialog-eyebrow">{constellation.season} skies · {constellation.alternateName}</p>
                <Dialog.Title className="constellation-dialog-title">
                  {constellation.name}
                </Dialog.Title>
                <Dialog.Description className="constellation-dialog-description">
                  {constellation.bestMonths}. {constellation.stars.length} bright guide stars shown.
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button className="dialog-close-button" type="button" aria-label="Close constellation story">
                  <span aria-hidden="true">×</span>
                  <span className="dialog-close-label">Close</span>
                </button>
              </Dialog.Close>
            </header>

            <Tabs.Root className="constellation-tabs" defaultValue="myth">
              <Tabs.List className="constellation-tab-list" aria-label="Constellation details">
                <Tabs.Trigger className="constellation-tab-trigger" value="myth">Myth</Tabs.Trigger>
                <Tabs.Trigger className="constellation-tab-trigger" value="science">Science</Tabs.Trigger>
                <Tabs.Trigger className="constellation-tab-trigger" value="find-it">Find it</Tabs.Trigger>
              </Tabs.List>

              <Tabs.Content className="constellation-tab-panel" value="myth">
                <motion.div
                  className="myth-tab-layout"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.22 }}
                >
                  <div className="myth-story-column">
                    <div className="story-mode-row">
                      <ToggleGroup.Root
                        className="story-mode-toggle"
                        type="single"
                        value={readingMode}
                        onValueChange={(value) => {
                          if (value === "story" || value === "deep-dive") setReadingMode(value);
                        }}
                        aria-label="Choose reading level"
                      >
                        <ToggleGroup.Item className="story-mode-option" value="story">Story mode</ToggleGroup.Item>
                        <ToggleGroup.Item className="story-mode-option" value="deep-dive">Deep dive</ToggleGroup.Item>
                      </ToggleGroup.Root>
                      <ReadAloudButton text={storyText} reduceMotion={reduceMotion} />
                    </div>
                    <p className="constellation-story">{storyText}</p>
                    <button
                      className={"journal-action-button spotted-action" + (isSpotted ? " is-spotted" : "")}
                      type="button"
                      aria-pressed={isSpotted}
                      onClick={() => onToggleSpotted(constellation.id)}
                    >
                      <span aria-hidden="true">{isSpotted ? "✓" : "☆"}</span>
                      {isSpotted ? "Spotted" : "Mark as spotted"}
                    </button>
                  </div>
                  <ConstellationIllustration constellation={constellation} />
                </motion.div>
              </Tabs.Content>

              <Tabs.Content className="constellation-tab-panel" value="science">
                <motion.div
                  className="science-tab-layout"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.22 }}
                >
                  <div className="science-facts-grid">
                    <article className="science-fact-card">
                      <span>Brightest star</span><strong>{constellation.brightestStar}</strong>
                    </article>
                    <article className="science-fact-card">
                      <span>Stars in this map</span><strong>{constellation.stars.length}</strong>
                    </article>
                    <article className="science-fact-card">
                      <span>Distance to brightest star</span><strong>{constellation.distanceLightYears.toLocaleString()} light-years</strong>
                    </article>
                    <article className="science-fact-card">
                      <span>Best viewing months</span><strong>{constellation.bestMonths}</strong>
                    </article>
                  </div>
                  <aside className="science-fun-fact">
                    <span className="dialog-eyebrow">A little wonder</span>
                    <p>{constellation.funFact}</p>
                    <p className="science-tradition-note">{constellation.deepDive}</p>
                  </aside>
                </motion.div>
              </Tabs.Content>

              <Tabs.Content className="constellation-tab-panel" value="find-it">
                <motion.div
                  className="find-it-layout"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.22 }}
                >
                  <div className="find-it-copy">
                    <span className="dialog-eyebrow">Choose your hemisphere</span>
                    <ToggleGroup.Root
                      className="hemisphere-toggle"
                      type="single"
                      value={hemisphere}
                      onValueChange={(value) => {
                        if (value === "north" || value === "south") onHemisphereChange(value);
                      }}
                      aria-label="Choose your hemisphere"
                    >
                      <ToggleGroup.Item className="hemisphere-option" value="north">Northern</ToggleGroup.Item>
                      <ToggleGroup.Item className="hemisphere-option" value="south">Southern</ToggleGroup.Item>
                    </ToggleGroup.Root>
                    <ol className="find-it-steps">
                      {constellation.findItSteps[hemisphere].map((step, index) => (
                        <li key={constellation.id + "-step-" + hemisphere + "-" + index}>{step}</li>
                      ))}
                    </ol>
                  </div>
                  <div className="find-it-visual">
                    <DirectionDiagram hemisphere={hemisphere} />
                    <p>{hemisphere === "north" ? "Northern Hemisphere" : "Southern Hemisphere"}</p>
                    <span>Best months: {constellation.bestMonths}</span>
                  </div>
                </motion.div>
              </Tabs.Content>
            </Tabs.Root>

            <footer className="constellation-dialog-footer">
              <button className="dialog-nav-button" type="button" onClick={() => onNavigate(previousConstellation)}>
                <span aria-hidden="true">←</span>
                <span><small>Previous</small>{previousConstellation.name}</span>
              </button>
              <Dialog.Close asChild>
                <button className="dialog-nav-close" type="button">Back to the sky</button>
              </Dialog.Close>
              <button className="dialog-nav-button dialog-nav-next" type="button" onClick={() => onNavigate(nextConstellation)}>
                <span><small>Next</small>{nextConstellation.name}</span>
                <span aria-hidden="true">→</span>
              </button>
            </footer>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default ConstellationDialog;
