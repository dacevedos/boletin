import Link from "next/link";

export function ClosingSection() {
  return (
    <section className="scene section-close" id="cierre" data-slide-title="Hasta diciembre">
      <div className="container">
        <div className="close-panel">
          <div className="close-orb">

          </div>
          <p className="overline">
            <span className="mini-star">
              {"✳"}
            </span>
            {" LA ÚLTIMA DEL MES"}
          </p>
          <h2>
            {"Seguimos"}
            <br />
            <em>
              {"haciendo que pase."}
            </em>
          </h2>
          <p>
            {"Nos vemos en diciembre, con nuevas historias, señales y razones para celebrar."}
          </p>
          <div className="close-foot">
            <span>
              {"GTD · NOVIEMBRE 2026"}
            </span>
            <a href="#inicio">
              {"VOLVER AL COMIENZO ↑"}
            </a>
            <Link href="/">TODAS LAS EDICIONES</Link>
          </div>
          <span className="close-smile" aria-hidden="true">
            {":)"}
          </span>
        </div>
        <footer className="page-footer">
          <p>
            {"Hecho para compartir buenas ideas. "}
            <strong>
              {"Gerencia de Transformación Digital."}
            </strong>
          </p>
          <details className="credits">
            <summary>
              {"Fuentes y créditos de imágenes"}
            </summary>
            <p>
              {"Imágenes referenciales/promocionales procedentes de "}
              <a href="https://kvikmyndir.is/" target="_blank" rel="noopener noreferrer">
                {"Kvikmyndir"}
              </a>
              {", "}
              <a href="https://www.impawards.com/" target="_blank" rel="noopener noreferrer">
                {"IMP Awards"}
              </a>
              {", "}
              <a href="https://www.gameblog.fr/" target="_blank" rel="noopener noreferrer">
                {"Gameblog"}
              </a>
              {", "}
              <a href="https://www.techradar.com/" target="_blank" rel="noopener noreferrer">
                {"TechRadar"}
              </a>
              {", "}
              <a href="https://www.mobygames.com/" target="_blank" rel="noopener noreferrer">
                {"MobyGames"}
              </a>
              {", "}
              <a href="https://tidal.com/" target="_blank" rel="noopener noreferrer">
                {"Tidal"}
              </a>
              {", "}
              <a href="https://audiomack.com/" target="_blank" rel="noopener noreferrer">
                {"Audiomack"}
              </a>
              {", "}
              <a href="https://www.albumoftheyear.org/" target="_blank" rel="noopener noreferrer">
                {"Album of the Year"}
              </a>
              {", "}
              <a href="https://rebelbarbers.com/" target="_blank" rel="noopener noreferrer">
                {"Rebel Barbers"}
              </a>
              {", "}
              <a href="https://www.radionacional.co/" target="_blank" rel="noopener noreferrer">
                {"Radio Nacional"}
              </a>
              {", "}
              <a href="https://www.taxislibres.com.co/" target="_blank" rel="noopener noreferrer">
                {"Taxis Libres"}
              </a>
              {" y "}
              <a href="https://www.rockstargames.com/VI/media" target="_blank" rel="noopener noreferrer">
                {"Rockstar Games"}
              </a>
              {". Imágenes sujetas a disponibilidad y derechos de sus titulares. Noticias: Microsoft, FIDO Alliance, NIST y UNFCCC. Los recursos multimedia forman parte de esta edición."}
            </p>
          </details>
        </footer>
      </div>
    </section>
  );
}
