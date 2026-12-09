import { useLayoutEffect, useRef } from "react";
import { ButtonArrow } from "../components.jsx";
import { links } from "../links.js";

const profilePhotos = [
  "/assets/profile-owner-office.jpg",
  "/assets/profile-manager.jpg",
  "/assets/profile-driver.jpg",
];

const profileScreenshots = [
  "/assets/profile-owner-ui.webp",
  "/assets/profile-manager-ui.webp",
  "/assets/profile-driver-ui.webp",
];

const stackedLayout =
  "(min-width: 900px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)";

function easeCard(progress) {
  const position = Math.max(0, Math.min(1, (progress - 0.06) / 0.8));
  return position * position * (3 - 2 * position);
}

export function UseCases({ t }) {
  const storyRef = useRef(null);
  const stageRef = useRef(null);
  const deckRef = useRef(null);

  useLayoutEffect(() => {
    const story = storyRef.current;
    const stage = stageRef.current;
    const deck = deckRef.current;
    const cards = Array.from(deck.children);
    const media = window.matchMedia(stackedLayout);
    const lastIndex = cards.length - 1;
    let frame = 0;
    let step = 0;
    let top = 0;
    let progress = 0;

    function paint() {
      frame = 0;
      if (!step) return;

      progress = Math.max(0, Math.min(lastIndex, (top - story.getBoundingClientRect().top) / step));
      const activeIndex = Math.round(progress);

      cards.forEach((card, index) => {
        const entry = index === 0 ? 1 : easeCard(progress - index + 1);
        const covered = easeCard(progress - index);
        card.style.setProperty("--rd-profile-entry", entry);
        card.style.setProperty("--rd-profile-covered", covered);
        card.toggleAttribute("data-current", index === activeIndex);
      });
    }

    function measure() {
      story.toggleAttribute("data-stacked", media.matches);
      step = media.matches ? (story.offsetHeight - stage.offsetHeight) / lastIndex : 0;
      top = step ? parseFloat(getComputedStyle(stage).top) : 0;
      if (frame) cancelAnimationFrame(frame);
      paint();
    }

    function schedule() {
      if (step && !frame) frame = requestAnimationFrame(paint);
    }

    function revealFocusedCard(event) {
      const card = event.target.closest(".rd-profile-panel");
      const index = cards.indexOf(card);
      if (!step || index < 0 || Math.abs(progress - index) < 0.12) return;

      // A keyboard-focused link must be visible even when its card is still waiting to enter.
      const storyTop = window.scrollY + story.getBoundingClientRect().top;
      window.scrollTo({ top: storyTop - top + step * index, behavior: "instant" });
      if (frame) cancelAnimationFrame(frame);
      paint();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    deck.addEventListener("focusin", revealFocusedCard);
    measure();

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      deck.removeEventListener("focusin", revealFocusedCard);
      media.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <section
      id="cas-usage"
      className="rd-section rd-use-cases"
      aria-labelledby="use-cases-title"
    >
      <div
        className="rd-wrap rd-profile-story"
        ref={storyRef}
        style={{ "--rd-profile-transitions": t.useCasesByRole.length - 1 }}
      >
        <div className="rd-profile-stage" ref={stageRef}>
          <h2 id="use-cases-title">{t.useCasesTitle}</h2>
          <div className="rd-profile-deck" ref={deckRef}>
            {t.useCasesByRole.map(({ role, scenarios }, index) => (
              <article
                className="rd-profile-panel"
                key={profilePhotos[index]}
                aria-labelledby={`rd-profile-role-${index}`}
              >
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
                  <img className="rd-profile-screenshot" src={profileScreenshots[index]} alt="" loading="lazy" decoding="async" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
