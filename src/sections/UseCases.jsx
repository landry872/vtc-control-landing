import { useLayoutEffect, useRef } from "react";
import { ButtonArrow } from "../components.jsx";
import { links } from "../links.js";

const profilePhotos = [
  "/assets/profile-owner-office.jpg",
  "/assets/profile-manager.jpg",
  "/assets/profile-driver.jpg",
];

const animatedLayout =
  "(min-width: 900px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)";

function easeBetween(value, start, end) {
  const fraction = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return fraction * fraction * (3 - 2 * fraction);
}

export function UseCases({ t }) {
  const storyRef = useRef(null);
  const profiles = t.useCasesByRole;

  useLayoutEffect(() => {
    const story = storyRef.current;
    const stage = story.firstElementChild;
    const photos = [...stage.querySelectorAll(".rd-profile-photo")];
    const panels = [...stage.querySelectorAll(".rd-profile-panel")];
    const media = window.matchMedia(animatedLayout);
    let frame = 0;
    let step = 0;
    let stickyTop = 0;

    function paint() {
      frame = 0;
      if (!media.matches || !step) return;
      const progress = Math.min(
        panels.length - 1,
        Math.max(0, (stickyTop - story.getBoundingClientRect().top) / step),
      );
      const activeIndex = Math.round(progress);

      photos.forEach((photo, index) => {
        const offset = progress - index;
        const entry = index === 0 ? 1 : easeBetween(offset, -0.84, -0.25);
        const depth = Math.min(2, Math.max(0, progress - index - 0.35));
        photo.style.setProperty("--rd-photo-entry", entry);
        photo.style.setProperty("--rd-photo-depth", depth);
      });

      panels.forEach((panel, index) => {
        const offset = progress - index;
        const fadeIn = index === 0 ? 1 : easeBetween(offset, -0.49, -0.14);
        const fadeOut = index === panels.length - 1 ? 0 : easeBetween(offset, 0.19, 0.49);
        panel.style.setProperty("--rd-profile-opacity", fadeIn * (1 - fadeOut));
        panel.inert = index !== activeIndex;
      });
    }

    function measure() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      story.toggleAttribute("data-animated", media.matches);
      if (!media.matches) {
        panels.forEach((panel) => { panel.inert = false; });
        return;
      }
      step = (story.offsetHeight - stage.offsetHeight) / (panels.length - 1);
      stickyTop = parseFloat(getComputedStyle(stage).top);
      paint();
    }

    function schedule() {
      if (media.matches && !frame) frame = requestAnimationFrame(paint);
    }

    measure();
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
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
      <div className="rd-wrap">
        <h2 id="use-cases-title">{t.useCasesTitle}</h2>
        <div
          className="rd-profile-story"
          ref={storyRef}
          style={{ "--rd-profile-transitions": profiles.length - 1 }}
        >
          <div className="rd-profile-stage">
            <div className="rd-profile-photos" aria-hidden="true">
              {profilePhotos.map((src, index) => (
                <div
                  className="rd-profile-photo"
                  key={src}
                  style={{ "--rd-profile-row": index * 2 + 1, "--rd-photo-entry": index === 0 ? 1 : 0 }}
                >
                  <img src={src} alt="" loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
            <div className="rd-profile-copy">
              {profiles.map(({ role, featured, scenarios, cta, ctaTarget }, index) => (
                <article
                  className="rd-profile-panel"
                  key={profilePhotos[index]}
                  style={{ "--rd-profile-row": index * 2 + 2 }}
                  aria-labelledby={`rd-profile-role-${index}`}
                >
                  <h3 className="rd-profile-role" id={`rd-profile-role-${index}`}>
                    {role}
                  </h3>
                  <div className="rd-profile-feature">
                    <span className="rd-profile-feature-icon" aria-hidden="true">
                      {ctaTarget === "driver" ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                          <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
                          <path d="M11 18.5h2" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
                          <path d="M19 10a7 7 0 1 0-14 0c0 5 7 11 7 11s7-6 7-11Z" />
                          <circle cx="12" cy="10" r="2.3" />
                        </svg>
                      )}
                    </span>
                    <div>
                      <p className="rd-profile-product">{featured.product}</p>
                      <h4>{featured.title}</h4>
                      <p>{featured.detail}</p>
                    </div>
                  </div>
                  <ul className="rd-profile-scenarios" role="list">
                    {scenarios.map(([title, detail]) => (
                      <li key={title}>
                        <h4>{title}</h4>
                        <p>{detail}</p>
                      </li>
                    ))}
                  </ul>
                  <a className="rd-btn rd-btn-y rd-profile-cta" href={links[ctaTarget]}>
                    {cta}<ButtonArrow />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
