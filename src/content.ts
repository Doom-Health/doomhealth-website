export const COMPANY = "doomhealth"
export const SITE_URL = "https://www.doomhealth.com"
export const AMBIENT_URL = "https://www.ambient.doomhealth.com/"
export const CONTACT_EMAIL = "hello@doomhealth.com"

export const AMBIENT_PRICE = 99
export const AMBIENT_YEAR = 999

export const nav = [
  { href: "/#platform", label: "Platform" },
  { href: "/ambient", label: "Ambient" },
  { href: "/compare", label: "Compare" },
  { href: "/#patients", label: "Patients" },
  { href: "/#ehrs", label: "EHRs" },
  { href: "/pricing", label: "Pricing" },
]

export const companyLinks = [
  { href: "/ambient", label: "Ambient solution" },
  { href: "/compare", label: "Compare scribes" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
  { href: "/compliance", label: "Compliance" },
  { href: "/terms", label: "Terms" },
]

export const signals = [
  { label: "Heart rate, sleep, activity", source: "Watch and wearable" },
  { label: "Glucose and home blood pressure", source: "CGM and cuff" },
  { label: "Mood, anxiety, the shape of the week", source: "Patient log" },
  { label: "Diet, exercise, calories", source: "Daily record" },
  { label: "Vaccines and medications taken", source: "Chart and app" },
]

export const chapters = [
  {
    id: "voice",
    n: "01",
    kicker: "Front office",
    title: "Voice agents",
    body: "The practice line gets answered. Patients schedule, reschedule, request a refill, or reach the right visit. What was said is written into the chart, and the front desk keeps its attention on the people in the room.",
    points: [
      "Scheduling and rescheduling",
      "Medication refill requests",
      "Routing and after-hours coverage",
      "Reminders and follow-up calls",
    ],
  },
  {
    id: "ambient",
    n: "02",
    kicker: "Documentation",
    title: "Ambient scribe and copilot",
    body: "Before the encounter, doomhealth pulls the chart — medications, conditions, labs, prior notes — and the year the patient has been living. During the visit it listens. Afterward the draft follows the practice's template, with linked evidence on every line that uses the record. The clinician verifies and approves each section, then signs.",
    points: [
      "Chart context plus wearable and home-device trends",
      "Linked evidence on every line that uses the record",
      "Unlimited custom templates",
      "Clinician verifies and approves each template section",
      "A copilot that answers in plain language, every line cited",
      "Writeback into the EHR",
    ],
  },
  {
    id: "revenue",
    n: "03",
    kicker: "Back office",
    title: "Revenue cycle",
    body: "The signed note is where getting paid begins. doomhealth carries charge capture, coding context, and claim follow-through from that same encounter. Device data and review time are already in the note — the record remote patient monitoring needs.",
    points: [
      "Charge capture from the visit",
      "Coding context tied to the note",
      "Claim follow-through",
      "Device review documented for RPM",
    ],
  },
  {
    id: "care",
    n: "04",
    kicker: "Patient care",
    title: "The app between visits",
    body: "Patients request medications, order medical supplies, and keep a plain record of daily life: mood, anxiety, vaccines, diet, exercise, and calories. That bookkeeping is theirs. It is also what the clinician sees before prescribing.",
    points: [
      "Medication requests and medical supplies",
      "Mood, anxiety, and how the day went",
      "Vaccines, diet, exercise, and calories",
      "One year, shared with the practice",
    ],
  },
]

export const flow = ["Lived", "Booked", "Heard", "Signed", "Paid"]

export const brief = [
  {
    label: "Resting heart rate",
    value: "+12 bpm",
    span: "over 6 weeks",
    why: "since amlodipine",
    points: [62, 64, 63, 66, 68, 70, 71, 74],
  },
  {
    label: "Sleep",
    value: "−40 min",
    span: "a night",
    why: "since sertraline",
    points: [78, 76, 74, 70, 68, 64, 60, 58],
  },
  {
    label: "Fasting glucose",
    value: "Down",
    span: "since last visit",
    why: "CGM, 30 days",
    points: [88, 86, 84, 80, 78, 74, 72, 69],
  },
  {
    label: "Mood",
    value: "Heavier",
    span: "on weekdays",
    why: "patient log",
    points: [40, 55, 48, 62, 44, 70, 58, 46],
  },
]

export const roles = ["Clinician", "Practice", "Patient", "Other"]

export const interests = [
  "The whole platform",
  "Voice agents",
  "Ambient documentation",
  "Revenue cycle",
  "Patient app",
]

export const ambientFeatures = [
  {
    title: "Clinical evidence copilot",
    body: "Ask about this visit, this patient, a drug, or the guidelines. The copilot first classifies what kind of question it is — note accuracy, visit record, patient condition, medication, treatment, published evidence, or a label fact — then answers only from the sources for that kind of question, and says so plainly when none apply.",
  },
  {
    title: "A curated medical corpus",
    body: "Five public collections: openFDA drug labels, NCI PDQ cancer summaries, CDC MMWR and guidance, CDC infection-control guidance, and PubMed Central literature. Retrieval is topic-aware, so a treatment question searches for options for the documented presentation, not just keywords.",
  },
  {
    title: "Drug labels, pinned to the chat",
    body: "Find a product label, pin its exact version into the conversation, and ask about indications, boxed warnings, contraindications, dosing, or route. Follow-ups keep the pinned version, and “can I use this for X?” is answered from the labeled indications — not with unrelated label facts.",
  },
  {
    title: "Linked evidence on every line",
    body: "Every line of the draft and every copilot claim carries its source: the chart entry, the transcript moment, the device reading, or the corpus passage — with publisher, section, and version. The clinician can check before signing instead of trusting a summary.",
  },
  {
    title: "Decision support that verifies itself",
    body: "Prescribing guidance is drafted from retrieved sources, then independently verified before it is shown. Options are tied to documented findings with their prerequisites (such as symptom timing), and unverified claims are withheld. The clinician still verifies, decides, and signs.",
  },
  {
    title: "Visit-aware, with boundaries",
    body: "The scribe assistant knows the encounter: what was said, what the chart holds, and what the note claims. The general assistant on the home page has no visit context and cannot reach into a chart — patient-data tools only exist inside a visit-anchored chat.",
  },
]

export const corpusSources = [
  {
    name: "openFDA drug labels",
    link: "https://dailymed.nlm.nih.gov/dailymed/",
    covers: "Indications, boxed warnings, contraindications, dosing, warnings, and route for approved products — section by section.",
    guidance:
      "The label source for medication questions. Indication and safety sections are retrieved for a named drug and cited with publisher, section, and version; pinned in chat, “can I use this for X?” is checked against the labeled indications.",
  },
  {
    name: "NCI PDQ summaries",
    link: "https://www.cancer.gov/publications/pdq",
    covers: "Evidence-based cancer information and treatment summaries from the National Cancer Institute.",
    guidance:
      "The cancer source for published-evidence and treatment questions. PDQ passages are retrieved by condition topic and cited as clinical guidance when an option or recommendation rests on them.",
  },
  {
    name: "CDC MMWR and guidance",
    link: "https://www.cdc.gov/mmwr/",
    covers: "Morbidity and Mortality Weekly Reports and CDC clinical guidance, attributed to CDC at the point of use.",
    guidance:
      "The public-health source for guideline questions. MMWR and CDC guidance passages back management and prevention recommendations in published-evidence answers, with CDC attribution carried into the answer.",
  },
  {
    name: "CDC infection control",
    link: "https://www.cdc.gov/infection-control/",
    covers: "Infection-control and healthcare guidance for clinical settings.",
    guidance:
      "The infection-prevention source for exposure, isolation, and procedure questions. It is deliberately filtered out of unrelated treatment questions, so logistics passages never masquerade as treatment evidence.",
  },
  {
    name: "PubMed Central literature",
    link: "https://pmc.ncbi.nlm.nih.gov/",
    covers: "Peer-reviewed full-text articles, including guidelines-adjacent evidence and clinical studies.",
    guidance:
      "The literature source. Study passages support or bound an option in treatment answers and are cited like any other passage — a study mention alone never establishes a prescribing option; the draft must link the option to the documented presentation and pass verification.",
  },
]

export const ambientTools = [
  {
    name: "Dot phrases",
    where: "Documentation tools",
    body: "Your own shorthand shortcuts for text you reuse while editing — type the shortcut and the saved wording comes back. Built for the sentences a practice repeats all day, without leaving the note to hunt for them.",
  },
  {
    name: "Macros",
    where: "Documentation tools → Macros",
    body: "Saved blocks of wording assigned to the note section where they belong, with the criteria for when they apply. Fixed text keeps your exact wording; a smart field can fill a placeholder from the visit. Insert a saved macro during review from the intended section.",
  },
  {
    name: "Unlimited templates",
    where: "Note templates",
    body: "As many templates as the practice actually uses — by specialty, visit type, or clinician. Ambient drafts into the chosen template, section by section, and the clinician approves each section before signing. No per-template purchase and no per-note fee.",
  },
  {
    name: "Custom formatting",
    where: "Documentation tools → Custom formatting",
    body: "The template’s default style, in your rules: a formatting rule beside one section, or note-wide rules under Overall Rules — for example, grouping the history by topic and keeping dates beside the events they describe. Preview samples before you rely on a rule.",
  },
  {
    name: "Linked evidence pane",
    where: "Note history → Linked evidence",
    body: "Where every detail came from, after the visit. Open Linked evidence beneath a section, select a numbered excerpt to read the surrounding lines, or jump to the exact moment in the transcript with Open in transcript.",
  },
  {
    name: "Smart Update / Smart Edit",
    where: "AI actions on a section",
    body: "Section-level revision on instruction — “put the reported timeline first and retain each date as documented.” You describe the specific change, read the revised section, and only then copy it into the signed record.",
  },
  {
    name: "Note templates & preferences",
    where: "Documentation tools",
    body: "Template choices and note defaults in one place, so the next visit starts from the practice’s standards instead of a blank page.",
  },
  {
    name: "Dictation & voice commands",
    where: "Ambient editor",
    body: "Speak into any editor field, and use Voice commands — the screen lists the exact phrases the editor recognizes and what each one does — for hands-free control while reviewing.",
  },
]

export type CompareLevel = "core" | "adjacent" | "none"

export const compareVendors = [
  {
    name: "Abridge",
    note: "Enterprise ambient documentation with deep health-system and EHR integration.",
  },
  {
    name: "Suki",
    note: "Voice-first assistant for documentation and administrative actions.",
  },
  {
    name: "Heidi",
    note: "Fast, simple AI scribe deployment used in many countries and specialties.",
  },
  {
    name: "Commure",
    note: "Ambient documentation paired with administrative and revenue-cycle automation.",
  },
  {
    name: "OpenEvidence",
    note: "AI evidence search for clinicians — cited answers from medical literature and guidelines, not a scribe.",
  },
]

export const compareRows: {
  capability: string
  ambient: CompareLevel
  abridge: CompareLevel
  suki: CompareLevel
  heidi: CompareLevel
  commure: CompareLevel
  openevidence: CompareLevel
}[] = [
  {
    capability: "Ambient capture, drafted in the practice’s own template",
    ambient: "core",
    abridge: "core",
    suki: "core",
    heidi: "core",
    commure: "core",
    openevidence: "none",
  },
  {
    capability: "Writeback into the EHR of record",
    ambient: "core",
    abridge: "core",
    suki: "core",
    heidi: "core",
    commure: "core",
    openevidence: "none",
  },
  {
    capability: "Linked evidence beside every line that uses the record",
    ambient: "core",
    abridge: "adjacent",
    suki: "adjacent",
    heidi: "adjacent",
    commure: "adjacent",
    openevidence: "none",
  },
  {
    capability: "Copilot that answers questions about this visit and chart, with citations",
    ambient: "core",
    abridge: "adjacent",
    suki: "adjacent",
    heidi: "adjacent",
    commure: "adjacent",
    openevidence: "core",
  },
  {
    capability: "Curated medical corpus: guidelines, literature, and public-health guidance",
    ambient: "core",
    abridge: "none",
    suki: "none",
    heidi: "none",
    commure: "none",
    openevidence: "core",
  },
  {
    capability: "Drug-label library with pinned-version questions in chat",
    ambient: "core",
    abridge: "none",
    suki: "none",
    heidi: "none",
    commure: "none",
    openevidence: "adjacent",
  },
  {
    capability: "Prescribing decision support: sourced options, prerequisites, verification checks",
    ambient: "core",
    abridge: "none",
    suki: "none",
    heidi: "adjacent",
    commure: "adjacent",
    openevidence: "adjacent",
  },
  {
    capability: "Patient-context answers (medications, allergies, history) gated to the visit",
    ambient: "core",
    abridge: "adjacent",
    suki: "adjacent",
    heidi: "adjacent",
    commure: "adjacent",
    openevidence: "none",
  },
  {
    capability: "Coding and revenue follow-through from the signed note",
    ambient: "core",
    abridge: "adjacent",
    suki: "adjacent",
    heidi: "adjacent",
    commure: "core",
    openevidence: "none",
  },
  {
    capability: "Voice and front-office automation on the same record",
    ambient: "core",
    abridge: "adjacent",
    suki: "core",
    heidi: "none",
    commure: "core",
    openevidence: "none",
  },
  {
    capability: "Patient app between visits that feeds the record",
    ambient: "core",
    abridge: "none",
    suki: "none",
    heidi: "none",
    commure: "none",
    openevidence: "none",
  },
]
