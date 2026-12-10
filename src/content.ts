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
    body: "The practice line, answered. Scheduling, refills, and routing — written into the chart.",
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
    body: "Chart and year in context before the visit. Drafted in your template during it; signed after. Every line linked.",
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
    body: "Charge capture and coding context from the signed note, with claim follow-through.",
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
    body: "Medication requests, supplies, mood, diet, activity, vaccines — the record between visits, shared with the practice.",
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
    body: "Ask about the visit, the patient, a drug, or the guidelines. It classifies the question first, then answers only from matching sources — and declines when none apply.",
  },
  {
    title: "A curated medical corpus",
    body: "Five public collections — FDA labels, NCI PDQ, CDC guidance, PubMed Central. Retrieval matches the documented presentation, not just keywords.",
  },
  {
    title: "Drug labels, pinned to the chat",
    body: "Pin an exact label version to the chat. Follow-ups keep it, and “can I use this for X?” is checked against the labeled indications.",
  },
  {
    title: "Linked evidence on every line",
    body: "Every draft line and copilot claim carries its source, publisher, section, and version. Check it before you sign.",
  },
  {
    title: "Decision support that verifies itself",
    body: "Guidance is drafted from sources, then independently verified. Unverified claims are withheld; the clinician decides.",
  },
  {
    title: "Visit-aware, with boundaries",
    body: "The scribe assistant knows the encounter. The general assistant cannot reach a chart — patient tools live only in visit chats.",
  },
]

export const corpusSources = [
  {
    name: "openFDA drug labels",
    link: "https://dailymed.nlm.nih.gov/dailymed/",
    covers: "Indications, boxed warnings, contraindications, dosing, warnings, and route for approved products — section by section.",
    guidance:
      "Retrieved for named-drug questions; cited with publisher, section, and version. Pinned in chat for follow-ups.",
  },
  {
    name: "NCI PDQ summaries",
    link: "https://www.cancer.gov/publications/pdq",
    covers: "Evidence-based cancer information and treatment summaries from the National Cancer Institute.",
    guidance:
      "Retrieved by condition for published-evidence and treatment questions.",
  },
  {
    name: "CDC MMWR and guidance",
    link: "https://www.cdc.gov/mmwr/",
    covers: "Morbidity and Mortality Weekly Reports and CDC clinical guidance, attributed to CDC at the point of use.",
    guidance:
      "Backs guideline recommendations, with CDC attribution in the answer.",
  },
  {
    name: "CDC infection control",
    link: "https://www.cdc.gov/infection-control/",
    covers: "Infection-control and healthcare guidance for clinical settings.",
    guidance:
      "Used for exposure and prevention questions — filtered out of treatment questions.",
  },
  {
    name: "PubMed Central literature",
    link: "https://pmc.ncbi.nlm.nih.gov/",
    covers: "Peer-reviewed full-text articles, including guidelines-adjacent evidence and clinical studies.",
    guidance:
      "Supports or bounds an option; never sufficient alone to prescribe.",
  },
]

export const ambientTools = [
  {
    name: "Dot phrases",
    where: "Documentation tools",
    body: "Your shortcuts for repeated wording — type one, get the saved text back.",
  },
  {
    name: "Macros",
    where: "Documentation tools → Macros",
    body: "Saved wording assigned to a note section, with smart fields filled from the visit.",
  },
  {
    name: "Unlimited templates",
    where: "Note templates",
    body: "As many templates as you use. Drafted section by section; no per-note fee.",
  },
  {
    name: "Custom formatting",
    where: "Documentation tools → Custom formatting",
    body: "Your style rules, per section or note-wide — previewed before you rely on them.",
  },
  {
    name: "Linked evidence pane",
    where: "Note history → Linked evidence",
    body: "After the visit: open the excerpt, read its context, or jump to the transcript moment.",
  },
  {
    name: "Smart Update / Smart Edit",
    where: "AI actions on a section",
    body: "Describe the revision, read the result, then copy it in — nothing lands unreviewed.",
  },
  {
    name: "Note templates & preferences",
    where: "Documentation tools",
    body: "Template choices and defaults in one place — no blank-page starts.",
  },
  {
    name: "Dictation & voice commands",
    where: "Ambient editor",
    body: "Speak into the editor; Voice commands lists every phrase it recognizes.",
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
