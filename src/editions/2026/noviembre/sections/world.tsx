
export function WorldSection() {
  return (
    <section className="scene section-world" id="mundo" data-slide-title="Un noviembre global">
      <div className="container">
        <div className="section-intro">
          <div>
            <p className="overline">
              <span className="mini-star">
                {"✳"}
              </span>
              {" 01 / EL MUNDO EN NOVIEMBRE"}
            </p>
            <h2>
              {"El planeta tiene"}
              <br />
              <em>
                {"agenda llena."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <span className="aside-symbol">
              {"◎"}
            </span>
            <p>
              {"Luces, ciencia, clima y conversaciones que atraviesan fronteras. Este mes hay motivos para mirar afuera."}
            </p>
          </div>
        </div>
        <div className="world-grid">
          <article className="world-event event-special" data-date="2026-11-08">
            <div className="event-upper">
              <time className="event-date" dateTime="2026-11-08">
                {"08 NOV"}
              </time>
              <span>
                {"✦"}
              </span>
            </div>
            <h3>
              {"Diwali"}
            </h3>
            <p>
              {"El festival de las luces celebra nuevos comienzos."}
            </p>
            <span className="event-bottom">
              {"CULTURA · LUZ"}
            </span>
          </article>
          <article className="world-event" data-date-from="2026-11-09" data-date-to="2026-11-20">
            <div className="event-upper">
              <time className="event-date" dateTime="2026-11-09">
                {"09—20 NOV"}
              </time>
              <span>
                {"◉"}
              </span>
            </div>
            <h3>
              {"COP31"}
            </h3>
            <p>
              {"Antalya conversa sobre clima, compromisos y acción."}
            </p>
            <span className="event-bottom">
              {"PLANETA · FUTURO"}
            </span>
          </article>
          <article className="world-event" data-date="2026-11-10">
            <div className="event-upper">
              <time className="event-date" dateTime="2026-11-10">
                {"10 NOV"}
              </time>
              <span>
                {"✳"}
              </span>
            </div>
            <h3>
              {"Ciencia"}
            </h3>
            <p>
              {"El conocimiento también merece un día de celebración."}
            </p>
            <span className="event-bottom">
              {"CURIOSIDAD"}
            </span>
          </article>
          <article className="world-event" data-date="2026-11-16">
            <div className="event-upper">
              <time className="event-date" dateTime="2026-11-16">
                {"16 NOV"}
              </time>
              <span>
                {"↗"}
              </span>
            </div>
            <h3>
              {"Tolerancia"}
            </h3>
            <p>
              {"Convivir con miradas distintas es una forma de avanzar."}
            </p>
            <span className="event-bottom">
              {"CONVIVENCIA"}
            </span>
          </article>
          <article className="world-event" data-date="2026-11-20">
            <div className="event-upper">
              <time className="event-date" dateTime="2026-11-20">
                {"20 NOV"}
              </time>
              <span>
                {"♡"}
              </span>
            </div>
            <h3>
              {"Infancia"}
            </h3>
            <p>
              {"El futuro necesita espacio para todas las voces."}
            </p>
            <span className="event-bottom">
              {"DERECHOS"}
            </span>
          </article>
          <article className="world-event" data-date="2026-11-21">
            <div className="event-upper">
              <time className="event-date" dateTime="2026-11-21">
                {"21 NOV"}
              </time>
              <span>
                {"▣"}
              </span>
            </div>
            <h3>
              {"Televisión"}
            </h3>
            <p>
              {"Las pantallas cambian. Las historias siguen conectándonos."}
            </p>
            <span className="event-bottom">
              {"MEDIOS"}
            </span>
          </article>
          <article className="world-event" data-date="2026-11-27">
            <div className="event-upper">
              <time className="event-date" dateTime="2026-11-27">
                {"27 NOV"}
              </time>
              <span>
                {"↘"}
              </span>
            </div>
            <h3>
              {"Black Friday"}
            </h3>
            <p>
              {"Un recordatorio de comparar antes de hacer clic."}
            </p>
            <span className="event-bottom">
              {"COMERCIO"}
            </span>
          </article>
          <article className="world-event" data-date="2026-11-30">
            <div className="event-upper">
              <time className="event-date" dateTime="2026-11-30">
                {"30 NOV"}
              </time>
              <span>
                {"⌁"}
              </span>
            </div>
            <h3>
              {"Cyber Monday"}
            </h3>
            <p>
              {"Ofertas sí. Contraseñas débiles, mejor no."}
            </p>
            <span className="event-bottom">
              {"DIGITAL"}
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}
