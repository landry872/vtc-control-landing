import { Fragment } from "react";
import { ButtonArrow, CheckItem } from "../components.jsx";
import { links } from "../links.js";

function RevenueMockup({ revRows, t, ui }) {
  return (
    <div
      className="rd-shot rd-ui rd-app rd-feature-revenue"
      role="img"
      aria-label={t.bAalt}
      style={{ boxShadow: "0 30px 60px rgba(0, 0, 0, 0.4)" }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          padding: "16px 18px 12px",
        }}
      >
        <span
          style={{
            fontSize: "18px",
            lineHeight: "24px",
            fontWeight: "600",
            color: "#111827",
          }}
        >
          {ui.revTitle}
        </span>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            height: "30px",
            padding: "0 12px",
            borderRadius: "10px",
            border: "1px solid #E5E7EB",
            background: "#FFFFFF",
            fontSize: "12px",
            color: "#374151",
          }}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              d={
                "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
              }
            ></path>
          </svg>
          {ui.today}
        </span>
      </div>
      <div className="rd-ui-split" style={{ padding: "0 18px" }}>
        <div className="rd-ui-card" style={{ overflow: "hidden" }}>
          <div className="rd-ui-row rd-ui-th">
            <span>{ui.thDriver}</span>
            <span>{ui.thStatus}</span>
            <span>{ui.thPaid}</span>
          </div>
          {revRows.map((r, index) => (
            <Fragment key={index}>
              <div
                className="rd-ui-row rd-row-in"
                style={{ animationDelay: r.d }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    minWidth: "0",
                  }}
                >
                  <span
                    className="rd-ui-av"
                    style={{ background: r.avBg, color: r.avFg }}
                  >
                    {r.i}
                  </span>
                  <span
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      minWidth: "0",
                    }}
                  >
                    <b
                      style={{
                        fontWeight: "600",
                        color: "#111827",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {r.n}
                    </b>
                    <span
                      style={{
                        fontSize: "11px",
                        color: "#6B7280",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {r.v}
                    </span>
                  </span>
                </span>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "3px",
                  }}
                >
                  <span
                    className="rd-ui-pill"
                    style={{ background: r.sBg, color: r.sFg }}
                  >
                    {r.s}
                  </span>
                  <span
                    style={{ fontSize: "10px", color: "#9CA3AF" }}
                  >
                    {r.s2}
                  </span>
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <svg
                    className="rd-ring"
                    width="30"
                    height="30"
                    viewBox="0 0 30 30"
                    aria-hidden="true"
                  >
                    <circle
                      cx="15"
                      cy="15"
                      r="12"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="3"
                    ></circle>
                    <circle
                      cx="15"
                      cy="15"
                      r="12"
                      fill="none"
                      stroke={r.rc}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={r.dash}
                    ></circle>
                  </svg>
                  <span
                    style={{
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <b
                      style={{
                        fontWeight: "600",
                        color: "#111827",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {r.amt}
                      <small
                        style={{
                          fontSize: "9px",
                          fontWeight: "500",
                          color: "#6B7280",
                        }}
                      >
                        {"\u00a0XOF"}
                      </small>
                    </b>
                    <span
                      style={{
                        fontSize: "10px",
                        color: "#9CA3AF",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {r.of}
                    </span>
                  </span>
                </span>
              </div>
            </Fragment>
          ))}
        </div>
        <div
          className="rd-ui-card rd-ui-aside"
          style={{
            alignSelf: "start",
            padding: "14px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <span
            style={{
              fontSize: "13px",
              fontWeight: "600",
              color: "#111827",
            }}
          >
            {ui.synth}
          </span>
          <span
            style={{
              display: "flex",
              gap: "10px",
              fontSize: "10px",
              color: "#6B7280",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <i
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "9px",
                  background: "#16A34A",
                }}
              ></i>
              {ui.paid}
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <i
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "9px",
                  background: "#D1D5DB",
                }}
              ></i>
              {ui.unpaid}
            </span>
          </span>
          <span
            style={{
              position: "relative",
              alignSelf: "center",
              width: "92px",
              height: "92px",
            }}
          >
            <svg
              className="rd-ring"
              width="92"
              height="92"
              viewBox="0 0 92 92"
              aria-hidden="true"
            >
              <circle
                cx="46"
                cy="46"
                r="36"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="10"
              ></circle>
              <circle
                className="rd-ring-arc"
                cx="46"
                cy="46"
                r="36"
                fill="none"
                stroke="#16A34A"
                strokeWidth="10"
                style={{ "--arc": "125" }}
              ></circle>
            </svg>
            <b
              style={{
                position: "absolute",
                inset: "0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "15px",
                fontWeight: "700",
                color: "#1F2937",
              }}
            >
              {"55 %"}
            </b>
          </span>
          <span
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "2px",
              padding: "8px 10px",
              borderRadius: "10px",
              background: "#EEF3FB",
              border: "1px solid #DCE4F2",
            }}
          >
            <span style={{ fontSize: "10px", color: "#475569" }}>
              {ui.expected}
            </span>
            <b
              style={{
                fontSize: "13px",
                fontWeight: "700",
                color: "#15803D",
                whiteSpace: "nowrap",
              }}
            >
              {"38 000 "}
              <span style={{ color: "#1F2937" }}>{"/ 69 000"}</span>
              <small
                style={{
                  fontSize: "9px",
                  fontWeight: "500",
                  color: "#6B7280",
                }}
              >
                {"\u00a0XOF"}
              </small>
            </b>
          </span>
          <span
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "10px",
              color: "#6B7280",
            }}
          >
            {ui.paidCount}
            <b style={{ color: "#111827" }}>{"2 / 5"}</b>
          </span>
        </div>
      </div>
    </div>
  );
}

function FleetMap({ t }) {
  return (
    <div className="rd-feature-map">
      <img src="/assets/6be6bd0aefcde752a34367f3ee2a679b.webp" alt={t.bDalt} loading="lazy" />
      <span className="rd-ping" aria-hidden="true" style={{ top: "30%", left: "60%" }} />
      <span className="rd-ping" aria-hidden="true" style={{ top: "55%", left: "72%", animationDelay: ".8s" }} />
      <span className="rd-ping" aria-hidden="true" style={{ top: "70%", left: "34%", animationDelay: "1.5s" }} />
    </div>
  );
}

function MaintenanceMockup({ kbCols, t }) {
  return (
    <div
      className="rd-shot rd-ui rd-app rd-feature-kanban"
      role="img"
      aria-label={t.bCalt}
      style={{
        padding: "14px",
        boxShadow: "0 20px 40px rgba(10, 26, 56, 0.12)",
      }}
    >
      <div className="rd-ui-kb">
        {kbCols.map((c, index) => (
          <Fragment key={index}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "10px",
                borderRadius: "14px",
                background: "#F3F4F6",
                border: "1px solid #E5E7EB",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "2px 4px",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#111827",
                  }}
                >
                  <i
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "9px",
                      background: c.dot,
                    }}
                  ></i>
                  {c.title}
                </span>
                <span
                  className="rd-ui-pill"
                  style={{ background: c.nBg, color: c.nFg }}
                >
                  {c.n}
                </span>
              </div>
              {c.cards.map((k, index) => (
                <Fragment key={index}>
                  <div
                    className="rd-ui-card rd-row-in"
                    style={{
                      animationDelay: k.d,
                      padding: "10px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "5px",
                      borderColor: k.bd,
                      boxShadow: k.sh,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "8px",
                      }}
                    >
                      <span
                        style={{
                          flex: "none",
                          width: "30px",
                          height: "30px",
                          borderRadius: "9px",
                          background: k.ibg,
                          color: k.ifg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d={k.ic}></path>
                        </svg>
                      </span>
                      <span
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          minWidth: "0",
                        }}
                      >
                        <b
                          style={{
                            fontSize: "12px",
                            fontWeight: "700",
                            color: "#111827",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {k.p}
                        </b>
                        <span
                          style={{
                            fontSize: "10px",
                            color: "#6B7280",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {k.m}
                        </span>
                      </span>
                      <span
                        style={{
                          marginLeft: "auto",
                          fontSize: "10px",
                          color: "#9CA3AF",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {k.id}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: "10px",
                        lineHeight: "14px",
                        color: "#4B5563",
                      }}
                    >
                      {k.l1}
                    </span>
                    <span
                      style={{
                        fontSize: "10px",
                        lineHeight: "14px",
                        color: "#4B5563",
                      }}
                    >
                      {k.l2}
                    </span>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        paddingTop: "6px",
                        borderTop: "1px solid #F3F4F6",
                        fontSize: "10px",
                        color: "#111827",
                      }}
                    >
                      <span
                        className="rd-ui-pill"
                        style={{
                          padding: "1px 6px",
                          fontSize: "10px",
                          background: "#FFFFFF",
                          color: k.tFg,
                          border: `1px solid ${k.tBd}`,
                        }}
                      >
                        {k.tag}
                      </span>
                      <b style={{ fontWeight: "600" }}>{k.cat}</b>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function MarginMockup({ c3bars, t }) {
  return (
    <div className="rd-feature-chart" aria-hidden="true">
      <div
        style={{
          width: "100%",
          padding: "16px",
          borderRadius: "16px",
          background: "#FFFFFF",
          boxShadow: "0 12px 30px rgba(10, 26, 56, 0.1)",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <span
          style={{
            fontSize: "11px",
            fontWeight: "600",
            color: "#64748B",
          }}
        >
          {t.c3head}
        </span>
        {c3bars.map((b, index) => (
          <Fragment key={index}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "5px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "11px",
                }}
              >
                <span style={{ fontWeight: "600", color: "#111827" }}>
                  {b.p}
                </span>
                <span style={{ fontWeight: "600", color: b.tc }}>
                  {b.v}
                </span>
              </div>
              <div
                style={{
                  height: "6px",
                  borderRadius: "999px",
                  background: "#EEF3FB",
                }}
              >
                <div
                  className="rd-hbar"
                  style={{
                    width: b.w,
                    height: "100%",
                    borderRadius: "999px",
                    background: b.c,
                    animationDelay: b.d,
                  }}
                ></div>
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function GoalMockup({ t }) {
  return (
    <div className="rd-feature-chart rd-feature-goal" aria-hidden="true">
      <div
        style={{
          position: "relative",
          flex: "none",
          width: "120px",
          height: "120px",
        }}
      >
        <svg
          className="rd-ring"
          width="120"
          height="120"
          viewBox="0 0 104 104"
        >
          <circle
            cx="52"
            cy="52"
            r="42"
            fill="none"
            stroke="#DCE5F3"
            strokeWidth="10"
          ></circle>
          <circle
            className="rd-ring-arc rd-ring-loop"
            cx="52"
            cy="52"
            r="42"
            fill="none"
            stroke="#2554AE"
            strokeWidth="10"
            strokeLinecap="round"
            style={{ "--arc": "216" }}
          ></circle>
        </svg>
        <span
          style={{
            position: "absolute",
            inset: "0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            fontWeight: "600",
            color: "#0A1A38",
          }}
        >
          {"82 %"}
          <span
            style={{
              fontSize: "11px",
              fontWeight: "500",
              color: "#64748B",
            }}
          >
            {t.c4ring}
          </span>
        </span>
      </div>
    </div>
  );
}

function FeatureIcon({ path }) {
  return (
    <svg className="rd-feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

export function Features({ c3bars, icAssistant, icSync, kbCols, goContact, revRows, t, ui }) {
  const visuals = [
    <RevenueMockup revRows={revRows} t={t} ui={ui} />,
    <FleetMap t={t} />,
    <MaintenanceMockup kbCols={kbCols} t={t} />,
    <GoalMockup t={t} />,
    <MarginMockup c3bars={c3bars} t={t} />,
    null,
    null,
  ];
  const icons = [icSync, icAssistant];
  const spans = [7, 5, 6, 3, 3, 6, 6];

  return (
    <section id="fonctionnalites" tabIndex={-1} className="rd-section rd-features" aria-labelledby="features-title">
      <div className="rd-wrap">
        <div className="rd-features-heading" data-rv="">
          <p className="rd-section-eyebrow">{t.nav2}</p>
          <h2 id="features-title" className="rd-features-title">{t.featuresTitle}</h2>
        </div>
        <div className="rd-feature-grid">
          {t.featureTiles.map(({ title, points, description }, index) => (
            <article
              key={title}
              className="rd-tile rd-feature-tile"
              data-dark={index < 2 ? "" : undefined}
              data-rv=""
              style={{ "--feature-span": spans[index] }}
            >
              <div className="rd-feature-copy">
                {icons[index - 5] && <FeatureIcon path={icons[index - 5]} />}
                <h3>{title}</h3>
                {points && (
                  <ul className="rd-feature-checks">
                    {points.map((point) => (
                      <li key={point}><CheckItem label={point} onDark={index < 2} /></li>
                    ))}
                  </ul>
                )}
                {description && <p>{description}</p>}
              </div>
              {visuals[index] && <div className="rd-feature-mockup">{visuals[index]}</div>}
            </article>
          ))}
        </div>
        <div className="rd-feature-cta" data-rv="">
          <a className="rd-btn rd-btn-y" href={links.contact} onClick={goContact}>
            {t.ctaContact}<ButtonArrow />
          </a>
        </div>
      </div>
    </section>
  );
}
