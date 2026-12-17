import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { ButtonArrow, Icon } from "../components.jsx";
import { links } from "../links.js";
import { phoneCountries, priorityCountryCount } from "../phoneCountries.js";
import { SelectField } from "../SelectField.jsx";

const assuranceIcons = [
  "M3 14h3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a9 9 0 0 1 18 0v6a4 4 0 0 1-4 4h-3m7-8h-3a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1",
  "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 10h.01",
  "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
];

export function Contact({ t, en, preset }) {
  const messageField = useRef(null);
  const appliedPreset = useRef("");
  const fleetTrigger = useRef(null);
  const [draft, setDraft] = useState(null);
  const [country, setCountry] = useState("CI");
  const [fleet, setFleet] = useState("");
  const [fleetInvalid, setFleetInvalid] = useState(false);
  const countries = useMemo(() => phoneCountries(en ? "en" : "fr"), [en]);
  const fleetOptions = t.contactFleetOptions.map((label, index) => ({ label, value: String(index) }));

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
    if (fleet === "") {
      setFleetInvalid(true);
      fleetTrigger.current.focus();
      return;
    }

    const fields = [
      [t.contactName, name],
      [t.contactPhone, `+${data.get("dialCode").replace(/^\+/, "")} ${phone}`],
      [t.contactCompany, data.get("company").trim()],
      [t.contactFleet, t.contactFleetOptions[Number(data.get("fleet"))]],
      [t.contactVehicle, data.get("vehicle").trim()],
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
                <span className="rd-assurance-icon"><Icon path={assuranceIcons[index]} /></span>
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
                <SelectField name="dialCode" label={t.contactDialCode} options={countries} value={country}
                  onChange={(value) => { setCountry(value); setDraft(null); }} priorityCount={priorityCountryCount}
                  searchLabel={en ? "Country or calling code" : "Pays ou indicatif"}
                  emptyLabel={en ? "No countries found." : "Aucun pays trouvé."} />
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
            <fieldset className="rd-contact-fleet">
              <legend>{t.contactFleet}*</legend>
              <SelectField name="fleet" label={t.contactFleet} options={fleetOptions} value={fleet}
                placeholder={t.contactFleetPrompt} triggerRef={fleetTrigger} invalid={fleetInvalid}
                onChange={(value) => { setFleet(value); setFleetInvalid(false); setDraft(null); }} />
              {fleetInvalid && <p className="rd-select-error" role="alert">{t.contactFleetPrompt}.</p>}
            </fieldset>
            <label>
              {t.contactVehicle} {t.contactOptional}
              <input name="vehicle" maxLength={120} />
            </label>
          </div>
          <label>
            {t.contactCity} {t.contactOptional}
            <input name="city" autoComplete="address-level2" maxLength={100} />
          </label>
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
