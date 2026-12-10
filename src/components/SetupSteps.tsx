import { CONTACT_EMAIL } from "../content"

const steps = [
  {
    title: "Tell us your templates and EHR",
    body: "A short pilot conversation about your specialties, visit types, note templates, and record system. No six-week implementation project.",
  },
  {
    title: "Ambient is configured around you",
    body: "Your templates, custom formatting, macros, and dot phrases are set up, and the EHR connection is tested before a clinician sees a draft.",
  },
  {
    title: "First signed notes, evidence attached",
    body: "Clinicians verify and approve section by section from day one — linked evidence on every line, copilot citations behind every answer.",
  },
]

export function SetupSteps() {
  return (
    <section id="setup" className="ambient-deep" aria-labelledby="setup-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Getting started</p>
          <h2 id="setup-title">Live on your templates, <em>not on a demo’s.</em></h2>
          <p>
            A pilot is a small number of clinicians on real visits. Setup is part of the
            pilot, not a separate invoice.
          </p>
        </header>

        <ol className="steps-list setup-steps">
          {steps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              <span>{step.body}</span>
            </li>
          ))}
        </ol>

        <p className="hero-actions" data-reveal>
          <a className="btn" href="#pilot">
            Request a pilot
          </a>
          <a className="btn btn-ghost" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </section>
  )
}
