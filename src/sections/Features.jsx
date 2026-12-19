import { useState } from "react";
import { CheckItem, CheckIcon, Icon } from "../components.jsx";
import { BrandLogo } from "../BrandLogo.jsx";

const demo = {
  fr: {
    zone: "Sortie de zone · LT 482 AB",
    trip: "Course importée depuis Yango",
    payment: "Versement rapproché",
  },
  en: {
    zone: "Geofence exit · LT 482 AB",
    trip: "Trip imported from Yango",
    payment: "Payment reconciled",
  },
};

function ProductCapture({ name, alt, compact = false }) {
  return (
    <img className={compact ? "rd-product-capture rd-product-compact" : "rd-product-capture"}
      src={`/assets/product/${name}.webp`} alt={alt} loading="lazy" decoding="async" />
  );
}

function FinanceCapture({ en }) {
  const [screen, setScreen] = useState("revenues");
  const screens = [
    { id: "revenues", label: en ? "Payments" : "Encaissement",
      alt: en ? "VTC Control payments: amounts collected and still due (sample data)." : "Écran Encaissement de VTC Control : sommes encaissées et montants à recouvrer (données d’exemple)." },
    { id: "treasury", label: en ? "Treasury" : "Trésorerie",
      alt: en ? "VTC Control treasury: balances, accounts and cash flow. Amounts are hidden." : "Écran Trésorerie de VTC Control : soldes, comptes, caisses et mouvements. Les montants sont masqués." },
  ];
  const selected = screens.find(({ id }) => id === screen);
  return (
    <div className="rd-finance-capture">
      <div className="rd-finance-toggle" role="group" aria-label={en ? "Finance screens" : "Écrans financiers"}>
        {screens.map(({ id, label }) => (
          <button type="button" key={id} aria-pressed={screen === id} onClick={() => setScreen(id)}>
            {label}
          </button>
        ))}
      </div>
      <ProductCapture name={screen} alt={selected.alt} />
    </div>
  );
}

function FleetMap({ t, copy }) {
  return (
    <div className="rd-feature-map">
      <img src="/assets/6be6bd0aefcde752a34367f3ee2a679b.webp" alt={t.bDalt} loading="lazy" />
      <span className="rd-ping" aria-hidden="true" style={{ top: "30%", left: "60%" }} />
      <span className="rd-ping" aria-hidden="true" style={{ top: "55%", left: "72%", animationDelay: ".8s" }} />
      <span className="rd-ping" aria-hidden="true" style={{ top: "70%", left: "34%", animationDelay: "1.5s" }} />
      <div className="rd-map-notice rd-demo-in"><span aria-hidden="true" />{copy.zone}</div>
    </div>
  );
}

function YangoMockup({ copy, icon }) {
  return (
    <div className="rd-yango-demo">
      <img className="rd-yango-photo" src="/assets/feature-yango-abidjan.jpg" alt="" loading="lazy" />
      <div className="rd-yango-brand">
        <img src="/assets/partner-yango.png" alt="Yango" />
        <Icon path={icon} size={19} />
        <BrandLogo style={{ width: 99, height: 24 }} />
      </div>
      <div className="rd-yango-events">
        <div className="rd-demo-in"><CheckIcon />{copy.trip}</div>
        <div className="rd-demo-in"><CheckIcon />{copy.payment}</div>
      </div>
    </div>
  );
}

export function Features({ en, icSync, t }) {
  const copy = demo[en ? "en" : "fr"];
  const visuals = [
    <FinanceCapture en={en} />,
    <ProductCapture name="margins" alt={en
      ? "VTC Control margins by vehicle, including amounts and rates (sample data)."
      : "Écran Marge par véhicule de VTC Control : montants et taux de marge (données d’exemple)."} />,
    <ProductCapture name="maintenance" compact alt={en
      ? "VTC Control maintenance board with two reported breakdowns (sample data)."
      : "Tableau de maintenance de VTC Control avec deux pannes signalées (données d’exemple)."} />,
    <ProductCapture name="work-conditions" compact alt={en
      ? "VTC Control work condition with daily target, working days and late penalties (sample data)."
      : "Une condition de travail dans VTC Control avec l’objectif journalier, les jours de travail et les pénalités (données d’exemple)."} />,
    <FleetMap t={t} copy={copy} />,
    <YangoMockup copy={copy} icon={icSync} />,
    <ProductCapture name="cassy" compact alt={en
      ? "Cassy’s interface showing example questions about the fleet."
      : "Interface de Cassy avec des exemples de questions sur la flotte."} />,
  ];
  const productIcons = { 2: "maintenance", 3: "check", 4: "gps" };
  const spans = [7, 5, 5, 3, 4, 6, 6];

  return (
    <section id="fonctionnalites" tabIndex={-1} className="rd-section rd-features" aria-labelledby="features-title">
      <div className="rd-wrap">
        <div className="rd-features-heading" data-rv="">
          <h2 id="features-title" className="rd-features-title">{t.featuresTitle}</h2>
        </div>
        <div className="rd-feature-grid">
          {t.featureTiles.map(({ title, emphasis, points, description }, index) => (
            <article
              key={title}
              className="rd-tile rd-feature-tile"
              data-dark={index < 2 ? "" : undefined}
              data-rv=""
              style={{ "--feature-span": spans[index] }}
            >
              <div className="rd-feature-copy">
                <h3 className="rd-feature-title">
                  {productIcons[index] && <img className="rd-product-icon" src={`/assets/product/icon-${productIcons[index]}.svg`} alt="" />}
                  {title}{emphasis && <> <span>{emphasis}</span></>}
                </h3>
                {points && (
                  <ul className="rd-feature-checks">
                    {points.map((point) => (
                      <li key={point}><CheckItem label={point} onDark={index < 2} /></li>
                    ))}
                  </ul>
                )}
                {description && <p>{description}</p>}
              </div>
              <div className="rd-feature-mockup">{visuals[index]}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
