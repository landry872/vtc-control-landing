import { links } from "../links.js";

export function Contact({ t }) {
  function validateRequiredText(event) {
    const field = event.currentTarget;
    field.setCustomValidity(field.value.trim() ? "" : t.contactEmpty);
  }

  function openContactMessage(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name").trim();
    const email = data.get("email").trim();
    const message = data.get("message").trim();
    const sender = email ? `${name} (${email})` : name;
    const subject = encodeURIComponent(t.contactSubject);
    const body = encodeURIComponent(`${sender}\r\n\r\n${message.replace(/\r?\n/g, "\r\n")}`);
    window.location.href = `${links.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="rd-contact"
      aria-labelledby="contact-title"
      tabIndex={-1}
    >
      <div className="rd-wrap rd-contact-layout">
        <div className="rd-contact-intro">
          <h2 id="contact-title">{t.contactTitle}</h2>
          <p>{t.contactIntro}</p>
        </div>
        <form
          className="rd-contact-form"
          aria-labelledby="contact-title"
          onSubmit={openContactMessage}
        >
          <label>
            {t.contactName}
            <input
              name="name"
              autoComplete="name"
              maxLength={120}
              onChange={validateRequiredText}
              required
            />
          </label>
          <label>
            {t.contactEmail}
            <input name="email" type="email" autoComplete="email" maxLength={254} />
          </label>
          <label>
            {t.contactMessage}
            <textarea
              name="message"
              rows={5}
              maxLength={1000}
              onChange={validateRequiredText}
              required
            />
          </label>
          <button
            type="submit"
            className="rd-btn rd-btn-y"
            aria-describedby="contact-hint"
          >
            {t.contactSubmit}
          </button>
          <p id="contact-hint">{t.contactHint}</p>
        </form>
      </div>
    </section>
  );
}
