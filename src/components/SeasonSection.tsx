import { useRef } from "react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { motion, useReducedMotion } from "framer-motion";
import type { Constellation, SeasonInfo } from "../data/constellations";
import { ParallaxLayer } from "./ParallaxLayer";
import { ConstellationMap } from "./ConstellationMap";

interface SeasonSectionProps {
  season: SeasonInfo;
  constellations: readonly Constellation[];
  reduceMotion: boolean;
  onConstellationSelect: (constellation: Constellation, trigger: HTMLButtonElement) => void;
}

function HorizonArtwork({ season }: { season: SeasonInfo }) {
  return (
    <svg
      className={"season-horizon season-horizon-" + season.id}
      viewBox="0 0 1440 250"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      {season.id === "winter" && (
        <>
          <path d="M0 164 110 135l100 28 125-62 115 54 112-35 92 36 128-75 123 64 134-48 134 70 167-47v130H0Z" />
          <path d="M0 192 130 173l91 25 116-38 138 30 130-40 108 39 148-45 114 36 132-24 147 36 186-35v93H0Z" />
          <path d="M116 178 142 95l25 83h-13l28 36h-81l28-36Zm1070 7 32-101 31 101h-17l34 40h-98l34-40Z" />
        </>
      )}
      {season.id === "spring" && (
        <>
          <path d="M0 188 150 161l139 30 123-57 118 43 140-53 128 65 133-48 112 41 141-54 156 58v64H0Z" />
          <path d="M0 212h1440v38H0Z" />
          <path d="M1040 165h240v12h-240zm24-30h192v29h-192zm-14-13 110-57 110 57Zm37 9h20v27h-20zm44 0h20v27h-20zm45 0h20v27h-20zm43 0h20v27h-20z" />
          <path d="m235 199 22-63 21 63h-11l16 25h-52l16-25zm1050 5 18-52 19 52h-10l14 22h-45l14-22z" />
        </>
      )}
      {season.id === "summer" && (
        <>
          <path d="M0 202 114 175l113 20 154-57 98 52 124-72 118 73 144-54 115 44 154-65 100 53 117-38 89 34v85H0Z" />
          <path d="M0 216h1440v34H0Z" />
          <path d="M168 146h46v68h-46zm57 26h67v42h-67zm88-44h39v87h-39zm52 25h72v61h-72zm800-42h56v105h-56zm64 29h44v76h-44zm55-45h63v121h-63zm72 40h83v81h-83zm99-20h55v101h-55z" />
          <path d="M190 158h10v13h-10zm0 24h10v13h-10zm130 9h10v12h-10zm59-42h11v13h-11zm690 5h12v14h-12zm77 24h10v12h-10zm69-50h12v15h-12zm79 36h12v14h-12z" />
        </>
      )}
      {season.id === "autumn" && (
        <>
          <path d="M0 194 145 161l107 33 130-59 133 51 113-38 124 49 147-68 111 53 138-44 109 46 183-48v114H0Z" />
          <path d="M0 218h1440v32H0Z" />
          <path d="m218 173 26-81 27 81h-16l24 34h-69l24-34zm845 2 28-88 28 88h-16l26 37h-76l26-37zm186 13 24-73 24 73h-14l22 31h-64l22-31z" />
        </>
      )}
    </svg>
  );
}

export function SeasonSection({
  season,
  constellations,
  reduceMotion,
  onConstellationSelect,
}: SeasonSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const systemReduceMotion = useReducedMotion() ?? false;
  const shouldReduceMotion = reduceMotion || systemReduceMotion;
  return (
    <section
      ref={sectionRef}
      id={"season-" + season.id}
      className={"season-section season-" + season.id}
      data-season-id={season.id}
      aria-labelledby={"season-title-" + season.id}
    >
      <ParallaxLayer
        className="season-layer season-layer-far"
        depth={0.12}
        reduceMotion={shouldReduceMotion}
      >
        <div className="season-far-stars" />
      </ParallaxLayer>
      <ParallaxLayer
        className="season-layer season-layer-near"
        depth={0.23}
        reduceMotion={shouldReduceMotion}
      >
        <div className="season-near-stars" />
      </ParallaxLayer>
      <ParallaxLayer
        className="season-layer season-layer-nebula"
        depth={0.08}
        reduceMotion={shouldReduceMotion}
      >
        <div className="season-nebula-glow" />
      </ParallaxLayer>
      <ParallaxLayer
        className="season-layer season-layer-horizon"
        depth={0.32}
        reduceMotion={shouldReduceMotion}
      >
        <HorizonArtwork season={season} />
      </ParallaxLayer>

      <div className="season-section-inner">
        <motion.div
          className="season-copy"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.75 }}
        >
          <p className="season-eyebrow">
            <span className="season-eyebrow-star" aria-hidden="true">
              ✦
            </span>
            The year in stars
          </p>
          <h2
            id={"season-title-" + season.id}
            className="season-title"
          >
            {season.name}
            <span className="season-title-period"> skies</span>
          </h2>
          <p className="season-intro">{season.intro}</p>
          <div className="season-months">
            <span className="season-months-mark" aria-hidden="true">
              ◷
            </span>
            <span>
              <strong>Best months to look up</strong>
              <span className="season-months-value">{season.months}</span>
            </span>
          </div>
          <p className="season-map-note">
            Star charts and viewing months use the Northern Hemisphere sky.
          </p>
        </motion.div>

        <motion.div
          className="season-map-panel"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.8, delay: 0.08, ease: [0.2, 0.75, 0.25, 1] }
          }
        >
          <div className="season-map-heading">
            <div>
              <span className="season-map-kicker">Look a little closer</span>
              <h3>Choose a constellation</h3>
            </div>
            <span className="season-map-count">
              {constellations.length} patterns
            </span>
          </div>
          <Tooltip.Provider delayDuration={300}>
            <div className="constellation-grid" id={"map-" + season.id}>
              {constellations.map((constellation, index) => (
                <ConstellationMap
                  key={constellation.id}
                  constellation={constellation}
                  seasonName={season.name}
                  index={index}
                  reduceMotion={shouldReduceMotion}
                  onSelect={onConstellationSelect}
                />
              ))}
            </div>
          </Tooltip.Provider>
        </motion.div>
      </div>
    </section>
  );
}
