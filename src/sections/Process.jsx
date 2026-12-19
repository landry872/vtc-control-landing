import { ButtonArrow } from "../components.jsx";
import { links } from "../links.js";
import { Fragment } from "react";

export function Process({ en, procSetup, procGps, procSteps, t }) {
  return (
    <>
      <div className="rd-proc-track">
        <section
          id="process"
          tabIndex={-1}
          className="rd-section rd-proc-sec"
          aria-labelledby="process-title"
        >
          <div className="rd-wrap rd-proc">
            <div className="rd-proc-copy">
              <div className="rd-proc-heading" data-rv="">
                <div>
                  <span className="rd-proc-label">{t.ebProc}</span>
                  <h2 id="process-title" className="rd-h2 rd-proc-title">{t.procTitle}</h2>
                </div>
                <p>{t.procIntro}</p>
              </div>
              <div className="rd-steps" role="group" aria-label={t.ebProc}>
                {procSteps.map((s, index) => (
                  <Fragment key={index}>
                    <button
                      type="button"

                      className="rd-stepper"
                      aria-pressed={s.sel}
                      aria-controls="process-visual"
                      onClick={s.pick}
                    >
                      <span className="rd-stepper-line" aria-hidden="true">
                        <i style={{ transform: `scaleY(${s.lineF})` }}></i>
                      </span>
                      <span
                        className="rd-stepper-dot"
                        style={{
                          background: s.dotBg,
                          color: s.dotFg,
                          borderColor: s.dotBd,
                        }}
                      >
                        {s.done && (
                          <>
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M20 6 9 17l-5-5"></path>
                            </svg>
                          </>
                        )}
                        {s.notDone && <>{s.n}</>}
                      </span>
                      <span
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "4px",
                          paddingTop: "7px",
                          opacity: s.op,
                          transition: "opacity 300ms ease",
                        }}
                      >
                        <span
                          className="rd-step-title"
                          style={{
                            color: "#111827",
                          }}
                        >
                          {s.title}
                        </span>
                        <span
                          className="rd-step-copy"
                          style={{
                            color: "#64748B",
                          }}
                        >
                          {s.text}
                        </span>
                      </span>
                    </button>
                  </Fragment>
                ))}
              </div>
              <a className="rd-btn rd-btn-y rd-proc-cta" href={links.contact}>
                {t.ctaContact}<ButtonArrow />
              </a>
            </div>
            <div id="process-visual" data-rv="" style={{ "--d": ".15s" }}>
              {procGps ? (
                <img className="rd-pwin rd-proc-photo" src="/assets/installation-gps-abidjan.jpg"
                  alt={t.procPhotoAlt} loading="lazy" decoding="async" />
              ) : (
                <img className="rd-pwin rd-proc-capture"
                  src={procSetup ? "/assets/product/vehicles.webp" : "/assets/product/dashboard.webp"}
                  alt={procSetup
                    ? (en ? "Vehicle list in VTC Control (sample data)." : "Liste des véhicules dans VTC Control (données d’exemple).")
                    : (en ? "VTC Control dashboard (sample data)." : "Tableau de bord VTC Control (données d’exemple).")}
                  loading="lazy" decoding="async" />
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
