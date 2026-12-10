const WEEKS = 52
const VISIT = 40
const RADIUS = 150

export function YearRing() {
  return (
    <figure className="year-ring-wrap" aria-label="Fifty-two weeks. One of them is the visit.">
      <div className="year-ring-scene">
        <div className="year-ring-spin">
          <div className="year-ring-plane">
            {Array.from({ length: WEEKS }, (_, i) => {
              const visit = i === VISIT
              return (
                <span
                  key={i}
                  className={visit ? "ring-tick ring-tick--visit" : "ring-tick"}
                  style={{
                    transform: `rotate(${(i / WEEKS) * 360}deg) translateY(-${RADIUS}px)`,
                  }}
                />
              )
            })}
            <span className="ring-core" aria-hidden="true" />
          </div>
        </div>
      </div>
      <figcaption>
        <span>The year</span>
        <span className="visit-label">The visit</span>
      </figcaption>
    </figure>
  )
}
