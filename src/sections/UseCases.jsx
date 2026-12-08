export function UseCases({ t }) {
  return (
    <section
      id="cas-usage"
      className="rd-section rd-use-cases"
      aria-labelledby="use-cases-title"
    >
      <div className="rd-wrap">
        <div className="rd-use-cases-heading">
          <p>{t.useCasesLabel}</p>
          <h2 id="use-cases-title">{t.useCasesTitle}</h2>
        </div>
        <div className="rd-use-case-grid">
          {t.useCasesByRole.map(({ role, scenarios }) => (
            <article className="rd-use-case-card" key={role}>
              <h3>{role}</h3>
              <ul role="list">
                {scenarios.map(([title, detail]) => (
                  <li key={title}>
                    <h4>{title}</h4>
                    <p>{detail}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
