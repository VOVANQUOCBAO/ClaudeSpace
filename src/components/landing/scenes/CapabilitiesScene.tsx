import { CAPABILITY_COPY, CAPABILITY_STACK } from "../data/landing-content";

export function CapabilitiesScene() {
  return (
    <section
      className="landing-scene landing-scene-capabilities"
      data-scene="capabilities"
      id="capabilities"
    >
      <div className="landing-scene-inner capabilities-inner">
        <h2 className="landing-scene-heading capabilities-heading">
          {CAPABILITY_COPY.title}
        </h2>
        <p className="landing-scene-sub capabilities-sub">
          {CAPABILITY_COPY.sub}
        </p>

        <div className="capability-showcase-list capability-stack-pin">
          {CAPABILITY_STACK.map((item, index) => (
            <article
              key={item.id}
              className="capability-showcase-row capability-stack-card"
              data-stack-index={index}
            >
              <div className="capability-showcase-copy">
                <span className="capability-stack-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="capability-showcase-eyebrow">{item.eyebrow}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <div
                className="capability-showcase-media capability-stack-media"
                style={{ aspectRatio: `${item.imageWidth} / ${item.imageHeight}` }}
              >
                <img
                  src={item.imageSrc}
                  alt={`${item.title} screenshot`}
                  width={item.imageWidth}
                  height={item.imageHeight}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
