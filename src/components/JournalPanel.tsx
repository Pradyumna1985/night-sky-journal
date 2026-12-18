import { AnimatePresence, motion } from "framer-motion";
import type { Constellation, SeasonInfo } from "../data/constellations";

interface JournalPanelProps {
  constellations: readonly Constellation[];
  seasons: readonly SeasonInfo[];
  spottedIds: readonly string[];
  reduceMotion: boolean;
  onToggleSpotted: (id: string) => void;
  onSelectConstellation: (constellation: Constellation, trigger: HTMLButtonElement) => void;
}

function ProgressRing({ count, total }: { count: number; total: number }) {
  const circumference = 2 * Math.PI * 39;
  const offset = circumference * (1 - count / Math.max(total, 1));

  return (
    <div className="journal-progress-wrap">
      <svg className="journal-progress-ring" viewBox="0 0 100 100" role="img" aria-label={`${count} of ${total} constellations spotted`}>
        <circle className="journal-ring-track" cx="50" cy="50" r="39" />
        <motion.circle
          className="journal-ring-progress"
          cx="50"
          cy="50"
          r="39"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </svg>
      <span className="journal-progress-number" aria-hidden="true">{count}<small>/{total}</small></span>
    </div>
  );
}

export function JournalPanel({
  constellations,
  seasons,
  spottedIds,
  reduceMotion,
  onToggleSpotted,
  onSelectConstellation,
}: JournalPanelProps) {
  const spotted = new Set(spottedIds);
  const totalSpotted = constellations.filter((item) => spotted.has(item.id)).length;

  return (
    <section className="journal-section" id="journal" aria-labelledby="journal-title">
      <div className="journal-inner">
        <header className="journal-header">
          <div className="journal-intro">
            <p className="journal-eyebrow">A little record of your sky</p>
            <h2 id="journal-title">My Sky Journal</h2>
            <p>Keep the patterns you have spotted. Your notes stay on this device.</p>
          </div>
          <div className="journal-summary" aria-live="polite">
            <ProgressRing count={totalSpotted} total={constellations.length} />
            <p>You’ve spotted <strong>{totalSpotted} of {constellations.length}</strong></p>
          </div>
        </header>

        <div className="journal-season-grid">
          {seasons.map((season) => {
            const entries = constellations.filter((item) => item.season === season.id);
            const seasonCount = entries.filter((item) => spotted.has(item.id)).length;
            const complete = entries.length > 0 && seasonCount === entries.length;

            return (
              <article className="journal-season-card glass-card" key={season.id}>
                <div className="journal-season-heading">
                  <div>
                    <h3>{season.name}</h3>
                    <p>{seasonCount} of {entries.length} spotted</p>
                  </div>
                  <AnimatePresence initial={false}>
                    {complete && (
                      <motion.span
                        className="season-complete-badge"
                        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.82, y: reduceMotion ? 0 : 5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.9 }}
                        transition={{ duration: reduceMotion ? 0 : 0.28 }}
                        role="status"
                      >
                        <span aria-hidden="true">✦</span> Season complete
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
                <ul className="journal-constellation-list">
                  {entries.map((constellation) => {
                    const isSpotted = spotted.has(constellation.id);
                    return (
                      <li className="journal-constellation-row" key={constellation.id}>
                        <button
                          className="journal-open-button"
                          type="button"
                          onClick={(event) => onSelectConstellation(constellation, event.currentTarget)}
                          aria-label={`Open ${constellation.name} story`}
                        >
                          <span>{constellation.name}</span>
                          <span className="journal-open-arrow" aria-hidden="true">↗</span>
                        </button>
                        <button
                          className={"journal-mark-button" + (isSpotted ? " is-spotted" : "")}
                          type="button"
                          aria-pressed={isSpotted}
                          aria-label={`${isSpotted ? "Remove" : "Mark"} ${constellation.name} ${isSpotted ? "from" : "as"} spotted`}
                          onClick={() => onToggleSpotted(constellation.id)}
                        >
                          {isSpotted ? "✓ Spotted" : "Mark spotted"}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
