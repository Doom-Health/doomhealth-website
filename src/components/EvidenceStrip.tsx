import { corpusSources } from "../content"

const proofs = [
  {
    title: "Linked evidence",
    body: "Every line that uses the record links to its chart entry, recording moment, or source passage.",
  },
  {
    title: "Pinned drug labels",
    body: "Pin an exact label version in chat; follow-ups stay on it, and “can I use this for X?” uses the labeled indications.",
  },
  {
    title: "Verified guidance",
    body: "Prescribing answers are drafted from sources, independently verified, and withheld when they fail.",
  },
]

export function EvidenceStrip() {
  return (
    <section id="evidence" className="ambient-deep" aria-labelledby="evidence-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Evidence, in the open</p>
          <h2 id="evidence-title">
            Behind the note, <em>a clinical evidence engine.</em>
          </h2>
          <p>
            The copilot answers from public medical sources — linked below — and cites
            them at the point of use.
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
          {proofs.map((proof, index) => (
            <article className="feature-card" key={proof.title} data-reveal data-d={index + 1}>
              <h3>{proof.title}</h3>
              <p>{proof.body}</p>
            </article>
          ))}
        </div>

        <p className="hero-actions" data-reveal>
          <a className="btn btn-ghost" href="/ambient">
            How the evidence engine works
          </a>
          <a className="btn btn-ghost" href="/compare">
            Compare scribes &amp; evidence tools
          </a>
        </p>
      </div>
    </section>
  )
}
