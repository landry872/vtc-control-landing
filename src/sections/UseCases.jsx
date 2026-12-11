import { useRef, useState } from "react";
import { ButtonArrow } from "../components.jsx";
import { links } from "../links.js";

const profiles = [
  {
    photo: "/assets/profile-owner-office.jpg",
    icon: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm5 16h.01",
  },
  {
    photo: "/assets/profile-manager.jpg",
    icon: "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm8 14v4m-4 0h8",
  },
  {
    photo: "/assets/profile-driver.jpg",
    icon: "m5 11 2-5h10l2 5M5 17v2m14-2v2M4 11h16l1 2v4H3v-4zM6 14h2m8 0h2",
  },
];

function StoreBadges({ t }) {
  return (
    <div className="rd-audience-stores">
      <a href={links.appStore}>
        <img src="/assets/66fc188daed6c684257451fdf3bf6918.svg" alt={t.audienceAppStore} />
      </a>
      <a href={links.googlePlay}>
        <img src="/assets/7905d3429b0d9d694bb87b14383d2ee5.png" alt={t.audienceGooglePlay} />
      </a>
    </div>
  );
}

export function UseCases({ t, goContact, goTarifs }) {
  const [{ active, wrapped }, setSlide] = useState({ active: 0, wrapped: -1 });
  const deck = useRef(null);
  const gesture = useRef(null);
  const swiped = useRef(false);
  const count = profiles.length;
  const previous = (active + count - 1) % count;
  const next = (active + 1) % count;

  function select(index) {
    if (index === active) return;
    if (deck.current.querySelector('[data-position="active"]').contains(document.activeElement)) {
      deck.current.focus({ preventScroll: true });
    }
    setSlide({ active: index, wrapped: index === next ? previous : next });
  }

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      select(event.key === "ArrowLeft" ? previous : next);
    }
  }

  function onPointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return;
    swiped.current = false;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function onPointerUp(event) {
    const start = gesture.current;
    gesture.current = null;
    if (start?.id !== event.pointerId) return;

    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (Math.abs(x) >= 45 && Math.abs(x) > 1.4 * Math.abs(y)) {
      swiped.current = true;
      select(x < 0 ? next : previous);
    }
  }

  return (
    <section id="pour-qui" tabIndex={-1} className="rd-section rd-audience" aria-labelledby="audience-title">
      <div className="rd-wrap">
        <h2 id="audience-title" className="rd-audience-title">{t.audienceTitle}</h2>
        <div className="rd-audience-carousel" role="group" aria-roledescription={t.audienceCarousel} aria-label={t.navAudience} onKeyDown={onKeyDown}>
          <div
            className="rd-audience-deck"
            ref={deck}
            tabIndex={0}
            aria-label={t.audienceInstructions}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => { gesture.current = null; }}
            onClickCapture={(event) => {
              if (swiped.current && event.detail > 0) {
                event.preventDefault();
                swiped.current = false;
              }
            }}
          >
            <p className="rd-audience-status" aria-live="polite" aria-atomic="true">
              {active + 1} / {count} · {t.audienceCards[active].title}
            </p>
            {t.audienceCards.map(({ label, title, copy, metrics }, index) => {
              const { photo, icon } = profiles[index];
              return (
                <article
                  className="rd-audience-card"
                  key={photo}
                  data-position={index === active ? "active" : index === previous ? "previous" : "next"}
                  data-wrap={index === wrapped ? "" : undefined}
                  aria-labelledby={`audience-card-${index}`}
                  inert={index !== active || undefined}
                >
                  <div className="rd-audience-photo">
                    <img src={photo} alt="" loading="lazy" decoding="async" draggable="false" />
                  </div>
                  <div className="rd-audience-copy">
                    <p className="rd-audience-label">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={icon} />
                      </svg>
                      {label}
                    </p>
                    <h3 id={`audience-card-${index}`}>{title}</h3>
                    <p className="rd-audience-description">{copy}</p>
                    <a className="rd-audience-link" href={links.contact} onClick={goContact}>
                      {t.ctaContact}<ButtonArrow />
                    </a>
                    <dl className="rd-audience-metrics">
                      {metrics.map(([word, detail]) => (
                        <div key={word}>
                          <dt>{word}</dt>
                          <dd>{detail}</dd>
                        </div>
                      ))}
                    </dl>
                    {index === 0 && <StoreBadges t={t} />}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="rd-audience-controls">
            <button className="rd-audience-arrow rd-audience-prev" type="button" onClick={() => select(previous)} aria-label={t.audiencePrevious}>
              <ButtonArrow />
            </button>
            <div className="rd-audience-dots" role="group" aria-label={t.audiencePagination}>
              {t.audienceCards.map(({ title }, index) => (
                <button
                  type="button"
                  key={title}
                  aria-label={title}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => select(index)}
                />
              ))}
            </div>
            <button className="rd-audience-arrow rd-audience-next" type="button" onClick={() => select(next)} aria-label={t.audienceNext}>
              <ButtonArrow />
            </button>
          </div>
        </div>

        <div className="rd-audience-actions">
          <a className="rd-btn rd-btn-y" href={links.contact} onClick={goContact}>{t.ctaContact}<ButtonArrow /></a>
          <a
            className="rd-btn rd-btn-link rd-audience-pricing"
            href="#tarifs"
            onClick={(event) => {
              event.preventDefault();
              goTarifs();
            }}
          >
            {t.audiencePricing}<ButtonArrow />
          </a>
        </div>
      </div>
    </section>
  );
}
