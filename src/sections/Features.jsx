import { Fragment } from "react";
import { CheckItem } from "../components.jsx";

export function Features({ kbCols, revRows, t, todoRows, ui }) {
  return (
    <>
      <section
        id="fonctionnalites"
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
                maxWidth: "760px",
              }}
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
                {t.ebFonc}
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
                {t.foncTitle}
              </h2>
            </div>
          </div>
          <div className="rd-bento">
            <article
              className="rd-tile rd-b7"
              data-rv=""
              style={{
                display: "flex",
                flexDirection: "column",
                borderRadius: "28px",
                background: "#0E234A",
                color: "#FFFFFF",
              }}
            >
              <div
                className="rd-tile-pad"
                style={{
                  position: "relative",
                  zIndex: "1",
                  padding: "40px 40px 0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                  maxWidth: "520px",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "600",
                    letterSpacing: "0.12em",
                    color: "#FACC15",
                  }}
                >
                  {t.bAk}
                </span>
                <h3
                  style={{
                    margin: "0",
                    fontSize: "32px",
                    lineHeight: "40px",
                    fontWeight: "400",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {t.bAt}
                </h3>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <CheckItem onDark label={t.bA1} />
                  <CheckItem onDark label={t.bA2} />
                  <CheckItem onDark label={t.bA3} />
                </div>
              </div>
              {/* new app · Opérations financières › Revenus */}
              <div
                style={{
                  flex: "1 1 auto",
                  minHeight: "300px",
                  position: "relative",
                  marginTop: "32px",
                }}
              >
                <div
                  className="rd-shot rd-ui rd-app"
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
                                  {r.amt}{" "}
                                  <small
                                    style={{
                                      fontSize: "9px",
                                      fontWeight: "500",
                                      color: "#6B7280",
                                    }}
                                  >
                                    {"FCFA"}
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
                            {"FCFA"}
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
              </div>
            </article>
            <article
              className="rd-tile rd-b5"
              data-rv=""
              style={{
                "--d": ".15s",
                display: "flex",
                flexDirection: "column",
                borderRadius: "28px",
                background: "#EEF3FB",
              }}
            >
              <div
                className="rd-tile-pad"
                style={{
                  position: "relative",
                  zIndex: "1",
                  padding: "40px 40px 0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "600",
                    letterSpacing: "0.12em",
                    color: "#2554AE",
                  }}
                >
                  {t.bBk}
                </span>
                <h3
                  style={{
                    margin: "0",
                    fontSize: "32px",
                    lineHeight: "40px",
                    fontWeight: "400",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {t.bBt}
                </h3>
                <p
                  style={{
                    margin: "0",
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "#374151",
                  }}
                >
                  {t.bBd}
                </p>
              </div>
              {/* new app · Tableau de bord › À traiter */}
              <div
                style={{
                  flex: "1 1 auto",
                  minHeight: "300px",
                  position: "relative",
                  marginTop: "32px",
                }}
              >
                <div
                  className="rd-shot rd-ui rd-app"
                  role="img"
                  aria-label={t.bBalt}
                  style={{
                    padding: "18px 18px 0",
                    background: "#FFFFFF",
                    boxShadow: "0 20px 40px rgba(10, 26, 56, 0.10)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingBottom: "8px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "16px",
                        lineHeight: "24px",
                        fontWeight: "600",
                        color: "#334155",
                      }}
                    >
                      {ui.todo}
                    </span>
                    <span
                      className="rd-ui-pill"
                      style={{ background: "#FEE2E2", color: "#B91C1C" }}
                    >
                      {ui.todoN}
                    </span>
                  </div>
                  {todoRows.map((r, index) => (
                    <Fragment key={index}>
                      <div
                        className="rd-row-in"
                        style={{
                          animationDelay: r.d,
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "10px 0",
                          borderTop: "1px solid #F3F4F6",
                        }}
                      >
                        <span
                          style={{
                            flex: "none",
                            width: "34px",
                            height: "34px",
                            borderRadius: "999px",
                            background: r.bg,
                            color: r.fg,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d={r.ic}></path>
                          </svg>
                        </span>
                        <span
                          style={{
                            flex: "1 1 auto",
                            minWidth: "0",
                            fontSize: "13px",
                            lineHeight: "18px",
                            fontWeight: "500",
                            color: "#374151",
                          }}
                        >
                          {r.l}
                        </span>
                        <span
                          className="rd-ui-pill"
                          style={{
                            minWidth: "24px",
                            justifyContent: "center",
                            background: "#F3F4F6",
                            color: "#374151",
                          }}
                        >
                          {r.n}
                        </span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#9CA3AF"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="m9 18 6-6-6-6"></path>
                        </svg>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </div>
            </article>
            <article
              className="rd-tile rd-b5"
              data-rv=""
              style={{
                display: "flex",
                flexDirection: "column",
                borderRadius: "28px",
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
              }}
            >
              <div
                className="rd-tile-pad"
                style={{
                  position: "relative",
                  zIndex: "1",
                  padding: "40px 40px 0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "600",
                    letterSpacing: "0.12em",
                    color: "#2554AE",
                  }}
                >
                  {t.bCk}
                </span>
                <h3
                  style={{
                    margin: "0",
                    fontSize: "32px",
                    lineHeight: "40px",
                    fontWeight: "400",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {t.bCt}
                </h3>
                <p
                  style={{
                    margin: "0",
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "#374151",
                  }}
                >
                  {t.bCd}
                </p>
              </div>
              {/* new app · État du parc › Pannes et maintenance (kanban) */}
              <div
                style={{
                  flex: "1 1 auto",
                  minHeight: "300px",
                  position: "relative",
                  marginTop: "32px",
                }}
              >
                <div
                  className="rd-shot rd-ui rd-app"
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
              </div>
            </article>
            <article
              className="rd-tile rd-b7 rd-tile-min"
              data-rv=""
              style={{
                "--d": ".15s",
                minHeight: "460px",
                borderRadius: "28px",
                background: "#0A1A38",
                color: "#FFFFFF",
              }}
            >
              <img
                src="./assets/6be6bd0aefcde752a34367f3ee2a679b.webp"
                alt={t.bDalt}
                style={{
                  position: "absolute",
                  inset: "0",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: "0.55",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: "0",
                  background:
                    "linear-gradient(90deg, #0A1A38 0%, #0A1A38 46%, rgba(10, 26, 56, 0.6) 62%, rgba(10, 26, 56, 0) 85%)",
                }}
              ></div>
              <span
                className="rd-ping"
                style={{ top: "30%", left: "76%" }}
              ></span>
              <span
                className="rd-ping"
                style={{ top: "55%", left: "88%", animationDelay: ".8s" }}
              ></span>
              <span
                className="rd-ping"
                style={{ top: "76%", left: "72%", animationDelay: "1.5s" }}
              ></span>
              <div
                className="rd-tile-pad"
                style={{
                  position: "relative",
                  zIndex: "1",
                  padding: "40px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  maxWidth: "400px",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "600",
                    letterSpacing: "0.12em",
                    color: "#FACC15",
                  }}
                >
                  {t.bDk}
                </span>
                <h3
                  style={{
                    margin: "0",
                    fontSize: "32px",
                    lineHeight: "40px",
                    fontWeight: "400",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {t.bDt}
                </h3>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <CheckItem onDark label={t.bD1} />
                  <CheckItem onDark label={t.bD2} />
                  <CheckItem onDark label={t.bD3} />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
