
export function CoverSection() {
  return (
    <section className="scene hero-scene" id="inicio" data-slide-title="Hola, noviembre">
      <div className="container">
        <div className="hero-surface">
          <div className="hero-copy">
            <div className="hero-topline">
              <span className="bright-star">
                {"✳"}
              </span>
              {" NOVIEMBRE / 2026 "}
              <span className="topline-rule">

              </span>
              {" EDICIÓN 11"}
            </div>
            <h1>
              {"Hay ideas"}
              <br />
              {"que "}
              <em>
                {"encienden"}
              </em>
              <br />
              {"el mes"}
              <span className="dot-accent">
                {"."}
              </span>
            </h1>
            <p className="hero-description">
              {"Un boletín para conectar lo que cambia allá afuera con las personas que hacen que todo se mueva aquí adentro."}
            </p>
            <div className="hero-cta">
              <a href="#mundo" className="solid-button">
                {"Descubrir el mes "}
                <span>
                  {"↗"}
                </span>
              </a>
              <button type="button" className="quiet-button" id="surpriseBtn">
                {"Una señal al azar ✧"}
              </button>
            </div>
          </div>
          <div className="hero-visual" aria-label="Ilustración editorial de noviembre de 2026">
            <div className="hero-sun">

            </div>
            <div className="orbit orbit-1">

            </div>
            <div className="orbit orbit-2">

            </div>
            <span className="orbit-star star-a">
              {"✦"}
            </span>
            <span className="orbit-star star-b">
              {"✳"}
            </span>
            <span className="orbit-star star-c">
              {"✶"}
            </span>
            <div className="number-sheet">
              <span className="sheet-top">
                {"MES / ONCE"}
              </span>
              <strong>
                {"11"}
              </strong>
              <span className="sheet-bottom">
                {"2026 "}
                <span>
                  {"↗"}
                </span>
              </span>
            </div>
            <span className="hero-curved">
              {"NUEVAS IDEAS · MÁS PERSONAS · OTRAS MIRADAS"}
            </span>
            <div className="hero-sticker">
              <span>
                {"HEY!"}
              </span>
              <strong>
                {"Qué buen mes"}
                <br />
                {"para crear."}
              </strong>
              <span className="sticker-star">
                {"✴"}
              </span>
            </div>
          </div>
          <div className="hero-bottom">
            <span>
              {"TRANSFORMACIÓN ES MOVIMIENTO"}
            </span>
            <span>
              {"DESLIZA PARA EXPLORAR "}
              <b>
                {"↓"}
              </b>
            </span>
          </div>
        </div>
        <div className="quick-ticker" aria-label="Datos de la edición">
          <span>
            <b>
              {"30"}
            </b>
            {" días para inspirarnos"}
          </span>
          <i>

          </i>
          <span>
            <b>
              {"06"}
            </b>
            {" cumpleaños"}
          </span>
          <i>

          </i>
          <span>
            <b>
              {"04"}
            </b>
            {" categorías para desconectar"}
          </span>
          <i>

          </i>
          <span>
            <b>
              {"01"}
            </b>
            {" gran equipo"}
          </span>
        </div>
      </div>
    </section>
  );
}
