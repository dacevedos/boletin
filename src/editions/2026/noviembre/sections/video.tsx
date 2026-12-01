
export function VideoSection() {
  return (
    <section className="scene section-video" id="video" data-slide-title="Soluciones GTD" data-wait-for-video="" aria-labelledby="closingVideoTitle">
      <div className="container">
        <div className="section-intro">
          <div>
            <p className="overline">
              <span className="mini-star" aria-hidden="true">
                {"✳"}
              </span>
              {" ANTES DE DESPEDIRNOS / DALE PLAY"}
            </p>
            <h2 id="closingVideoTitle">
              {"Hay cosas que se cuentan"}
              <br />
              <em>
                {"mejor en video."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <p>
              {"Un momento para hacer una pausa y compartir otra mirada."}
            </p>
          </div>
        </div>
        <div className="feature-video-panel">
          <div className="feature-video-bar">
            <span>
              {"GTD / EN PRIMERA FILA"}
            </span>
            <span aria-hidden="true">
              {"● ● ●"}
            </span>
          </div>
          <div className="feature-video-frame local-video-frame" data-video-frame="">
            <video id="closingVideo" data-local-video="cierre" data-autoplay="" data-playback-rate="1.5" controls muted playsInline preload="none" aria-label="Video de soluciones de la gerencia" aria-describedby="closingVideoStatus">
              {"\n              Tu navegador no admite video HTML5.\n            "}
            </video>
            <div className="video-notice" id="closingVideoStatus" role="status" hidden>

            </div>
            <button className="video-play-button" type="button" data-video-play="" hidden>
              {"Reproducir video "}
              <span aria-hidden="true">
                {"▶"}
              </span>
            </button>
          </div>
          <div className="video-seek-controls">
            <label htmlFor="closingVideoSeek">
              {"Avance del video"}
            </label>
            <input id="closingVideoSeek" type="range" min="0" max="0" step="0.1" defaultValue="0" disabled aria-controls="closingVideo" aria-valuetext="Cargando duración del video" />
            <output id="closingVideoTime" htmlFor="closingVideoSeek" aria-live="off">
              {"0:00 / —"}
            </output>
          </div>
          <p className="feature-video-caption">
            {"Una pausa para mirar juntos."}
          </p>
        </div>
      </div>
    </section>
  );
}
