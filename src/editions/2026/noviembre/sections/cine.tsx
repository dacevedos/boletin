import { recommendations } from "../data";
import { RecommendationCard } from "../recommendation-card";

export function MoviesSection() {
  return (
    <section className="scene scene-recommend scene-cine" id="cine" data-slide-title="Películas">
      <div className="container">
        <div className="recommend-intro section-intro">
          <div>
            <p className="overline">
              <span className="mini-star">
                {"✳"}
              </span>
              {" LA PAUSA RECOMENDADA "}
              <span className="seq">
                {"/ 01 DE 04"}
              </span>
            </p>
            <h2>
              {"Para ver con calma."}
              <br />
              <em>
                {"Películas."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <p>
              {"Tres historias que dejan algo después de los créditos."}
            </p>
            <div className="category-jumps" aria-label="Explorar recomendaciones">
              <a href="#cine" aria-current="page">
                {"Cine"}
              </a>
              <a href="#juegos">
                {"Juegos"}
              </a>
              <a href="#gta6" className="gta-category-link">
                {"GTA VI ✳"}
              </a>
              <a href="#musica">
                {"Música"}
              </a>
              <a href="#medellin">
                {"Medellín"}
              </a>
            </div>
          </div>
        </div>
        <div className="recommend-grid">
          {recommendations.cine.map((pick) => <RecommendationCard key={pick.title} pick={pick} />)}
        </div>
      </div>
    </section>
  );
}
