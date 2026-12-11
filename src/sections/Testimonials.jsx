export function Testimonials({ t, testiList }) {
  const total = String(testiList.length).padStart(2, "0");

  return (
    <section
      id="temoignages"
      className="rd-testimonials"
      aria-labelledby="testimonials-title"
      style={{ "--quote-count": testiList.length }}
    >
      <div className="rd-section rd-testimonials-stage">
        <div className="rd-wrap">
          <h2 id="testimonials-title" className="rd-testimonials-title">{t.resTitle}</h2>
          <div className="rd-testimonial-list">
            {testiList.map((q, index) => (
              <figure className="rd-testimonial" key={q.name}>
                <figcaption className="rd-testimonial-author">
                  <img src={q.photo} alt={q.alt} loading="lazy" decoding="async" />
                  <div>
                    <strong>{q.name}</strong>
                    <span>{q.role}</span>
                  </div>
                </figcaption>
                <div className="rd-testimonial-body">
                  <svg className="rd-testimonial-mark" width="44" height="36" viewBox="0 4 24 16" fill="currentColor" aria-hidden="true">
                    <path d="M4 18v-5.2C4 8.6 6.2 5.8 10 5l.8 1.9C8.6 7.7 7.6 9 7.4 11H10v7H4Zm10 0v-5.2C14 8.6 16.2 5.8 20 5l.8 1.9c-2.2.8-3.2 2.1-3.4 4.1H20v7h-6Z" />
                  </svg>
                  <blockquote className="rd-testimonial-quote">
                    {q.quote.split(/(\s+)/).map((part, i) =>
                      i % 2 ? part : <span key={i} style={{ "--quote-word": i / 2 }}>{part}</span>,
                    )}
                  </blockquote>
                  <div className="rd-testimonial-progress" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")} / {total}</span>
                    <span className="rd-testimonial-track"><i /></span>
                  </div>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
