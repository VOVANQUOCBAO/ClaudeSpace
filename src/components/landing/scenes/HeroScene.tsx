import { useEffect, useState } from "react";
import { HERO_COPY } from "../data/landing-content";
import logoIconSrc from "../../../assets/logo-icon.png";

export type LandingPhase = "bg" | "logo" | "scan" | "settle" | "hold" | "ready";

/** Match WelcomeScreen splash timings */
const BG_MS = 2000;
const LOGO_MS = 1400;
const SCAN_MS = 2400;
const SCAN_HOLD_MS = 450;
const SETTLE_MS = 1600;
export const LANDING_DOCK_HOLD_MS = 1500;

interface HeroSceneProps {
  phase: LandingPhase;
}

export function useLandingSplash() {
  const [phase, setPhase] = useState<LandingPhase>("bg");

  useEffect(() => {
    const t = window.setTimeout(() => setPhase("logo"), BG_MS);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== "logo") return;
    const t = window.setTimeout(() => setPhase("scan"), LOGO_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "scan") return;
    const t = window.setTimeout(() => setPhase("settle"), SCAN_MS + SCAN_HOLD_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "settle") return;
    const t = window.setTimeout(() => setPhase("hold"), SETTLE_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "hold") return;
    const t = window.setTimeout(() => setPhase("ready"), LANDING_DOCK_HOLD_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  return { phase };
}

export function LandingBrandFlight() {
  return (
    <div className="landing-brand-flight" aria-hidden="true">
      <div className="landing-brand">
        <img
          src={logoIconSrc}
          alt=""
          className="landing-brand-logo"
          width={120}
          height={120}
          draggable={false}
        />
        <div className="landing-brand-wordmark">
          <span className="landing-brand-wordmark-text">
            <span className="landing-brand-claude">Claude</span>
            <span className="landing-brand-space">Space</span>
          </span>
          <span className="landing-brand-scanline" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export function HeroScene({ phase }: HeroSceneProps) {
  return (
    <section
      className={`landing-scene landing-scene-hero landing-phase-${phase}`}
      data-scene="hero"
    >
      <div className="landing-scene-inner landing-hero-inner">
        <div className="landing-hero-copy hero-copy">
          <h1 className="landing-hero-title hero-title">
            <span className="landing-hero-title-line">{HERO_COPY.titleLine1}</span>
            <span className="landing-hero-title-accent">{HERO_COPY.titleLine2}</span>
          </h1>
          <p className="landing-hero-sub hero-sub">{HERO_COPY.sub}</p>
          <div className="landing-cta-row hero-cta">
            <a href="#demo" className="landing-btn-primary">
              {HERO_COPY.primaryCta} →
            </a>
            <a href="#spawn" className="landing-btn-ghost">
              {HERO_COPY.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
