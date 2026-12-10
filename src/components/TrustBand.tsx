const cards = [
  {
    title: "HIPAA, under agreement",
    body: "Protected health information is handled only for the practice it serves, under a business associate agreement signed before that work starts.",
    href: "/compliance",
    linkLabel: "Our HIPAA posture",
  },
  {
    title: "SOC 2 program",
    body: "Security, availability, and confidentiality controls over access, change, vendors, and incidents. Practices can request the current control summary.",
    href: "/compliance",
    linkLabel: "Security controls",
  },
  {
    title: "Clinician-supervised, always",
    body: "Ambient drafts and cites; the clinician verifies, decides, and signs. Guidance that fails verification is withheld, never shown unverified.",
    href: "/ambient",
    linkLabel: "How verification works",
  },
]

export function TrustBand() {
  return (
    <section id="trust" className="ambient-deep" aria-labelledby="trust-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Trust</p>
          <h2 id="trust-title">The duty of care, <em>built in.</em></h2>
          <p>
            Why we build it this way — <a href="/mission">our mission</a>.
          </p>
        </header>

        <div className="feature-grid">
          {cards.map((card, index) => (
            <article className="feature-card" key={card.title} data-reveal data-d={index + 1}>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              <p>
                <a href={card.href}>{card.linkLabel} →</a>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
