import { EditionImage } from "../edition-image";

export function ChristmasSection() {
  return (
    <section className="scene section-christmas" id="navidad" data-slide-title="Misión Navidad" aria-labelledby="christmasTitle">
      <div className="container">
        <div className="section-intro">
          <div>
            <p className="overline">
              <span className="mini-star" aria-hidden="true">
                {"✳"}
              </span>
              {" EN EQUIPO / PREPARANDO DICIEMBRE"}
            </p>
            <h2 id="christmasTitle">
              {"La Navidad empieza"}
              <br />
              <em>
                {"con una misión."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <p>
              {"Vamos a ponerle nuestro toque a la Navidad de la gerencia. Tu primera misión: traer una caja de regalo decorada."}
            </p>
          </div>
        </div>
        <div className="christmas-panel">
          <figure className="christmas-photo">
            <EditionImage id="christmasImage" src="/assets/2026/11-noviembre/mision/Mis1.avif" width="387" height="516" alt="Cajas de regalo decoradas con papeles de colores y lazos rojos como referencia para la misión navideña" loading="lazy" decoding="async" fallbackSrc="/assets/2026/11-noviembre/mision/navidad-regalos.jpeg" />
            <figcaption>
              {"UN POCO DE PAPEL. MUCHA CREATIVIDAD. "}
              <span aria-hidden="true">
                {"✦"}
              </span>
            </figcaption>
          </figure>
          <div className="christmas-mission">
            <span className="christmas-label">
              {"LA MISIÓN NAVIDEÑA DE GTD ✳"}
            </span>
            <h3>
              {"Una caja, mucha magia."}
              <br />
              <em>
                {"Dale tu toque navideño."}
              </em>
            </h3>
            <div className="mission-deadline" id="missionDeadline" data-deadline="2026-11-16T00:00:00-05:00">
              <div className="mission-deadline-copy">
                <span>
                  {"FECHA MÁXIMA DE ENTREGA"}
                </span>
                <time dateTime="2026-11-15">
                  {"15 de noviembre de 2026"}
                </time>
                <p className="mission-deadline-status" id="missionDeadlineStatus" role="status">
                  {"¡Prepara tu caja y tráela a tiempo!"}
                </p>
              </div>
              <div className="mission-countdown" id="missionCountdown" role="timer" aria-live="off" aria-label="Tiempo restante para entregar la caja">
                <span>
                  <strong data-countdown-unit="days">
                    {"—"}
                  </strong>
                  <small>
                    {"Días"}
                  </small>
                </span>
                <span>
                  <strong data-countdown-unit="hours">
                    {"—"}
                  </strong>
                  <small>
                    {"Horas"}
                  </small>
                </span>
                <span>
                  <strong data-countdown-unit="minutes">
                    {"—"}
                  </strong>
                  <small>
                    {"Min."}
                  </small>
                </span>
                <span>
                  <strong data-countdown-unit="seconds">
                    {"—"}
                  </strong>
                  <small>
                    {"Seg."}
                  </small>
                </span>
              </div>
            </div>
            <ol className="christmas-steps">
              <li>
                <span className="christmas-step-number" aria-hidden="true">
                  {"01"}
                </span>
                <div>
                  <strong>
                    {"Una caja vacía, vestida de regalo."}
                  </strong>
                  <p>
                    {"Decórala a tu estilo: papel, cintas, moños y toda tu creatividad. Tráela vacía."}
                  </p>
                </div>
              </li>
              <li>
                <span className="christmas-step-number" aria-hidden="true">
                  {"02"}
                </span>
                <div>
                  <strong>
                    {"Pequeña caja, gran espíritu."}
                  </strong>
                  <p>
                    {"El tamaño máximo es de "}
                    <b>
                      {"40 cm × 30 cm."}
                    </b>
                  </p>
                </div>
              </li>
            </ol>
            <p className="christmas-reminder">
              <span aria-hidden="true">
                {"✦"}
              </span>
              {" Caja vacía + decoración navideña + máximo 40 cm × 30 cm. ¿Misión lista?"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
