import { brief } from "../content"
import { Spark } from "./Spark"
import { YearStrip } from "./YearStrip"

export function Hero() {
  return (
    <section className="hero hero--center" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-copy hero-copy--center">
          <p className="kicker" data-reveal>
            Healthcare, around the visit
          </p>
          <h1 id="hero-title" data-reveal data-d="1">
            See the year
            <em> before you prescribe.</em>
          </h1>
          <p className="lead" data-reveal data-d="2">
            doomhealth is the system for the front office, the note, the revenue
            cycle, and the patient between visits.
          </p>
          <p className="dek" data-reveal data-d="3">
            Before a clinician prescribes, they see what changed: the chart,
            wearables and home devices, mood, diet, activity, and vaccines.
            The note cites its sources and writes back across 70+ EHRs.
          </p>
          <div className="hero-actions" data-reveal data-d="4">
            <a className="btn" href="#pilot">
              Request a pilot
            </a>
            <a className="btn btn-ghost" href="/ambient">
              Explore Ambient
            </a>
            <a className="btn btn-ghost" href="/compare">
              Compare scribes
            </a>
          </div>
        </div>

        <div data-reveal data-d="3">
          <YearStrip />
        </div>

        <aside className="brief-strip" data-reveal aria-label="Example brief a clinician sees before the visit">
          <header className="preview-top">
            <span>Before the visit — example brief</span>
            <span>Primary care · hypertension, type 2 diabetes</span>
          </header>
          <ul className="brief-strip-list">
            {brief.map((row, index) => (
              <li key={row.label}>
                <Spark points={row.points} accent={index === 0} />
                <strong>{row.label}</strong>
                <span>
                  {row.value} <em>{row.span}</em>
                </span>
                <b>{row.why}</b>
              </li>
            ))}
          </ul>
          <p className="preview-foot">
            Home blood pressure, vaccines, diet, and activity sit in the same
            brief. Cited in the note the clinician signs.
          </p>
        </aside>
      </div>
    </section>
  )
}
