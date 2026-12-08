import { links } from "../links.js";
import { Fragment } from "react";
import { AccordionItem } from "../components.jsx";

export function Faq({ faq, t }) {
  return (
    <>
      <section
        id="faq"
        tabIndex={-1}
        className="rd-section"
        style={{
          paddingTop: "120px",
          paddingBottom: "120px",
          background: "#FBFAF9",
        }}
      >
        <div className="rd-wrap rd-faq">
          <div
            data-rv=""
            style={{ display: "flex", flexDirection: "column", gap: "28px" }}
          >
            <div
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
                {"FAQ"}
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
                {t.faqTitle}
              </h2>
            </div>
            {/* help card: "other questions?" block, reworked */}
            <div className="rd-help">
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: "24px",
                    lineHeight: "32px",
                    fontWeight: "500",
                    letterSpacing: "-0.01em",
                    color: "#FFFFFF",
                  }}
                >
                  {t.faqMore}
                </h3>
                <span
                  style={{
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "rgba(255, 255, 255, 0.86)",
                  }}
                >
                  {t.faqMoreSub}
                </span>
              </div>
              <div className="rd-help-actions">
                <a
                  href={links.contact}
                  className="rd-btn rd-help-cta"
                >
                  {t.faqBtn}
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
              </div>
            </div>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {faq.map((q, index) => (
              <Fragment key={index}>
                <AccordionItem
                  question={q.q}
                  answer={q.a}
                  defaultOpen={q.open}
                />
              </Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
