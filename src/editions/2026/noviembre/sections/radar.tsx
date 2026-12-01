
export function RadarSection() {
  return (
    <section className="scene section-trends" id="tendencias" data-slide-title="Radar digital">
      <div className="container">
        <div className="section-intro">
          <div>
            <p className="overline">
              <span className="mini-star">
                {"✳"}
              </span>
              {" 02 / RADAR DIGITAL"}
            </p>
            <h2>
              {"El futuro no espera"}
              <br />
              <em>
                {"en una pestaña."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <span className="aside-symbol">
              {"↗"}
            </span>
            <p>
              {"Cuatro temas que ya están cambiando la conversación sobre tecnología, personas y negocios."}
            </p>
          </div>
        </div>
        <div className="trends-grid">
          <article className="trend-card trend-one">
            <div className="trend-top">
              <span>
                {"01 / INTELIGENCIA ARTIFICIAL"}
              </span>
              <span className="trend-symbol">
                {"✴"}
              </span>
            </div>
            <h3>
              {"La IA ya no solo responde. "}
              <em>
                {"También actúa."}
              </em>
            </h3>
            <p>
              {"Los agentes usan herramientas y ejecutan tareas. El nuevo reto es diseñar con límites, trazabilidad y criterio."}
            </p>
            <a href="https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/gemini-at-work/" target="_blank" rel="noopener noreferrer">
              {"Explorar →"}
            </a>
          </article>
          <article className="trend-card trend-two">
            <div className="trend-top">
              <span>
                {"02 / CIBERSEGURIDAD"}
              </span>
              <span className="trend-symbol">
                {"✳"}
              </span>
            </div>
            <h3>
              {"Un agente con permisos es "}
              <em>
                {"una nueva identidad."}
              </em>
            </h3>
            <p>
              {"Mínimo privilegio, registros y supervisión empiezan a importar tanto como la calidad de las respuestas."}
            </p>
            <a href="https://www.microsoft.com/en-us/security/blog/2026/10/19/agents-are-your-newest-insiders-security-must-move-at-their-speed/" target="_blank" rel="noopener noreferrer">
              {"Explorar →"}
            </a>
          </article>
          <article className="trend-card trend-three">
            <div className="trend-top">
              <span>
                {"03 / EXPERIENCIA DIGITAL"}
              </span>
              <span className="trend-symbol">
                {"⌘"}
              </span>
            </div>
            <h3>
              {"Passkeys: menos "}
              <em>
                {"“olvidé mi contraseña”."}
              </em>
            </h3>
            <p>
              {"Iniciar sesión sin contraseña tradicional ya es parte de una experiencia más sencilla y resistente al phishing."}
            </p>
            <a href="https://fidoalliance.org/passkeys/" target="_blank" rel="noopener noreferrer">
              {"Explorar →"}
            </a>
          </article>
          <article className="trend-card trend-four">
            <div className="trend-top">
              <span>
                {"04 / TECNOLOGÍA Y FUTURO"}
              </span>
              <span className="trend-symbol">
                {"∞"}
              </span>
            </div>
            <h3>
              {"La seguridad poscuántica "}
              <em>
                {"empieza hoy."}
              </em>
            </h3>
            <p>
              {"Inventariar la criptografía que usamos es el primer paso antes de migrar hacia nuevos estándares."}
            </p>
            <a href="https://www.nist.gov/pqc" target="_blank" rel="noopener noreferrer">
              {"Explorar →"}
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
