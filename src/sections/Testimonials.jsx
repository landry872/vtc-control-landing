function PortraitCard({ quote, number, decorative = false }) {
  return (
    <>
      <div className="rd-testimonial-card-bar">
        <span>{quote.company}</span>
        <span>{number}</span>
      </div>
      <img src={quote.photo} alt={decorative ? "" : quote.alt} loading="lazy" decoding="async" />
    </>
  );
}

export function Testimonials({ t, testiList }) {
  const number = (index) => String(index + 1).padStart(2, "0");

  return (
    <section
      id="temoignages"
      className="rd-testimonials"
      aria-labelledby="testimonials-title"
      style={{ "--testimonial-count": testiList.length }}
    >
      <div className="rd-section rd-testimonials-stage">
        <div className="rd-wrap">
          <h2 id="testimonials-title" className="rd-testimonials-title">{t.resTitle}</h2>
          <div className="rd-testimonials-layout">
            <div className="rd-testimonial-stack" aria-hidden="true">
              {testiList.map((quote, index) => (
                <div className="rd-testimonial-photo rd-testimonial-stacked" key={quote.name}>
                  <PortraitCard quote={quote} number={number(index)} decorative />
                </div>
              ))}
            </div>

            <ol className="rd-testimonial-list" role="list">
              {testiList.map((quote, index) => (
                <li className="rd-testimonial" key={quote.name} data-active={index === 0 || undefined}>
                  <div className="rd-testimonial-photo rd-testimonial-inline">
                    <PortraitCard quote={quote} number={number(index)} />
                  </div>
                  <div className="rd-testimonial-content">
                    <div className="rd-testimonial-heading">
                      <span className="rd-testimonial-number" aria-hidden="true">{number(index)}</span>
                      <h3>{quote.name}</h3>
                      <span className="rd-testimonial-company">{quote.company}</span>
                    </div>
                    <div className="rd-testimonial-detail">
                      <div>
                        <p className="rd-testimonial-role">{quote.role}</p>
                        <blockquote>{quote.quote}</blockquote>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
