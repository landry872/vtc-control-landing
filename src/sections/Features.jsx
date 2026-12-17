import { Fragment } from "react";
import { CheckItem, CheckIcon, Icon } from "../components.jsx";
import { BrandLogo } from "../BrandLogo.jsx";

const demo = {
  fr: {
    received: "Versée · 15 000 XOF",
    zone: "Sortie de zone · LT 482 AB",
    flagged: "Panne signalée",
    repair: "En réparation",
    goal: "Objectif de la semaine",
    target: "Objectif : 140 000 XOF / semaine",
    drivers: "18 chauffeurs dans les clous",
    late: "Retard > 24 h → pénalité",
    penalty: "Pénalité appliquée",
    average: "Marge moyenne de la flotte : 64 %",
    growth: "+6 pts ce mois-ci",
    trip: "Course importée depuis Yango",
    payment: "Versement rapproché",
    question: "Quel véhicule m'a rapporté le moins ce mois-ci ?",
    answer: "CE 221 KD : 31 % de marge, 4 jours d'immobilisation.",
    prompts: ["Qui n'a pas versé aujourd'hui ?", "Quels entretiens arrivent cette semaine ?", "Quelle est ma recette du mois ?"],
  },
  en: {
    received: "Paid · 15 000 XOF",
    zone: "Geofence exit · LT 482 AB",
    flagged: "Breakdown reported",
    repair: "Under repair",
    goal: "Weekly target",
    target: "Target: 140 000 XOF / week",
    drivers: "18 drivers on track",
    late: "More than 24 h late → penalty",
    penalty: "Penalty applied",
    average: "Average fleet margin: 64%",
    growth: "+6 pts this month",
    trip: "Trip imported from Yango",
    payment: "Payment reconciled",
    question: "Which vehicle made me the least this month?",
    answer: "CE 221 KD: 31% margin, 4 days off the road.",
    prompts: ["Who hasn't paid today?", "What servicing is due this week?", "How much have I earned this month?"],
  },
};

function RevenueMockup({ revRows, t, ui, copy }) {
  return (
    <div
      className="rd-shot rd-ui rd-app rd-feature-revenue"
      role="img"
      aria-label={t.bAalt}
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
          <div className="rd-revenue-notice rd-demo-in"><CheckIcon />{copy.received}</div>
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
                className="rd-demo-revenue-ring"
                cx="46"
                cy="46"
                r="36"
                fill="none"
                stroke="#16A34A"
                strokeWidth="10"
                pathLength="100"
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
              <span className="rd-revenue-final">55 %</span>
              <span className="rd-revenue-initial" aria-hidden="true">40 %</span>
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

function FleetMap({ t, copy }) {
  return (
    <div className="rd-feature-map">
      <img src="/assets/6be6bd0aefcde752a34367f3ee2a679b.webp" alt={t.bDalt} loading="lazy" />
      <span className="rd-ping" aria-hidden="true" style={{ top: "30%", left: "60%" }} />
      <span className="rd-ping" aria-hidden="true" style={{ top: "55%", left: "72%", animationDelay: ".8s" }} />
      <span className="rd-ping" aria-hidden="true" style={{ top: "70%", left: "34%", animationDelay: "1.5s" }} />
      <div className="rd-map-notice rd-demo-in"><span aria-hidden="true" />{copy.zone}</div>
    </div>
  );
}

function MaintenanceMockup({ kbCols, t, copy }) {
  return (
    <div
      className="rd-shot rd-ui rd-app rd-feature-kanban"
      role="img"
      aria-label={t.bCalt}
      style={{
        padding: "14px",
      }}
    >
      <div className="rd-ui-kb rd-repair-columns">
        <div className="rd-repair-transfer rd-ui-card">
          <Icon size={16} path={kbCols[0].cards[0].ic} />
          <div>
            <b>{kbCols[0].cards[0].p}</b>
            <span className="rd-repair-before" aria-hidden="true">{copy.flagged}</span>
            <span className="rd-repair-after">{copy.repair}</span>
          </div>
        </div>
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
                  <span className="rd-repair-count-current">{c.cards.length + (index === 0 ? -1 : 1)}</span>
                  <span className="rd-repair-count-before" aria-hidden="true">{c.n}</span>
                </span>
              </div>
              {c.cards.slice(index === 0 ? 1 : 0).map((k, index) => (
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

function MarginMockup({ c3bars, t, copy }) {
  return (
    <div className="rd-feature-dashboard rd-margin-dashboard">
      <div className="rd-margin-summary">
        <strong>{copy.average}</strong>
        <span>
          <Icon size={14} path="M5 12h14m-7-7 7 7-7 7" className="rd-margin-growth-arrow" />
          {copy.growth}
        </span>
      </div>
      <strong>{t.c3head}</strong>
      <div className="rd-margin-bars">
        {c3bars.map(({ p, v, w, c, tc, d }) => (
          <div key={p}>
            <div className="rd-margin-label"><b>{p}</b><b style={{ color: tc }}>{v}</b></div>
            <div className="rd-margin-track">
              <div className="rd-demo-bar" style={{ width: w, backgroundColor: c, animationDelay: d }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GoalMockup({ copy }) {
  return (
    <div className="rd-feature-dashboard rd-goal-dashboard">
      <div className="rd-goal-summary">
      <div className="rd-goal-meter">
        <svg viewBox="0 0 104 104" width="92" height="92" aria-hidden="true">
          <circle cx="52" cy="52" r="42" fill="none" stroke="#DCE5F3" strokeWidth="9" />
          <circle cx="52" cy="52" r="42" fill="none" stroke="#2554AE" strokeWidth="9"
            strokeLinecap="round" pathLength="100" className="rd-demo-goal-ring" />
        </svg>
        <b>82 %</b>
      </div>
      <strong>{copy.goal}</strong>
      </div>
      <ul>
        <li>{copy.target}</li>
        <li>{copy.drivers}</li>
        <li>{copy.late} <span className="rd-demo-penalty">{copy.penalty}</span></li>
      </ul>
    </div>
  );
}

function YangoMockup({ copy, icon }) {
  return (
    <div className="rd-yango-demo">
      <img className="rd-yango-photo" src="/assets/feature-yango-abidjan.jpg" alt="" loading="lazy" />
      <div className="rd-yango-brand">
        <img src="/assets/partner-yango.png" alt="Yango" />
        <Icon path={icon} size={19} />
        <BrandLogo style={{ width: 99, height: 24 }} />
      </div>
      <div className="rd-yango-events">
        <div className="rd-demo-in"><CheckIcon />{copy.trip}</div>
        <div className="rd-demo-in"><CheckIcon />{copy.payment}</div>
      </div>
    </div>
  );
}

function AssistantMockup({ copy, icon }) {
  return (
    <div className="rd-ai-demo">
      <p className="rd-ai-question rd-demo-in">{copy.question}</p>
      <div className="rd-ai-exchange">
        <div className="rd-ai-typing" aria-hidden="true"><i /><i /><i /></div>
        <p className="rd-ai-answer rd-demo-in"><Icon path={icon} size={16} />{copy.answer}</p>
      </div>
      <div className="rd-ai-prompts">
        {copy.prompts.map((prompt) => <span key={prompt}>{prompt}</span>)}
      </div>
    </div>
  );
}

export function Features({ c3bars, en, icAssistant, icSync, kbCols, revRows, t, ui }) {
  const copy = demo[en ? "en" : "fr"];
  const visuals = [
    <RevenueMockup revRows={revRows} t={t} ui={ui} copy={copy} />,
    <MarginMockup c3bars={c3bars} t={t} copy={copy} />,
    <MaintenanceMockup kbCols={kbCols} t={t} copy={copy} />,
    <GoalMockup copy={copy} />,
    <FleetMap t={t} copy={copy} />,
    <YangoMockup copy={copy} icon={icSync} />,
    <AssistantMockup copy={copy} icon={icAssistant} />,
  ];
  const spans = [7, 5, 5, 3, 4, 6, 6];

  return (
    <section id="fonctionnalites" tabIndex={-1} className="rd-section rd-features" aria-labelledby="features-title">
      <div className="rd-wrap">
        <div className="rd-features-heading" data-rv="">
          <h2 id="features-title" className="rd-features-title">{t.featuresTitle}</h2>
        </div>
        <div className="rd-feature-grid">
          {t.featureTiles.map(({ title, emphasis, points, description }, index) => (
            <article
              key={title}
              className="rd-tile rd-feature-tile"
              data-dark={index < 2 ? "" : undefined}
              data-rv=""
              style={{ "--feature-span": spans[index] }}
            >
              <div className="rd-feature-copy">
                <h3 className="rd-feature-title">
                  {title}{emphasis && <> <span>{emphasis}</span></>}
                </h3>
                {points && (
                  <ul className="rd-feature-checks">
                    {points.map((point) => (
                      <li key={point}><CheckItem label={point} onDark={index < 2} /></li>
                    ))}
                  </ul>
                )}
                {description && <p>{description}</p>}
              </div>
              <div className="rd-feature-mockup">{visuals[index]}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
