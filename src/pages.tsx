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
  corpusSources,
  type CompareLevel,
} from "./content"
import type { DocPath } from "./routes"

const titles: Record<DocPath, string> = {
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
    window.scrollTo(0, 0)
  }, [path])

  return (
    <main id="top" className="doc">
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

function AmbientPage() {
  return (
    <div className="wrap doc-wrap">
      <p className="kicker">Ambient solution</p>
      <h1>Ambient, with the evidence attached.</h1>
      <p className="lead">
        Most scribes turn a visit into a note. Ambient also puts the record behind every
        line of that note — and a clinical evidence engine behind the clinician. The draft
        is linked, the copilot is cited, and prescribing questions are answered from
        guidelines, literature, and drug labels, with verification before anything is shown.
      </p>
      <p className="hero-actions">
        <a className="btn" href={AMBIENT_URL}>
          Open the ambient solution
        </a>
        <a className="btn btn-ghost" href="/compare">
          Compare with other scribes
        </a>
      </p>

      <div className="stat-grid" aria-label="Clinical evidence corpus at a glance">
        <div className="stat">
          <strong>78,011</strong>
          <span>curated documents in the evidence corpus</span>
        </div>
        <div className="stat">
          <strong>2.35M</strong>
          <span>searchable passages across five public collections</span>
        </div>
        <div className="stat">
          <strong>70+</strong>
          <span>EHRs Ambient reads from and writes back to</span>
        </div>
        <div className="stat">
          <strong>Every line</strong>
          <span>linked to its chart entry, recording moment, or source passage</span>
        </div>
      </div>

      <section className="doc-block">
        <h2>Before, during, after</h2>
        <p>
          <strong>Before the visit,</strong> Ambient pulls the chart — medications,
          conditions, labs, prior notes — and the year the patient lived: wearables, home
          blood pressure and glucose, mood, diet, activity, and vaccines.
        </p>
        <p>
          <strong>During the visit,</strong> it listens and drafts into the practice’s own
          template, section by section. The scribe assistant can be asked about the
          encounter while it is happening.
        </p>
        <p>
          <strong>Afterward,</strong> the clinician verifies and approves each section and
          signs. Ambient writes the signed note back to the EHR of record, and the same
          encounter feeds coding context and revenue follow-through.
        </p>
      </section>

      <section className="doc-block">
        <h2>A copilot that knows what kind of question it is</h2>
        <p>
          Clinicians rarely ask one kind of question. “Is the note accurate?”, “What was
          the temperature?”, “What is he allergic to?”, “What does this drug do?”, “What
          are the treatment options?”, “What do the guidelines say?”, and “What does the
          label say about the boxed warning?” each need different sources and different
          rules. Ambient classifies the intent first, then answers only from those
          sources — and when none apply, it says so instead of inventing an answer.
        </p>
        <p>
          The assistant inside a visit is visit-aware. The general assistant on the home
          page is deliberately not: it has no encounter context and cannot reach into a
          chart. Patient-data tools exist only inside a visit-anchored chat.
        </p>
      </section>

      <section className="doc-block">
        <h2>The corpus behind the answers</h2>
        <p>
          The clinical evidence engine retrieves from a curated corpus of public medical
          sources, not from the open web and not from the model’s memory alone.
        </p>
      </section>
      <div className="feature-grid">
        {corpusSources.map((source) => (
          <article className="feature-card" key={source.name}>
            <h3>{source.name}</h3>
            <p>{source.covers}</p>
            <p>
              <strong>In guidance:</strong> {source.guidance}
            </p>
          </article>
        ))}
      </div>

      <section className="doc-block">
        <h2>How a source becomes guidance</h2>
        <ol className="steps-list">
          <li>
            <strong>Classify the intent.</strong> Visit record, patient condition,
            medication, treatment, published evidence, or label fact — each intent has
            its own sources and rules, so a label question never borrows chart evidence
            and a treatment question never borrows a drug’s marketing summary.
          </li>
          <li>
            <strong>Retrieve by topic, not just keywords.</strong> The documented
            presentation supplies the subjects — assessed conditions and findings — and
            passages are matched to those topics across the five collections.
          </li>
          <li>
            <strong>Draft only from retrieved passages.</strong> Options must name the
            source-supported choice, the indication it rests on, how the findings match,
            and prerequisites such as symptom timing.
          </li>
          <li>
            <strong>Verify independently.</strong> A separate verification pass checks
            every statement against its cited sources. Unverified claims are withheld,
            and a failed verification degrades to verified label facts or an honest
            “couldn’t verify” — never to a guess.
          </li>
          <li>
            <strong>Cite at the point of use.</strong> Publisher (CDC, NCI, FDA label),
            section, and version travel with the claim into the note and the copilot
            answer, so the clinician can open the source before signing.
          </li>
        </ol>
        <p>
          Retrieval also excludes what should not answer the question: infection-control
          logistics do not answer a treatment question, a different condition that merely
          mentions a symptom is ignored, and raw patient text is never sent to the corpus
          as a search embedding.
        </p>
      </section>

      <section className="doc-block">
        <h2>Drug labels you can pin and question</h2>
        <p>
          Search for a product and pin its label — at an exact version — into the chat.
          Ask what it is indicated for, what the boxed warning says, what it is
          contraindicated with, or how it is administered. Follow-up questions keep the
          pinned version, so “can I prescribe it for headache?” is answered from the
          labeled indications and route, even when the attachment is not re-sent.
          Switching products switches the pinned label; each conversation keeps its own.
        </p>
      </section>

      <section className="doc-block">
        <h2>Linked evidence, not linked vibes</h2>
        <p>
          Every line that uses the chart or the year links to where it came from. Every
          copilot claim cites the passage it rests on, with publisher, section, and
          version. Note-fidelity checks compare the draft against the recording: statements
          the transcript contradicts, and transcript facts the note omits, are reported
          under their own headings — silence is never treated as a contradiction.
        </p>
      </section>

      <section className="doc-block">
        <h2>Decision support that has to pass verification</h2>
        <p>
          For treatment and prescribing questions, Ambient drafts guidance from retrieved
          sources and then verifies it independently before showing anything. Options are
          tied to the documented findings, with their prerequisites stated — for example,
          how long symptoms have been present. Checks the clinician still needs to run are
          listed as checks, not buried. If verification fails, the answer degrades to the
          verified label facts or an honest “couldn’t verify” — never to an unverified
          recommendation.
        </p>
        <p>
          Ambient does not diagnose or prescribe. It puts the evidence in front of the
          clinician, who decides and signs. See <a href="/compliance">compliance</a> for
          how protected health information is handled.
        </p>
      </section>

      <section className="doc-block">
        <h2>What Ambient is, in depth</h2>
      </section>
      <div className="feature-grid">
        {ambientFeatures.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <h3>{feature.title}</h3>
            <p>{feature.body}</p>
          </article>
        ))}
      </div>

      <section className="doc-block" id="tools">
        <h2>Dot phrases, macros, templates — the writing surface</h2>
        <p>
          The note is drafted for the clinician, but it is still the clinician’s document.
          These tools are how a practice makes Ambient write the way it already writes —
          and how much of that writing it stops repeating by hand.
        </p>
      </section>
      <div className="feature-grid">
        {ambientTools.map((tool) => (
          <article className="feature-card" key={tool.name}>
            <p className="tool-where">{tool.where}</p>
            <h3>{tool.name}</h3>
            <p>{tool.body}</p>
          </article>
        ))}
      </div>

      <section className="doc-block">
        <h2>Ambient, priced plainly</h2>
        <p>
          ${AMBIENT_PRICE} per clinician per month, or ${AMBIENT_YEAR} per clinician per
          year. The scribe, the evidence copilot, linked evidence, unlimited templates,
          and writeback are one price — no per-note fee. Details on the{" "}
          <a href="/pricing">pricing page</a>, and the full capability comparison{" "}
          <a href="/compare">in one table</a>.
        </p>
        <p className="hero-actions">
          <a className="btn" href="/#pilot">
            Request a pilot
          </a>
          <a className="btn btn-ghost" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>
    </div>
  )
}

function ComparePage() {
  return (
    <div className="wrap doc-wrap">
      <p className="kicker">Compare scribes</p>
      <h1>Every scribe writes a note. Not every scribe shows its evidence.</h1>
      <p className="lead">
        Abridge, Suki, Heidi, Commure, and doomhealth Ambient all solve the same first
        problem: turning a visit into a signed note. They differ in what surrounds that
        note — how much of the chart and the literature the clinician can see, question,
        and verify. This page compares the capabilities that matter for clinical
        decisions, fairly and in the open.
      </p>

      <section className="doc-block">
        <h2>The vendors, in one line each</h2>
        <ul>
          {compareVendors.map((vendor) => (
            <li key={vendor.name}>
              <strong>{vendor.name}.</strong> {vendor.note}
            </li>
          ))}
          <li>
            <strong>doomhealth Ambient.</strong> The ambient scribe plus a clinical
            evidence engine: copilot, curated corpus, drug labels, and linked evidence.
          </li>
        </ul>
      </section>

      <section className="doc-block">
        <h2>Capabilities, side by side</h2>
        <p>
          <span aria-hidden="true">●</span> Core capability ·{" "}
          <span aria-hidden="true">◐</span> Partial, adjacent, or varies by deployment ·{" "}
          <span aria-hidden="true">○</span> Not emphasized as a product capability in
          public materials.
        </p>
      </section>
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

      <section className="doc-block">
        <h2>Where Ambient is built differently</h2>
        <p>
          <strong>Clinical evidence for the assistant.</strong> Most scribes stop at the
          note. Ambient’s copilot answers from a curated corpus of guidelines, literature,
          and public-health guidance (78,011 documents, ~2.35 million passages), classified
          by intent — visit record, patient condition, medication, treatment, published
          evidence, or label fact — and declines honestly when no source applies.
        </p>
        <p>
          <strong>Drug labels as a first-class source.</strong> Labels are searchable by
          section — indications, boxed warnings, contraindications, dosing, route — and
          pinable to a conversation at an exact version, so follow-ups stay on the label
          the clinician chose.
        </p>
        <p>
          <strong>Linked evidence on the note itself.</strong> Lines that use the chart or
          the patient’s year carry their source into the draft, and fidelity checks report
          what the transcript contradicts or the note omits. The clinician verifies
          against evidence, not against a summary’s confidence.
        </p>
        <p>
          <strong>Decision making with a verification step.</strong> Treatment options are
          drafted from retrieved sources, independently verified, and shown with their
          prerequisites and open checks. Ambient never turns a label fact into a
          prescribing plan, and never shows unverified guidance.
        </p>
      </section>

      <section className="doc-block">
        <h2>How to evaluate any scribe</h2>
        <ul>
          <li>Pick five real visits. Is every line that uses the record linked to its entry, lab, or device reading?</li>
          <li>Ask the copilot where a fact came from. Does it cite a passage you can open, or retell a summary?</li>
          <li>Ask a prescribing question. Are options tied to documented findings and stated prerequisites?</li>
          <li>Pin a drug label and ask follow-ups in a later message. Does the conversation remember which label — and which version?</li>
          <li>Ask about the note itself. Can it show what the transcript contradicts and what the note omits?</li>
          <li>Sign in your EHR, not a demo. Does writeback land in your templates, on your record system?</li>
        </ul>
        <p className="hero-actions">
          <a className="btn" href="/ambient">
            See Ambient in depth
          </a>
          <a className="btn btn-ghost" href={`mailto:${CONTACT_EMAIL}`}>
            Request a pilot
          </a>
        </p>
      </section>
    </div>
  )
}

function Pricing() {
  return (
    <div className="wrap doc-wrap">
      <p className="kicker">Pricing</p>
      <h1>Ambient, ${AMBIENT_PRICE} a month or ${AMBIENT_YEAR} a year.</h1>
      <p className="lead">
        One price for the note a clinician signs. The year of the patient is already in it.
      </p>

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
    a: "Most scribes, including Abridge, Suki, Heidi, and Commure, focus on turning the visit into a note and writing it back. Ambient adds a clinical evidence engine around the note: a copilot that answers from a curated corpus of guidelines, literature, and drug labels; linked evidence on every line; and prescribing guidance that is drafted from sources and verified before it is shown. The side-by-side comparison is on the compare page.",
  },
  {
    q: "What is the clinical evidence corpus?",
    a: "78,011 documents and about 2.35 million passages from five public collections: openFDA drug labels, NCI PDQ cancer summaries, CDC MMWR and guidance, CDC infection-control guidance, and PubMed Central literature. Questions are classified by intent first, then matched to the right sources.",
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
      <p className="kicker">FAQ</p>
      <h1>Questions, answered plainly.</h1>
      <p className="lead">
        Ambient documentation is ${AMBIENT_PRICE} per clinician per month, or ${AMBIENT_YEAR}
        per clinician per year. The rest of these are the questions practices ask first.
      </p>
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
      <p className="kicker">Privacy</p>
      <h1>Privacy policy</h1>
      <p className="doc-meta">Effective December 1, 2026</p>
      <p className="lead">
        doomhealth builds software for practices and the patients they care for. This policy
        says what we collect, why, and how to reach us.
      </p>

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
      <p className="kicker">Terms</p>
      <h1>Terms of use</h1>
      <p className="doc-meta">Effective December 1, 2026</p>
      <p className="lead">
        These terms cover use of the doomhealth website and products. The clinician still
        reviews and signs the note.
      </p>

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
      <p className="kicker">Compliance</p>
      <h1>HIPAA and SOC 2.</h1>
      <p className="lead">
        Protected health information is handled under HIPAA. The security program follows SOC 2.
      </p>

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
