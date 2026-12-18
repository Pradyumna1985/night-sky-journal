export const APP_NAME = "Night Sky Journal";

export const SKY_PALETTE = {
  base: "#050816",
  winter: "#0b1432",
  spring: "#0d2935",
  summer: "#191638",
  autumn: "#2a1a32",
} as const;

export const STAR_COUNTS = {
  mobile: 60,
  tablet: 120,
  desktop: 220,
} as const;

export const BREAKPOINTS = {
  mobile: "(max-width: 639px)",
  tablet: "(min-width: 640px) and (max-width: 1023px)",
  desktop: "(min-width: 1024px)",
} as const;

export const TEXT_SIZE_OPTIONS = [
  { value: "small", label: "A−", hint: "Smaller text" },
  { value: "normal", label: "A", hint: "Default text size" },
  { value: "large", label: "A+", hint: "Larger text" },
] as const;

export type TextSize = (typeof TEXT_SIZE_OPTIONS)[number]["value"];
