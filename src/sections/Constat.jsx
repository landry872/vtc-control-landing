const mapRoads = [
  "M-8 26 52 23 88 44 147 38 216 53",
  "M30-5 48 21 41 56 11 86",
  "M96-6 88 15 97 49 90 81 112 113",
  "M157-5 144 22 147 38 167 61 181 104",
  "M-5 77 41 56 94 60 138 79 170 66 214 79",
];

const photos = [
  "/assets/constat-owner.jpg",
  "/assets/constat-breakdown.jpg",
  "/assets/constat-parking.jpg",
];

function LateMessage({ t }) {
  return (
    <div className="rd-constat-notice rd-constat-chat">
      <div className="rd-constat-typing" aria-hidden="true">
        <i /><i /><i />
      </div>
      <div className="rd-constat-message">
        <span className="rd-constat-avatar" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <circle cx="12" cy="8" r="3" />
            <path d="M5 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" />
          </svg>
        </span>
        <div>
          {t.constatMessage}
          <time dateTime="21:47">21:47</time>
        </div>
      </div>
      <span className="rd-constat-late">{t.constatLate}</span>
    </div>
  );
}

function ImmobilisedVehicle({ t }) {
  return (
    <div className="rd-constat-notice rd-constat-vehicle">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="m5 11 2-5h10l2 5M5 17v2m14-2v2M4 11h16l1 2v4H3v-4zM6 14h2m8 0h2" />
      </svg>
      <div>
        <strong>Toyota Corolla</strong>
        <span className="rd-constat-status">
          <i className="rd-constat-pulse" aria-hidden="true" />
          <span className="rd-constat-counter">
            {[1, 2, 3, 4, 5, 6].map((day) => (
              <span
                key={day}
                aria-hidden={day < 6 || undefined}
                style={{ "--constat-day-delay": (day - 1) * 220 + "ms" }}
              >
                {t.constatVehicleStatus(day)}
              </span>
            ))}
          </span>
        </span>
      </div>
    </div>
  );
}

function UnknownPosition({ t }) {
  return (
    <div className="rd-constat-notice rd-constat-map">
      <svg viewBox="0 0 212 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M0 0h212v100H0z" fill="#e4e7eb" />
        <path d="M0 42 41 35 31 61 0 72ZM151 0h61v41l-53-13ZM12 100l55-29 20 12-4 17Z" fill="#d9dde2" />
        <g fill="none" stroke="#f8f9fa" strokeWidth="4">
          {mapRoads.map((path) => <path key={path} d={path} />)}
        </g>
        <circle className="rd-constat-signal" cx="106" cy="52" r="16" fill="none" stroke="#475569" strokeWidth="1.7" />
        <path d="M106 61c-2-2-13-11-13-20a13 13 0 1 1 26 0c0 9-11 18-13 20Z" fill="#475569" />
        <path className="rd-constat-question" d="M103 37a3 3 0 1 1 5 3c-2 1-2 2-2 3m0 3v1" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span className="rd-constat-map-copy">
        <strong>{t.constatMapStatus}</strong>
        <span>{t.constatLastSignal}</span>
      </span>
    </div>
  );
}

const notices = [LateMessage, ImmobilisedVehicle, UnknownPosition];

export function Constat({ t }) {
  return (
    <section className="rd-section rd-constat" aria-labelledby="constat-title">
      <div className="rd-wrap">
        <div className="rd-constat-heading" data-rv="">
          <h2 id="constat-title" className="rd-constat-title">{t.constatTitle}</h2>
          <p>{t.constatIntro}</p>
        </div>
        <div className="rd-constat-grid">
          {t.constatCards.map(([title, description], index) => {
            const Notice = notices[index];
            return (
              <article className="rd-constat-card" key={photos[index]} data-rv="" style={{ "--d": index * 60 + "ms" }}>
                <div className="rd-constat-visual">
                  <img src={photos[index]} alt="" loading="lazy" decoding="async" width="960" height="720" />
                  <Notice t={t} />
                </div>
                <div className="rd-constat-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
