import type { BirthdayPerson } from "./data";
import { EditionImage } from "./edition-image";

export function BirthdayCard({ person }: { person: BirthdayPerson }) {
  return (
    <article className="birthday-card" data-birthday-day={person.day}>
      <div className={`birthday-picture ${person.color}`} data-birthday-key={person.key}>
        <span className="birthday-initials" aria-hidden="true">{person.initials}</span>
        <EditionImage src={person.photo} alt={`Fotografía de ${person.nameLines.join(" ")}`} loading="eager" photoSlot />
      </div>
      <div className="birthday-info">
        <p className="birthday-date"><time dateTime={person.date}>{person.dateLabel}</time></p>
        <h3>{person.nameLines[0]}<br />{person.nameLines[1]}</h3>
        <button type="button" className="birthday-action" data-celebrate={person.shortName}>¡Felicidades! ↗</button>
      </div>
    </article>
  );
}
