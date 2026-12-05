import { AMBIENT_URL, chapters, flow } from "../content"

export function Platform() {
  return (
    <section id="platform" className="platform" aria-labelledby="platform-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">The platform</p>
          <h2 id="platform-title">One company. Four rooms of the practice.</h2>
          <p>
            Front office, documentation, back office, and patient care share
            one record. What the patient lives, what the voice agent books,
            and what the clinician signs all meet in the chart.
          </p>
        </header>

        <div className="chapters">
          {chapters.map((chapter, index) => (
            <article
              id={chapter.id}
              key={chapter.id}
              className="chapter"
              data-reveal
              data-d={index % 3}
            >
              <p className="chapter-n">{chapter.n}</p>
              <div>
                <p className="kicker">{chapter.kicker}</p>
                <h3>{chapter.title}</h3>
              </div>
              <div>
                <p>{chapter.body}</p>
                <ul>
                  {chapter.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {chapter.id === "ambient" && (
                  <p className="hero-actions">
                    <a className="btn btn-small" href={AMBIENT_URL}>
                      Open the ambient solution
                    </a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <ol className="flow" aria-label="How a patient moves through doomhealth">
          {flow.map((step, index) => (
            <li key={step} data-reveal data-d={index}>
              <span>0{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
