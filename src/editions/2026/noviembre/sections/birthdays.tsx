import { birthdays } from "../data";
import { BirthdayCard } from "../birthday-card";

export function BirthdaysSection() {
  return (
    <section className="scene section-birthdays" id="cumples" data-slide-title="Cumpleaños del mes">
      <div className="birthday-confetti-layer" id="birthdayConfettiLayer" aria-hidden="true">

      </div>
      <div className="container">
        <div className="section-intro">
          <div>
            <p className="overline">
              <span className="mini-star">
                {"✳"}
              </span>
              {" 09 / CUMPLEAÑOS"}
            </p>
            <h2>
              {"Seis razones para"}
              <br />
              <em>
                {"partir torta."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <span className="aside-symbol">
              {"🎉"}
            </span>
            <p>
              {"El 11 de noviembre hay doble celebración. Sí, tenemos dos Wilmar y muchas ganas de festejar."}
            </p>
          </div>
        </div>
        <div className="birthday-today-ribbon" id="birthdayTodayRibbon" hidden aria-live="polite">
          <span>
            {"🎈 HOY EN GTD"}
          </span>
          <strong id="birthdayTodayNames">

          </strong>
          <button type="button" id="birthdayPartyButton">
            {"¡Que empiece la fiesta! ✨"}
          </button>
        </div>
        <div className="birthday-grid">
          {birthdays.map((person) => <BirthdayCard key={person.key} person={person} />)}
        </div>
      </div>
    </section>
  );
}
