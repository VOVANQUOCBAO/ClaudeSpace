import { useRef, useEffect, useLayoutEffect, useState } from "react";
import { LandingNav } from "./LandingNav";
import { HeroScene, LandingBrandFlight, useLandingSplash } from "./scenes/HeroScene";
import { SpawnAgentScene } from "./scenes/SpawnAgentScene";
import { DemoScene } from "./scenes/DemoScene";
import { ProductSystemStrip } from "./scenes/ProductSystemStrip";
import { CapabilitiesScene } from "./scenes/CapabilitiesScene";
import { IntegrationsScene } from "./scenes/IntegrationsScene";
import { FooterScene } from "./scenes/FooterScene";
import { useLandingAnimations } from "./useLandingAnimations";
import { WelcomeCodeRain } from "../workspace/WelcomeCodeRain";
import { getLandingPageClassName, isLandingIntroLocked } from "./landing-flow";
import { calculateDockTransform, type DockRect } from "./logo-dock";
import "../../styles/landing.css";

export function LandingPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const introLogoBoundsRef = useRef<{ icon: DockRect; wordmark: DockRect } | null>(null);
  const [dockMeasured, setDockMeasured] = useState(false);
  const { phase } = useLandingSplash();
  const introLocked = isLandingIntroLocked(phase);
  useLandingAnimations(mainRef, phase === "ready");

  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const sourceIcon = page.querySelector<HTMLElement>(".landing-brand-logo");
    const sourceWordmark = page.querySelector<HTMLElement>(".landing-brand-wordmark");
    if (!sourceIcon || !sourceWordmark) return;

    const measureSource = () => {
      introLogoBoundsRef.current = {
        icon: sourceIcon.getBoundingClientRect(),
        wordmark: sourceWordmark.getBoundingClientRect(),
      };
    };

    if (phase === "scan") {
      setDockMeasured(false);
      measureSource();
      window.addEventListener("resize", measureSource);
      return () => window.removeEventListener("resize", measureSource);
    }

    if (phase !== "settle") return;

    const targetIcon = page.querySelector<HTMLElement>(".landing-nav-brand img");
    const targetWordmark = page.querySelector<HTMLElement>(".landing-nav-wordmark");
    const nav = page.querySelector<HTMLElement>(".landing-nav");
    if (!targetIcon || !targetWordmark || !nav) return;

    const sourceBounds = introLogoBoundsRef.current ?? {
      icon: sourceIcon.getBoundingClientRect(),
      wordmark: sourceWordmark.getBoundingClientRect(),
    };
    const navOffsetY = nav.getBoundingClientRect().top;
    const iconTargetRect = targetIcon.getBoundingClientRect();
    const wordmarkTargetRect = targetWordmark.getBoundingClientRect();
    const iconTransform = calculateDockTransform(sourceBounds.icon, {
      left: iconTargetRect.left,
      top: iconTargetRect.top - navOffsetY,
      width: iconTargetRect.width,
      height: iconTargetRect.height,
    });
    const wordmarkTransform = calculateDockTransform(sourceBounds.wordmark, {
      left: wordmarkTargetRect.left,
      top: wordmarkTargetRect.top - navOffsetY,
      width: wordmarkTargetRect.width,
      height: wordmarkTargetRect.height,
    });

    page.style.setProperty("--dock-icon-x", `${iconTransform.x}px`);
    page.style.setProperty("--dock-icon-y", `${iconTransform.y}px`);
    page.style.setProperty("--dock-icon-scale", String(iconTransform.scale));
    page.style.setProperty("--dock-wordmark-x", `${wordmarkTransform.x}px`);
    page.style.setProperty("--dock-wordmark-y", `${wordmarkTransform.y}px`);
    page.style.setProperty("--dock-wordmark-scale", String(wordmarkTransform.scale));
    setDockMeasured(true);
  }, [phase]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const previousRestoration = window.history.scrollRestoration;

    window.history.scrollRestoration = "manual";
    if (introLocked) {
      root.classList.add("landing-intro-locked");
      window.scrollTo(0, 0);
    } else {
      root.classList.remove("landing-intro-locked");
    }

    return () => {
      root.classList.remove("landing-intro-locked");
      window.history.scrollRestoration = previousRestoration;
    };
  }, [introLocked]);

  useEffect(() => {
    document.documentElement.classList.add("landing-active");
    return () => document.documentElement.classList.remove("landing-active");
  }, []);

  return (
    <div
      ref={pageRef}
      id="top"
      className={getLandingPageClassName(phase, dockMeasured)}
    >
      <div className="landing-page-bg" aria-hidden>
        <WelcomeCodeRain forceDark />
        <div className="landing-page-vignette" />
      </div>
      <LandingBrandFlight />
      <LandingNav ready={phase === "ready" || phase === "hold" || phase === "settle"} />
      <main className="landing-main" ref={mainRef}>
        <HeroScene phase={phase} />
        <DemoScene />
        <ProductSystemStrip />
        <SpawnAgentScene />
        <IntegrationsScene />
        <CapabilitiesScene />
        <FooterScene />
        <section id="download" className="landing-download-anchor" aria-hidden />
      </main>
    </div>
  );
}
