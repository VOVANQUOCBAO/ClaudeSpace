export type DemoStage =
  | "brief"
  | "discussion"
  | "direction"
  | "plan"
  | "running"
  | "complete";

export type DemoView = "meeting" | "control" | "board" | "memory";
export type DemoTaskStatus = "queued" | "running" | "done";

export interface DemoTask {
  id: string;
  title: string;
  role: string;
  wave: number;
  status: DemoTaskStatus;
  output: string;
}

export interface DemoMemoryItem {
  title: string;
  summary: string;
  tags: string[];
}

export interface DemoState {
  stage: DemoStage;
  view: DemoView;
  prompt: string;
  planRevision: string;
  tasks: DemoTask[];
  memory: DemoMemoryItem[];
}

export type DemoAction =
  | { type: "submit_mission"; prompt: string }
  | { type: "finish_discussion" }
  | { type: "approve_direction" }
  | { type: "revise_plan"; feedback: string }
  | { type: "approve_plan" }
  | { type: "advance_execution" }
  | { type: "set_view"; view: DemoView }
  | { type: "reset" };

const INITIAL_TASKS: DemoTask[] = [
  {
    id: "research",
    title: "Map the existing product flow",
    role: "Product Analyst",
    wave: 1,
    status: "queued",
    output: "User journey and acceptance criteria mapped.",
  },
  {
    id: "architecture",
    title: "Define the implementation path",
    role: "System Architect",
    wave: 2,
    status: "queued",
    output: "Component boundaries and data flow approved.",
  },
  {
    id: "build",
    title: "Build the customer-facing experience",
    role: "Frontend App Builder",
    wave: 3,
    status: "queued",
    output: "Responsive interface implemented.",
  },
  {
    id: "review",
    title: "Review behavior and accessibility",
    role: "E2E Tester / User Flow QA",
    wave: 4,
    status: "queued",
    output: "Critical flow verified across desktop and mobile.",
  },
];

function freshTasks(): DemoTask[] {
  return INITIAL_TASKS.map((task) => ({ ...task }));
}

export function createDemoState(overrides: Partial<DemoState> = {}): DemoState {
  return {
    stage: "brief",
    view: "meeting",
    prompt: "",
    planRevision: "",
    tasks: freshTasks(),
    memory: [],
    ...overrides,
  };
}

function startFirstTask(tasks: DemoTask[]): DemoTask[] {
  const firstWave = Math.min(...tasks.map((task) => task.wave));
  return tasks.map((task) => ({
    ...task,
    status: task.wave === firstWave ? "running" : "queued",
  }));
}

function advanceTasks(state: DemoState): DemoState {
  const runningWave = state.tasks.find((task) => task.status === "running")?.wave;
  if (runningWave == null) return state;

  const completed = state.tasks.map((task) =>
    task.wave === runningWave && task.status === "running"
      ? { ...task, status: "done" as const }
      : task
  );
  const nextWave = completed
    .filter((task) => task.status === "queued")
    .reduce<number | null>((lowest, task) =>
      lowest == null || task.wave < lowest ? task.wave : lowest
    , null);

  if (nextWave == null) {
    return {
      ...state,
      stage: "complete",
      tasks: completed,
      memory: [
        {
          title: state.prompt || "Demo mission",
          summary: "Mission completed with a reviewed implementation and reusable project context.",
          tags: ["mission", "verified", "local-first"],
        },
      ],
    };
  }

  return {
    ...state,
    tasks: completed.map((task) =>
      task.wave === nextWave ? { ...task, status: "running" as const } : task
    ),
  };
}

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case "submit_mission": {
      const prompt = action.prompt.trim();
      if (!prompt) return state;
      return createDemoState({ stage: "discussion", prompt });
    }
    case "finish_discussion":
      return state.stage === "discussion" ? { ...state, stage: "direction" } : state;
    case "approve_direction":
      return state.stage === "direction" ? { ...state, stage: "plan" } : state;
    case "revise_plan":
      return state.stage === "plan"
        ? { ...state, planRevision: action.feedback.trim() }
        : state;
    case "approve_plan":
      return state.stage === "plan"
        ? { ...state, stage: "running", view: "control", tasks: startFirstTask(state.tasks) }
        : state;
    case "advance_execution":
      return state.stage === "running" ? advanceTasks(state) : state;
    case "set_view":
      return { ...state, view: action.view };
    case "reset":
      return createDemoState();
    default:
      return state;
  }
}
