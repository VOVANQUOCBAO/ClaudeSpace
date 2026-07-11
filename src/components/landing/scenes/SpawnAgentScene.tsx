import { LandingVideo } from "../LandingVideo";
import { SPAWN_COPY } from "../data/landing-content";
import logoIconSrc from "../../../assets/logo-icon.png";

export function SpawnAgentScene() {
  return (
    <section id="spawn" className="landing-scene landing-scene-spawn" data-scene="spawn">
      <div className="landing-scene-inner landing-spawn-inner">
        <div className="landing-spawn-copy spawn-copy">
          <div className="landing-spawn-brand">
            <img src={logoIconSrc} alt="" width={28} height={28} />
            <span className="landing-spawn-brand-name">{SPAWN_COPY.badge}</span>
            <span className="landing-spawn-live">
              <span className="landing-spawn-live-dot" />
              {SPAWN_COPY.live}
            </span>
          </div>
          <h2 className="landing-spawn-title spawn-title">{SPAWN_COPY.title}</h2>
          <p className="landing-spawn-body spawn-body">{SPAWN_COPY.body}</p>
          <ul className="landing-spawn-bullets spawn-bullets">
            {SPAWN_COPY.bullets.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="landing-cta-row landing-cta-row--left spawn-cta">
            <a href="#capabilities" className="landing-btn-primary">
              {SPAWN_COPY.primaryCta} →
            </a>
            <a href="#demo" className="landing-btn-ghost">
              {SPAWN_COPY.secondaryCta} ↗
            </a>
          </div>
        </div>
        <div className="landing-spawn-media spawn-media">
          <LandingVideo
            src="/videos/introduce.mp4"
            label="ClaudeSpace mission workflow"
            className="landing-video-frame--spawn"
          />
        </div>
      </div>
    </section>
  );
}
