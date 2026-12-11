const logos = [
  ["Urban Drivers", "/assets/partner-urban-drivers.svg"],
  ["Yfleet Partner", "/assets/partner-yfleet.svg"],
  ["Orange", "/assets/partner-orange.svg"],
  ["Yango", "/assets/partner-yango.png"],
];

export function Partners({ title }) {
  return (
    <section className="rd-partners" aria-labelledby="partners-title">
      <p id="partners-title">{title}</p>
      <div className="rd-partners-window">
        <div className="rd-partners-track">
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} className="rd-partners-logos" aria-hidden={duplicate || undefined}>
              {logos.map(([name, src]) => (
                <li key={name}><img src={src} alt={duplicate ? "" : name} decoding="async" /></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
