import {
  BrainCircuit,
  Columns3,
  GitBranch,
  HardDrive,
  MessageSquareText,
  Network,
  RadioTower,
  Sparkles,
  Target,
  TerminalSquare,
  UsersRound,
} from "lucide-react";

const SYSTEM_MODULES = [
  {
    name: "Mission",
    description: "Turn intent into an executable plan.",
    icon: Target,
  },
  {
    name: "Meeting Room",
    description: "Align direction before files change.",
    icon: MessageSquareText,
  },
  {
    name: "Agent Team",
    description: "Route work to focused specialists.",
    icon: UsersRound,
  },
  {
    name: "Task Board",
    description: "Track every dependency and handoff.",
    icon: Columns3,
  },
  {
    name: "Terminal",
    description: "Run real Claude Code sessions locally.",
    icon: TerminalSquare,
  },
  {
    name: "Memory",
    description: "Carry verified context into the next run.",
    icon: BrainCircuit,
  },
] as const;

const SYSTEM_FOUNDATIONS = [
  { name: "Claude Code", icon: Sparkles },
  { name: "Git Worktrees", icon: GitBranch },
  { name: "Local PTY", icon: RadioTower },
  { name: "Local Memory", icon: HardDrive },
] as const;

export function ProductSystemStrip() {
  return (
    <section
      id="system"
      className="landing-scene landing-system-strip"
      data-scene="system-strip"
      aria-labelledby="system-strip-title"
    >
      <div className="landing-scene-inner landing-system-inner">
        <header className="landing-system-heading">
          <p className="landing-section-kicker">Inside ClaudeSpace</p>
          <h2 id="system-strip-title">One mission. Six connected surfaces.</h2>
          <p>
            Every part of the workspace shares the same plan, execution state,
            review trail, and local memory.
          </p>
        </header>

        <div className="landing-system-module-scroll">
          <div className="landing-system-modules" role="list">
            {SYSTEM_MODULES.map((module, index) => {
              const Icon = module.icon;
              return (
                <article className="landing-system-module" role="listitem" key={module.name}>
                  <div className="landing-system-module-top">
                    <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <strong>{module.name}</strong>
                  <p>{module.description}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="landing-system-foundations">
          <div className="landing-system-foundation-label">
            <Network size={16} aria-hidden="true" />
            <span>Runs locally through</span>
          </div>
          <ul aria-label="ClaudeSpace foundations">
            {SYSTEM_FOUNDATIONS.map((foundation) => {
              const Icon = foundation.icon;
              return (
                <li key={foundation.name}>
                  <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                  {foundation.name}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
