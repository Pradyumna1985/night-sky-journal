import { useEffect, useState } from "react";
import type { SeasonId } from "../data/constellations";

interface SeasonProgress {
  activeSeason: SeasonId;
  pageProgress: number;
}

export function useSeasonProgress(): SeasonProgress {
  const [activeSeason, setActiveSeason] = useState<SeasonId>("winter");
  const [pageProgress, setPageProgress] = useState(0);

  useEffect(() => {
    const seasonSections =
      document.querySelectorAll<HTMLElement>("[data-season-id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const centerY = window.innerHeight * 0.5;
        const closestSeason = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => {
            const firstCenter =
              first.boundingClientRect.top + first.boundingClientRect.height / 2;
            const secondCenter =
              second.boundingClientRect.top + second.boundingClientRect.height / 2;
            return (
              Math.abs(firstCenter - centerY) -
              Math.abs(secondCenter - centerY)
            );
          })[0];
        const seasonId = closestSeason?.target.getAttribute("data-season-id");

        if (
          seasonId === "winter" ||
          seasonId === "spring" ||
          seasonId === "summer" ||
          seasonId === "autumn"
        ) {
          setActiveSeason(seasonId);
        }
      },
      {
        rootMargin: "-35% 0px -35% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    seasonSections.forEach((section) => observer.observe(section));

    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const nextProgress =
          scrollableHeight > 0
            ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
            : 0;
        setPageProgress(Number(nextProgress.toFixed(3)));
        frame = 0;
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return { activeSeason, pageProgress };
}
