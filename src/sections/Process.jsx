import { BrandLogo } from "../BrandLogo.jsx";
import { Fragment } from "react";

export function Process({
  helloMets,
  icCar,
  icUsers,
  proc,
  procBell,
  procDrvN,
  procFleetN,
  procGoal,
  procPaid,
  procRing,
  procSide,
  procSteps,
  procWinCls,
  s2bars,
  s2kpis,
  t,
  ui,
  vehCols,
}) {
  return (
    <>
      <div className="rd-proc-track">
        <section
          id="process"
          tabIndex={-1}
          className="rd-section rd-proc-sec"
          style={{
            paddingTop: "120px",
            paddingBottom: "120px",
            background: "#FBFAF9",
          }}
        >
          <div className="rd-wrap rd-proc">
            <div
              style={{ display: "flex", flexDirection: "column", gap: "40px" }}
            >
              <div
                data-rv=""
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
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
                  {t.ebProc}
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
                  {t.procTitle}
                </h2>
              </div>
              <div className="rd-steps" role="group" aria-label={t.ebProc}>
                {procSteps.map((s, index) => (
                  <Fragment key={index}>
                    <button
                      type="button"

                      className="rd-stepper"
                      aria-pressed={s.sel}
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
                          boxShadow: s.dotSh,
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
                          style={{
                            fontSize: "20px",
                            lineHeight: "28px",
                            fontWeight: "500",
                            color: "#111827",
                          }}
                        >
                          {s.title}
                        </span>
                        <span
                          style={{
                            fontSize: "16px",
                            lineHeight: "24px",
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
            </div>
            {/* the VTCControl web app */}
            {/* top bar, as in the new app: vehicle and driver chips, today's revenue ring, notifications */}
            <div
              data-rv=""
              className="rd-pwin rd-app"
              style={{ "--d": ".15s" }}
            >
              <div className="rd-pwin-top">
                <span
                  className="rd-pwin-logo"
                  aria-hidden="true"
                  style={{ background: "#161B3D" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m5 6 7 12 7-12"></path>
                  </svg>
                </span>
                <div className="rd-pwin-chips rd-hide-m" aria-hidden="true">
                  <span className="rd-pwin-chip">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={icCar}></path>
                    </svg>
                    {ui.chipVeh}
                    <em>
                      {procFleetN}
                      {"/12"}
                    </em>
                  </span>
                  <span className="rd-pwin-chip">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={icUsers}></path>
                    </svg>
                    {ui.chipDrv}
                    <em>
                      {procDrvN}
                      {"/12"}
                    </em>
                  </span>
                </div>
                <div className="rd-pwin-goal" aria-hidden="true">
                  <svg
                    className="rd-ring"
                    width="26"
                    height="26"
                    viewBox="0 0 26 26"
                  >
                    <circle
                      cx="13"
                      cy="13"
                      r="10"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="3"
                    ></circle>
                    <circle
                      cx="13"
                      cy="13"
                      r="10"
                      fill="none"
                      stroke="#16A34A"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={procRing}
                      style={{
                        transition:
                          "stroke-dasharray 600ms var(--vtc-ease-out)",
                      }}
                    ></circle>
                  </svg>
                  <span
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "1px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "9px",
                        lineHeight: "11px",
                        fontWeight: "500",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#6B7280",
                      }}
                    >
                      {ui.dayRev}
                      {" · "}
                      {procGoal}
                    </span>
                    <b
                      style={{
                        fontSize: "13px",
                        lineHeight: "16px",
                        fontWeight: "700",
                        color: "#1F4FA9",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {procPaid}{" "}
                      <small
                        style={{
                          fontSize: "9px",
                          fontWeight: "500",
                          color: "#6B7280",
                        }}
                      >
                        {"FCFA / 120 000"}
                      </small>
                    </b>
                  </span>
                </div>
                <span className="rd-pwin-bell rd-hide-m" aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d={
                        "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"
                      }
                    ></path>
                  </svg>
                  <i>{procBell}</i>
                </span>
              </div>
              <div className="rd-pwin-body">
                <div className="rd-pwin-side" aria-hidden="true">
                  {procSide.map((ic, index) => (
                    <Fragment key={index}>
                      <span style={{ background: ic.bg, color: ic.fg }}>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d={ic.d}></path>
                        </svg>
                      </span>
                    </Fragment>
                  ))}
                </div>
                <div className={`rd-pwin-main ${procWinCls}`}>
                  {/* step 1 · the real sign-up page (app.vtccontrol.com/sign-up), cropped: dark brand panel on the left, form on the right */}
                  {proc.s0 && (
                    <>
                      <div className="rd-screen-in rd-su">
                        <div className="rd-su-dark" aria-hidden="true">
                          <i></i>
                          <i></i>
                        </div>
                        <div className="rd-su-panel">
                          <div className="rd-su-form">
                            <BrandLogo
                              style={{
                                display: "block",
                                width: "112px",
                                height: "26px",
                              }}
                            />
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "8px",
                                marginTop: "4px",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: "11px",
                                  lineHeight: "16px",
                                  color: "#4B5563",
                                }}
                              >
                                {t.suStep}
                              </span>
                              <span className="rd-su-track">
                                <i></i>
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "2px",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: "18px",
                                  lineHeight: "26px",
                                  fontWeight: "600",
                                  color: "#111827",
                                }}
                              >
                                {t.suTitle}
                              </span>
                              <span
                                style={{
                                  fontSize: "13px",
                                  lineHeight: "20px",
                                  color: "#4B5563",
                                }}
                              >
                                {t.suSub}
                              </span>
                            </div>
                            <div className="rd-su-field">
                              <span className="rd-su-label">
                                {t.suCiv}
                                <i
                                  style={{
                                    fontStyle: "normal",
                                    color: "#DC2626",
                                  }}
                                >
                                  {" *"}
                                </i>
                              </span>
                              <span className="rd-su-select">
                                {t.suCivV}
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#6B7280"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="m6 9 6 6 6-6"></path>
                                </svg>
                              </span>
                            </div>
                            <div
                              style={{
                                display: "grid",
                                gridTemplateColumns:
                                  "repeat(2, minmax(0, 1fr))",
                                gap: "12px",
                              }}
                            >
                              <div className="rd-su-field">
                                <span className="rd-su-label">
                                  {t.suFirst}
                                  <i
                                    style={{
                                      fontStyle: "normal",
                                      color: "#DC2626",
                                    }}
                                  >
                                    {" *"}
                                  </i>
                                </span>
                                <span className="rd-su-input rd-su-focus">
                                  {"Kadji"}
                                  <span className="rd-caret"></span>
                                </span>
                              </div>
                              <div className="rd-su-field">
                                <span className="rd-su-label">
                                  {t.suLast}
                                  <i
                                    style={{
                                      fontStyle: "normal",
                                      color: "#DC2626",
                                    }}
                                  >
                                    {" *"}
                                  </i>
                                </span>
                                <span
                                  className="rd-su-input"
                                  style={{ color: "#9CA3AF" }}
                                >
                                  {t.suLastPh}
                                </span>
                              </div>
                            </div>
                            <span className="rd-su-btn">{t.suBtn}</span>
                            <span
                              style={{
                                alignSelf: "center",
                                fontSize: "11px",
                                lineHeight: "16px",
                                color: "#6B7280",
                              }}
                            >
                              {t.suHave}{" "}
                              <b
                                style={{
                                  fontWeight: "500",
                                  color: "#2554AE",
                                  textDecoration: "underline",
                                }}
                              >
                                {t.suLogin}
                              </b>
                            </span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {/* step 2 · vehicles */}
                  {proc.s1 && (
                    <>
                      {/* Parc › Véhicules, grid view grouped by status */}
                      <div
                        className="rd-screen-in"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "12px",
                        }}
                      >
                        <span style={{ fontSize: "11px", color: "#6B7280" }}>
                          {ui.crumbParc}
                          {" / "}
                          <b style={{ fontWeight: "600", color: "#111827" }}>
                            {t.s1head}
                          </b>
                        </span>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "10px",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "22px",
                              lineHeight: "28px",
                              fontWeight: "600",
                              color: "#111827",
                            }}
                          >
                            {ui.vehTitle}
                          </span>
                          <span className="rd-pwin-seg">
                            <span className="on">{ui.grid}</span>
                            <span>{ui.list}</span>
                          </span>
                        </div>
                        <div className="rd-ui-kb">
                          {vehCols.map((c, index) => (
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
                                {c.cards.map((r, index) => (
                                  <Fragment key={index}>
                                    <div
                                      className="rd-ui-card rd-row-in"
                                      style={{
                                        animationDelay: r.d,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "10px",
                                        padding: "9px",
                                      }}
                                    >
                                      <span
                                        style={{
                                          flex: "none",
                                          width: "46px",
                                          height: "46px",
                                          borderRadius: "10px",
                                          background: "#EEF2F9",
                                          color: "#4A6FB5",
                                          display: "flex",
                                          alignItems: "center",
                                          justifyContent: "center",
                                        }}
                                      >
                                        <svg
                                          width="20"
                                          height="20"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="1.8"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          aria-hidden="true"
                                        >
                                          <path d={icCar}></path>
                                        </svg>
                                      </span>
                                      <span
                                        style={{
                                          flex: "1 1 auto",
                                          minWidth: "0",
                                          display: "flex",
                                          flexDirection: "column",
                                          gap: "3px",
                                        }}
                                      >
                                        <b
                                          style={{
                                            fontSize: "13px",
                                            fontWeight: "700",
                                            color: "#111827",
                                            whiteSpace: "nowrap",
                                          }}
                                        >
                                          {r.p}
                                        </b>
                                        <span
                                          style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "6px",
                                            fontSize: "11px",
                                            color: "#6B7280",
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                          }}
                                        >
                                          <i
                                            style={{
                                              flex: "none",
                                              width: "16px",
                                              height: "16px",
                                              borderRadius: "999px",
                                              background: "#E5E7EB",
                                              color: "#4B5563",
                                              fontStyle: "normal",
                                              fontSize: "8px",
                                              fontWeight: "700",
                                              display: r.avD,
                                              alignItems: "center",
                                              justifyContent: "center",
                                            }}
                                          >
                                            {r.i}
                                          </i>
                                          {r.n}
                                        </span>
                                        <span
                                          style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            gap: "6px",
                                            fontSize: "11px",
                                          }}
                                        >
                                          <span
                                            style={{
                                              display: "flex",
                                              alignItems: "center",
                                              gap: "5px",
                                              fontWeight: "600",
                                              color: "#111827",
                                              whiteSpace: "nowrap",
                                            }}
                                          >
                                            <i
                                              style={{
                                                width: "6px",
                                                height: "6px",
                                                borderRadius: "9px",
                                                background: r.dot,
                                              }}
                                            ></i>
                                            {r.h}
                                          </span>
                                          <span
                                            style={{
                                              color: "#9CA3AF",
                                              whiteSpace: "nowrap",
                                            }}
                                          >
                                            {r.x}
                                          </span>
                                        </span>
                                      </span>
                                    </div>
                                  </Fragment>
                                ))}
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                  {/* step 3 · dashboard, as in the real app */}
                  {proc.s2 && (
                    <>
                      {/* Vue d'ensemble › Tableau de bord: greeting card, three money cards, last 7 days */}
                      <div
                        className="rd-screen-in"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "12px",
                        }}
                      >
                        <span style={{ fontSize: "11px", color: "#6B7280" }}>
                          {ui.crumbHome}
                          {" / "}
                          <b style={{ fontWeight: "600", color: "#111827" }}>
                            {t.s2head}
                          </b>
                        </span>
                        <div
                          style={{
                            padding: "14px 16px",
                            borderRadius: "14px",
                            background: "#EEF2F9",
                            border: "1px solid #DCE4F2",
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px",
                          }}
                        >
                          <span
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "2px",
                            }}
                          >
                            <b
                              style={{
                                fontSize: "18px",
                                lineHeight: "24px",
                                fontWeight: "600",
                                color: "#334155",
                              }}
                            >
                              {ui.hello}
                              {" Kadji"}
                            </b>
                            <span
                              style={{
                                fontSize: "11px",
                                lineHeight: "15px",
                                color: "#475569",
                              }}
                            >
                              {ui.helloSub}
                            </span>
                          </span>
                          <div className="rd-pwin-hmet">
                            {helloMets.map((m, index) => (
                              <Fragment key={index}>
                                <span
                                  style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "2px",
                                    minWidth: "0",
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: "10px",
                                      color: "#64748B",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    {m.l}
                                  </span>
                                  <b
                                    style={{
                                      fontSize: "14px",
                                      fontWeight: "700",
                                      color: "#334155",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    {m.v}{" "}
                                    <small
                                      style={{
                                        fontSize: "9px",
                                        fontWeight: "500",
                                        color: "#64748B",
                                      }}
                                    >
                                      {"FCFA"}
                                    </small>
                                  </b>
                                </span>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                        <div className="rd-pwin-kpis">
                          {s2kpis.map((k, index) => (
                            <Fragment key={index}>
                              <div
                                className="rd-row-in"
                                style={{
                                  animationDelay: k.d,
                                  padding: "12px",
                                  borderRadius: "14px",
                                  background: "#FFFFFF",
                                  border: "1px solid #E5E7EB",
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: "8px",
                                }}
                              >
                                <span
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                  }}
                                >
                                  <span
                                    style={{
                                      flex: "none",
                                      width: "26px",
                                      height: "26px",
                                      borderRadius: "8px",
                                      background: k.ibg,
                                      color: k.ifg,
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <svg
                                      width="14"
                                      height="14"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      aria-hidden="true"
                                    >
                                      <path d={k.ic}></path>
                                    </svg>
                                  </span>
                                  <span
                                    style={{
                                      fontSize: "12px",
                                      lineHeight: "15px",
                                      fontWeight: "600",
                                      color: "#334155",
                                    }}
                                  >
                                    {k.l}
                                  </span>
                                </span>
                                <span
                                  style={{
                                    fontSize: "18px",
                                    lineHeight: "22px",
                                    fontWeight: "700",
                                    color: "#334155",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  {k.v}{" "}
                                  <small
                                    style={{
                                      fontSize: "9px",
                                      fontWeight: "500",
                                      color: "#6B7280",
                                    }}
                                  >
                                    {"FCFA"}
                                  </small>
                                </span>
                                <span
                                  style={{
                                    fontSize: "10px",
                                    lineHeight: "14px",
                                    color: "#6B7280",
                                  }}
                                >
                                  <em
                                    style={{
                                      fontStyle: "normal",
                                      padding: "1px 6px",
                                      borderRadius: "6px",
                                      background: k.cBg,
                                      color: k.cFg,
                                      fontWeight: "600",
                                    }}
                                  >
                                    {k.sub}
                                  </em>
                                </span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        <div
                          className="rd-pwin-chart"
                          style={{
                            padding: "12px 14px 8px",
                            borderRadius: "14px",
                            background: "#FFFFFF",
                            border: "1px solid #E5E7EB",
                            display: "flex",
                            flexDirection: "column",
                            gap: "8px",
                          }}
                        >
                          <span
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: "8px",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "13px",
                                fontWeight: "600",
                                color: "#334155",
                              }}
                            >
                              {ui.chart}
                            </span>
                            <span
                              style={{
                                fontSize: "11px",
                                fontWeight: "600",
                                color: "#1F4FA9",
                              }}
                            >
                              {ui.seeAll}
                              {" →"}
                            </span>
                          </span>
                          <div
                            className="rd-pwin-bars"
                            style={{ height: "96px" }}
                          >
                            {s2bars.map((b, index) => (
                              <Fragment key={index}>
                                <span
                                  style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "flex-end",
                                    gap: "4px",
                                    flex: "1 1 0",
                                  }}
                                >
                                  <i
                                    style={{
                                      height: b.h,
                                      maxWidth: "30px",
                                      background: b.c,
                                      animationDelay: b.d,
                                    }}
                                  ></i>
                                  <em style={{ fontWeight: b.w, color: b.tc }}>
                                    {b.x}
                                  </em>
                                </span>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
