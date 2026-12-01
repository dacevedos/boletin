import type { Recommendation } from "./data";
import { EditionImage } from "./edition-image";

export function RecommendationCard({ pick }: { pick: Recommendation }) {
  return (
    <article className="pick-card">
      <div className={`pick-art ${pick.artClass}`}>
        <div className="fallback-art" aria-hidden="true">
          <span className="fallback-glyph">{pick.glyph}</span>
          <span className="fallback-number">{pick.fallbackNumber}</span>
        </div>
        <EditionImage src={pick.image} alt={pick.alt} decoding="async" loading="eager" referrerPolicy="no-referrer" />
        <span className="art-counter">{pick.counter}</span>
      </div>
      <div className="pick-content">
        <p className="pick-meta">{pick.meta}</p>
        <div className="pick-title-line">
          <h3>{pick.title}</h3>
          <a className="pick-link" href={pick.href} target="_blank" rel="noopener noreferrer" aria-label={`Ver más sobre ${pick.title}`}>↗</a>
        </div>
        <p className="pick-desc">{pick.description}</p>
      </div>
    </article>
  );
}
