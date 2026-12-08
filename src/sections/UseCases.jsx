import { useState } from "react";

const profilePhotos = [
  "/assets/profile-owner.jpg",
  "/assets/profile-manager.jpg",
  "/assets/profile-driver.jpg",
];

export function UseCases({ t }) {
  const [selected, setSelected] = useState(0);
  const profile = t.useCasesByRole[selected];

  return (
    <section
      id="cas-usage"
      className="rd-section rd-use-cases"
      aria-labelledby="use-cases-title"
    >
      <div className="rd-wrap">
        <h2 id="use-cases-title">{t.useCasesTitle}</h2>
        <div className="rd-profile-picker" role="group" aria-labelledby="use-cases-title">
          {t.useCasesByRole.map(({ role }, index) => (
            <button
              key={profilePhotos[index]}
              type="button"
              className="rd-profile-choice"
              aria-controls="rd-profile-details"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <img src={profilePhotos[index]} alt="" width={48} height={48} loading="lazy" />
              <span>{role}</span>
            </button>
          ))}
        </div>
        <div className="rd-profile-layout" id="rd-profile-details">
          <div className="rd-profile-photo">
            <img src={profilePhotos[selected]} alt="" width={625} height={625} loading="lazy" />
          </div>
          <div className="rd-profile-options" aria-live="polite">
            <h3 className="rd-profile-role">{profile.role}</h3>
            <ul className="rd-profile-scenarios" role="list">
              {profile.scenarios.map(([title, detail]) => (
                <li className="rd-profile-scenario" key={title}>
                  <h4>{title}</h4>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
