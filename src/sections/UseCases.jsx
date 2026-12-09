import { useLayoutEffect, useRef } from "react";
import { ButtonArrow } from "../components.jsx";
import { links } from "../links.js";

const profilePhotos = [
  "/assets/profile-owner-office.jpg",
  "/assets/profile-manager.jpg",
  "/assets/profile-driver.jpg",
];

export function UseCases({ t }) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = section.querySelector(".rd-profile-heading");
    const deck = section.querySelector(".rd-profile-deck");
    const cards = Array.from(deck.children);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let stacked = false;

    function updateStack() {
      frame = 0;
      if (!stacked || reducedMotion.matches) return;

      const bounds = cards.map((card) => card.getBoundingClientRect());
      bounds.slice(0, -1).forEach((card, index) => {
        const overlap = Math.max(0, Math.min(1, (card.bottom - bounds[index + 1].top) / card.height));
        cards[index].style.setProperty("--rd-profile-scale", 1 - 0.3 * overlap);
      });
    }

    function scheduleUpdate() {
      if (stacked && !reducedMotion.matches && !frame) {
        frame = requestAnimationFrame(updateStack);
      }
    }

    function measure() {
      stacked = getComputedStyle(cards[0]).position === "sticky";
      section.style.setProperty("--rd-profile-heading-height", `${heading.offsetHeight}px`);
      scheduleUpdate();
    }

    function revealFocusedLink(event) {
      if (!stacked || !event.target.matches(":focus-visible")) return;
      const card = event.target.closest(".rd-profile-panel");
      const index = cards.indexOf(card);
      const next = cards[index + 1];
      if (index < 0 || !next || next.getBoundingClientRect().top > event.target.getBoundingClientRect().bottom) return;

      // A link may still be in the tab order while a later card covers it.
      const gap = parseFloat(getComputedStyle(deck).rowGap);
      const offset = cards.slice(0, index).reduce((sum, panel) => sum + panel.offsetHeight + gap, 0);
      const deckTop = deck.getBoundingClientRect().top + window.scrollY;
      const stickyTop = parseFloat(getComputedStyle(card).top);
      window.scrollTo({ top: deckTop + offset - stickyTop, behavior: "instant" });
    }

    const observer = new ResizeObserver(measure);
    observer.observe(heading);
    observer.observe(deck);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    reducedMotion.addEventListener("change", scheduleUpdate);
    deck.addEventListener("focusin", revealFocusedLink);
    measure();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      deck.removeEventListener("focusin", revealFocusedLink);
    };
  }, []);

  return (
    <section
      id="cas-usage"
      className="rd-section rd-use-cases"
      aria-labelledby="use-cases-title"
      ref={sectionRef}
    >
      <div className="rd-wrap">
        <div className="rd-profile-heading">
          <h2 id="use-cases-title">{t.useCasesTitle}</h2>
        </div>
        <div className="rd-profile-deck">
          {t.useCasesByRole.map(({ role, scenarios }, index) => (
            <article
              className="rd-profile-panel"
              key={profilePhotos[index]}
              aria-labelledby={`rd-profile-role-${index}`}
            >
              <div className="rd-profile-surface">
                <div className="rd-profile-copy">
                  <h3 className="rd-profile-role" id={`rd-profile-role-${index}`}>{role}</h3>
                  <ul className="rd-profile-scenarios" role="list">
                    {scenarios.map(([title, detail]) => (
                      <li key={title}>
                        <strong>{title}</strong>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <a className="rd-btn rd-btn-y rd-profile-cta" href={links.contact}>
                    {t.ctaContact}<ButtonArrow />
                  </a>
                </div>
                <div className="rd-profile-photo">
                  <img className="rd-profile-portrait" src={profilePhotos[index]} alt="" loading="lazy" decoding="async" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
