import * as ToggleGroup from "@radix-ui/react-toggle-group";
import * as Tooltip from "@radix-ui/react-tooltip";
import { useReducedMotion } from "framer-motion";
import { seasons } from "../data/constellations";
import type { SeasonId } from "../data/constellations";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { BREAKPOINTS } from "../lib/constants";

interface SeasonNavProps {
  activeSeason: SeasonId;
  pageProgress: number;
  reduceMotion: boolean;
}

export function SeasonNav({
  activeSeason,
  pageProgress,
  reduceMotion,
}: SeasonNavProps) {
  const isDesktop = useMediaQuery(BREAKPOINTS.desktop);
  const systemReduceMotion = useReducedMotion() ?? false;
  const shouldReduceMotion = reduceMotion || systemReduceMotion;

  const navigateToSeason = (seasonId: string) => {
    if (
      seasonId !== "winter" &&
      seasonId !== "spring" &&
      seasonId !== "summer" &&
      seasonId !== "autumn"
    ) {
      return;
    }

    document
      .getElementById("season-" + seasonId)
      ?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
  };

  return (
    <nav className="season-nav-shell" aria-label="Season navigation">
      {isDesktop && (
        <span className="season-nav-progress" aria-hidden="true">
          <span style={{ height: pageProgress * 100 + "%" }} />
        </span>
      )}
      <Tooltip.Provider delayDuration={280}>
        <ToggleGroup.Root
          className={
            isDesktop ? "season-nav season-nav-vertical" : "season-nav season-nav-horizontal"
          }
          type="single"
          value={activeSeason}
          orientation={isDesktop ? "vertical" : "horizontal"}
          aria-label="Choose a season"
          onValueChange={navigateToSeason}
        >
          {seasons.map((season) => (
            <Tooltip.Root key={season.id}>
              <Tooltip.Trigger asChild>
                <ToggleGroup.Item
                  className="season-nav-item"
                  value={season.id}
                  aria-label={season.name}
                >
                  <span className="season-nav-dot" aria-hidden="true" />
                  <span className="season-nav-label" aria-hidden="true">
                    {isDesktop ? season.shortName : season.name}
                  </span>
                </ToggleGroup.Item>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  className="sky-tooltip season-nav-tooltip"
                  side={isDesktop ? "left" : "top"}
                  sideOffset={8}
                >
                  {season.name} · {season.months}
                  <Tooltip.Arrow className="sky-tooltip-arrow" />
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>
          ))}
        </ToggleGroup.Root>
      </Tooltip.Provider>
    </nav>
  );
}
