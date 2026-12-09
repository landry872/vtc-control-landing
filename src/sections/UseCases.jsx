import { useLayoutEffect, useRef } from "react";
import { ButtonArrow } from "../components.jsx";
import { links } from "../links.js";

const profilePhotos = [
  "/assets/profile-owner-office.jpg",
  "/assets/profile-manager.jpg",
  "/assets/profile-driver.jpg",
];

const animatedLayout =
  "(min-width: 821px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)";

function fadeBetween(value, start, end) {
  const fraction = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return fraction * fraction * (3 - 2 * fraction);
}

export function UseCases({ t }) {
  const storyRef = useRef(null);
  const profiles = t.useCasesByRole;

  useLayoutEffect(() => {
    const story = storyRef.current;
    const photos = story.querySelector(".rd-profile-photos");
    const portrait = photos.firstElementChild;
    const copy = story.querySelector(".rd-profile-copy");
    const panels = [...story.querySelectorAll(".rd-profile-panel")];
    const media = window.matchMedia(animatedLayout);
    let frame = 0;
    let step = 0;
    let stickyTop = 0;

    function paint() {
      frame = 0;
      if (!media.matches || !step) return;

      const progress = Math.max(
        0,
        Math.min(panels.length - 1, (stickyTop - story.getBoundingClientRect().top) / step),
      );

      panels.forEach((panel, index) => {
        const offset = progress - index;
        const opacity = offset < 0
          ? fadeBetween(offset, -0.5, -0.13)
          : 1 - fadeBetween(offset, 0.17, 0.5);
        panel.style.setProperty("--rd-profile-opacity", opacity);
        panel.inert = index !== Math.round(progress);
      });
    }

    function measure() {
      story.toggleAttribute("data-animated", media.matches);
      if (!media.matches) {
        panels.forEach((panel) => { panel.inert = false; });
        return;
      }
      const copyOverhang = Math.max(0, copy.offsetHeight - portrait.offsetHeight);
      story.style.setProperty("--rd-profile-copy-overhang", `${copyOverhang}px`);
      step = portrait.offsetHeight + parseFloat(getComputedStyle(photos).rowGap);
      stickyTop = parseFloat(getComputedStyle(portrait).top);
      if (frame) cancelAnimationFrame(frame);
      paint();
    }

    function schedule() {
      if (media.matches && !frame) frame = requestAnimationFrame(paint);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(portrait);
    observer.observe(copy);
    measure();
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      observer.disconnect();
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
        <div className="rd-profile-story" ref={storyRef}>
          <div className="rd-profile-photos" aria-hidden="true">
            {profilePhotos.map((src, index) => (
              <div
                className="rd-profile-photo"
                key={src}
                style={{ "--rd-profile-row": index * 2 + 1 }}
              >
                <img src={src} alt="" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
          <div className="rd-profile-copy-track">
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
                  <p className="rd-profile-intro">
                    <strong>{featured.product}</strong>
                    {featured.detail}
                  </p>
                  <ul className="rd-profile-scenarios" role="list">
                    {scenarios.map(([title, detail]) => (
                      <li key={title}>
                        <h4>{title}</h4>
                        <p>{detail}</p>
                      </li>
                    ))}
                  </ul>
                  <a className="rd-btn rd-btn-link rd-profile-cta" href={links[ctaTarget]}>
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
