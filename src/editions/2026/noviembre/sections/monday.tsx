
export function MondaySection() {
  return (
    <section className="scene section-monday" id="monday" data-slide-title="Monday: tres rutas para registrar" data-slide-duration="25000">
      <div className="container">
        <div className="section-intro">
          <div>
            <p className="overline">
              <span className="mini-star">
                {"✳"}
              </span>
              {" EN EQUIPO / UNA NUEVA RUTA"}
            </p>
            <h2>
              {"Monday."}
              <br />
              <em>
                {"La metodología cambia."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <span className="aside-symbol">
              {"↗"}
            </span>
            <p>
              {"Las actividades no van todas al mismo lugar. La ruta depende de lo que estás haciendo y de tu papel en el equipo."}
            </p>
          </div>
        </div>
        <div className="monday-story">
          <div className="monday-opening">
            <div className="monday-opening-copy">
              <span className="monday-opening-label">
                {"LA NUEVA LÓGICA EN UNA FRASE"}
              </span>
              <p>
                {"Tres tableros, mas visibilidad"}
                <br />
                {"y una mejor "}
                <em>
                  {"gestión de nuestra capacidad."}
                </em>
              </p>
            </div>
            <div className="monday-opening-side" aria-hidden="true">
              <div className="monday-opening-dots">
                <span>

                </span>
                <span>

                </span>
                <span>

                </span>
              </div>
              <strong>
                {"03 RUTAS"}
                <br />
                {"01 CRITERIO"}
              </strong>
            </div>
          </div>
          <div className="monday-routes" aria-label="Tres rutas para saber dónde y cómo registrar actividades en monday">
            <article className="monday-route monday-route--ideas">
              <div className="monday-route-top">
                <span className="monday-route-number">
                  {"Tablero 01 - Gerencia"}
                </span>
                <span className="monday-route-symbol" aria-hidden="true">
                  {"✳"}
                </span>
              </div>
              <p className="monday-route-kicker">
                {"CUANDO HAY ALGO NUEVO"}
              </p>
              <h3>
                {"De la idea"}
                <br />
                <em>
                  {"a la mejora."}
                </em>
              </h3>
              <p className="monday-route-examples">
                {"Mejoras, funcionalidades, iniciativas, exploraciones y temas legales tienen su propio camino."}
              </p>
              <div className="monday-route-destination">
                <span>
                  {"↗ EL TABLERO INDICADO"}
                </span>
                <strong>
                  {"Mejoras y Nuevas Funcionalidades"}
                </strong>
                <small>
                  {"En el espacio de trabajo del mismo nombre."}
                </small>
              </div>
              <div className="monday-route-owner">
                <span className="owner-glyph" aria-hidden="true">
                  {"1"}
                </span>
                <p>
                  <strong>
                    {"El líder de la mejora"}
                  </strong>
                  {" crea el registro y "}
                  <strong>
                    {"el apoyo"}
                  </strong>
                  {" agrega sus subtareas."}
                </p>
              </div>
            </article>
            <article className="monday-route monday-route--everyday">
              <div className="monday-route-top">
                <span className="monday-route-number">
                  {"Tablero 02 - Área"}
                </span>
                <span className="monday-route-symbol" aria-hidden="true">
                  {"↻"}
                </span>
              </div>
              <p className="monday-route-kicker">
                {"CUANDO EL DÍA ESTÁ EN MARCHA"}
              </p>
              <h3>
                {"Lo cotidiano"}
                <br />
                <em>
                  {"sigue fluyendo."}
                </em>
              </h3>
              <p className="monday-route-examples">
                {"Reuniones, capacitaciones, incidentes y tareas habituales de operación."}
              </p>
              <div className="monday-route-destination">
                <span>
                  {"↗ TU LUGAR DE SIEMPRE"}
                </span>
                <strong>
                  {"Tablero habitual de tu área"}
                </strong>
                <small>
                  {"El correspondiente al equipo en el que trabajas."}
                </small>
              </div>
              <div className="monday-route-owner">
                <span className="owner-glyph" aria-hidden="true">
                  {"2"}
                </span>
                <p>
                  <strong>
                    {"Cada persona"}
                  </strong>
                  {" registra sus actividades en el tablero de su área."}
                </p>
              </div>
            </article>
            <article className="monday-route monday-route--projects">
              <div className="monday-route-top">
                <span className="monday-route-number">
                  {"Tablero 03 - Proyectos"}
                </span>
                <span className="monday-route-symbol" aria-hidden="true">
                  {"⌁"}
                </span>
              </div>
              <p className="monday-route-kicker">
                {"CUANDO FORMAS PARTE DE UN PROYECTO"}
              </p>
              <h3>
                {"Tu aporte"}
                <br />
                <em>
                  {"tiene un plan."}
                </em>
              </h3>
              <p className="monday-route-examples">
                {"Si participas en un proyecto, tu trabajo se conecta al cronograma asignado."}
              </p>
              <div className="monday-route-destination">
                <span>
                  {"↗ ENTRA AL CRONOGRAMA"}
                </span>
                <strong>
                  {"Gestión de Proyectos"}
                </strong>
                <small>
                  {"Espacio de trabajo · Cronograma asignado."}
                </small>
              </div>
              <div className="monday-route-owner">
                <span className="owner-glyph" aria-hidden="true">
                  {"3"}
                </span>
                <p>
                  <strong>
                    {"El PM"}
                  </strong>
                  {" crea el cronograma. Tú, como responsable, "}
                  <strong>
                    {"solo sumas subtareas y horas"}
                  </strong>
                  {"."}
                </p>
              </div>
            </article>
          </div>
          <div className="monday-rule">
            <span aria-hidden="true">
              {"✦"}
            </span>
            {" Antes de registrar, una sola pregunta: ¿estoy proponiendo, operando o participando en un proyecto?"}
          </div>
        </div>
      </div>
    </section>
  );
}
