import type { LucideIcon } from "lucide-react";
import {
  Shield,
  Cpu,
  Code2,
  Database,
  User,
  Users,
  Building2,
  Target,
  Sparkles,
  Crown,
  ClipboardList,
  Blocks,
  Radar,
  Eye,
  KeyRound,
  Palette,
  Plug,
  Settings,
  FlaskConical,
  ListChecks,
  ShieldAlert,
  BookOpen,
  Server,
} from "lucide-react";

const ALL_CLAUDE_ROLES = [
  "Swarm Coordinator / Mission Lead",
  "Product Analyst / Requirement Planner",
  "System Architect / Tech Lead",
  "Backend Scout",
  "Frontend Scout",
  "Database Builder",
  "Backend API Builder",
  "Auth / Permission Builder",
  "Frontend App Builder",
  "UI/UX Polish Builder",
  "Integration Engineer",
  "DevOps / Build Engineer",
  "Unit Test / Logic QA",
  "E2E Tester / User Flow QA",
  "Security Reviewer / Guardrail Auditor",
  "Refactor / Documentation / Memory Keeper",
] as const;

type ClaudeRole = (typeof ALL_CLAUDE_ROLES)[number];

const ROLE_DESCRIPTIONS: Record<ClaudeRole, string> = {
  "Swarm Coordinator / Mission Lead": "Coordinates the swarm and mission execution",
  "Product Analyst / Requirement Planner": "Analyzes requirements and plans work",
  "System Architect / Tech Lead": "Defines system architecture and technical direction",
  "Backend Scout": "Read-only exploration of backend codebase",
  "Frontend Scout": "Read-only exploration of frontend codebase",
  "Database Builder": "Implements database schema and migrations",
  "Backend API Builder": "Builds server-side APIs and business logic",
  "Auth / Permission Builder": "Implements authentication and authorization",
  "Frontend App Builder": "Builds application UI and client features",
  "UI/UX Polish Builder": "Refines UI/UX polish and interactions",
  "Integration Engineer": "Wires services, APIs, and third-party integrations",
  "DevOps / Build Engineer": "Manages CI/CD, builds, and infrastructure",
  "Unit Test / Logic QA": "Writes and runs unit and logic tests",
  "E2E Tester / User Flow QA": "Validates end-to-end user flows",
  "Security Reviewer / Guardrail Auditor": "Reviews security and enforces guardrails",
  "Refactor / Documentation / Memory Keeper": "Refactors code and maintains project memory",
};

export const HERO_COPY = {
  titleLine1: "Turn one brief into",
  titleLine2: "a finished mission.",
  sub: "ClaudeSpace brings planning, parallel execution, review, and memory into one local-first workspace.",
  primaryCta: "Try the live demo",
  secondaryCta: "Watch the workflow",
} as const;

export const SPAWN_COPY = {
  badge: "ClaudeSpace workflow",
  live: "LOOP",
  title: "From a rough idea to verified output.",
  body: "Watch a complete ClaudeSpace mission move from discussion to a scoped plan, parallel agent work, review, and reusable memory.",
  bullets: [
    "Align the team before any files change",
    "Dispatch scoped work in dependency-aware waves",
    "Review the result and preserve context locally",
  ],
  primaryCta: "Explore the workspace",
  secondaryCta: "Try it yourself",
} as const;

export const TEAM_COPY = {
  title: "The right specialist for every phase",
  sub: "One mission router activates sixteen focused roles exactly when their expertise is needed.",
} as const;

/** Short display names for landing arc captions */
const AGENT_SHORT_NAMES: Record<ClaudeRole, string> = {
  "Swarm Coordinator / Mission Lead": "Mission Lead",
  "Product Analyst / Requirement Planner": "Product Analyst",
  "System Architect / Tech Lead": "System Architect",
  "Backend Scout": "Backend Scout",
  "Frontend Scout": "Frontend Scout",
  "Database Builder": "Database Builder",
  "Backend API Builder": "Backend API",
  "Auth / Permission Builder": "Auth Builder",
  "Frontend App Builder": "Frontend App",
  "UI/UX Polish Builder": "UI/UX Polish",
  "Integration Engineer": "Integration",
  "DevOps / Build Engineer": "DevOps",
  "Unit Test / Logic QA": "Unit QA",
  "E2E Tester / User Flow QA": "E2E QA",
  "Security Reviewer / Guardrail Auditor": "Security Reviewer",
  "Refactor / Documentation / Memory Keeper": "Memory Keeper",
};

/** Unique icon per agent for the landing arc (no shared Hammer) */
const AGENT_ICONS: Record<ClaudeRole, LucideIcon> = {
  "Swarm Coordinator / Mission Lead": Crown,
  "Product Analyst / Requirement Planner": ClipboardList,
  "System Architect / Tech Lead": Blocks,
  "Backend Scout": Radar,
  "Frontend Scout": Eye,
  "Database Builder": Database,
  "Backend API Builder": Server,
  "Auth / Permission Builder": KeyRound,
  "Frontend App Builder": Code2,
  "UI/UX Polish Builder": Palette,
  "Integration Engineer": Plug,
  "DevOps / Build Engineer": Settings,
  "Unit Test / Logic QA": FlaskConical,
  "E2E Tester / User Flow QA": ListChecks,
  "Security Reviewer / Guardrail Auditor": ShieldAlert,
  "Refactor / Documentation / Memory Keeper": BookOpen,
};

const AGENT_COLORS = [
  "#f59e0b",
  "#38bdf8",
  "#60a5fa",
  "#34d399",
  "#a78bfa",
  "#f472b6",
  "#2563eb",
  "#fb923c",
  "#22d3ee",
  "#e879f9",
  "#4ade80",
  "#94a3b8",
  "#fbbf24",
  "#67e8f9",
  "#f87171",
  "#c084fc",
] as const;

export interface TeamAgentItem {
  id: string;
  role: ClaudeRole;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export const TEAM_AGENTS: TeamAgentItem[] = ALL_CLAUDE_ROLES.map((role, index) => ({
  id: `agent-${index}`,
  role,
  name: AGENT_SHORT_NAMES[role],
  description: ROLE_DESCRIPTIONS[role],
  icon: AGENT_ICONS[role],
  color: AGENT_COLORS[index % AGENT_COLORS.length]!,
}));

export const HERO_NODES = [
  { id: "lead", label: "Mission Lead", icon: Target, color: "#f59e0b" },
  { id: "backend", label: "Backend", icon: Code2, color: "#60a5fa" },
  { id: "frontend", label: "Frontend", icon: Sparkles, color: "#38bdf8" },
  { id: "security", label: "Security", icon: Shield, color: "#34d399" },
  { id: "qa", label: "QA", icon: Cpu, color: "#fbbf24" },
  { id: "scout", label: "Scout", icon: Database, color: "#67e8f9" },
] as const;

export const CAPABILITY_STACK = [
  {
    id: "meeting",
    title: "Meeting Room",
    description: "Turn an open-ended request into an agreed direction and an execution-ready plan.",
    eyebrow: "Align before execution",
    imageSrc: "/landing/cap-meeting.png",
    imageWidth: 1305,
    imageHeight: 913,
  },
  {
    id: "control",
    title: "Control Room",
    description: "Watch specialist agents execute in parallel across live panes with clear status and ownership.",
    eyebrow: "Run work in parallel",
    imageSrc: "/landing/roomcontrol.png",
    imageWidth: 1631,
    imageHeight: 922,
  },
  {
    id: "board",
    title: "ClaudeBoard",
    description: "Track scoped tasks across waves while agents work in parallel without losing ownership.",
    eyebrow: "See the mission move",
    imageSrc: "/landing/cap-board.png",
    imageWidth: 1504,
    imageHeight: 1046,
  },
  {
    id: "memory",
    title: "Memory",
    description: "Keep decisions, results, and project context available for the next session and the next agent.",
    eyebrow: "Carry context forward",
    imageSrc: "/landing/cap-memory.png",
    imageWidth: 1504,
    imageHeight: 1046,
  },
] as const;

export const CAPABILITY_COPY = {
  title: "One mission across four shared surfaces",
  sub: "Meeting creates alignment, Control Room runs the team, Board tracks delivery, and Memory keeps the outcome reusable.",
} as const;

export const FEATURE_CARDS = [
  {
    id: "solo",
    title: "For solo builders",
    description: "One workspace, multiple agents, zero tab chaos",
    icon: User,
  },
  {
    id: "lead",
    title: "For tech leads",
    description: "Mission intake → plan → swarm execution",
    icon: Users,
  },
  {
    id: "agency",
    title: "For multi-repo teams",
    description: "Recent workspaces and isolated git worktrees",
    icon: Building2,
  },
  {
    id: "review",
    title: "For review-focused flows",
    description: "Permission guard and security reviewer roles",
    icon: Shield,
  },
  {
    id: "mission",
    title: "For mission-driven work",
    description: "Describe a goal — agents plan and execute",
    icon: Target,
  },
] as const;

export interface IntegrationItem {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

/** @deprecated Prefer TEAM_AGENTS — kept for any leftover imports */
export const INTEGRATIONS: IntegrationItem[] = TEAM_AGENTS.map((a) => ({
  id: a.id,
  name: a.name,
  description: a.description,
  icon: a.icon,
  color: a.color,
}));

export const TESTIMONIALS = [
  {
    id: "1",
    name: "Alex Chen",
    role: "Indie Developer",
    quote:
      "Finally run frontend and backend agents in parallel without tab chaos.",
    initials: "AC",
  },
  {
    id: "2",
    name: "Jordan Lee",
    role: "Tech Lead",
    quote:
      "Mission intake → board → meeting feels like a real engineering team.",
    initials: "JL",
  },
  {
    id: "3",
    name: "Sam Rivera",
    role: "OSS Maintainer",
    quote:
      "Worktrees plus permission guard — agents I actually trust locally.",
    initials: "SR",
  },
] as const;

export const FOOTER_LINKS = {
  Product: [
    { label: "Live demo", href: "#demo" },
    { label: "Workflow", href: "#spawn" },
    { label: "Agent team", href: "#team" },
    { label: "Capabilities", href: "#capabilities" },
  ],
  Workspace: [
    { label: "Mission", href: "#system" },
    { label: "Meeting Room", href: "#system" },
    { label: "Task Board", href: "#system" },
    { label: "Memory", href: "#system" },
  ],
  Platform: [
    { label: "Windows", href: "#download" },
    { label: "macOS - planned" },
    { label: "Linux - planned" },
    { label: "Local-first" },
  ],
  Resources: [
    { label: "Claude Code CLI", href: "#system" },
    { label: "Git worktrees", href: "#system" },
    { label: "Privacy by design", href: "#capabilities" },
    { label: "Send feedback", href: "#feedback" },
  ],
} as const;
