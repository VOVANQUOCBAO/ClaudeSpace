import { ArrowUpRight } from "lucide-react";
import { DemoExperience } from "../demo/DemoExperience";

export function DemoScene() {
  return (
    <section id="demo" className="landing-scene landing-scene-demo" data-scene="demo">
      <div className="landing-scene-inner landing-demo-inner">
        <div className="landing-demo-heading-row">
          <div>
            <p className="landing-section-kicker">Interactive product demo</p>
            <h2 className="landing-scene-heading">Run the full mission loop in your browser.</h2>
            <p className="landing-scene-sub">
              Brief the team, approve its direction, review the plan, and watch each specialist deliver. No setup or API key required.
            </p>
          </div>
          <a href="/demo" className="landing-btn-ghost landing-demo-expand">
            Open full demo <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="landing-demo-window demo-window-reveal">
          <DemoExperience />
        </div>
      </div>
    </section>
  );
}
