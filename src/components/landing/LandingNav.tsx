import logoIconSrc from "../../assets/logo-icon.png";

interface LandingNavProps {
  ready: boolean;
}

export function LandingNav({ ready }: LandingNavProps) {
  return (
    <header className={`landing-nav ${ready ? "is-ready" : ""}`}>
      <div className="landing-container landing-nav-inner">
        <a href="#top" className="landing-nav-brand" aria-label="ClaudeSpace home">
          <img src={logoIconSrc} alt="" width={28} height={28} />
          <span className="landing-nav-wordmark">
            <span className="landing-nav-claude">Claude</span>
            <span className="landing-nav-space">Space</span>
          </span>
        </a>
        <nav className="landing-nav-links" aria-label="Landing">
          <a href="#demo">Live demo</a>
          <a href="#spawn">Workflow</a>
          <a href="#team">Team</a>
          <a href="#capabilities">Product</a>
        </nav>
        <a href="#download" className="landing-nav-cta">
          Download
        </a>
      </div>
    </header>
  );
}
