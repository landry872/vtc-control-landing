import { Fragment } from "react";

export function Testimonials({ t, tcarNext, tcarPrev, testiList }) {
  return (
    <>
      <section
        className="rd-section rd-testi-sec"
        style={{
          paddingTop: "120px",
          paddingBottom: "120px",
          background: "#EEF3FB",
        }}
      >
        <div
          className="rd-wrap rd-tcar-top"
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "24px",
          }}
        >
          <div
            data-rv=""
            style={{ display: "flex", flexDirection: "column", gap: "18px" }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "12px",
                fontWeight: "600",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#2554AE",
              }}
            >
              {t.ebRes}
            </span>
            <h2
              className="rd-h2"
              style={{
                margin: "0",
                fontSize: "48px",
                lineHeight: "56px",
                fontWeight: "400",
                letterSpacing: "-0.035em",
              }}
            >
              {t.resTitle}
            </h2>
          </div>
          <div
            className="rd-tcar-arrows"
            style={{ display: "flex", flex: "none", gap: "10px" }}
          >
            <button
              type="button"
              className="rd-tcar-btn"
              onClick={tcarPrev}
              aria-label={t.prev}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6"></path>
              </svg>
            </button>
            <button
              type="button"
              className="rd-tcar-btn rd-tcar-btn-on"
              onClick={tcarNext}
              aria-label={t.next}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </button>
          </div>
        </div>
        {/* horizontal carousel: photo + quote card, repeated across the full width. Live page: it drifts sideways as you scroll down; arrows, swipe and the wheel move it too. */}
        <div
          className="rd-tcar"
          role="region"
          aria-label={t.testiLabel}
          tabIndex="0"
        >
          {testiList.map((q, index) => (
            <Fragment key={index}>
              <figure className="rd-tcard">
                <div className="rd-tcard-photo">
                  <img src={q.photo} alt={q.alt} />
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "16px",
                    padding: "20px 20px 20px 24px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        display: "block",
                        width: "24px",
                        height: "24px",
                        color: "#2554AE",
                      }}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path
                          d={
                            "M4 18v-5.2C4 8.6 6.2 5.8 10 5l.8 1.9C8.6 7.7 7.6 9 7.4 11H10v7H4Zm10 0v-5.2C14 8.6 16.2 5.8 20 5l.8 1.9c-2.2.8-3.2 2.1-3.4 4.1H20v7h-6Z"
                          }
                        ></path>
                      </svg>
                    </span>
                    <blockquote
                      style={{
                        margin: "0",
                        fontSize: "16px",
                        lineHeight: "24px",
                        fontWeight: "400",
                        color: "#111827",
                      }}
                    >
                      {q.quote}
                    </blockquote>
                  </div>
                  <figcaption
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "2px",
                      paddingTop: "12px",
                      borderTop: "1px solid #E2E8F0",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "14px",
                        lineHeight: "20px",
                        fontWeight: "600",
                        color: "#111827",
                      }}
                    >
                      {q.name}
                    </span>
                    <span
                      style={{
                        fontSize: "14px",
                        lineHeight: "20px",
                        color: "#64748B",
                      }}
                    >
                      {q.role}
                    </span>
                  </figcaption>
                </div>
              </figure>
            </Fragment>
          ))}
        </div>
      </section>
    </>
  );
}
