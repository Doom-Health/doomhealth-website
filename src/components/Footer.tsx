import { COMPANY, companyLinks, CONTACT_EMAIL, SITE_URL } from "../content"

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <a className="logo" href="/">
            {COMPANY}
          </a>
          <nav className="footer-links" aria-label="Company">
            {companyLinks.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <p>
            <a href={SITE_URL}>doomhealth.com</a>
            <span> · Mountain View · San Francisco</span>
          </p>
        </div>
        <p className="legal">
          doomhealth supports clinicians and patients. It does not diagnose,
          prescribe, or replace clinical judgment. Medication requests and
          supply orders go to the practice. Patients should talk with their
          clinician before changing treatment. Remote patient monitoring
          depends on payer rules, eligible devices, and the practice’s own
          billing.
        </p>
        <p className="footer-mail">
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <span>© {year} {COMPANY}</span>
        </p>
      </div>
    </footer>
  )
}
