import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REVEAL_START = "top 92%";

export const LANDING_REVEAL_SELECTORS = {
  systemHeading: ".landing-system-heading > *",
  systemModules: ".landing-system-module",
  systemFoundations: ".landing-system-foundations > *",
  teamLeft: ".agent-wing-left .agent-role-node",
  teamRight: ".agent-wing-right .agent-role-node",
  footerBrand: ".footer-brand-panel > *",
  footerLinks: ".footer-links-grid > div",
} as const;

export const LANDING_REVEAL_TRIGGERS = {
  systemModules: ".landing-system-modules",
  systemFoundations: ".landing-system-foundations",
  footerBrand: ".footer-brand-panel",
  footerLinks: ".footer-links-grid",
  footerFeedback: ".footer-feedback-full",
  footerWordmark: ".footer-wordmark-text",
} as const;

export const LOWER_SECTION_REVEAL = {
  duration: 1.05,
  ease: "power3.out",
  stagger: 0.07,
} as const;

export function getRevealScrollTrigger(trigger: Element, start = REVEAL_START) {
  return {
    trigger,
    start,
    once: true,
    invalidateOnRefresh: true,
    toggleActions: "play none none none" as const,
  };
}

export function shouldAnimateLanding(reducedMotion: boolean) {
  return !reducedMotion;
}

function revealOnScroll(
  trigger: Element,
  targets: gsap.TweenTarget,
  vars: gsap.TweenVars,
  start = REVEAL_START
) {
  return gsap.from(targets, {
    ...vars,
    onComplete() {
      gsap.set(targets, { clearProps: "transform,opacity,visibility" });
    },
    scrollTrigger: getRevealScrollTrigger(trigger, start),
  });
}

function buildTeamCarousel(root: HTMLElement) {
  const rings = root.querySelectorAll(".agent-core-ring");
  return gsap.timeline({ repeat: -1, paused: true }).to(rings, {
    rotate: (index) => (index % 2 === 0 ? 360 : -360),
    duration: 12,
    ease: "none",
  });
}

export function useLandingAnimations(
  mainRef: RefObject<HTMLElement | null>,
  splashReady: boolean
) {
  useLayoutEffect(() => {
    const main = mainRef.current;
    if (!main || !splashReady) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("landing-active");

    const hero = main.querySelector<HTMLElement>(".landing-scene-hero");
    const demo = main.querySelector<HTMLElement>(".landing-scene-demo");
    const system = main.querySelector<HTMLElement>(".landing-system-strip");
    const spawn = main.querySelector<HTMLElement>(".landing-scene-spawn");
    const capabilities = main.querySelector<HTMLElement>(".landing-scene-capabilities");
    const integrations = main.querySelector<HTMLElement>(".landing-scene-integrations");
    const footer = main.querySelector<HTMLElement>(".landing-scene-footer");

    if (!hero || !demo || !system || !spawn || !capabilities || !integrations || !footer) {
      return;
    }

    const systemModules =
      system.querySelector<HTMLElement>(LANDING_REVEAL_TRIGGERS.systemModules) ?? system;
    const systemFoundations =
      system.querySelector<HTMLElement>(LANDING_REVEAL_TRIGGERS.systemFoundations) ?? system;
    const footerBrand =
      footer.querySelector<HTMLElement>(LANDING_REVEAL_TRIGGERS.footerBrand) ?? footer;
    const footerLinks =
      footer.querySelector<HTMLElement>(LANDING_REVEAL_TRIGGERS.footerLinks) ?? footer;
    const footerFeedback =
      footer.querySelector<HTMLElement>(LANDING_REVEAL_TRIGGERS.footerFeedback) ?? footer;
    const footerWordmark =
      footer.querySelector<HTMLElement>(LANDING_REVEAL_TRIGGERS.footerWordmark) ?? footer;

    let teamCarousel: gsap.core.Timeline | null = null;

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.from(".hero-title, .hero-sub, .hero-cta", {
          y: 28,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: "power3.out",
        });
      }

      if (!shouldAnimateLanding(reducedMotion)) return;

      revealOnScroll(
        demo,
        ".landing-demo-heading-row > *",
        { y: 34, autoAlpha: 0, stagger: 0.12, duration: 0.85, ease: "power3.out" },
        "top 82%"
      );
      revealOnScroll(
        demo,
        ".demo-window-reveal",
        { y: 44, autoAlpha: 0, duration: 1, ease: "power3.out" },
        "top 76%"
      );

      revealOnScroll(
        system,
        LANDING_REVEAL_SELECTORS.systemHeading,
        { y: 24, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 92%"
      );
      revealOnScroll(
        systemModules,
        LANDING_REVEAL_SELECTORS.systemModules,
        {
          y: 28,
          autoAlpha: 0,
          ...LOWER_SECTION_REVEAL,
        },
        "top 91%"
      );
      revealOnScroll(
        systemFoundations,
        LANDING_REVEAL_SELECTORS.systemFoundations,
        { y: 16, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 90%"
      );

      revealOnScroll(
        spawn,
        ".spawn-copy > *",
        { y: 28, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 92%"
      );
      revealOnScroll(
        spawn,
        ".spawn-media",
        { x: 28, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 90%"
      );

      revealOnScroll(
        integrations,
        ".integrations-heading, .integrations-sub",
        { y: 28, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 92%"
      );
      revealOnScroll(
        integrations,
        ".agent-wing-label",
        { y: 14, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 91%"
      );
      revealOnScroll(
        integrations,
        LANDING_REVEAL_SELECTORS.teamLeft,
        { x: -28, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 90%"
      );
      revealOnScroll(
        integrations,
        LANDING_REVEAL_SELECTORS.teamRight,
        { x: 28, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 90%"
      );
      revealOnScroll(
        integrations,
        ".agent-mission-core",
        { y: 24, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 90%"
      );

      teamCarousel = buildTeamCarousel(integrations);
      ScrollTrigger.create({
        trigger: integrations,
        start: "top 65%",
        end: "bottom 15%",
        onEnter: () => teamCarousel?.play(),
        onLeave: () => teamCarousel?.pause(),
        onEnterBack: () => teamCarousel?.play(),
        onLeaveBack: () => teamCarousel?.pause(),
      });

      revealOnScroll(
        capabilities,
        ".capabilities-heading, .capabilities-sub",
        { y: 28, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 92%"
      );

      const showcaseRows = gsap.utils.toArray<HTMLElement>(
        capabilities.querySelectorAll(".capability-showcase-row")
      );

      showcaseRows.forEach((row, index) => {
        const media = row.querySelector<HTMLElement>(".capability-showcase-media");
        revealOnScroll(
          row,
          row,
          {
            y: 30,
            autoAlpha: 0,
            ...LOWER_SECTION_REVEAL,
          },
          "top 90%"
        );

        if (!media) return;
        gsap.from(media, {
          x: index % 2 === 0 ? 28 : -28,
          ...LOWER_SECTION_REVEAL,
          scrollTrigger: getRevealScrollTrigger(row, "top 92%"),
        });
        const floatTween = gsap.to(media, {
          y: index % 2 === 0 ? -10 : 10,
          duration: 3.4 + index * 0.25,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          paused: true,
          force3D: true,
        });
        ScrollTrigger.create({
          trigger: row,
          start: "top bottom",
          end: "bottom top",
          onToggle: ({ isActive }) => {
            if (isActive) floatTween.play();
            else floatTween.pause();
          },
        });
      });

      revealOnScroll(
        footerBrand,
        LANDING_REVEAL_SELECTORS.footerBrand,
        { x: -20, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 92%"
      );
      revealOnScroll(
        footerLinks,
        LANDING_REVEAL_SELECTORS.footerLinks,
        { y: 20, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 92%"
      );
      revealOnScroll(
        footerFeedback,
        footerFeedback,
        { y: 28, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 92%"
      );
      revealOnScroll(
        footerWordmark,
        footerWordmark,
        { y: 40, autoAlpha: 0, ...LOWER_SECTION_REVEAL },
        "top 92%"
      );
    }, main);

    let disposed = false;
    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    void document.fonts?.ready.then(() => {
      if (!disposed) ScrollTrigger.refresh();
    });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(refreshFrame);
      teamCarousel?.kill();
      document.documentElement.classList.remove("landing-active");
      ctx.revert();
    };
  }, [mainRef, splashReady]);
}
