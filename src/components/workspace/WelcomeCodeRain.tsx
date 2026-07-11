import { useEffect, useRef } from "react";

const SNIPPETS = [
  "const agent = await spawn({ role: 'coder' })",
  "fn dispatch(task: Mission) -> Result<()>",
  "∑ᵢ wᵢ · xᵢ + b → softmax(z)",
  "∇L(θ) = ∂L/∂θ  ·  η",
  "if (permission === 'ask') await gate()",
  "SELECT * FROM memory WHERE relevance > 0.7",
  "async fn stream_tokens(rx: Receiver)",
  "∫₀¹ f(x) dx ≈ Σ f(xₖ) Δx",
  "type Workspace = { id, path, agents }",
  "git worktree add ../wt-$id -b feat/$id",
  "P(y|x) = exp(s)/Σ exp(sⱼ)",
  "useEffect(() => { void openWorkspace(id) }, [])",
  "match event { ToolCall(t) => run(t), _ => {} }",
  "O(n log n) · merge_sort(tasks)",
  "export function compilePrompt(ctx)",
  "λx. λy. x(y(x))",
  "cargo build --release -p claudespace",
  "E = mc² · Δt / ℏ",
  "board.moveCard(id, 'in_progress')",
  "pty.write(stdin); await pty.read()",
  "∀ε>0 ∃δ>0 : |x−a|<δ ⇒ |f(x)−L|<ε",
  "interface AgentRun { status, tokens }",
  "pnpm tauri:dev",
  "AᵀA x = Aᵀ b",
];

const COLORS_DARK = ["#2563eb", "#38bdf8", "#f59e0b", "#64748b", "#94a3b8"];
const COLORS_LIGHT = ["#1d4ed8", "#0369a1", "#b45309", "#475569", "#334155"];

interface Column {
  x: number;
  y: number;
  speed: number;
  fontSize: number;
  color: string;
  lines: string[];
  opacity: number;
}

function isLightTheme(): boolean {
  return document.documentElement.dataset.theme === "light";
}

function buildColumns(width: number, height: number, light: boolean): Column[] {
  const cols: Column[] = [];
  const colors = light ? COLORS_LIGHT : COLORS_DARK;
  const gap = 72;
  const count = Math.max(8, Math.ceil(width / gap) + 1);
  for (let i = 0; i < count; i++) {
    const lineCount = 6 + Math.floor(Math.random() * 5);
    const lines = Array.from({ length: lineCount }, () =>
      SNIPPETS[Math.floor(Math.random() * SNIPPETS.length)]!
    );
    cols.push({
      x: i * gap + (Math.random() * 20 - 10),
      y: Math.random() * height,
      speed: 12 + Math.random() * 22,
      fontSize: 10 + Math.floor(Math.random() * 4),
      color: colors[i % colors.length]!,
      lines,
      opacity: light ? 0.14 + Math.random() * 0.1 : 0.08 + Math.random() * 0.1,
    });
  }
  return cols;
}

export function WelcomeCodeRain({ forceDark = false }: { forceDark?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cols: Column[] = [];
    let raf = 0;
    let last = performance.now();
    let running = true;
    let light = forceDark ? false : isLightTheme();

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth ?? window.innerWidth;
      const h = parent?.clientHeight ?? window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      light = forceDark ? false : isLightTheme();
      cols = buildColumns(w, h, light);
    };

    const draw = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
      ctx.textBaseline = "top";

      for (const col of cols) {
        if (!reduced) {
          col.y += col.speed * dt;
          if (col.y > h + col.lines.length * (col.fontSize + 6)) {
            col.y = -col.lines.length * (col.fontSize + 6);
            col.x = Math.random() * w;
            col.speed = 12 + Math.random() * 22;
          }
        }
        ctx.font = `${col.fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
        ctx.fillStyle = col.color;
        ctx.globalAlpha = col.opacity;
        for (let i = 0; i < col.lines.length; i++) {
          const line = col.lines[i]!;
          const yy = col.y + i * (col.fontSize + 6);
          if (yy < -20 || yy > h + 20) continue;
          ctx.fillText(line, col.x, yy);
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };

    const themeObserver = new MutationObserver(() => {
      if (forceDark) return;
      const next = isLightTheme();
      if (next !== light) resize();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [forceDark]);

  return (
    <canvas
      ref={canvasRef}
      className="welcome-code-rain"
      aria-hidden="true"
    />
  );
}
