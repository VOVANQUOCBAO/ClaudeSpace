import { useEffect, useReducer, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BrainCircuit,
  Check,
  CircleDot,
  Columns3,
  Crown,
  Expand,
  LayoutGrid,
  Loader2,
  MessageSquareText,
  Play,
  RefreshCw,
  Send,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import logoIconSrc from "../../../assets/logo-icon.png";
import {
  createDemoState,
  demoReducer,
  type DemoStage,
  type DemoTask,
  type DemoView,
} from "./demo-machine";
import "../../../styles/landing-demo.css";

const SAMPLE_PROMPTS = [
  "Build a polished SaaS onboarding flow",
  "Audit checkout and fix conversion blockers",
  "Plan and ship role-based access control",
] as const;

const DISCUSSION_MESSAGES = [
  {
    role: "Mission Lead",
    icon: Crown,
    tone: "amber",
    text: "I will frame the mission, identify dependencies, and keep the team aligned on a shippable outcome.",
  },
  {
    role: "Product Analyst",
    icon: MessageSquareText,
    tone: "cyan",
    text: "The critical path is clear: map the user journey first, then define acceptance criteria before implementation.",
  },
  {
    role: "System Architect",
    icon: Columns3,
    tone: "violet",
    text: "I recommend four execution waves so research, architecture, implementation, and review stay isolated.",
  },
] as const;

const VIEW_ITEMS: Array<{ id: DemoView; label: string; icon: typeof LayoutGrid }> = [
  { id: "meeting", label: "Meeting", icon: MessageSquareText },
  { id: "control", label: "Control", icon: TerminalSquare },
  { id: "board", label: "Board", icon: LayoutGrid },
  { id: "memory", label: "Memory", icon: BrainCircuit },
];

const STAGE_LABEL: Record<DemoStage, string> = {
  brief: "Ready for a mission",
  discussion: "Team discussion",
  direction: "Direction ready",
  plan: "Plan ready",
  running: "Mission running",
  complete: "Mission complete",
};

interface DemoExperienceProps {
  mode?: "embedded" | "full";
}

function TaskStatus({ task }: { task: DemoTask }) {
  if (task.status === "done") return <Check size={14} aria-label="Done" />;
  if (task.status === "running") return <Loader2 size={14} className="demo-spin" aria-label="Running" />;
  return <CircleDot size={14} aria-label="Queued" />;
}

export function DemoExperience({ mode = "embedded" }: DemoExperienceProps) {
  const [state, dispatch] = useReducer(demoReducer, undefined, createDemoState);
  const [draft, setDraft] = useState<string>(SAMPLE_PROMPTS[0]);
  const [discussionCount, setDiscussionCount] = useState(0);
  const [showRevision, setShowRevision] = useState(false);
  const [revision, setRevision] = useState("");

  useEffect(() => {
    if (state.stage !== "discussion") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reducedMotion ? 40 : 620;
    const timers = DISCUSSION_MESSAGES.map((_, index) =>
      window.setTimeout(() => setDiscussionCount(index + 1), delay * (index + 1))
    );
    timers.push(
      window.setTimeout(
        () => dispatch({ type: "finish_discussion" }),
        delay * (DISCUSSION_MESSAGES.length + 1)
      )
    );
    return () => timers.forEach(window.clearTimeout);
  }, [state.stage]);

  useEffect(() => {
    if (state.stage !== "running") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setInterval(
      () => dispatch({ type: "advance_execution" }),
      reducedMotion ? 120 : 1450
    );
    return () => window.clearInterval(timer);
  }, [state.stage]);

  const completedTasks = state.tasks.filter((task) => task.status === "done").length;

  const submitMission = (event?: FormEvent) => {
    event?.preventDefault();
    const prompt = draft.trim();
    if (!prompt) return;
    setDiscussionCount(0);
    dispatch({ type: "submit_mission", prompt });
  };

  const resetDemo = () => {
    setDraft(SAMPLE_PROMPTS[0]);
    setDiscussionCount(0);
    setShowRevision(false);
    setRevision("");
    dispatch({ type: "reset" });
  };

  const submitRevision = () => {
    if (!revision.trim()) return;
    dispatch({ type: "revise_plan", feedback: revision });
    setShowRevision(false);
  };

  return (
    <div className={`demo-app-shell demo-app-shell--${mode}`}>
      <header className="demo-app-header">
        <div className="demo-app-brand">
          {mode === "full" ? (
            <a href="/landing#demo" className="demo-icon-btn" aria-label="Back to landing page">
              <ArrowLeft size={16} />
            </a>
          ) : null}
          <img src={logoIconSrc} alt="" width={22} height={22} />
          <strong>ClaudeSpace</strong>
          <span className="demo-app-local">WEB DEMO</span>
        </div>
        <div className="demo-app-title">mission-demo</div>
        <div className="demo-app-actions">
          <span className={`demo-stage-status demo-stage-status--${state.stage}`}>
            <span />
            {STAGE_LABEL[state.stage]}
          </span>
          <button type="button" className="demo-icon-btn" onClick={resetDemo} aria-label="Reset demo">
            <RefreshCw size={15} />
          </button>
          {mode === "embedded" ? (
            <a href="/demo" className="demo-icon-btn" aria-label="Open full-screen demo">
              <Expand size={15} />
            </a>
          ) : null}
        </div>
      </header>

      <div className="demo-app-body">
        <nav className="demo-app-nav" aria-label="Demo views">
          {VIEW_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={state.view === item.id ? "is-active" : ""}
                onClick={() => dispatch({ type: "set_view", view: item.id })}
                aria-current={state.view === item.id ? "page" : undefined}
              >
                <Icon size={16} />
                <span>{item.label}</span>
                {item.id === "board" && completedTasks > 0 ? (
                  <small>{completedTasks}</small>
                ) : null}
              </button>
            );
          })}
          <div className="demo-progress-block">
            <span>Mission progress</span>
            <strong>{completedTasks}/{state.tasks.length}</strong>
            <div className="demo-progress-track">
              <span style={{ width: `${(completedTasks / state.tasks.length) * 100}%` }} />
            </div>
          </div>
        </nav>

        <main className="demo-app-main">
          {state.view === "meeting" ? (
            <section className="demo-meeting-view" aria-label="Meeting Room demo">
              <div className="demo-meeting-backdrop" aria-hidden="true">
                <span className="demo-seat demo-seat--one" />
                <span className="demo-seat demo-seat--two" />
                <span className="demo-seat demo-seat--three" />
                <span className="demo-seat demo-seat--four" />
                <div>MEETING TABLE</div>
              </div>

              <div className="demo-meeting-feed" aria-live="polite">
                {state.stage === "brief" ? (
                  <div className="demo-brief-intro">
                    <div className="demo-brief-icon"><Sparkles size={22} /></div>
                    <p>Give the team a real mission.</p>
                    <span>The demo uses mock data and follows the same approval flow as the desktop app.</span>
                    <div className="demo-prompt-suggestions">
                      {SAMPLE_PROMPTS.map((prompt) => (
                        <button key={prompt} type="button" onClick={() => setDraft(prompt)}>
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="demo-message demo-message--user">
                      <div><strong>You</strong><p>{state.prompt}</p></div>
                    </div>
                    {DISCUSSION_MESSAGES.slice(
                      0,
                      state.stage === "discussion" ? discussionCount : DISCUSSION_MESSAGES.length
                    ).map((message) => {
                      const Icon = message.icon;
                      return (
                        <div className="demo-message" key={message.role}>
                          <span className={`demo-avatar demo-avatar--${message.tone}`}><Icon size={15} /></span>
                          <div><strong>{message.role}</strong><p>{message.text}</p></div>
                        </div>
                      );
                    })}
                    {state.stage === "discussion" && discussionCount < DISCUSSION_MESSAGES.length ? (
                      <div className="demo-agent-typing"><Loader2 size={14} className="demo-spin" /> Team is discussing...</div>
                    ) : null}
                    {state.stage === "direction" ? (
                      <div className="demo-approval-card demo-approval-card--direction">
                        <span>Direction proposal</span>
                        <h3>Research first, then build through four controlled waves.</h3>
                        <p>The team will map the product flow, define architecture, implement the experience, and finish with an independent QA pass.</p>
                        <button type="button" onClick={() => dispatch({ type: "approve_direction" })}>
                          Approve direction <ArrowUpRight size={15} />
                        </button>
                      </div>
                    ) : null}
                    {state.stage === "plan" ? (
                      <div className="demo-approval-card demo-plan-card">
                        <span>Implementation plan</span>
                        <h3>{state.prompt}</h3>
                        <div className="demo-plan-list">
                          {state.tasks.map((task) => (
                            <div key={task.id}>
                              <small>W{task.wave}</small>
                              <strong>{task.title}</strong>
                              <span>{task.role}</span>
                            </div>
                          ))}
                        </div>
                        {state.planRevision ? <p className="demo-revision-note">Revision added: {state.planRevision}</p> : null}
                        {showRevision ? (
                          <div className="demo-revision-form">
                            <input value={revision} onChange={(event) => setRevision(event.target.value)} placeholder="What should change?" autoFocus />
                            <button type="button" onClick={submitRevision}>Apply</button>
                          </div>
                        ) : (
                          <div className="demo-plan-actions">
                            <button type="button" onClick={() => dispatch({ type: "approve_plan" })}>
                              Approve and run <Play size={14} fill="currentColor" />
                            </button>
                            <button type="button" className="demo-secondary-btn" onClick={() => setShowRevision(true)}>Revise</button>
                          </div>
                        )}
                      </div>
                    ) : null}
                    {state.stage === "running" || state.stage === "complete" ? (
                      <button type="button" className="demo-jump-card" onClick={() => dispatch({ type: "set_view", view: "control" })}>
                        <span>{state.stage === "complete" ? "Mission complete" : "Execution started"}</span>
                        Open Control Room <ArrowUpRight size={15} />
                      </button>
                    ) : null}
                  </>
                )}
              </div>

              <form className="demo-command-bar" onSubmit={submitMission}>
                <Sparkles size={15} />
                <input
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  disabled={state.stage !== "brief"}
                  aria-label="Mission prompt"
                  placeholder="Describe a mission..."
                />
                <button type="submit" disabled={state.stage !== "brief" || !draft.trim()} aria-label="Start mission">
                  <Send size={15} />
                </button>
              </form>
            </section>
          ) : null}

          {state.view === "control" ? (
            <section className="demo-control-view" aria-label="Control Room demo">
              {state.tasks.map((task, index) => (
                <article key={task.id} className={`demo-agent-pane demo-agent-pane--${task.status}`}>
                  <header>
                    <span><TaskStatus task={task} /> {task.role}</span>
                    <small>W{task.wave}</small>
                  </header>
                  <div className="demo-terminal-copy">
                    <strong>{task.title}</strong>
                    {task.status === "queued" ? <p>&gt; Waiting for wave {task.wave}...</p> : null}
                    {task.status === "running" ? (
                      <>
                        <p>&gt; Reading project context</p>
                        <p>&gt; Working inside isolated scope</p>
                        <p className="is-running">+ Producing verified output<span /></p>
                      </>
                    ) : null}
                    {task.status === "done" ? (
                      <>
                        <p>&gt; {task.output}</p>
                        <p className="is-done">✓ Tests passed. Handoff ready.</p>
                      </>
                    ) : null}
                  </div>
                  <footer>agent-{String(index + 1).padStart(2, "0")}</footer>
                </article>
              ))}
            </section>
          ) : null}

          {state.view === "board" ? (
            <section className="demo-board-view" aria-label="ClaudeBoard demo">
              {(["queued", "running", "done"] as const).map((status) => (
                <div className="demo-board-column" key={status}>
                  <header><span>{status === "queued" ? "Planned" : status === "running" ? "Processing" : "Done"}</span><small>{state.tasks.filter((task) => task.status === status).length}</small></header>
                  <div>
                    {state.tasks.filter((task) => task.status === status).map((task) => (
                      <article key={task.id}>
                        <span>WAVE {task.wave}</span>
                        <strong>{task.title}</strong>
                        <p>{task.role}</p>
                      </article>
                    ))}
                    {state.tasks.every((task) => task.status !== status) ? <p className="demo-empty-column">No tasks here</p> : null}
                  </div>
                </div>
              ))}
            </section>
          ) : null}

          {state.view === "memory" ? (
            <section className="demo-memory-view" aria-label="Memory demo">
              <div className="demo-memory-heading">
                <div><BrainCircuit size={18} /><span>Mission memory</span></div>
                <small>Stored locally</small>
              </div>
              {state.memory.length ? state.memory.map((item) => (
                <article className="demo-memory-card" key={item.title}>
                  <span>CAPSULE 001</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div>{item.tags.map((tag) => <small key={tag}>#{tag}</small>)}</div>
                  <footer><Check size={14} /> Ready for the next session</footer>
                </article>
              )) : (
                <div className="demo-memory-empty">
                  <BrainCircuit size={28} />
                  <strong>No mission memory yet</strong>
                  <p>Complete the demo flow and ClaudeSpace will preserve the outcome here.</p>
                  <button type="button" onClick={() => dispatch({ type: "set_view", view: "meeting" })}>Return to Meeting</button>
                </div>
              )}
            </section>
          ) : null}
        </main>
      </div>
    </div>
  );
}
