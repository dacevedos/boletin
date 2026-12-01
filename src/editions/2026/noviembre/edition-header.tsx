import Link from "next/link";

export function EditionHeader() {
  return (
    <header className="site-header" id="siteHeader">
      <div className="container header-inner">
        <Link className="site-brand" href="/" aria-label="Boletines GTD, todas las ediciones">
          <span className="brand-symbol">
            {"g"}
            <span>
              {"."}
            </span>
          </span>
          <span className="brand-name">
            {"boletín"}
            <span>
              {"GTD"}
            </span>
            <small>
              {"Gerencia de Transformación Digital"}
            </small>
          </span>
        </Link>
        <nav className="site-nav" id="siteNav" aria-label="Menú del boletín">
          <a href="#mundo">
            {"El mundo"}
          </a>
          <a href="#tendencias">
            {"Radar"}
          </a>
          <a href="#noticias">
            {"En corto"}
          </a>
          <a href="#ingresos">
            {"Gente GTD"}
          </a>
          <a href="#monday">
            {"Monday"}
          </a>
          <a href="#cine">
            {"Para disfrutar"}
          </a>
          <a href="#cumples">
            {"Cumpleaños"}
          </a>
          <a href="#memes">
            {"Memes"}
          </a>
          <a href="#navidad">
            {"Navidad"}
          </a>
        </nav>
        <div className="header-tail">
          <time className="live-clock web-clock" id="webClock" aria-label="Hora actual de Medellín">
            <span className="clock-pulse">

            </span>
            <span className="clock-detail">
              <strong className="clock-face">
                {"--:--:--"}
              </strong>
              <small className="clock-calendar">
                {"HORA MEDELLÍN"}
              </small>
            </span>
          </time>
          <span className="edition-pill">
            {"ED. 11 "}
            <span>
              {"✳"}
            </span>
            {" 2026"}
          </span>
          <button className="mobile-menu" id="mobileMenu" type="button" aria-expanded="false" aria-controls="siteNav" aria-label="Abrir menú">
            <span>

            </span>
            <span>

            </span>
            <span>

            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
