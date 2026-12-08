import { links } from "../links.js";
import { BrandLogo } from "../BrandLogo.jsx";
import { Fragment } from "react";

export function Footer({ en, enDark, footCols, fr, frDark, setEn, setFr, t }) {
  return (
    <>
      <footer
        className="rd-footer"
        style={{
          background: "#FFFFFF",
          color: "#111827",
          borderTop: "1px solid #E2E8F0",
        }}
      >
        <div className="rd-spot" aria-hidden="true"></div>
        <div className="rd-foot-map" aria-hidden="true"></div>
        <div
          className="rd-section"
          style={{
            position: "relative",
            paddingTop: "120px",
            paddingBottom: "40px",
          }}
        >
          <div
            className="rd-wrap"
            style={{ display: "flex", flexDirection: "column", gap: "72px" }}
          >
            <div
              className="rd-foot-cta"
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "32px",
              }}
            >
              <h2
                data-rv=""
                className="rd-giant rd-footer-title"
                style={{
                  margin: "0",
                  maxWidth: "1000px",
                  fontWeight: "400",
                  letterSpacing: "-0.045em",
                }}
              >
                {t.finalA}{" "}
                <br />
                <span style={{ color: "#2554AE" }}>{t.finalB}</span>
              </h2>
              <div
                data-rv=""
                style={{
                  "--d": ".1s",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "24px",
                  width: "100%",
                }}
              >
                <p
                  className="rd-lead rd-footer-lead"
                  style={{
                    margin: "0",
                    maxWidth: "560px",
                    fontSize: "18px",
                    lineHeight: "28px",
                    color: "#64748B",
                  }}
                >
                  {t.finalSubLead}{" "}
                  <br />
                  {t.finalSubEnd}
                </p>
              </div>
            </div>
            <div
              className="rd-foot-grid"
              style={{ paddingTop: "48px", borderTop: "1px solid #E2E8F0" }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "22px",
                }}
              >
                <BrandLogo
                  className="rd-foot-logo"
                  style={{ display: "block", width: "140px", height: "32px" }}
                />
                <p
                  style={{
                    margin: "0",
                    maxWidth: "320px",
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "#64748B",
                  }}
                >
                  {t.footBlurb}
                </p>
                <div style={{ display: "flex", gap: "10px" }}>
                  <img
                    src="/assets/66fc188daed6c684257451fdf3bf6918.svg"
                    alt="Télécharger dans l’App Store"
                    style={{ width: "auto", height: "40px" }}
                  />
                  <img
                    src="/assets/7905d3429b0d9d694bb87b14383d2ee5.png"
                    alt="Disponible sur Google Play"
                    style={{ width: "auto", height: "40px" }}
                  />
                </div>
              </div>
              <div className="rd-foot-cols">
                {footCols.map((c, index) => (
                  <Fragment key={index}>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "14px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: "700",
                          letterSpacing: "0.14em",
                          color: "#0A1A38",
                        }}
                      >
                        {c.title}
                      </span>
                      {c.items.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          className="rd-flink"
                          style={{ fontSize: "16px", color: "#64748B" }}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </Fragment>
                ))}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: "700",
                      letterSpacing: "0.14em",
                      color: "#0A1A38",
                    }}
                  >
                    {t.footContact}
                  </span>
                  <a
                    className="rd-flink"
                    href={links.email}
                    style={{
                      fontSize: "16px",
                      color: "#64748B",
                      textDecoration: "none",
                    }}
                  >
                    {"support@vtccontrol.com"}
                  </a>
                  <a
                    className="rd-flink"
                    href={links.phone}
                    style={{
                      fontSize: "16px",
                      color: "#64748B",
                      textDecoration: "none",
                    }}
                  >
                    {links.phoneLabel}
                  </a>
                  <div
                    style={{ display: "flex", gap: "8px", paddingTop: "4px" }}
                  >
                    <a
                      className="rd-social"
                      href={links.linkedin}
                      target="_blank"
                      rel="noopener"
                      aria-label="LinkedIn"
                      title="LinkedIn"
                    >
                      <svg
                        width="26"
                        height="26"
                        viewBox="-143 145 512 512"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d={
                            "M113,145c-141.4,0-256,114.6-256,256s114.6,256,256,256s256-114.6,256-256S254.4,145,113,145z M41.4,508.1H-8.5V348.4h49.9 V508.1z M15.1,328.4h-0.4c-18.1,0-29.8-12.2-29.8-27.7c0-15.8,12.1-27.7,30.5-27.7c18.4,0,29.7,11.9,30.1,27.7 C45.6,316.1,33.9,328.4,15.1,328.4z M241,508.1h-56.6v-82.6c0-21.6-8.8-36.4-28.3-36.4c-14.9,0-23.2,10-27,19.6 c-1.4,3.4-1.2,8.2-1.2,13.1v86.3H71.8c0,0,0.7-146.4,0-159.7h56.1v25.1c3.3-11,21.2-26.6,49.8-26.6c35.5,0,63.3,23,63.3,72.4V508.1z"
                          }
                        ></path>
                      </svg>
                    </a>
                    {links.facebook && (
                      <a
                        className="rd-social"
                        href={links.facebook}
                        target="_blank"
                        rel="noopener"
                        aria-label="Facebook"
                        title="Facebook"
                      >
                        <svg
                          width="26"
                          height="26"
                          viewBox="1.6 1.6 20.8 20.8"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            d={
                              "M12 2.03998C6.5 2.03998 2 6.52998 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.84998C10.44 7.33998 11.93 5.95998 14.22 5.95998C15.31 5.95998 16.45 6.14998 16.45 6.14998V8.61998H15.19C13.95 8.61998 13.56 9.38998 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96C15.9164 21.5878 18.0622 20.3855 19.6099 18.57C21.1576 16.7546 22.0054 14.4456 22 12.06C22 6.52998 17.5 2.03998 12 2.03998Z"
                            }
                          ></path>
                        </svg>
                      </a>
                    )}
                    {links.youtube && (
                      <a
                        className="rd-social"
                        href={links.youtube}
                        target="_blank"
                        rel="noopener"
                        aria-label="YouTube"
                        title="YouTube"
                      >
                        <svg
                          width="26"
                          height="26"
                          viewBox="-143 145 512 512"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M78.9,450.3 L162.7,401.1 L78.9,351.9 Z"></path>
                          <path
                            d={
                              "M113,145c-141.4,0-256,114.6-256,256s114.6,256,256,256s256-114.6,256-256S254.4,145,113,145z M241,446.8L241,446.8 c0,44.1-44.1,44.1-44.1,44.1H29.1c-44.1,0-44.1-44.1-44.1-44.1v-91.5c0-44.1,44.1-44.1,44.1-44.1h167.8c44.1,0,44.1,44.1,44.1,44.1 V446.8z"
                            }
                          ></path>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                paddingTop: "24px",
                borderTop: "1px solid #E2E8F0",
                fontSize: "14px",
                color: "#64748B",
              }}
            >
              <span>
                {"© 2026 Yepado SARL. "}
                {t.rights}
              </span>
              <div
                className="rd-lang"
                role="group"
                aria-label={t.langLabel}
                style={{ background: "#F1F5F9" }}
              >
                <button
                  type="button"
                  aria-pressed={fr.pressed}
                  onClick={setFr}
                  style={{ background: frDark.bg, color: frDark.fg }}
                >
                  {"FR"}
                </button>
                <button
                  type="button"
                  aria-pressed={en.pressed}
                  onClick={setEn}
                  style={{ background: enDark.bg, color: enDark.fg }}
                >
                  {"EN"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
