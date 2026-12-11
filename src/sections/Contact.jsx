import { useLayoutEffect, useRef, useState } from "react";
import { ButtonArrow } from "../components.jsx";
import { links } from "../links.js";

const assurances = [
  "M12 22s7-3 7-8V5l-7-3-7 3v9c0 5 7 8 7 8ZM9 12l2 2 4-4",
  "M7 11l3 3 7-7M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9",
  "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 10h.01",
];

export function Contact({ t, preset }) {
  const messageField = useRef(null);
  const appliedPreset = useRef("");
  const [draft, setDraft] = useState(null);

  useLayoutEffect(() => {
    if (!preset) return;

    const field = messageField.current;
    const previous = appliedPreset.current;
    const value = field.value;
    const notes = previous && (value === previous || value.startsWith(previous + "\n\n"))
      ? value.slice(previous.length).trimStart()
      : value;
    field.value = [preset.message, notes].filter(Boolean).join("\n\n");
    appliedPreset.current = preset.message;
    setDraft(null);
  }, [preset]);

  function validateName(event) {
    const field = event.currentTarget;
    field.setCustomValidity(field.value.trim() ? "" : t.contactEmpty);
  }

  function openContactMessage(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name").trim();
    const phone = data.get("phone").trim();
    const digits = phone.replace(/\D/g, "");
    if (!name) {
      form.elements.name.setCustomValidity(t.contactEmpty);
      form.elements.name.reportValidity();
      return;
    }
    if (digits.length < 4 || digits.length > 15 || !/^[0-9 ().-]+$/.test(phone)) {
      form.elements.phone.setCustomValidity(t.contactPhoneInvalid);
      form.elements.phone.reportValidity();
      return;
    }

    const fields = [
      [t.contactName, name],
      [t.contactPhone, `+${data.get("dialCode").replace(/^\+/, "")} ${phone}`],
      [t.contactCompany, data.get("company").trim()],
      [t.contactFleet, data.get("fleet")],
      [t.contactCity, data.get("city").trim()],
    ];
    const message = data.get("message").trim();
    const details = fields.filter(([, value]) => value).map(([label, value]) => `${label} : ${value}`);
    if (message) details.push("", `${t.contactMessage} :`, message.replace(/\r?\n/g, "\r\n"));

    const subject = encodeURIComponent(t.contactSubject);
    const body = encodeURIComponent(details.join("\r\n"));
    const href = `${links.email}?subject=${subject}&body=${body}`;
    setDraft({ href, sent: false });
    window.location.href = href;
  }

  return (
    <section id="contact" className="rd-section rd-contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="rd-wrap rd-contact-layout">
        <div className="rd-contact-intro">
          <h2 id="contact-title">{t.contactTitle}</h2>
          <p>{t.contactIntro}</p>
          <ul className="rd-contact-assurances" role="list">
            {t.contactAssurances.map((text, index) => (
              <li key={text}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={assurances[index]} />
                </svg>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <form
          className="rd-contact-form"
          aria-labelledby="contact-title"
          onChange={() => draft && setDraft(null)}
          onSubmit={openContactMessage}
        >
          <label>
            {t.contactName}*
            <input name="name" autoComplete="name" maxLength={120} onChange={validateName} required />
          </label>
          <div className="rd-contact-pair">
            <fieldset className="rd-contact-phone">
              <legend>{t.contactPhone}*</legend>
              <div>
                <input
                  name="dialCode"
                  aria-label={t.contactDialCode}
                  type="tel"
                  autoComplete="tel-country-code"
                  defaultValue="+225"
                  pattern={String.raw`\+?[0-9]{1,4}`}
                  maxLength={5}
                  required
                />
                <input
                  name="phone"
                  aria-label={t.contactPhone}
                  type="tel"
                  autoComplete="tel-national"
                  maxLength={24}
                  onChange={(event) => event.currentTarget.setCustomValidity("")}
                  required
                />
              </div>
            </fieldset>
            <label>
              {t.contactCompany} {t.contactOptional}
              <input name="company" autoComplete="organization" maxLength={150} />
            </label>
          </div>
          <div className="rd-contact-pair">
            <label>
              {t.contactFleet}*
              <select name="fleet" defaultValue="" required>
                <option value="" disabled>{t.contactFleetPrompt}</option>
                {t.contactFleetOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            <label>
              {t.contactCity} {t.contactOptional}
              <input name="city" autoComplete="address-level2" maxLength={100} />
            </label>
          </div>
          <label>
            {t.contactMessage} {t.contactOptional}
            <textarea ref={messageField} name="message" rows={4} maxLength={1000} />
          </label>
          <button type="submit" className="rd-btn rd-btn-y">
            {t.contactSubmit}<ButtonArrow />
          </button>
          <div className="rd-contact-status" aria-live="polite">
            {draft && (
              draft.sent ? (
                <p>{t.contactThanks}</p>
              ) : (
                <>
                  <p>{t.contactHandoff}</p>
                  <div className="rd-contact-handoff">
                    <a href={draft.href}>{t.contactOpenEmail}</a>
                    <button type="button" onClick={() => setDraft({ ...draft, sent: true })}>{t.contactConfirm}</button>
                  </div>
                </>
              )
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
