import { useState } from "react";
import { links } from "../links.js";

export function Profiles({ t }) {
  const [selected, setSelected] = useState(0);
  const profile = t.profiles[selected];

  return (
    <section
      id="parcours"
      className="rd-section rd-profiles"
      aria-labelledby="profiles-title"
    >
      <div className="rd-wrap">
        <h2 id="profiles-title">{t.profilesTitle}</h2>
        <div
          className="rd-profile-choices"
          role="group"
          aria-label={t.profilesRoleLabel}
        >
          {t.profiles.map(({ role }, index) => (
            <label key={index} className="rd-profile-choice">
              <input
                type="radio"
                name="fleet-profile"
                checked={selected === index}
                onChange={() => setSelected(index)}
                aria-controls="profile-path"
              />
              {role}
            </label>
          ))}
        </div>
        <div
          id="profile-path"
          className="rd-profile-panel"
          role="region"
          aria-labelledby="profile-path-title"
        >
          <div>
            <h3 id="profile-path-title" aria-live="polite">{profile.title}</h3>
            <p>{profile.intro}</p>
            <a href={links.contact}>{profile.action}</a>
          </div>
          <ol>
            {profile.steps.map(([task, explanation]) => (
              <li key={task}>
                <h4>{task}</h4>
                <p>{explanation}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
