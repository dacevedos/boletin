import { recommendations } from "../data";
import { RecommendationCard } from "../recommendation-card";

export function CitySection() {
  return (
    <section className="scene scene-recommend scene-medellin" id="medellin" data-slide-title="Medellín te espera">
      <div className="container">
        <div className="recommend-intro section-intro">
          <div>
            <p className="overline">
              <span className="mini-star">
                {"✳"}
              </span>
              {" LA PAUSA RECOMENDADA "}
              <span className="seq">
                {"/ 04 DE 04"}
              </span>
            </p>
            <h2>
              {"Para salir del scroll."}
              <br />
              <em>
                {"Medellín te espera."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <p>
              {"La ciudad también tiene historias, aire fresco y planes que inspiran."}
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
              <a href="#musica">
                {"Música"}
              </a>
              <a href="#medellin" aria-current="page">
                {"Medellín"}
              </a>
            </div>
          </div>
        </div>
        <div className="recommend-grid">
          {recommendations.medellin.map((pick) => <RecommendationCard key={pick.title} pick={pick} />)}
        </div>
      </div>
    </section>
  );
}
