import { useEffect } from "react"
import {
  AMBIENT_PRICE,
  AMBIENT_URL,
  AMBIENT_YEAR,
  COMPANY,
  CONTACT_EMAIL,
  ambientFeatures,
  ambientTools,
  compareRows,
  compareVendors,
  chapters,
  corpusSources,
  type CompareLevel,
} from "./content"
import { Patient } from "./components/Patient"
import type { DocPath } from "./routes"

const titles: Record<DocPath, string> = {
  "/platform": "Platform",
  "/ambient": "Ambient solution",
  "/compare": "Compare scribes",
  "/pricing": "Pricing",
  "/faq": "FAQ",
  "/privacy": "Privacy policy",
  "/terms": "Terms",
  "/compliance": "Compliance",
}

export function DocPage({ path }: { path: DocPath }) {
  useEffect(() => {
    document.title = `${titles[path]} — ${COMPANY}`
    const target = window.location.hash
      ? document.getElementById(window.location.hash.slice(1))
      : null
    if (target) {
      target.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [path])

  return (
    <main id="top" className={`doc doc-${path.slice(1)}`}>
      {path === "/platform" && <PlatformPage />}
      {path === "/ambient" && <AmbientPage />}
      {path === "/compare" && <ComparePage />}
      {path === "/pricing" && <Pricing />}
      {path === "/faq" && <Faq />}
      {path === "/privacy" && <Privacy />}
      {path === "/terms" && <Terms />}
      {path === "/compliance" && <Compliance />}
    </main>
  )
}

const LEVEL_LABEL: Record<CompareLevel, string> = {
  core: "● Core capability",
  adjacent: "◐ Partial or adjacent",
  none: "○ Not emphasized publicly",
}

function levelMark(level: CompareLevel) {
  return (
    <span className={`lvl lvl-${level}`} aria-label={LEVEL_LABEL[level]} title={LEVEL_LABEL[level]}>
      {level === "core" ? "●" : level === "adjacent" ? "◐" : "○"}
    </span>
  )
}

function PlatformPage() {
  const deepChapters = chapters.filter((chapter) => chapter.id === "voice" || chapter.id === "revenue")

  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Platform</p>
        <h1>Four rooms. One record.</h1>
        <p className="lead">
          Front office, documentation, back office, and patient care share the same
          clinical record — so what the patient lives, what the voice agent books, and
          what the clinician signs all meet in the chart.
        </p>
        <p className="hero-actions">
          <a className="btn" href="/ambient">
            Ambient in depth
          </a>
          <a className="btn btn-ghost" href="/#pilot">
            Request a pilot
          </a>
        </p>
      </div>

      {deepChapters.map((chapter) => (
        <section className="doc-block-wide" id={chapter.id} key={chapter.id} data-reveal>
          <p className="kicker">
            {chapter.n} · {chapter.kicker}
          </p>
          <h2>{chapter.title}</h2>
          <p>{chapter.body}</p>
          <ul>
            {chapter.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ))}

      <Patient />

      <div className="cta-band" data-reveal>
        <div>
          <h2>Ambient scribe and copilot</h2>
          <p>
            The documented room, in depth: linked evidence, the clinical evidence
            copilot, pinned drug labels, and verified decision support.
          </p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/ambient">
            Explore Ambient
          </a>
          <a className="btn btn-ghost" href="/compare">
            Compare scribes
          </a>
        </p>
      </div>
    </div>
  )
}

function AmbientPage() {
  return (
    <div className="wrap doc-wrap">
      <div className="amb-hero">
        <div className="amb-hero-copy">
          <p className="kicker">Ambient solution</p>
          <h1>Ambient, with the evidence attached.</h1>
          <p className="lead">
            A scribe that drafts the note — and a clinical evidence engine behind the
            clinician. Linked lines, cited answers, labels you can pin, guidance that is
            verified before it is shown.
          </p>
          <p className="hero-actions">
            <a className="btn" href={AMBIENT_URL}>
              Open the ambient solution
            </a>
            <a className="btn btn-ghost" href="/compare">
              Compare with other scribes
            </a>
          </p>
        </div>

        <div className="evidence-panel" aria-label="Example of a cited copilot answer">
          <p className="evidence-panel-head">
            <span className="live-dot" aria-hidden="true" />
            Copilot · Label pinned — Oseltamivir phosphate
          </p>
          <p className="evidence-q">Can I prescribe it for influenza?</p>
          <p className="evidence-a">
            Labeled for treatment of acute, uncomplicated influenza A and B in patients
            symptomatic for no more than 48 hours. <span className="cite">1</span>
          </p>
          <p className="evidence-a">
            For alcohol wipes and headache, the same check answers in reverse: the label
            establishes skin antisepsis, topical only — not headache treatment.{" "}
            <span className="cite">2</span>
          </p>
          <p className="evidence-foot">
            Sources:{" "}
            {corpusSources.slice(0, 3).map((source, index) => (
              <span key={source.name}>
                <a href={source.link} target="_blank" rel="noreferrer">
                  {source.name}
                </a>
                {index < 2 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      </div>

      <section className="doc-block-wide" data-reveal>
        <h2>Before, during, after</h2>
        <div className="phase-rail">
          <div className="phase">
            <p className="phase-when">Before</p>
            <h3>The chart, and the year</h3>
            <p>
              Medications, conditions, labs, prior notes — plus wearables, home devices,
              mood, diet, activity, and vaccines the patient recorded.
            </p>
          </div>
          <div className="phase">
            <p className="phase-when">During</p>
            <h3>Listened, drafted in your template</h3>
            <p>
              Drafted section by section into the practice’s own template, with the scribe
              assistant available mid-visit.
            </p>
          </div>
          <div className="phase">
            <p className="phase-when">After</p>
            <h3>Verified, signed, written back</h3>
            <p>
              The clinician approves each section and signs. Ambient writes back to the
              EHR and feeds coding context and revenue follow-through.
            </p>
          </div>
        </div>
      </section>

      <section className="intent-panel" data-reveal aria-labelledby="intent-title">
        <div className="intent-copy">
          <p className="kicker kicker--light">Clinical evidence copilot</p>
          <h2 id="intent-title">It knows what kind of question it is.</h2>
          <p>
            “Is the note accurate?” and “What are the treatment options?” need different
            sources and different rules. The copilot classifies the intent first, answers
            only from those sources — and declines plainly when none apply.
          </p>
          <p className="intent-tags">
            <span>Note fidelity</span>
            <span>Visit record</span>
            <span>Patient condition</span>
            <span>Medication</span>
            <span>Treatment</span>
            <span>Guidelines</span>
            <span>Drug label</span>
          </p>
          <p className="intent-note">
            The assistant inside a visit is visit-aware. The general assistant has no
            chart access at all — patient-data tools exist only inside a visit chat.
          </p>
        </div>
        <div className="intent-example">
          <p className="intent-q">What did the patient report?</p>
          <p className="intent-a">
            Fever, generalized body aches, runny nose, and a bad cough — each line linked
            to the note or transcript moment it came from. <span className="cite cite--light">1</span>
          </p>
          <p className="intent-q">What are the treatment options?</p>
          <p className="intent-a">
            Options tied to the documented presentation, with timing prerequisites and
            open checks listed — drafted from sources, then verified.{" "}
            <span className="cite cite--light">2</span>
          </p>
        </div>
      </section>

      <section className="doc-block-wide" data-reveal>
        <h2>The corpus behind the answers</h2>
        <p>
          Five public collections — never the open web, never model memory alone. Each
          source links out and states how it is used in guidance.
        </p>
        <div className="source-list">
          {corpusSources.map((source) => (
            <article className="source-row" key={source.name}>
              <h3>
                <a href={source.link} target="_blank" rel="noreferrer">
                  {source.name} <span aria-hidden="true">↗</span>
                </a>
              </h3>
              <p>{source.covers}</p>
              <p className="source-use">
                <span>In guidance</span>
                {source.guidance}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="doc-block-wide" data-reveal>
        <h2>How a source becomes guidance</h2>
        <ol className="pipeline-rail">
          <li>
            <strong>Classify</strong>
            <span>Intent first — each question type has its own sources and rules.</span>
          </li>
          <li>
            <strong>Retrieve by topic</strong>
            <span>Passages matched to the documented presentation, not raw keywords.</span>
          </li>
          <li>
            <strong>Draft from passages only</strong>
            <span>Options name the indication, the match, and prerequisites.</span>
          </li>
          <li>
            <strong>Verify independently</strong>
            <span>Every claim checked against its citations; failures are withheld.</span>
          </li>
          <li>
            <strong>Cite at the point of use</strong>
            <span>Publisher, section, and version travel with the claim.</span>
          </li>
        </ol>
      </section>

      <section className="doc-block-wide" data-reveal>
        <h2>The engine, piece by piece</h2>
        <div className="engine-list">
          {ambientFeatures.map((feature, index) => (
            <article className="engine-row" key={feature.title}>
              <p className="engine-index">{String(index + 1).padStart(2, "0")}</p>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="doc-block-wide" id="tools" data-reveal>
        <h2>Dot phrases, macros, templates</h2>
        <p>
          How a practice makes Ambient write the way it already writes — without repeating
          itself all day.
        </p>
        <div className="tools-list">
          {ambientTools.map((tool) => (
            <article className="tool-row" key={tool.name}>
              <p className="tool-where">{tool.where}</p>
              <h3>{tool.name}</h3>
              <p>{tool.body}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="cta-band" data-reveal>
        <div>
          <h2>Ambient, priced plainly</h2>
          <p>
            ${AMBIENT_PRICE}/clinician/month or ${AMBIENT_YEAR}/year — scribe, evidence
            copilot, linked evidence, unlimited templates, writeback. No per-note fee.
          </p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/#pilot">
            Request a pilot
          </a>
          <a className="btn btn-ghost" href="/pricing">
            Pricing
          </a>
        </p>
      </div>
    </div>
  )
}

function ComparePage() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Compare scribes</p>
        <h1>Every scribe writes a note. Not every scribe shows its evidence.</h1>
        <p className="lead">
          Abridge, Suki, Heidi, and Commure turn a visit into a signed note; OpenEvidence
          answers evidence questions with citations; Ambient does both. They differ in what
          surrounds the note — what the clinician can see, question, and verify.
        </p>
      </div>

      <div className="vendor-grid" data-reveal aria-label="The scribes compared">
        <article className="vendor-card vendor-card--ambient">
          <p className="tool-where">doomhealth</p>
          <h3>Ambient</h3>
          <p>Ambient scribe plus a clinical evidence engine — copilot, corpus, labels, linked evidence.</p>
        </article>
        {compareVendors.map((vendor) => (
          <article className="vendor-card" key={vendor.name}>
            <p className="tool-where">Scribe</p>
            <h3>{vendor.name}</h3>
            <p>{vendor.note}</p>
          </article>
        ))}
      </div>

      <section className="doc-block-wide" data-reveal>
        <h2>Capabilities, side by side</h2>
        <p className="legend-row">
          <span><b className="lvl lvl-core">●</b> Core capability</span>
          <span><b className="lvl lvl-adjacent">◐</b> Partial or adjacent</span>
          <span><b className="lvl lvl-none">○</b> Not emphasized publicly</span>
        </p>
        <div className="compare-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Capability</th>
                <th scope="col">Ambient</th>
                <th scope="col">Abridge</th>
                <th scope="col">Suki</th>
                <th scope="col">Heidi</th>
                <th scope="col">Commure</th>
                <th scope="col">OpenEvidence</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.capability}>
                  <th scope="row">{row.capability}</th>
                  <td>{levelMark(row.ambient)}</td>
                  <td>{levelMark(row.abridge)}</td>
                  <td>{levelMark(row.suki)}</td>
                  <td>{levelMark(row.heidi)}</td>
                  <td>{levelMark(row.commure)}</td>
                  <td>{levelMark(row.openevidence)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="compare-note">
          Based on publicly described capabilities as of December 2026. Every vendor ships
          quickly and scopes differ by contract and EHR — verify any row that matters in a
          pilot on your own templates and record system.
        </p>
      </section>

      <section className="doc-block-wide" data-reveal>
        <h2>Where Ambient is built differently</h2>
        <div className="feature-grid">
          <article className="feature-card">
            <h3>Evidence for the assistant</h3>
            <p>
              A copilot over a curated corpus — guidelines, literature, CDC and NCI
              sources — classified by intent and cited claim by claim, with honest
              declines when nothing applies.
            </p>
          </article>
          <article className="feature-card">
            <h3>Labels you can pin</h3>
            <p>
              Searchable drug labels by section, pinned to a chat at an exact version.
              Follow-ups stay on the chosen label; “can I use this for X?” is answered
              from the labeled indications.
            </p>
          </article>
          <article className="feature-card">
            <h3>Linked evidence on the note</h3>
            <p>
              Lines that use the record carry their source into the draft, and fidelity
              checks show what the transcript contradicts or the note omits.
            </p>
          </article>
          <article className="feature-card">
            <h3>Verified decision support</h3>
            <p>
              Prescribing options drafted from sources, independently verified, shown with
              prerequisites and open checks. Unverified guidance is never shown.
            </p>
          </article>
        </div>
      </section>

      <section className="doc-block-wide" data-reveal>
        <h2>How to evaluate any scribe</h2>
        <ol className="eval-list">
          <li>Pick five real visits. Is every line that uses the record linked to its source?</li>
          <li>Ask the copilot where a fact came from. Can you open the passage it cites?</li>
          <li>Ask a prescribing question. Are options tied to findings and prerequisites?</li>
          <li>Pin a drug label, then follow up later. Does the chat remember the version?</li>
          <li>Ask about the note itself. Can it show contradictions and omissions?</li>
          <li>Sign in your EHR, not a demo. Does writeback land in your templates?</li>
        </ol>
      </section>

      <div className="cta-band" data-reveal>
        <div>
          <h2>See it on your visits</h2>
          <p>Run Ambient on a handful of real encounters — evidence attached.</p>
        </div>
        <p className="hero-actions">
          <a className="btn" href="/#pilot">
            Request a pilot
          </a>
          <a className="btn btn-ghost" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </div>
  )
}

function Pricing() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Pricing</p>
        <h1>Ambient, ${AMBIENT_PRICE} a month or ${AMBIENT_YEAR} a year.</h1>
        <p className="lead">
          One price for the note a clinician signs. The year of the patient is already in it.
        </p>
      </div>

      <div className="price-grid">
        <article className="price-card">
          <p className="kicker">Monthly</p>
          <p className="price">
            <span>${AMBIENT_PRICE}</span>
            <small>per clinician / month</small>
          </p>
          <p>
            USD. Billed monthly for each clinician who uses the ambient note. No per-note fee.
          </p>
          <ul>
            <li>Chart context before the visit: medications, conditions, labs, prior notes</li>
            <li>The patient’s year: wearables, home devices, mood, diet, activity, vaccines</li>
            <li>Linked evidence on every line that uses the record</li>
            <li>Unlimited custom templates</li>
            <li>The clinician verifies and approves each section, then signs</li>
            <li>A copilot that answers in plain language and cites its sources</li>
            <li>Writeback into the EHR</li>
          </ul>
          <div className="hero-actions">
            <a className="btn" href={AMBIENT_URL}>
              Open the ambient solution
            </a>
            <a className="btn btn-ghost" href="/#pilot">
              Request a pilot
            </a>
          </div>
        </article>

        <article className="price-card">
          <p className="kicker">Yearly</p>
          <p className="price">
            <span>${AMBIENT_YEAR}</span>
            <small>per clinician / year</small>
          </p>
          <p>
            USD. Billed once a year for each clinician who uses the ambient note. Same
            product as the monthly plan. No per-note fee.
          </p>
          <ul>
            <li>Chart context before the visit: medications, conditions, labs, prior notes</li>
            <li>The patient’s year: wearables, home devices, mood, diet, activity, vaccines</li>
            <li>Linked evidence on every line that uses the record</li>
            <li>Unlimited custom templates</li>
            <li>The clinician verifies and approves each section, then signs</li>
            <li>A copilot that answers in plain language and cites its sources</li>
            <li>Writeback into the EHR</li>
          </ul>
          <div className="hero-actions">
            <a className="btn" href={AMBIENT_URL}>
              Open the ambient solution
            </a>
            <a className="btn btn-ghost" href="/#pilot">
              Request a pilot
            </a>
          </div>
        </article>
      </div>

      <section className="doc-block">
        <h2>The rest of the platform</h2>
        <p>
          Voice agents, revenue cycle, and the patient app sit on the same record. They are
          priced with the practice, not as a second ambient fee. Write{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or request a pilot and say
          which rooms you want.
        </p>
      </section>
    </div>
  )
}

const faqs = [
  {
    q: "What is doomhealth?",
    a: "doomhealth is the system around the visit: voice at the front desk, an ambient note, revenue cycle, and a patient app. The note the clinician signs includes the chart and the year the patient lived outside the room.",
  },
  {
    q: "How much does ambient cost?",
    a: `Ambient documentation is $${AMBIENT_PRICE} per clinician per month, or $${AMBIENT_YEAR} per clinician per year, in US dollars. That covers the scribe, the copilot, linked evidence, unlimited custom templates, and EHR writeback. There is no per-note charge.`,
  },
  {
    q: "Who signs the note?",
    a: "The clinician does. doomhealth drafts into the practice’s template. The clinician verifies and approves each section, then signs. The product does not diagnose, prescribe, or replace that review.",
  },
  {
    q: "What does “the year” mean?",
    a: "Chart context is the baseline: medications, conditions, labs, and prior notes. On top of that, the note can cite wearables, home blood pressure, glucose, mood, diet, activity, calories, and vaccines the patient has recorded.",
  },
  {
    q: "Can we use our own templates?",
    a: "Yes. A practice can keep as many templates as it uses. The draft follows that structure, section by section, and each section is approved before the note is ready to sign.",
  },
  {
    q: "What are dot phrases and macros?",
    a: "Both live in Documentation tools. A dot phrase is your own shortcut that expands to saved wording while you edit. A macro is a saved block assigned to a note section, inserted during review; it can be fixed text in your exact wording, or include a smart field that fills a placeholder from the visit.",
  },
  {
    q: "Can we really use unlimited templates?",
    a: "Yes. A practice can keep as many note templates as it uses, by specialty or visit type. Ambient drafts into the chosen template section by section, custom formatting rules set the default style per section or note-wide, and the clinician approves each section before signing. There is no per-template or per-note charge.",
  },
  {
    q: "Which EHRs does it write to?",
    a: "doomhealth reads and writes across 70+ electronic health records, including systems that never published a clean API. The practice stays on the record system it already runs.",
  },
  {
    q: "What does the patient app do?",
    a: "Patients can request a medication, order supplies the care plan calls for, and keep a record of mood, anxiety, vaccines, diet, exercise, and calories. Those entries can appear in the ambient note. Requests go to the practice. The app does not prescribe.",
  },
  {
    q: "Does this bill remote patient monitoring for us?",
    a: "Device data and review time can be documented in the note. Whether a practice can bill remote patient monitoring depends on the payer, the device, and the practice’s own billing. doomhealth does not guarantee reimbursement.",
  },
  {
    q: "How is Ambient different from other AI scribes?",
    a: "Most scribes, including Abridge, Suki, Heidi, and Commure, focus on turning the visit into a note and writing it back; OpenEvidence instead focuses on cited evidence search for clinicians. Ambient combines both: the ambient note, plus a clinical evidence engine around it — a copilot that answers from a curated corpus of guidelines, literature, and drug labels; linked evidence on every line; and prescribing guidance that is drafted from sources and verified before it is shown. The side-by-side comparison is on the compare page.",
  },
  {
    q: "What is the clinical evidence corpus?",
    a: "Five public collections: openFDA drug labels, NCI PDQ cancer summaries, CDC MMWR and guidance, CDC infection-control guidance, and PubMed Central literature. Questions are classified by intent first, then matched to the right sources. The source list with links is on the ambient page.",
  },
  {
    q: "Can I ask the copilot about a drug label?",
    a: "Yes. Search for a product, pin its exact label version into the chat, and ask about indications, boxed warnings, contraindications, dosing, or route. Follow-up questions keep the pinned label. “Can I use this for X?” is answered from the labeled indications, not from unrelated label facts.",
  },
  {
    q: "Does the copilot make clinical decisions?",
    a: "No. The copilot retrieves and cites evidence, drafts options tied to documented findings, and lists what still needs verification. The clinician decides and signs. If verification fails, Ambient shows the verified label facts or says it could not verify — it does not show unverified guidance.",
  },
  {
    q: "How do we start?",
    a: "Request a pilot from the homepage, or write hello@doomhealth.com. A pilot is a small number of clinicians: voice at the front door, the ambient note, and the app patients use between visits.",
  },
  {
    q: "Where is patient information kept?",
    a: "Visit audio, chart context, and patient-app entries are used to provide the service to the practice. We do not sell personal information. HIPAA and SOC 2 are described on the compliance page.",
  },
  {
    q: "Are you HIPAA compliant?",
    a: "When doomhealth handles protected health information, it does so as a business associate. A covered-entity practice gets a business associate agreement before that work starts. Access is limited to the job, information is encrypted in transit and at rest, and use is limited to providing the service.",
  },
  {
    q: "What about SOC 2?",
    a: "The security program follows the SOC 2 Trust Services Criteria for security, availability, and confidentiality. That covers who can get in, how changes are made, how vendors are reviewed, and how incidents are handled. A practice can ask hello@doomhealth.com for the current control summary.",
  },
]

function Faq() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">FAQ</p>
        <h1>Questions, answered plainly.</h1>
        <p className="lead">
          Ambient documentation is ${AMBIENT_PRICE} per clinician per month, or ${AMBIENT_YEAR}
          per clinician per year. The rest of these are the questions practices ask first.
        </p>
      </div>
      <div className="faq-list">
        {faqs.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}

function Privacy() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Privacy</p>
        <h1>Privacy policy</h1>
        <p className="doc-meta">Effective December 1, 2026</p>
        <p className="lead">
          doomhealth builds software for practices and the patients they care for. This policy
          says what we collect, why, and how to reach us.
        </p>
      </div>

      <section className="doc-block">
        <h2>Who we are</h2>
        <p>
          doomhealth is based in Mountain View and San Francisco. Privacy questions go to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>

      <section className="doc-block">
        <h2>What we collect</h2>
        <p>Depending on how you use the product, that can include:</p>
        <ul>
          <li>Account and practice details: name, email, organization, and role</li>
          <li>Visit audio and the draft note, when a practice turns ambient documentation on</li>
          <li>Chart context the practice connects: medications, conditions, labs, and prior notes</li>
          <li>
            Information a patient chooses to record: mood, anxiety, vaccines, diet, exercise,
            calories, and readings from wearables or home devices
          </li>
          <li>Messages you send us, including a pilot request</li>
        </ul>
      </section>

      <section className="doc-block">
        <h2>How we use it</h2>
        <p>
          We use this information to run the product: prepare the note, answer a copilot
          question with citations, write back to the EHR the practice uses, carry a medication
          or supply request to that practice, and respond when you write to us. We do not sell
          personal information.
        </p>
      </section>

      <section className="doc-block">
        <h2>Practices and patients</h2>
        <p>
          The practice decides what clinical information is connected and is responsible for
          its own notices and consents. Before we handle protected health information for a
          covered entity, we enter a business associate agreement with that practice. How
          the service is protected is described on the{" "}
          <a href="/compliance">compliance page</a>. Patients who want a copy of their
          clinical record, or want something corrected, should start with their practice. We
          will help the practice answer.
        </p>
      </section>

      <section className="doc-block">
        <h2>How long we keep it</h2>
        <p>
          We keep information for as long as the practice uses the service, and then for the
          period we need to meet the agreement, resolve a dispute, or follow the law. A
          practice can ask us to delete or return information when the agreement ends, subject
          to those limits.
        </p>
      </section>

      <section className="doc-block">
        <h2>Sharing</h2>
        <p>
          We share information with the practice it belongs to, with vendors who host or
          process it only so we can provide the service, and when the law requires it. Those
          vendors are bound to use it for that purpose.
        </p>
      </section>

      <section className="doc-block">
        <h2>Changes</h2>
        <p>
          If this policy changes, the date at the top will change. Continued use of the
          service after that date is subject to the updated policy.
        </p>
      </section>
    </div>
  )
}

function Terms() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Terms</p>
        <h1>Terms of use</h1>
        <p className="doc-meta">Effective December 1, 2026</p>
        <p className="lead">
          These terms cover use of the doomhealth website and products. The clinician still
          reviews and signs the note.
        </p>
      </div>

      <section className="doc-block">
        <h2>The service</h2>
        <p>
          doomhealth provides software for the front office, documentation, revenue cycle, and
          the patient between visits. Ambient documentation drafts a note from the visit, the
          chart, and the patient record the practice has connected. It cites the source of a
          line that uses that record. It does not diagnose, prescribe, or decide care. A
          clinician verifies and approves each section before signing.
        </p>
      </section>

      <section className="doc-block">
        <h2>Who may use it</h2>
        <p>
          The website is open to read. The product is for practices and the patients those
          practices invite. You are responsible for the accuracy of what you submit, and for
          having the authority and any consent required to record a visit or connect a chart.
        </p>
      </section>

      <section className="doc-block">
        <h2>Price</h2>
        <p>
          Ambient documentation is ${AMBIENT_PRICE} per clinician per month, or ${AMBIENT_YEAR}
          per clinician per year, in US dollars, unless a written order says otherwise. Voice
          agents, revenue cycle, and the patient app are priced with the practice. Taxes, if
          any, are extra. A pilot is described when you request one. Either side can end a
          month-to-month subscription at the end of the current month by writing to{" "}
          {CONTACT_EMAIL}. A yearly subscription ends at the close of the paid year unless it
          is renewed.
        </p>
      </section>

      <section className="doc-block">
        <h2>Acceptable use</h2>
        <p>
          Do not misuse the service: do not attempt to break it, probe it without permission,
          upload information you have no right to share, or use a draft note as if it had
          already been signed. Patient requests for medication or supplies are requests to the
          practice, not orders filled by doomhealth.
        </p>
      </section>

      <section className="doc-block">
        <h2>Your content and ours</h2>
        <p>
          The practice and its patients keep their clinical information. You give doomhealth
          permission to host and process it so we can provide the service. The software, the
          site, and the doomhealth name stay ours.
        </p>
      </section>

      <section className="doc-block">
        <h2>Disclaimers</h2>
        <p>
          The website and the service are provided as available. Clinical judgment stays with
          the clinician. Reimbursement, including remote patient monitoring, depends on the
          payer, the device, and the practice’s billing. We do not promise a particular
          payment. To the extent the law allows, we are not liable for indirect or
          consequential losses, and our total liability in a year is limited to the fees you
          paid us for the service in that year.
        </p>
      </section>

      <section className="doc-block">
        <h2>Law</h2>
        <p>
          These terms are governed by the laws of the State of California, excluding conflict
          rules. Questions go to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          HIPAA and SOC 2 are described on the <a href="/compliance">compliance page</a>.
        </p>
      </section>
    </div>
  )
}

function Compliance() {
  return (
    <div className="wrap doc-wrap">
      <div className="page-hero">
        <p className="kicker">Compliance</p>
        <h1>HIPAA and SOC 2.</h1>
        <p className="lead">
          Protected health information is handled under HIPAA. The security program follows SOC 2.
        </p>
      </div>

      <div className="compliance-grid">
        <article className="price-card">
          <p className="kicker">HIPAA</p>
          <h2>A business associate, under agreement.</h2>
          <p>
            doomhealth handles protected health information only for the practice it serves, and
            only to provide the service. A covered entity receives a business associate agreement
            before that work begins.
          </p>
          <ul>
            <li>Access limited to people who need it for the job</li>
            <li>Encryption in transit and at rest</li>
            <li>Use limited to the minimum the service requires</li>
            <li>Workforce access under confidentiality obligations</li>
            <li>The practice is told if information is compromised</li>
          </ul>
        </article>
        <article className="price-card">
          <p className="kicker">SOC 2</p>
          <h2>Security, availability, confidentiality.</h2>
          <p>
            The security program follows the SOC 2 Trust Services Criteria. Controls cover who can
            get in, how the service stays up, and how customer information stays limited to the
            purpose it was given for.
          </p>
          <ul>
            <li>Access control and unique accounts</li>
            <li>Change management for production</li>
            <li>Logging and review of security events</li>
            <li>Vendor review before a processor sees customer data</li>
            <li>Backups and an incident response path</li>
          </ul>
        </article>
      </div>

      <section className="doc-block">
        <h2>What this covers</h2>
        <p>
          Visit audio, chart context, device readings, and what a patient records in the app are
          in scope when a practice connects them. The privacy policy says what is collected. The
          clinician still reviews and signs the note. doomhealth does not diagnose or prescribe.
        </p>
      </section>

      <section className="doc-block">
        <h2>Ask for the summary</h2>
        <p>
          A practice can request the current control summary, including the business associate
          agreement, from <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>
    </div>
  )
}
