import { useEffect } from "react"
import {
  AMBIENT_PRICE,
  AMBIENT_URL,
  AMBIENT_YEAR,
  COMPANY,
  CONTACT_EMAIL,
} from "./content"
import type { DocPath } from "./routes"

const titles: Record<DocPath, string> = {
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
      {path === "/pricing" && <Pricing />}
      {path === "/faq" && <Faq />}
      {path === "/privacy" && <Privacy />}
      {path === "/terms" && <Terms />}
      {path === "/compliance" && <Compliance />}
    </main>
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
