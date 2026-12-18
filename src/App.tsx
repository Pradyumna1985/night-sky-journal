import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Hero } from "./components/Hero";
import { JournalPanel } from "./components/JournalPanel";
import { SeasonNav } from "./components/SeasonNav";
import { SeasonSection } from "./components/SeasonSection";
import { constellations, seasons } from "./data/constellations";
import type { Constellation } from "./data/constellations";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useSeasonProgress } from "./hooks/useSeasonProgress";
import { SKY_PALETTE, type TextSize } from "./lib/constants";
import type { Hemisphere } from "./components/ConstellationDialog";

const ConstellationDialog = lazy(() =>
  import("./components/ConstellationDialog").then((module) => ({
    default: module.ConstellationDialog,
  })),
);

export default function App() {
  const [textSize, setTextSize] = useLocalStorage<TextSize>(
    "night-sky-journal:text-size",
    "normal",
  );
  const [starBrightness, setStarBrightness] = useLocalStorage(
    "night-sky-journal:star-brightness",
    0.8,
  );
  const [highContrast, setHighContrast] = useLocalStorage(
    "night-sky-journal:high-contrast",
    false,
  );
  const [reduceMotion, setReduceMotion] = useLocalStorage(
    "night-sky-journal:reduce-motion",
    false,
  );
  const [spottedIds, setSpottedIds] = useLocalStorage<string[]>(
    "night-sky-journal:spotted-constellations",
    [],
  );
  const [hemisphere, setHemisphere] = useLocalStorage<Hemisphere>(
    "night-sky-journal:hemisphere",
    "north",
  );
  const [selectedConstellation, setSelectedConstellation] =
    useState<Constellation | null>(null);
  const dialogReturnFocusRef = useRef<HTMLElement | null>(null);
  const pageRef = useRef<HTMLElement>(null);
  const systemReduceMotion = useReducedMotion() ?? false;
  const shouldReduceMotion = reduceMotion || systemReduceMotion;
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });
  const pagePalette: string[] = [
    SKY_PALETTE.base,
    SKY_PALETTE.winter,
    SKY_PALETTE.spring,
    SKY_PALETTE.summer,
    SKY_PALETTE.autumn,
  ];
  const pagePaletteProgress = useTransform(
    scrollYProgress,
    [0, 0.19, 0.44, 0.69, 0.94, 1],
    [0, 1, 2, 3, 4, 4],
  );
  const smoothPaletteProgress = useSpring(pagePaletteProgress, {
    stiffness: 42,
    damping: 32,
    mass: 1.1,
  });
  const smoothPageColor = useTransform(
    smoothPaletteProgress,
    [0, 1, 2, 3, 4],
    pagePalette,
  );
  const { activeSeason, pageProgress } = useSeasonProgress();

  const openConstellation = (
    constellation: Constellation,
    trigger: HTMLButtonElement,
  ) => {
    dialogReturnFocusRef.current = trigger;
    setSelectedConstellation(constellation);
  };

  const toggleSpotted = (id: string) => {
    setSpottedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const selectedIndex = selectedConstellation
    ? constellations.findIndex((item) => item.id === selectedConstellation.id)
    : -1;
  const previousConstellation =
    constellations[(selectedIndex - 1 + constellations.length) % constellations.length] ??
    constellations[0];
  const nextConstellation =
    constellations[(selectedIndex + 1) % constellations.length] ?? constellations[0];

  useEffect(() => {
    document.documentElement.dataset.textSize = textSize;
  }, [textSize]);

  useEffect(() => {
    document.documentElement.dataset.contrast = highContrast ? "high" : "standard";
  }, [highContrast]);

  useEffect(() => {
    document.documentElement.dataset.motion = reduceMotion ? "reduced" : "full";
  }, [reduceMotion]);

  return (
    <>
      <motion.main
        ref={pageRef}
        id="main-content"
        className="page-shell"
        tabIndex={-1}
        style={{
          backgroundColor: shouldReduceMotion ? SKY_PALETTE.base : smoothPageColor,
        }}
      >
        <Hero
          textSize={textSize}
          setTextSize={setTextSize}
          starBrightness={starBrightness}
          setStarBrightness={setStarBrightness}
          highContrast={highContrast}
          setHighContrast={setHighContrast}
          reduceMotion={reduceMotion}
          setReduceMotion={setReduceMotion}
        />
        {seasons.map((season) => {
          const seasonConstellations = constellations.filter(
            (constellation) => constellation.season === season.id,
          );
          return (
            <SeasonSection
              key={season.id}
              season={season}
              constellations={seasonConstellations}
              reduceMotion={shouldReduceMotion}
              onConstellationSelect={openConstellation}
            />
          );
        })}
        <JournalPanel
          constellations={constellations}
          seasons={seasons}
          spottedIds={spottedIds}
          reduceMotion={shouldReduceMotion}
          onToggleSpotted={toggleSpotted}
          onSelectConstellation={openConstellation}
        />
      </motion.main>
      <SeasonNav
        activeSeason={activeSeason}
        pageProgress={pageProgress}
        reduceMotion={shouldReduceMotion}
      />
      {selectedConstellation && previousConstellation && nextConstellation && (
        <Suspense fallback={<p className="dialog-loading" role="status">Opening constellation story…</p>}>
          <ConstellationDialog
            constellation={selectedConstellation}
            previousConstellation={previousConstellation}
            nextConstellation={nextConstellation}
            open
            onOpenChange={(open) => {
              if (!open) setSelectedConstellation(null);
            }}
            onNavigate={setSelectedConstellation}
            isSpotted={spottedIds.includes(selectedConstellation.id)}
            onToggleSpotted={toggleSpotted}
            hemisphere={hemisphere}
            onHemisphereChange={setHemisphere}
            reduceMotion={shouldReduceMotion}
            onRestoreFocus={() => dialogReturnFocusRef.current?.focus()}
          />
        </Suspense>
      )}
    </>
  );
}
