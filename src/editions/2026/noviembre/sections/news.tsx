
export function NewsSection() {
  return (
    <section className="scene section-news" id="noticias" data-slide-title="Noticias en corto">
      <div className="container">
        <div className="section-intro">
          <div>
            <p className="overline">
              <span className="mini-star">
                {"✳"}
              </span>
              {" 03 / NOTICIAS EN CORTO"}
            </p>
            <h2>
              {"Para estar al día"}
              <br />
              <em>
                {"sin abrir 26 pestañas."}
              </em>
            </h2>
          </div>
          <div className="intro-aside">
            <span className="aside-symbol">
              {"✦"}
            </span>
            <p>
              {"Tres conversaciones relevantes para arrancar noviembre con contexto. Sin humo ni titulares de ciencia ficción."}
            </p>
          </div>
        </div>
        <div className="news-stack">
          <article className="news-item">
            <span className="news-number">
              {"01"}
            </span>
            <div className="news-copy">
              <p className="news-date">
                {"19 OCT 2026 · MICROSOFT"}
              </p>
              <h3>
                {"Los agentes de IA también necesitan seguridad de nivel empresarial."}
              </h3>
              <p>
                {"Las identidades, los permisos y la trazabilidad son parte del diseño de automatizaciones confiables."}
              </p>
            </div>
            <a className="news-arrow" href="https://www.microsoft.com/en-us/security/blog/2026/10/19/agents-are-your-newest-insiders-security-must-move-at-their-speed/" target="_blank" rel="noopener noreferrer" aria-label="Leer nota de Microsoft">
              {"↗"}
            </a>
          </article>
          <article className="news-item">
            <span className="news-number">
              {"02"}
            </span>
            <div className="news-copy">
              <p className="news-date">
                {"IDENTIDAD DIGITAL · FIDO ALLIANCE"}
              </p>
              <h3>
                {"Passkeys: menos fricción al entrar, más barreras contra el phishing."}
              </h3>
              <p>
                {"La autenticación sigue evolucionando para que la seguridad no dependa de memorizar otra clave."}
              </p>
            </div>
            <a className="news-arrow" href="https://fidoalliance.org/passkeys/" target="_blank" rel="noopener noreferrer" aria-label="Conocer passkeys">
              {"↗"}
            </a>
          </article>
          <article className="news-item">
            <span className="news-number">
              {"03"}
            </span>
            <div className="news-copy">
              <p className="news-date">
                {"09—20 NOV 2026 · NACIONES UNIDAS"}
              </p>
              <h3>
                {"COP31 reunirá al mundo en Antalya para hablar de acción climática."}
              </h3>
              <p>
                {"Una cita que cruza datos, sostenibilidad, tecnologías limpias y decisiones de largo plazo."}
              </p>
            </div>
            <a className="news-arrow" href="https://unfccc.int/cop31" target="_blank" rel="noopener noreferrer" aria-label="Sitio de COP31">
              {"↗"}
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
