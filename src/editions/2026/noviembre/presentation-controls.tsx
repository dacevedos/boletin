import { GtdMark } from "@/components/brand/gtd-mark";
export function PresentationControls() {
  return (
    <>
    <a href="#inicio" className="skip-link">
      {"Ir al contenido"}
    </a>
    <div className="read-progress" id="readProgress" aria-hidden="true">

    </div>
    <div className="toast" id="toast" role="status" aria-live="polite">

    </div>
    <button type="button" className="mode-launch" id="presentationLaunch" hidden aria-label="Iniciar presentación automática">
      <span className="launch-dot">

      </span>
      <span>
        {"Iniciar presentación"}
      </span>
      <span>
        {"↗"}
      </span>
    </button>
    <div className="deck-ui" id="deckUi" hidden aria-label="Controles de presentación">
      <div className="deck-row">
        <div className="deck-status">
          <span className="live-signal">

          </span>
          <span className="deck-logo">
            <GtdMark />
            <span>
              {"/ NOV.26"}
            </span>
          </span>
          <strong id="slideName">
            {"Hola, noviembre"}
          </strong>
          <select id="slideSelect" className="deck-sections" aria-label="Ir a una sección" defaultValue="0" />
        </div>
        <time className="live-clock presentation-clock" id="deckClock" aria-label="Hora actual de Medellín">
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
        <div className="deck-buttons">
          <span className="deck-count" id="slideCount">
            {"01 / 13"}
          </span>
          <button type="button" className="deck-control" id="slidePrev" aria-label="Anterior diapositiva" title="Anterior: flecha izquierda">
            {"←"}
          </button>
          <button type="button" className="deck-control play-control" id="slidePause" aria-label="Pausar presentación" title="Pausar/reanudar: espacio">
            {"Ⅱ"}
          </button>
          <button type="button" className="deck-control" id="slideNext" aria-label="Siguiente diapositiva" title="Siguiente: flecha derecha">
            {"→"}
          </button>
          <button type="button" className="deck-control deck-full" id="slideFullscreen" aria-label="Alternar pantalla completa" title="Pantalla completa: F">
            {"⛶"}
          </button>
          <button type="button" className="deck-exit" id="slideExit" title="Salir al sitio web: Esc">
            {"Salir "}
            <span>
              {"✕"}
            </span>
          </button>
        </div>
      </div>
      <div className="deck-progress">
        <span id="deckProgressFill">

        </span>
      </div>
    </div>
    <div className="slide-dots" id="slideDots" hidden aria-label="Seleccionar diapositiva">

    </div>
</>
  );
}
