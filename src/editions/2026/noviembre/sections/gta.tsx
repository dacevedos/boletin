import { EditionImage } from "../edition-image";

export function GtaSection() {
  return (
    <section className="scene section-gta" id="gta6" data-slide-title="Especial GTA VI" data-date="2026-11-19">
      <div className="container">
        <div className="gta-heading">
          <div>
            <p className="overline">
              <span className="gta-spark">
                {"✳"}
              </span>
              {" ALERTA DE VICE CITY · ESPECIAL NOVIEMBRE"}
            </p>
            <h2>
              {"Se viene el "}
              <em>
                {"VI."}
              </em>
              <br />
              <span>
                {"Y la agenda lo sabe."}
              </span>
            </h2>
          </div>
          <div className="gta-launch-box" aria-label="Fecha anunciada de lanzamiento">
            <span className="gta-label">
              {"FECHA OFICIAL ANUNCIADA"}
            </span>
            <time className="gta-launch-date" dateTime="2026-11-19">
              {"19 NOV "}
              <span>
                {"2026"}
              </span>
            </time>
            <span className="gta-label">
              {"PS5 · XBOX SERIES X|S "}
              <span className="gta-now-tag" id="gtaTodayTag" hidden>
                {"ES HOY ✳"}
              </span>
            </span>
          </div>
        </div>
        <div className="gta-layout">
          <div className="gta-showcase">
            <div className="gta-poster">
              <div className="gta-image-fallback" aria-hidden="true">
                <span>
                  {"VICE"}
                  <br />
                  {"CITY"}
                </span>
                <b>
                  {"VI"}
                </b>
              </div>
              <EditionImage src="/assets/2026/11-noviembre/especial-gta-vi/Poster.jpg" alt="Arte promocional oficial de GTA VI con Jason y Lucía en Vice City" loading="eager" decoding="async" referrerPolicy="no-referrer" />
              <div className="gta-poster-ribbon">
                {"MIAMI VIBES / MODO HISTORIA"}
              </div>
            </div>
            <div className="gta-poster-caption">
              <span>
                {"ROCKSTAR GAMES"}
              </span>
              <span>
                {"VICE CITY · LEONIDA ↗"}
              </span>
            </div>
          </div>
          <div className="gta-side">
            <div className="gta-factline">
              <div className="gta-count-box">
                <strong id="gtaCountdown" aria-live="off">
                  {"—"}
                </strong>
                <span id="gtaCountdownLabel">
                  {"DÍAS PARA EL 19 NOV"}
                </span>
              </div>
              <div className="gta-fact">
                <span>
                  {"PROTAGONISTAS"}
                </span>
                <strong>
                  {"Jason y Lucía"}
                </strong>
                <small>
                  {"Un golpe fallido. Una conspiración enorme."}
                </small>
              </div>
              <div className="gta-fact">
                <span>
                  {"DESTINO"}
                </span>
                <strong>
                  {"Vice City"}
                </strong>
                <small>
                  {"El estado ficticio de Leonida."}
                </small>
              </div>
            </div>
            <div className="gta-memes-header">
              <span className="gta-small-star">
                {"✱"}
              </span>
              <h3>
                {"Pronóstico de oficina"}
              </h3>
              <span>
                {"100% HUMOR, 0% EXCUSAS OFICIALES"}
              </span>
            </div>
            <div className="gta-meme-grid">
              <article className="gta-meme">
                <div className="gta-meme-icon">
                  {"🩺"}
                </div>
                <p className="gta-meme-tag">
                  {"RR. HH. / 19 NOV"}
                </p>
                <strong>
                  {"“¿Por qué tantas incapacidades hoy?”"}
                </strong>
                <p>
                  {"Es que hay un brote sospechoso de "}
                  <b>
                    {"Vice City."}
                  </b>
                </p>
              </article>
              <article className="gta-meme">
                <div className="gta-meme-icon">
                  {"🏖️"}
                </div>
                <p className="gta-meme-tag">
                  {"SOLICITUD DE VACACIONES"}
                </p>
                <strong>
                  {"Del 19 al 23 de noviembre."}
                </strong>
                <p>
                  {"Motivo: "}
                  <b>
                    {"asuntos urgentes en Leonida."}
                  </b>
                </p>
              </article>
              <article className="gta-meme">
                <div className="gta-meme-icon">
                  {"💬"}
                </div>
                <p className="gta-meme-tag">
                  {"ESTADO EN TEAMS"}
                </p>
                <strong>
                  {"“Vuelvo en cinco minutos”."}
                </strong>
                <p>
                  {"Última conexión: hace "}
                  <b>
                    {"cinco estrellas."}
                  </b>
                </p>
              </article>
            </div>
            <div className="gta-bottom">
              <p>
                <b>
                  {"La ficha:"}
                </b>
                {" aventura de mundo abierto, desarrollada por Rockstar Games. La versión de PC todavía no tiene fecha oficial anunciada."}
              </p>
              <a href="https://www.rockstargames.com/VI" target="_blank" rel="noopener noreferrer">
                {"VER EL SITIO OFICIAL "}
                <span>
                  {"↗"}
                </span>
              </a>
            </div>
          </div>
        </div>
        <p className="gta-disclaimer">
          {"*El contador marca días hasta el 19 de noviembre en Colombia, no la hora exacta de desbloqueo. Los memes son bromas de oficina."}
        </p>
      </div>
    </section>
  );
}
