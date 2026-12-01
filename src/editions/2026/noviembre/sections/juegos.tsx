import { recommendations } from "../data";
import { RecommendationCard } from "../recommendation-card";

export function GamesSection() {
  return (
    <section className="scene scene-recommend scene-juegos" id="juegos" data-slide-title="Videojuegos">
      <div className="container">
        <div className="recommend-intro section-intro">
          <div>
            <p className="overline">
              <span className="mini-star">
                {"✳"}
              </span>
              {" LA PAUSA RECOMENDADA "}
              <span className="seq">
                {"/ 02 DE 04"}
              </span>
            </p>
            <h2>
              {"Para cambiar de universo."}
              <br />
              <em>
                {"Videojuegos."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <p>
              {"Un rato de juego también es una forma de explorar ideas."}
            </p>
            <div className="category-jumps" aria-label="Explorar recomendaciones">
              <a href="#cine">
                {"Cine"}
              </a>
              <a href="#juegos" aria-current="page">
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
          {recommendations.juegos.map((pick) => <RecommendationCard key={pick.title} pick={pick} />)}
        </div>
      </div>
    </section>
  );
}
