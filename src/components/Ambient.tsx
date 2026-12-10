import { AMBIENT_URL, ambientFeatures } from "../content"

export function Ambient() {
  return (
    <section id="ambient" className="ambient-deep" aria-labelledby="ambient-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Ambient solution, in depth</p>
          <h2 id="ambient-title">Not just a note. The evidence behind it.</h2>
          <p>
            The draft is linked to the chart and the recording. Behind the clinician sits
            a clinical evidence engine — a copilot that answers from a curated corpus, a
            drug-label library you can pin to the question, and decision support that is
            verified before it is shown.
          </p>
        </header>

        <div className="stat-grid" data-reveal aria-label="Clinical evidence corpus at a glance">
          <div className="stat">
            <strong>78,011</strong>
            <span>curated documents in the evidence corpus</span>
          </div>
          <div className="stat">
            <strong>2.35M</strong>
            <span>searchable passages from five public collections</span>
          </div>
          <div className="stat">
            <strong>Drug labels</strong>
            <span>pinned to a chat at an exact version, follow-ups included</span>
          </div>
          <div className="stat">
            <strong>Every line</strong>
            <span>linked to its entry, recording moment, or source passage</span>
          </div>
        </div>

        <div className="feature-grid">
          {ambientFeatures.map((feature, index) => (
            <article className="feature-card" key={feature.title} data-reveal data-d={index % 3}>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>

        <p className="dek" data-reveal>
          And the writing surface around it — dot phrases, macros, unlimited templates,
          and custom formatting — explained on the <a href="/ambient">Ambient page</a>.
        </p>

        <p className="hero-actions" data-reveal>
          <a className="btn btn-ghost" href="/ambient">
            The ambient solution in depth
          </a>
          <a className="btn btn-ghost" href="/compare">
            Compare with Abridge, Suki, Heidi, and Commure
          </a>
          <a className="btn" href={AMBIENT_URL}>
            Open Ambient
          </a>
        </p>
      </div>
    </section>
  )
}
