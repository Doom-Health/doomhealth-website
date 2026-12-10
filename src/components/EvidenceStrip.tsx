import { corpusSources } from "../content"

const proofs = [
  {
    title: "Linked evidence",
    body: "Every line links to its chart entry, recording moment, or passage.",
  },
  {
    title: "Pinned drug labels",
    body: "Exact-version labels stay pinned across follow-ups; “can I use this for X?” uses the indications.",
  },
  {
    title: "Verified guidance",
    body: "Drafted from sources, independently verified, withheld when unverified.",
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

        <div className="source-logos source-logos--small" data-reveal aria-label="Clinical evidence sources">
          {corpusSources.map((source) => (
            <a
              key={source.name}
              href={source.link}
              target="_blank"
              rel="noreferrer"
              aria-label={source.name}
              title={source.name}
            >
              <img src={source.logo} alt={source.name} loading="lazy" />
            </a>
          ))}
        </div>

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
