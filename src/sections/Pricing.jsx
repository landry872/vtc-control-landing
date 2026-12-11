import { links } from "../links.js";
import { Fragment } from "react";

export function Pricing({ goContact, goPlanContact, periods, plans, t }) {
  return (
    <>
      <section
        id="tarifs"
        tabIndex={-1}
        className="rd-section"
        style={{
          paddingTop: "120px",
          paddingBottom: "120px",
          background: "#FFFFFF",
        }}
      >
        <div
          className="rd-wrap"
          style={{ display: "flex", flexDirection: "column", gap: "48px" }}
        >
          <div
            data-rv=""
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
                maxWidth: "640px",
              }}
            >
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
                {t.priceTitle}
              </h2>
              <p
                className="rd-lead"
                style={{
                  margin: "0",
                  fontSize: "18px",
                  lineHeight: "28px",
                  color: "#64748B",
                }}
              >
                {t.priceSub}
              </p>
            </div>
            <div className="rd-period" role="group" aria-label={t.periodLabel}>
              {periods.map((p, index) => (
                <Fragment key={index}>
                  <button
                    type="button"

                    aria-pressed={p.sel}
                    onClick={p.pick}
                  >
                    <span>{p.label}</span>
                    {p.hasBadge && (
                      <>
                        <em>{p.badge}</em>
                      </>
                    )}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>
          <div className="rd-plans">
            {plans.map((pl, index) => (
              <Fragment key={index}>
                <div
                  className={`rd-plan-wrap ${pl.wrapCls}`}
                  data-rv=""
                  style={{ "--d": pl.d }}
                >
                  {pl.rec && (
                    <>
                      <span className="rd-plan-band">{t.recommended}</span>
                    </>
                  )}
                  <div className="rd-plan">
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "14px",
                        minHeight: "112px",
                      }}
                    >
                      <h3
                        style={{
                          margin: "0",
                          fontSize: "20px",
                          lineHeight: "28px",
                          fontWeight: "600",
                          color: "#0A1A38",
                        }}
                      >
                        {pl.name}
                      </h3>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "2px",
                        }}
                      >
                        <span
                          style={{
                            minHeight: "20px",
                            fontSize: "14px",
                            lineHeight: "20px",
                            color: "#64748B",
                          }}
                        >
                          {pl.from}
                        </span>
                        <span className="rd-amount">
                          <b>{pl.amt}</b>
                          {pl.cur && <small>{`\u00a0${pl.cur}`}</small>}
                        </span>
                        <span
                          style={{
                            fontSize: "14px",
                            lineHeight: "20px",
                            color: "#64748B",
                          }}
                        >
                          {pl.unit}
                        </span>
                      </div>
                    </div>
                    <div className="rd-tier">
                      <button
                        type="button"
                        className="rd-step"
                        onClick={pl.dec}
                        disabled={pl.atMin}
                        aria-label={t.less}
                        style={{ opacity: pl.decOp }}
                      >
                        {"−"}
                      </button>
                      <span aria-live="polite">{pl.tier}</span>
                      <button
                        type="button"
                        className="rd-step"
                        onClick={pl.inc}
                        disabled={pl.atMax}
                        aria-label={t.more2}
                        style={{ opacity: pl.incOp }}
                      >
                        {"+"}
                      </button>
                    </div>
                    <a
                      href={links.contact}
                      onClick={pl.isContact ? goContact : (event) => goPlanContact(event, pl.name)}
                      className={`rd-btn rd-plan-cta ${pl.ctaCls}`}
                    >
                      {pl.cta}
                      <span className="rd-arrow">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14"></path>
                          <path d="m12 5 7 7-7 7"></path>
                        </svg>
                      </span>
                    </a>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "14px",
                        paddingTop: "6px",
                      }}
                    >
                      {pl.hasBase && (
                        <>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                              fontSize: "16px",
                              lineHeight: "24px",
                              color: "#334155",
                              whiteSpace: "nowrap",
                            }}
                          >
                            <span className="rd-pcheck" aria-hidden="true">
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M20 6 9 17l-5-5"></path>
                              </svg>
                            </span>
                            <span>
                              <b
                                style={{ fontWeight: "600", color: "#0A1A38" }}
                              >
                                {pl.baseAmt}
                              </b>
                              <small
                                style={{
                                  fontSize: "11px",
                                  fontWeight: "600",
                                  color: "#64748B",
                                }}
                              >
                                {"\u00a0XOF"}
                              </small>{" "}
                              {t.perBase}
                            </span>
                          </div>
                        </>
                      )}
                      {pl.shown.map((f, index) => (
                        <Fragment key={index}>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: "12px",
                              fontSize: "16px",
                              lineHeight: "24px",
                              color: "#334155",
                            }}
                          >
                            <span className="rd-pcheck" aria-hidden="true">
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M20 6 9 17l-5-5"></path>
                              </svg>
                            </span>
                            <span>{f}</span>
                          </div>
                        </Fragment>
                      ))}
                      {pl.hasMore && (
                        <>
                          <button
                            type="button"
                            className="rd-more"
                            onClick={pl.toggleMore}
                            aria-expanded={pl.moreExp}
                          >
                            {pl.moreLabel}
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                              style={{ transform: `rotate(${pl.moreRot})` }}
                            >
                              <path d="m6 9 6 6 6-6"></path>
                            </svg>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
          <p className="rd-pricing-gps">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{t.priceGps}</span>
          </p>
        </div>
      </section>
    </>
  );
}
