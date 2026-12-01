import { recommendations } from "../data";
import { RecommendationCard } from "../recommendation-card";

export function MusicSection() {
  return (
    <section className="scene scene-recommend scene-musica" id="musica" data-slide-title="En audífonos">
      <div className="container">
        <div className="recommend-intro section-intro">
          <div>
            <p className="overline">
              <span className="mini-star">
                {"✳"}
              </span>
              {" LA PAUSA RECOMENDADA "}
              <span className="seq">
                {"/ 03 DE 04"}
              </span>
            </p>
            <h2>
              {"Para subir el volumen."}
              <br />
              <em>
                {"En audífonos."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <p>
              {"Tres pistas, tres estados de ánimo. Cero reuniones involucradas."}
            </p>
            <div className="category-jumps" aria-label="Explorar recomendaciones">
              <a href="#cine">
                {"Cine"}
              </a>
              <a href="#juegos">
                {"Juegos"}
              </a>
              <a href="#gta6" className="gta-category-link">
                {"GTA VI ✳"}
              </a>
              <a href="#musica" aria-current="page">
                {"Música"}
              </a>
              <a href="#medellin">
                {"Medellín"}
              </a>
            </div>
          </div>
        </div>
        <div className="recommend-grid">
          {recommendations.musica.map((pick) => <RecommendationCard key={pick.title} pick={pick} />)}
        </div>
      </div>
    </section>
  );
}
