import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Activity, ArrowRight, Network } from "lucide-react";
import { TEAM_AGENTS, TEAM_COPY } from "../data/landing-content";
import { splitAgentTeams } from "../landing-flow";

const ROTATION_MS = 2400;

interface AgentWingProps {
  agents: typeof TEAM_AGENTS;
  activeIndex: number;
  offset: number;
  side: "left" | "right";
  onSelect: (index: number) => void;
}

function AgentWing({ agents, activeIndex, offset, side, onSelect }: AgentWingProps) {
  return (
    <div className={`agent-wing agent-wing-${side}`}>
      <div className="agent-wing-label">
        <span>{side === "left" ? "Plan + Build" : "Ship + Verify"}</span>
        <small>8 specialists</small>
      </div>
      <div className="agent-wing-list">
        {agents.map((agent, index) => {
          const globalIndex = offset + index;
          const Icon = agent.icon;
          const isActive = globalIndex === activeIndex;
          return (
            <button
              key={agent.id}
              type="button"
              className={`agent-role-node integration-slot ${isActive ? "is-active" : ""}`}
              style={{ "--agent-color": agent.color } as CSSProperties}
              aria-pressed={isActive}
              aria-label={`${agent.name}: ${agent.description}`}
              onClick={() => onSelect(globalIndex)}
              onPointerEnter={() => onSelect(globalIndex)}
              onFocus={() => onSelect(globalIndex)}
            >
              <span className="agent-role-icon" aria-hidden="true">
                <Icon size={19} strokeWidth={1.8} />
              </span>
              <span className="agent-role-copy">
                <strong>{agent.name}</strong>
                <small>{agent.role}</small>
              </span>
              <ArrowRight className="agent-role-arrow" size={15} aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function IntegrationsScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const { left, right } = splitAgentTeams(TEAM_AGENTS);
  const activeAgent = TEAM_AGENTS[activeIndex] ?? TEAM_AGENTS[0]!;
  const ActiveIcon = activeAgent.icon;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInViewport(Boolean(entry?.isIntersecting)),
      { rootMargin: "180px 0px", threshold: 0.01 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inViewport) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % TEAM_AGENTS.length);
    }, ROTATION_MS);
    return () => window.clearInterval(timer);
  }, [inViewport, paused]);

  return (
    <section
      ref={sectionRef}
      id="team"
      className="landing-scene landing-scene-integrations"
      data-scene="integrations"
    >
      <div className="landing-scene-inner">
        <h2 className="landing-scene-heading integrations-heading">{TEAM_COPY.title}</h2>
        <p className="landing-scene-sub integrations-sub">{TEAM_COPY.sub}</p>

        <div
          className="agent-command-center"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
          }}
        >
          <AgentWing
            agents={left}
            activeIndex={activeIndex}
            offset={0}
            side="left"
            onSelect={setActiveIndex}
          />

          <div className="agent-mission-core integration-caption">
            <div className="agent-core-kicker">
              <Network size={14} aria-hidden="true" />
              Mission router
            </div>
            <div
              className="agent-core-orbit"
              style={{ "--agent-color": activeAgent.color } as CSSProperties}
              aria-hidden="true"
            >
              <span className="agent-core-ring agent-core-ring-outer" />
              <span className="agent-core-ring agent-core-ring-inner" />
              <span className="agent-core-icon">
                <ActiveIcon size={30} strokeWidth={1.7} />
              </span>
            </div>
            <div className="agent-core-status">
              <Activity size={14} aria-hidden="true" />
              Specialist matched
            </div>
            <div className="agent-core-copy" key={activeAgent.id}>
              <p>{activeAgent.name}</p>
              <span>{activeAgent.description}</span>
            </div>
            <div className="agent-core-progress" aria-hidden="true">
              <span style={{ width: `${((activeIndex + 1) / TEAM_AGENTS.length) * 100}%` }} />
            </div>
            <small className="agent-core-count">
              {String(activeIndex + 1).padStart(2, "0")} / {TEAM_AGENTS.length}
            </small>
          </div>

          <AgentWing
            agents={right}
            activeIndex={activeIndex}
            offset={left.length}
            side="right"
            onSelect={setActiveIndex}
          />
        </div>
      </div>
    </section>
  );
}
