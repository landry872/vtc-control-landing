import { links } from "../links.js";
import { BrandLogo } from "../BrandLogo.jsx";
export function Navigation({
  goContact,
  goFaq,
  goFonc,
  goProcess,
  goProduit,
  goTarifs,
  menuExpanded,
  menuOpen,
  navCls,
  navShadow,
  t,
  toggleMenu,
}) {
  return (
    <>
      <div className={`rd-nav ${navCls}`} inert={menuOpen || undefined}>
        <nav
          className="rd-nav-pill"
          aria-label={t.navLabel}
          style={{
            height: "80px",
            padding: "0 16px 0 30px",
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(18px)",
            boxShadow: navShadow,
            border: "1px solid rgba(15, 23, 42, 0.06)",
          }}
        >
          <BrandLogo
            className="rd-nav-logo"
            style={{
              display: "block",
              flex: "none",
              width: "128px",
              height: "29px",
            }}
          />
          <div
            className="rd-nav-links"
            style={{ alignItems: "center", gap: "32px" }}
          >
            <button
              type="button"
              className="rd-navlink"
              onClick={goProduit}
              style={{ fontSize: "14px", color: "#374151" }}
            >
              {t.nav1}
            </button>
            <button
              type="button"
              className="rd-navlink"
              onClick={goFonc}
              style={{ fontSize: "14px", color: "#374151" }}
            >
              {t.nav2}
            </button>
            <button
              type="button"
              className="rd-navlink"
              onClick={goProcess}
              style={{ fontSize: "14px", color: "#374151" }}
            >
              {t.nav3}
            </button>
            <button
              type="button"
              className="rd-navlink"
              onClick={goTarifs}
              style={{ fontSize: "14px", color: "#374151" }}
            >
              {t.nav4}
            </button>
            <button
              type="button"
              className="rd-navlink"
              onClick={goFaq}
              style={{ fontSize: "14px", color: "#374151" }}
            >
              {"FAQ"}
            </button>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
            <a
              href={links.login}
              className="rd-navlink rd-nav-secondary"
              style={{
                padding: "8px 6px",
                fontSize: "14px",
                fontWeight: "600",
                color: "#111827",
              }}
            >
              {t.login}
            </a>
            <a
              href={links.contact}
              className="rd-btn rd-btn-y rd-nav-cta"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                height: "44px",
                padding: "0 18px",
                borderRadius: "12px",
                background: "#FACC15",
                color: "#111827",
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              {t.ctaContact}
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
            <button
              type="button"
              className="rd-nav-burger"
              onClick={toggleMenu}
              aria-expanded={menuExpanded}
              aria-label={t.menuOpen}
              style={{
                width: "44px",
                height: "44px",
                alignItems: "center",
                justifyContent: "center",
                border: "0",
                borderRadius: "12px",
                background: "#F1F5F9",
                color: "#111827",
                cursor: "pointer",
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" x2="20" y1="12" y2="12"></line>
                <line x1="4" x2="20" y1="6" y2="6"></line>
                <line x1="4" x2="20" y1="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </nav>
      </div>
      {menuOpen && (
        <>
          <div
            role="dialog"
            aria-modal="true"
            className="rd-mobile-menu"
            aria-label="Menu"
            style={{
              position: "fixed",
              inset: "0",
              zIndex: "60",
              background: "#0A1A38",
              color: "#FFFFFF",
              padding: "100px 24px 32px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              animation: "vtcFadeIn 250ms ease both",
            }}
          >
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={t.menuClose}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                width: "44px",
                height: "44px",
                border: "0",
                borderRadius: "12px",
                background: "rgba(255, 255, 255, 0.1)",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
            <button
              type="button"
              className="rd-flink"
              onClick={goProduit}
              style={{
                fontSize: "32px",
                lineHeight: "40px",
                color: "#FFFFFF",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {t.nav1}
            </button>
            <button
              type="button"
              className="rd-flink"
              onClick={goFonc}
              style={{
                fontSize: "32px",
                lineHeight: "40px",
                color: "#FFFFFF",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {t.nav2}
            </button>
            <button
              type="button"
              className="rd-flink"
              onClick={goProcess}
              style={{
                fontSize: "32px",
                lineHeight: "40px",
                color: "#FFFFFF",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {t.nav3}
            </button>
            <button
              type="button"
              className="rd-flink"
              onClick={goTarifs}
              style={{
                fontSize: "32px",
                lineHeight: "40px",
                color: "#FFFFFF",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {t.nav4}
            </button>
            <button
              type="button"
              className="rd-flink"
              onClick={goFaq}
              style={{
                fontSize: "32px",
                lineHeight: "40px",
                color: "#FFFFFF",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {"FAQ"}
            </button>
            <div
              style={{
                marginTop: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <a
                href={links.contact}
                onClick={goContact}
                className="rd-btn rd-btn-y"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  height: "54px",
                  borderRadius: "12px",
                  background: "#FACC15",
                  color: "#111827",
                  fontSize: "16px",
                  fontWeight: "600",
                }}
              >
                {t.ctaContact}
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
              <a
                href={links.login}
                className="rd-btn rd-btn-link"
                style={{
                  alignSelf: "center",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  height: "54px",
                  color: "#FFFFFF",
                  fontSize: "16px",
                  fontWeight: "600",
                }}
              >
                {t.login}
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
        </>
      )}
    </>
  );
}
