import { ButtonArrow } from "../components.jsx";
import { links } from "../links.js";

const profilePhotos = [
  "/assets/profile-owner-office.jpg",
  "/assets/profile-manager.jpg",
  "/assets/profile-driver.jpg",
];

export function UseCases({ t }) {
  return (
    <section
      id="cas-usage"
      className="rd-section rd-use-cases"
      aria-labelledby="use-cases-title"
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
