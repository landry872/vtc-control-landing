import { Fragment } from "react";
import { links } from "../links.js";

export function Devices({
  devSide,
  devTabs,
  helloMets,
  icCar,
  icUsers,
  s2bars,
  s2kpis,
  t,
  todoRows,
  ui,
}) {
  return (
    <>
      <section
        className="rd-section"
        style={{
          position: "relative",
          overflow: "hidden",
          paddingTop: "120px",
          paddingBottom: "120px",
          background: "linear-gradient(180deg, #1F4896 0%, #0A1A38 100%)",
          color: "#FFFFFF",
        }}
      >
        <div className="rd-wrap rd-devices">
          <div
            data-rv=""
            style={{ display: "flex", flexDirection: "column", gap: "22px" }}
          >
            <h2
              className="rd-h2 rd-devices-title"
              style={{
                margin: "0",
                fontSize: "48px",
                lineHeight: "56px",
                fontWeight: "400",
                letterSpacing: "-0.035em",
              }}
            >
              {t.appTitleLead}
              <br />
              {t.appTitleEnd}
            </h2>
            <p
              className="rd-lead"
              style={{
                margin: "0",
                fontSize: "18px",
                lineHeight: "28px",
                color: "#BACDEE",
              }}
            >
              {t.appSub}
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                paddingTop: "12px",
              }}
            >
              <a href={links.appStore}>
                <img
                  src="/assets/66fc188daed6c684257451fdf3bf6918.svg"
                  alt="App Store"
                  loading="lazy"
                  style={{ width: "auto", height: "46px" }}
                />
              </a>
              <a href={links.googlePlay}>
                <img
                  src="/assets/7905d3429b0d9d694bb87b14383d2ee5.png"
                  alt="Google Play"
                  loading="lazy"
                  style={{ width: "auto", height: "46px" }}
                />
              </a>
            </div>
          </div>
          <div data-rv="" style={{ "--d": ".15s", position: "relative" }}>
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "10% 5%",
                borderRadius: "999px",
                background:
                  "radial-gradient(closest-side, rgba(250, 204, 21, 0.22), rgba(250, 204, 21, 0))",
              }}
            ></div>
            {/* laptop + phone, drawn from the current VTC Control app (web dashboard, mobile home) */}
            <div
              className="rd-dev rd-float-y rd-app"
              role="img"
              aria-label={t.appAlt}
            >
              <div className="rd-lap">
                <div className="rd-lap-lid">
                  <div className="rd-lap-screen">
                    <div className="rd-fit" data-fw="1280">
                      <div className="rd-dw">
                        <div className="rd-dw-top">
                          <span className="rd-dw-logo">
                            <svg
                              width="22"
                              height="22"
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
                          <span className="rd-dw-chip">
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
                              <path d={icCar}></path>
                            </svg>
                            {ui.chipVeh}
                            <em>{"12/12"}</em>
                          </span>
                          <span className="rd-dw-chip">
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
                              <path d={icUsers}></path>
                            </svg>
                            {ui.chipDrv}
                            <em>{"10/12"}</em>
                          </span>
                          <span className="rd-dw-goal">
                            <svg
                              className="rd-ring"
                              width="32"
                              height="32"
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
                                strokeDasharray="46 99"
                              ></circle>
                            </svg>
                            <span
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "2px",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: "11px",
                                  lineHeight: "13px",
                                  fontWeight: "500",
                                  letterSpacing: "0.08em",
                                  textTransform: "uppercase",
                                  color: "#6B7280",
                                }}
                              >
                                {ui.dayRev}
                                {" · 73 %"}
                              </span>
                              <b
                                style={{
                                  fontSize: "16px",
                                  lineHeight: "20px",
                                  fontWeight: "700",
                                  color: "#1F4FA9",
                                }}
                              >
                                {"87 500"}
                                <small
                                  style={{
                                    fontSize: "11px",
                                    fontWeight: "500",
                                    color: "#6B7280",
                                  }}
                                >
                                  {"\u00a0XOF / 120 000"}
                                </small>
                              </b>
                            </span>
                          </span>
                          <span className="rd-dw-bell">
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
                              <path
                                d={
                                  "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"
                                }
                              ></path>
                            </svg>
                            <i>{"15"}</i>
                          </span>
                          <span className="rd-dw-user">
                            <span>{"KA"}</span>
                            <span
                              style={{
                                display: "flex",
                                flexDirection: "column",
                              }}
                            >
                              <b>{"Kadji A."}</b>
                              <small>{ui.owner}</small>
                            </span>
                          </span>
                        </div>
                        <div className="rd-dw-body">
                          <div className="rd-dw-side">
                            {devSide.map((ic, index) => (
                              <Fragment key={index}>
                                <span
                                  style={{ background: ic.bg, color: ic.fg }}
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
                                  >
                                    <path d={ic.d}></path>
                                  </svg>
                                </span>
                              </Fragment>
                            ))}
                          </div>
                          <div className="rd-dw-main">
                            <span
                              style={{ fontSize: "13px", color: "#6B7280" }}
                            >
                              {ui.crumbHome}
                              {" / "}
                              <b
                                style={{ fontWeight: "600", color: "#111827" }}
                              >
                                {t.s2head}
                              </b>
                            </span>
                            <div className="rd-dw-hello">
                              <span
                                style={{
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: "4px",
                                }}
                              >
                                <b
                                  style={{
                                    fontSize: "24px",
                                    lineHeight: "32px",
                                    fontWeight: "600",
                                    color: "#334155",
                                  }}
                                >
                                  {ui.hello}
                                  {" Kadji"}
                                </b>
                                <span
                                  style={{
                                    fontSize: "14px",
                                    lineHeight: "20px",
                                    color: "#475569",
                                  }}
                                >
                                  {ui.helloSub}
                                </span>
                              </span>
                              <div className="rd-dw-hmet">
                                {helloMets.map((m, index) => (
                                  <Fragment key={index}>
                                    <span
                                      style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "4px",
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontSize: "13px",
                                          color: "#64748B",
                                        }}
                                      >
                                        {m.l}
                                      </span>
                                      <b
                                        style={{
                                          fontSize: "20px",
                                          fontWeight: "700",
                                          color: "#334155",
                                          whiteSpace: "nowrap",
                                        }}
                                      >
                                        {m.v}
                                        <small
                                          style={{
                                            fontSize: "12px",
                                            fontWeight: "500",
                                            color: "#64748B",
                                          }}
                                        >
                                          {"\u00a0XOF"}
                                        </small>
                                      </b>
                                    </span>
                                  </Fragment>
                                ))}
                              </div>
                            </div>
                            <div className="rd-dw-kpis">
                              {s2kpis.map((k, index) => (
                                <Fragment key={index}>
                                  <div
                                    className="rd-dw-card"
                                    style={{
                                      padding: "16px",
                                      display: "flex",
                                      flexDirection: "column",
                                      gap: "10px",
                                    }}
                                  >
                                    <span
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "10px",
                                      }}
                                    >
                                      <span
                                        style={{
                                          flex: "none",
                                          width: "32px",
                                          height: "32px",
                                          borderRadius: "10px",
                                          background: k.ibg,
                                          color: k.ifg,
                                          display: "flex",
                                          alignItems: "center",
                                          justifyContent: "center",
                                        }}
                                      >
                                        <svg
                                          width="17"
                                          height="17"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="2"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        >
                                          <path d={k.ic}></path>
                                        </svg>
                                      </span>
                                      <span
                                        style={{
                                          fontSize: "15px",
                                          fontWeight: "600",
                                          color: "#334155",
                                        }}
                                      >
                                        {k.l}
                                      </span>
                                    </span>
                                    <span
                                      style={{
                                        fontSize: "26px",
                                        lineHeight: "32px",
                                        fontWeight: "700",
                                        color: "#334155",
                                        whiteSpace: "nowrap",
                                      }}
                                    >
                                      {k.v}
                                      <small
                                        style={{
                                          fontSize: "12px",
                                          fontWeight: "500",
                                          color: "#6B7280",
                                        }}
                                      >
                                        {"\u00a0XOF"}
                                      </small>
                                    </span>
                                    <span
                                      style={{
                                        fontSize: "12px",
                                        color: "#6B7280",
                                      }}
                                    >
                                      <em
                                        style={{
                                          fontStyle: "normal",
                                          padding: "2px 8px",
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
                            <div className="rd-dw-row">
                              <div
                                className="rd-dw-card"
                                style={{
                                  padding: "16px 18px 12px",
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: "12px",
                                }}
                              >
                                <span
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: "16px",
                                      fontWeight: "600",
                                      color: "#334155",
                                    }}
                                  >
                                    {ui.chart}
                                  </span>
                                  <span
                                    style={{
                                      fontSize: "13px",
                                      fontWeight: "600",
                                      color: "#1F4FA9",
                                    }}
                                  >
                                    {ui.seeAll}
                                    {" →"}
                                  </span>
                                </span>
                                <div className="rd-dw-bars">
                                  {s2bars.map((b, index) => (
                                    <Fragment key={index}>
                                      <span>
                                        <i
                                          style={{
                                            height: b.h,
                                            background: b.c,
                                          }}
                                        ></i>
                                        <em
                                          style={{
                                            fontWeight: b.w,
                                            color: b.tc,
                                          }}
                                        >
                                          {b.x}
                                        </em>
                                      </span>
                                    </Fragment>
                                  ))}
                                </div>
                              </div>
                              <div
                                className="rd-dw-card"
                                style={{
                                  padding: "16px 18px 6px",
                                  display: "flex",
                                  flexDirection: "column",
                                }}
                              >
                                <span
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
                                      fontWeight: "600",
                                      color: "#334155",
                                    }}
                                  >
                                    {ui.todo}
                                  </span>
                                  <span
                                    className="rd-ui-pill"
                                    style={{
                                      background: "#FEE2E2",
                                      color: "#B91C1C",
                                    }}
                                  >
                                    {ui.todoN}
                                  </span>
                                </span>
                                {todoRows.map((r, index) => (
                                  <Fragment key={index}>
                                    <div
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "12px",
                                        padding: "9px 0",
                                        borderTop: "1px solid #F3F4F6",
                                      }}
                                    >
                                      <span
                                        style={{
                                          flex: "none",
                                          width: "32px",
                                          height: "32px",
                                          borderRadius: "999px",
                                          background: r.bg,
                                          color: r.fg,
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
                                        >
                                          <path d={r.ic}></path>
                                        </svg>
                                      </span>
                                      <span
                                        style={{
                                          flex: "1 1 auto",
                                          minWidth: "0",
                                          fontSize: "13px",
                                          fontWeight: "500",
                                          color: "#374151",
                                          whiteSpace: "nowrap",
                                          overflow: "hidden",
                                          textOverflow: "ellipsis",
                                        }}
                                      >
                                        {r.l}
                                      </span>
                                      <span
                                        className="rd-ui-pill"
                                        style={{
                                          background: "#F3F4F6",
                                          color: "#374151",
                                        }}
                                      >
                                        {r.n}
                                      </span>
                                    </div>
                                  </Fragment>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="rd-lap-cam"></span>
                </div>
                <div className="rd-lap-base">
                  <i></i>
                </div>
              </div>
              <div className="rd-phone" aria-hidden="true">
                <i className="rd-pb rd-pb-action"></i>
                <i className="rd-pb rd-pb-volup"></i>
                <i className="rd-pb rd-pb-voldn"></i>
                <i className="rd-pb rd-pb-power"></i>
                <i className="rd-pb rd-pb-cam"></i>
                <div className="rd-phone-bezel">
                  <div className="rd-phone-screen">
                    <span className="rd-phone-island"></span>
                    <div className="rd-fit" data-fw="440">
                      <div className="rd-dm">
                        <div className="rd-dm-status">
                          <b>{"9:41"}</b>
                          <span
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "7px",
                            }}
                          >
                            <svg
                              width="19"
                              height="12"
                              viewBox="0 0 19 12"
                              fill="#111827"
                            >
                              <rect
                                x="0"
                                y="8"
                                width="3.2"
                                height="4"
                                rx="1"
                              ></rect>
                              <rect
                                x="5"
                                y="5.5"
                                width="3.2"
                                height="6.5"
                                rx="1"
                              ></rect>
                              <rect
                                x="10"
                                y="3"
                                width="3.2"
                                height="9"
                                rx="1"
                              ></rect>
                              <rect
                                x="15"
                                y="0"
                                width="3.2"
                                height="12"
                                rx="1"
                              ></rect>
                            </svg>
                            <svg
                              width="17"
                              height="12"
                              viewBox="0 0 17 12"
                              fill="#111827"
                            >
                              <path
                                d={
                                  "M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2A10.6 10.6 0 0 0 8.5.6 10.6 10.6 0 0 0 1 3.6l1.2 1.2a8.9 8.9 0 0 1 6.3-2.5Zm0 3.4c1.5 0 2.8.6 3.9 1.5l1.2-1.2a7.2 7.2 0 0 0-10.2 0l1.2 1.2a5.6 5.6 0 0 1 3.9-1.5Zm0 3.4c.6 0 1.1.2 1.5.6L8.5 11.2 7 9.7c.4-.4.9-.6 1.5-.6Z"
                                }
                              ></path>
                            </svg>
                            <svg
                              width="27"
                              height="13"
                              viewBox="0 0 27 13"
                              fill="none"
                            >
                              <rect
                                x="0.5"
                                y="0.5"
                                width="23"
                                height="12"
                                rx="3.8"
                                stroke="#111827"
                                strokeOpacity="0.4"
                              ></rect>
                              <rect
                                x="2"
                                y="2"
                                width="20"
                                height="9"
                                rx="2.5"
                                fill="#111827"
                              ></rect>
                              <path
                                d={
                                  "M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z"
                                }
                                fill="#111827"
                                fillOpacity="0.4"
                              ></path>
                            </svg>
                          </span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "6px 20px 0",
                          }}
                        >
                          <span
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "2px",
                            }}
                          >
                            <span
                              style={{ fontSize: "13px", color: "#6B7280" }}
                            >
                              {ui.hello}
                              {","}
                            </span>
                            <b
                              style={{
                                fontSize: "20px",
                                lineHeight: "26px",
                                fontWeight: "700",
                                color: "#111827",
                              }}
                            >
                              {"Kadji"}
                            </b>
                          </span>
                          <span
                            className="rd-dw-bell"
                            style={{
                              width: "40px",
                              height: "40px",
                              borderRadius: "12px",
                            }}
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
                              <path
                                d={
                                  "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"
                                }
                              ></path>
                            </svg>
                            <i>{"15"}</i>
                          </span>
                        </div>
                        <div className="rd-dm-hero">
                          <span
                            style={{
                              fontSize: "12px",
                              fontWeight: "500",
                              letterSpacing: "0.06em",
                              textTransform: "uppercase",
                              color: "rgba(255, 255, 255, 0.75)",
                            }}
                          >
                            {ui.dayRev}
                          </span>
                          <b
                            style={{
                              fontSize: "30px",
                              lineHeight: "36px",
                              fontWeight: "700",
                              color: "#FFFFFF",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {"87 500"}
                            <small
                              style={{
                                fontSize: "13px",
                                fontWeight: "500",
                                color: "rgba(255, 255, 255, 0.75)",
                              }}
                            >
                              {"\u00a0XOF"}
                            </small>
                          </b>
                          <span className="rd-dm-prog">
                            <i></i>
                          </span>
                          <span
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              fontSize: "12px",
                              color: "rgba(255, 255, 255, 0.8)",
                            }}
                          >
                            <span>{"73 %"}</span>
                            <span>
                              {ui.expected}
                              {" : 120 000"}
                            </span>
                          </span>
                        </div>
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "10px",
                            padding: "0 20px",
                          }}
                        >
                          <div
                            className="rd-dw-card"
                            style={{
                              padding: "12px",
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <span
                              style={{ fontSize: "12px", color: "#6B7280" }}
                            >
                              {ui.leftCol}
                            </span>
                            <b
                              style={{
                                fontSize: "17px",
                                fontWeight: "700",
                                color: "#B45309",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {"312 000"}
                            </b>
                          </div>
                          <div
                            className="rd-dw-card"
                            style={{
                              padding: "12px",
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <span
                              style={{ fontSize: "12px", color: "#6B7280" }}
                            >
                              {ui.inService}
                            </span>
                            <b
                              style={{
                                fontSize: "17px",
                                fontWeight: "700",
                                color: "#15803D",
                              }}
                            >
                              {"10 / 12"}
                            </b>
                          </div>
                        </div>
                        <div
                          className="rd-dw-card"
                          style={{ margin: "0 20px", padding: "12px 14px 4px" }}
                        >
                          <span
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              paddingBottom: "6px",
                            }}
                          >
                            <b
                              style={{
                                fontSize: "15px",
                                fontWeight: "600",
                                color: "#334155",
                              }}
                            >
                              {ui.todo}
                            </b>
                            <span
                              className="rd-ui-pill"
                              style={{
                                background: "#FEE2E2",
                                color: "#B91C1C",
                              }}
                            >
                              {ui.todoN}
                            </span>
                          </span>
                          {todoRows.map((r, index) => (
                            <Fragment key={index}>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "10px",
                                  padding: "8px 0",
                                  borderTop: "1px solid #F3F4F6",
                                }}
                              >
                                <span
                                  style={{
                                    flex: "none",
                                    width: "28px",
                                    height: "28px",
                                    borderRadius: "999px",
                                    background: r.bg,
                                    color: r.fg,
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
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path d={r.ic}></path>
                                  </svg>
                                </span>
                                <span
                                  style={{
                                    flex: "1 1 auto",
                                    minWidth: "0",
                                    fontSize: "13px",
                                    fontWeight: "500",
                                    color: "#374151",
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                  }}
                                >
                                  {r.l}
                                </span>
                                <span
                                  className="rd-ui-pill"
                                  style={{
                                    background: "#F3F4F6",
                                    color: "#374151",
                                  }}
                                >
                                  {r.n}
                                </span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        <div className="rd-dm-tabs">
                          {devTabs.map((tb, index) => (
                            <Fragment key={index}>
                              <span style={{ color: tb.c }}>
                                <svg
                                  width="22"
                                  height="22"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.9"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d={tb.d}></path>
                                </svg>
                                {tb.l}
                              </span>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
