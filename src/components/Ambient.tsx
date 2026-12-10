import { AMBIENT_URL, ambientFeatures, corpusSources } from "../content"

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

        <p className="intent-row" data-reveal aria-label="Clinical evidence sources">
          {corpusSources.map((source) => (
            <a key={source.name} href={source.link} target="_blank" rel="noreferrer">
              {source.name} ↗
            </a>
          ))}
        </p>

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
            Compare with other scribes &amp; evidence tools
          </a>
          <a className="btn" href={AMBIENT_URL}>
            Open Ambient
          </a>
        </p>
      </div>
    </section>
  )
}
