import { newHires } from "../data";
import { NewHireCard } from "../new-hire-card";

export function NewHiresSection() {
  return (
    <section className="scene section-hires" id="ingresos" data-slide-title="Nuevas caras GTD">
      <div className="container">
        <div className="section-intro">
          <div>
            <p className="overline">
              <span className="mini-star">
                {"✳"}
              </span>
              {" 04 / NUEVOS INGRESOS"}
            </p>
            <h2>
              {"Las mejores ideas"}
              <br />
              <em>
                {"se hacen en equipo."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <p>
              {"Una página reservada para saludar a quienes se suman a la Gerencia de Transformación Digital."}
            </p>
          </div>
        </div>
        <div className="welcome-panel">
          <div className="welcome-ornament" aria-hidden="true">
            {"✳"}
          </div>
          <p className="welcome-stamp">
            {"NUEVAS PERSONAS · NUEVAS HISTORIAS"}
          </p>
          <div id="newHires" className="new-hires">
            {newHires.map((person) => <NewHireCard key={person.name} person={person} />)}
          </div>
          <div id="newHiresEmpty" className="new-hires-empty" hidden>
            <strong>
              {"La próxima historia puede empezar aquí."}
            </strong>
            <p>
              {"Este espacio está listo para recibir a los nuevos integrantes de noviembre. Por ahora, dejamos la puerta abierta y el café preparado ☕."}
            </p>
            <span>
              {"PRÓXIMAMENTE →"}
            </span>
          </div>
          <div className="welcome-scribble" aria-hidden="true" hidden>
            {"Hello"}
            <br />
            {"hola!"}
            <b>
              {"☺"}
            </b>
          </div>
        </div>
      </div>
    </section>
  );
}
