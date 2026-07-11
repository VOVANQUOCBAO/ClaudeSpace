import type { LandingPhase } from "./scenes/HeroScene";

export function isLandingIntroLocked(phase: LandingPhase): boolean {
  return phase !== "ready";
}

export function isLandingLogoDocked(phase: LandingPhase): boolean {
  return phase === "settle" || phase === "hold" || phase === "ready";
}

export function getLandingPageClassName(
  phase: LandingPhase,
  dockMeasured: boolean
): string {
  return [
    "landing-page",
    `landing-phase-${phase}`,
    isLandingLogoDocked(phase) && "landing-logo-docked",
    dockMeasured && "landing-logo-dock-measured",
  ]
    .filter(Boolean)
    .join(" ");
}

export function splitAgentTeams<T>(items: readonly T[]) {
  const midpoint = Math.ceil(items.length / 2);
  return {
    left: items.slice(0, midpoint),
    right: items.slice(midpoint),
  };
}
