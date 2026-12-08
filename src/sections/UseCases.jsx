const profilePhotos = [
  "/assets/profile-owner.jpg",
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
        <h2 id="use-cases-title">{t.useCasesTitle}</h2>
        <div
          className="rd-profile-story"
          style={{ "--rd-profile-count": t.useCasesByRole.length }}
        >
          {t.useCasesByRole.map(({ role, scenarios }, index) => (
            <article
              className="rd-profile-chapter"
              key={profilePhotos[index]}
              aria-labelledby={`rd-profile-role-${index}`}
            >
              <div className="rd-profile-photo">
                <img
                  src={profilePhotos[index]}
                  alt=""
                  width={625}
                  height={625}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="rd-profile-options">
                <h3 className="rd-profile-role" id={`rd-profile-role-${index}`}>
                  {role}
                </h3>
                <ul className="rd-profile-scenarios" role="list">
                  {scenarios.map(([title, detail]) => (
                    <li className="rd-profile-scenario" key={title}>
                      <h4>{title}</h4>
                      <p>{detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
