import { links } from "../links.js";
import { BrandLogo } from "../BrandLogo.jsx";
import { ButtonArrow } from "../components.jsx";

function returnToTop(event) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.replaceState(null, "", "#top");
  window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

export function Navigation({
  goContact,
  goFaq,
  goFonc,
  goProcess,
  goProduit,
  goPourQui,
  goTarifs,
  menuExpanded,
  menuOpen,
  navCls,
  navHidden,
  t,
  toggleMenu,
}) {
  return (
    <>
      <div
        className={`rd-nav ${navCls}`}
        data-scroll-hidden={navHidden && !menuOpen ? "" : undefined}
        data-menu-open={menuOpen || undefined}
        inert={menuOpen || undefined}
      >
        <nav
          className="rd-nav-pill"
          aria-label={t.navLabel}
          style={{
            height: "80px",
            padding: "0 16px 0 30px",
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(18px)",
            border: "1px solid rgba(15, 23, 42, 0.06)",
          }}
        >
          <a className="rd-home-link" href={location.pathname === "/" ? "#top" : "/"} aria-label={t.navHome} onClick={location.pathname === "/" ? returnToTop : undefined}>
            <BrandLogo className="rd-nav-logo" style={{ display: "block", width: "128px", height: "29px" }} />
          </a>
          <div
            className="rd-nav-links"
            style={{ alignItems: "center", gap: "clamp(16px, 2vw, 32px)" }}
          >
            <button
              type="button"
              className="rd-navlink"
              onClick={goProduit}
            >
              {t.nav1}
            </button>
            <button
              type="button"
              className="rd-navlink"
              onClick={goFonc}
            >
              {t.nav2}
            </button>
            <button
              type="button"
              className="rd-navlink"
              onClick={goPourQui}
            >
              {t.navAudience}
            </button>
            <button
              type="button"
              className="rd-navlink"
              onClick={goProcess}
            >
              {t.nav3}
            </button>
            <button
              type="button"
              className="rd-navlink"
              onClick={goTarifs}
            >
              {t.nav4}
            </button>
            <button
              type="button"
              className="rd-navlink"
              onClick={goFaq}
            >
              {"FAQ"}
            </button>
          </div>
          <div className="rd-nav-actions">
            <a
              href={links.login}
              className="rd-btn rd-btn-link rd-nav-secondary"
            >
              {t.login}
              <ButtonArrow />
            </a>
            <a
              href={links.contact}
              className="rd-btn rd-btn-y rd-nav-cta"
            >
              {t.ctaContact}
              <ButtonArrow />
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
                  background: "#F1F5F9",
                  color: "#111827",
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
              onClick={goPourQui}
              style={{
                fontSize: "32px",
                lineHeight: "40px",
                color: "#FFFFFF",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {t.navAudience}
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
              >
                {t.ctaContact}
                <ButtonArrow />
              </a>
              <a
                href={links.login}
                className="rd-btn rd-btn-link rd-mobile-login"
              >
                {t.login}
                <ButtonArrow />
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
