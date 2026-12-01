import { EditionImage } from "../edition-image";

export function MemesSection() {
  return (
    <section className="scene section-memes" id="memes" data-slide-title="La zona de memes">
      <div className="container">
        <div className="section-intro">
          <div>
            <p className="overline">
              <span className="mini-star">
                {"✳"}
              </span>
              {" 10 / HUMOR DE OFICINA"}
            </p>
            <h2>
              {"Porque hasta el"}
              <br />
              <em>
                {"backlog necesita reír."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <span className="aside-symbol">
              {"☺"}
            </span>
            <p>
              {"No soluciona el ticket, pero al menos te hace compañía mientras se despliega a producción."}
            </p>
          </div>
        </div>
        <div className="memes-grid">
          <article className="meme-card">
            <div className="meme-art terminal-art">
              <div className="fake-window">
                <div className="fake-bar">
                  <span>

                  </span>
                  <span>

                  </span>
                  <span>

                  </span>
                  <small>
                    {"deploy / viernes"}
                  </small>
                </div>
                <div className="terminal-body">
                  <p>
                    <b>
                      {"$"}
                    </b>
                    {" npm run deploy"}
                  </p>
                  <p className="green">
                    {"✔ build completed successfully"}
                  </p>
                  <p>
                    <b>
                      {"$"}
                    </b>
                    {" git push origin main"}
                  </p>
                  <p className="red">
                    {"✖ 1.478 tests mysteriously failed"}
                  </p>
                  <p>
                    <b>
                      {"$"}
                    </b>
                    {" git status "}
                    <span className="blinking-cursor">
                      {"▌"}
                    </span>
                  </p>
                </div>
              </div>
              <div className="terminal-sticker">
                {"viernes"}
                <br />
                {"4:59 PM 🫠"}
              </div>
            </div>
            <div className="meme-desc">
              <strong>
                {"Todo se veía bien en mi máquina."}
              </strong>
              <p>
                {"La frase oficial del gremio cuando el viernes toma decisiones por nosotros."}
              </p>
            </div>
          </article>
          <article className="meme-card">
            <div className="meme-art meme-video-art local-video-frame" data-video-frame="">
              <video id="memeVideo" data-local-video="meme" data-autoplay="" controls muted playsInline preload="none" aria-label="Segundo meme en video" aria-describedby="memeVideoStatus">
                {"\n                Tu navegador no admite video HTML5.\n              "}
              </video>
              <div className="video-notice" id="memeVideoStatus" role="status" hidden>

              </div>
              <button className="video-play-button" type="button" data-video-play="" hidden>
                {"Reproducir video "}
                <span aria-hidden="true">
                  {"▶"}
                </span>
              </button>
            </div>
            <div className="meme-desc">
              <strong>
                {"Este merece darle play."}
              </strong>
              <p>
                {"Una pausa, un video y otra razón para reírnos juntos."}
              </p>
            </div>
          </article>
          <article className="meme-card">
            <div className="meme-art custom-meme-art">
              <EditionImage id="thirdMemeImage" alt="Meme sobre un supuesto cambio chiquito que termina siendo un despliegue enorme" loading="eager" decoding="async" src="/assets/2026/11-noviembre/memes/Mem3.jpg" fallbackSrc="/assets/2026/11-noviembre/memes/respaldo.svg" />
            </div>
            <div className="meme-desc">
              <strong>
                {"“Es un cambio chiquito”, dijeron."}
              </strong>
              <p>
                {"Y de repente aparecieron 12 integraciones y una reunión urgente."}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
