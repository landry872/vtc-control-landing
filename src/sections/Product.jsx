import { Fragment } from "react";

export function Product({ c1rows, c2toasts, c3bars, t }) {
  return (
    <>
      <section
        id="produit"
        tabIndex={-1}
        className="rd-section"
        style={{ paddingTop: "120px", paddingBottom: "120px" }}
      >
        <div
          className="rd-wrap"
          style={{ display: "flex", flexDirection: "column", gap: "56px" }}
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
                {t.ebProduit}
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
                {t.produitTitle}
              </h2>
            </div>
          </div>
          <div className="rd-four">
            {/* card 1 · unified view */}
            <article
              className="rd-pcard"
              data-rv=""
              style={{
                display: "flex",
                flexDirection: "column",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                boxShadow: "0 3px 24px rgba(0, 0, 0, 0.05)",
                overflow: "hidden",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  height: "230px",
                  padding: "22px",
                  background:
                    "linear-gradient(180deg, #EEF3FB 0%, #FFFFFF 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    borderRadius: "16px",
                    background: "#FFFFFF",
                    boxShadow: "0 12px 30px rgba(10, 26, 56, 0.1)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 14px",
                      borderBottom: "1px solid #F1F5F9",
                      fontSize: "11px",
                      fontWeight: "600",
                      color: "#64748B",
                    }}
                  >
                    <span>{t.c1head}</span>
                    <span
                      className="rd-live-dot"
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "999px",
                        background: "#00A63E",
                      }}
                    ></span>
                  </div>
                  {c1rows.map((r, index) => (
                    <Fragment key={index}>
                      <div
                        className="rd-merge"
                        style={{
                          animationDelay: r.d,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "8px",
                          padding: "9px 14px",
                          fontSize: "12px",
                          borderBottom: "1px solid #F8FAFC",
                        }}
                      >
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            color: "#374151",
                          }}
                        >
                          <span
                            style={{
                              width: "8px",
                              height: "8px",
                              borderRadius: "3px",
                              background: r.c,
                            }}
                          ></span>
                          {r.l}
                        </span>
                        <span style={{ fontWeight: "600", color: "#111827" }}>
                          {r.v}
                        </span>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div
                style={{
                  padding: "24px 24px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontSize: "20px",
                    lineHeight: "28px",
                    fontWeight: "500",
                  }}
                >
                  {t.p1t}
                </h3>
                <p
                  style={{
                    margin: "0",
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "#64748B",
                  }}
                >
                  {t.p1d}
                </p>
              </div>
            </article>
            {/* card 2 · alerts */}
            <article
              className="rd-pcard"
              data-rv=""
              style={{
                "--d": ".12s",
                display: "flex",
                flexDirection: "column",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                boxShadow: "0 3px 24px rgba(0, 0, 0, 0.05)",
                overflow: "hidden",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  height: "230px",
                  padding: "22px",
                  background:
                    "linear-gradient(180deg, #EEF3FB 0%, #FFFFFF 100%)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "10px",
                }}
              >
                {c2toasts.map((a, index) => (
                  <Fragment key={index}>
                    <div
                      className="rd-toast"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        padding: "10px 12px",
                        borderRadius: "12px",
                        background: "#FFFFFF",
                        boxShadow: "0 8px 20px rgba(10, 26, 56, 0.08)",
                      }}
                    >
                      <span
                        style={{
                          flex: "none",
                          width: "28px",
                          height: "28px",
                          borderRadius: "8px",
                          background: a.bg,
                          color: a.c,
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
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                        </svg>
                      </span>
                      <span
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          minWidth: "0",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: "600",
                            color: "#111827",
                          }}
                        >
                          {a.t}
                        </span>
                        <span style={{ fontSize: "11px", color: "#64748B" }}>
                          {a.s}
                        </span>
                      </span>
                    </div>
                  </Fragment>
                ))}
              </div>
              <div
                style={{
                  padding: "24px 24px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontSize: "20px",
                    lineHeight: "28px",
                    fontWeight: "500",
                  }}
                >
                  {t.p2t}
                </h3>
                <p
                  style={{
                    margin: "0",
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "#64748B",
                  }}
                >
                  {t.p2d}
                </p>
              </div>
            </article>
            {/* card 3 · ranking */}
            <article
              className="rd-pcard"
              data-rv=""
              style={{
                "--d": ".24s",
                display: "flex",
                flexDirection: "column",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                boxShadow: "0 3px 24px rgba(0, 0, 0, 0.05)",
                overflow: "hidden",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  height: "230px",
                  padding: "22px",
                  background:
                    "linear-gradient(180deg, #EEF3FB 0%, #FFFFFF 100%)",
                  display: "flex",
                  alignItems: "center",
                }}
              >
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
              <div
                style={{
                  padding: "24px 24px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontSize: "20px",
                    lineHeight: "28px",
                    fontWeight: "500",
                  }}
                >
                  {t.p3t}
                </h3>
                <p
                  style={{
                    margin: "0",
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "#64748B",
                  }}
                >
                  {t.p3d}
                </p>
              </div>
            </article>
            {/* card 4 · discipline */}
            <article
              className="rd-pcard"
              data-rv=""
              style={{
                "--d": ".36s",
                display: "flex",
                flexDirection: "column",
                borderRadius: "24px",
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                boxShadow: "0 3px 24px rgba(0, 0, 0, 0.05)",
                overflow: "hidden",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  height: "230px",
                  padding: "22px",
                  background:
                    "linear-gradient(180deg, #EEF3FB 0%, #FFFFFF 100%)",
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    flex: "none",
                    width: "104px",
                    height: "104px",
                  }}
                >
                  <svg
                    className="rd-ring"
                    width="104"
                    height="104"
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
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    minWidth: "0",
                  }}
                >
                  <span
                    className="rd-chip-in"
                    style={{
                      animationDelay: "0.5s",
                      padding: "7px 10px",
                      borderRadius: "10px",
                      background: "#FFFFFF",
                      boxShadow: "0 6px 16px rgba(10, 26, 56, 0.08)",
                      fontSize: "11px",
                      lineHeight: "14px",
                      color: "#111827",
                    }}
                  >
                    {t.c4r1}
                  </span>
                  <span
                    className="rd-chip-in"
                    style={{
                      animationDelay: "1.0s",
                      padding: "7px 10px",
                      borderRadius: "10px",
                      background: "#FFFFFF",
                      boxShadow: "0 6px 16px rgba(10, 26, 56, 0.08)",
                      fontSize: "11px",
                      lineHeight: "14px",
                      color: "#111827",
                    }}
                  >
                    {t.c4r2}
                  </span>
                  <span
                    className="rd-chip-in"
                    style={{
                      animationDelay: "1.5s",
                      padding: "7px 10px",
                      borderRadius: "10px",
                      background: "#2554AE",
                      fontSize: "11px",
                      lineHeight: "14px",
                      color: "#FFFFFF",
                    }}
                  >
                    {t.c4r3}
                  </span>
                </div>
              </div>
              <div
                style={{
                  padding: "24px 24px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontSize: "20px",
                    lineHeight: "28px",
                    fontWeight: "500",
                  }}
                >
                  {t.p4t}
                </h3>
                <p
                  style={{
                    margin: "0",
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "#64748B",
                  }}
                >
                  {t.p4d}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
