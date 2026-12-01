import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { EditionRenderProps } from "@/editions";
import { getCalendarDate } from "@/lib/calendar";
import { ChristmasCountdown } from "./christmas-countdown";
import { DecemberCalendar } from "./december-calendar";
import { DecemberIcon } from "./december-icon";
import { DecemberShell } from "./december-shell";
import { ClosingProjects } from "./closing-projects";
import { MemeVideo } from "./meme-video";
import { AdventCalendar } from "./advent-calendar";
import { adventActivities } from "./advent-data";
import { revealedAdventActivities } from "./advent-model";
import { decemberConfig } from "./config";
import { decemberBirthdays, decemberBooks, decemberEvents, decemberMemes, decemberMovies, decemberMusic, decemberNews, decemberPlaces, placesRecommender } from "./data";
import "./december.css";

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="dec-section-heading"><div><p className="dec-eyebrow">{eyebrow}</p><h2 tabIndex={-1}>{title}</h2></div>{description && <p className="dec-section-description">{description}</p>}</div>;
}

export default function DecemberEdition({ datePreview = null }: EditionRenderProps) {
  const now = new Date();
  const today = getCalendarDate(now, decemberConfig.timeZone).iso;
  const adventToday = datePreview ?? today;
  return (
    <DecemberShell>
      <section className="dec-hero dec-slide" id="diciembre-inicio" data-december-slide>
        <div className="dec-festive-canopy" aria-hidden="true">{Array.from({ length: 19 }, (_, index) => <span key={index} style={{ "--dec-light-left": `${2 + index * 5.3}%`, "--dec-light-drop": `${Math.sin(index / 18 * Math.PI) * 16}px`, "--dec-light-delay": `${-(index % 5) * .8}s` } as CSSProperties} />)}</div>
        <div className="dec-hero-inner">
          <div className="dec-hero-copy"><p className="dec-eyebrow"><span aria-hidden="true">✦</span> EDICIÓN ESPECIAL · DICIEMBRE 2026</p><h1 tabIndex={-1}>Lo bonito<br />es <em>compartir.</em></h1><p className="dec-hero-description">Las luces se encienden, las historias nos reúnen y los pequeños momentos se vuelven regalos. Bienvenido a nuestro diciembre.</p><a className="dec-primary-button" href="#diciembre-agenda">Encuentra tu plan de Navidad</a><div className="dec-hero-signoff"><span className="dec-mini-star" aria-hidden="true">✳</span><span>Un mes para encontrarnos.<br /><strong>Un boletín para compartirlo.</strong></span></div></div>
          <div className="dec-hero-art"><div className="dec-art-caption"><span>HECHO DE PEQUEÑOS MOMENTOS</span><span aria-hidden="true">✦</span></div><Image src="/assets/2026/12-diciembre/portada.svg" alt="Ilustración navideña de un árbol verde con adornos dorados, regalos rojos y nieve bajo un cielo estrellado." width={1000} height={1000} preload className="dec-tree-art" /><div className="dec-art-foot"><span>EL MEJOR REGALO</span><em>estar presentes.</em></div></div>
        </div>
        <div className="dec-hero-countdown"><ChristmasCountdown initialNow={now.getTime()} /></div>
        <div className="dec-ribbon" aria-hidden="true"><span>Historias que nos unen</span><span>✦</span><span>Planes para compartir</span><span>✦</span><span>Un diciembre con sentido</span><span>✦</span><span>Historias que nos unen</span></div>
      </section>

      <section className="dec-section dec-news-section dec-slide" id="diciembre-noticias" data-december-slide>
        <div className="dec-container"><SectionHeading eyebrow="LA CIUDAD SE ENCIENDE" title="La Navidad está pasando aquí." description="Luces, cultura y encuentros. Tres historias para empezar a vivir la temporada." />
          <div className="dec-news-grid">{decemberNews.map((news) => (
            <article className={`dec-news-card dec-tone-${news.color}`} key={news.title} data-dec-reveal>
              <a className="dec-news-art dec-photo-frame" href={news.href} target="_blank" rel="noreferrer" aria-label={`Leer ${news.title} (abre otra pestaña)`}>
                <Image src={news.image} alt={news.alt} width={900} height={560} sizes="(max-width: 720px) 100vw, 420px" className="dec-editorial-photo" />
                <span className="dec-photo-credit">{news.credit}</span>
                <span className="dec-photo-emblem"><DecemberIcon name={news.icon} /></span>
              </a>
              <div className="dec-news-content"><p className="dec-card-eyebrow">{news.category}</p><h3>{news.title}</h3><p>{news.description}</p><a href={news.href} target="_blank" rel="noreferrer">Leer en {news.source}<span className="dec-sr-only"> (abre otra pestaña)</span></a></div>
            </article>
          ))}</div>
          <p className="dec-source-note">Noticias y programación consultadas en fuentes oficiales el 30 de noviembre de 2026.</p>
        </div>
      </section>

      <ClosingProjects />

      <section className="dec-section dec-agenda-section dec-slide" id="diciembre-agenda" data-december-slide>
        <div className="dec-container"><SectionHeading eyebrow="HAZLE ESPACIO A LO BUENO" title="Un diciembre lleno de planes." description="Guarda una fecha para salir, celebrar o simplemente encontrarte con los tuyos." /><DecemberCalendar events={decemberEvents} today={today} /></div>
      </section>

      <section className="dec-section dec-advent-section dec-slide" id="diciembre-adviento" data-december-slide>
        <div className="dec-container"><SectionHeading eyebrow="NUESTRA NAVIDAD, DÍA A DÍA" title="Abre un momento para compartir." description="Del 1 al 24 de diciembre, una casilla nos acerca a la Navidad. Actividades del equipo: 7:30 a 8:00 a. m." />
          {datePreview && <p className="dec-advent-preview" role="status">Vista previa: {new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: decemberConfig.timeZone }).format(new Date(`${datePreview}T12:00:00Z`))}. <Link href="/boletines/2026/diciembre#diciembre-adviento">Volver a la fecha real</Link></p>}
          <AdventCalendar today={adventToday} preview={!!datePreview} activities={revealedAdventActivities(adventActivities, adventToday)} />
        </div>
      </section>

      <section className="dec-section dec-books-section dec-slide" id="diciembre-libros" data-december-slide>
        <div className="dec-container"><SectionHeading eyebrow="DE NUESTRA BIBLIOTECA, PARA TI" title="Hay regalos que son historias." description="Tres libros recomendados por el equipo para acompañar una pausa, un viaje o una tarde tranquila." />
          <div className="dec-books-grid">{decemberBooks.map((book) => <article className="dec-book-card" key={book.title} data-dec-reveal><a href={book.href} target="_blank" rel="noreferrer" className="dec-book-art" aria-label={`Consultar ficha de ${book.title} (abre otra pestaña)`}><Image src={book.image} alt={`Portada de ${book.title}, de ${book.author}`} width={260} height={390} className="dec-book-cover" /><span className="dec-book-shadow" aria-hidden="true" /></a><div className="dec-book-info"><p className="dec-card-eyebrow">{book.category}</p><h3>{book.title}</h3><p className="dec-book-author">{book.author}</p><p className="dec-book-description">{book.description}</p><p className="dec-recommender"><span>RECOMIENDA</span>{book.recommender}</p></div></article>)}</div>
        </div>
      </section>

      {[0, 1].map((side) => <section key={side} className={`dec-section dec-music-section dec-slide${side ? " dec-music-side-b" : ""}`} id={side ? "diciembre-musica-b" : "diciembre-musica"} data-december-slide>
        <div className="dec-container"><SectionHeading eyebrow={`EL EQUIPO PONE LA MÚSICA · CARA ${side ? "B" : "A"}`} title={side ? "Dale play a otro buen momento." : "Cada quien tiene su canción."} description={side ? "Tres recomendaciones más para que la conversación también tenga banda sonora." : "Seis recomendaciones, muchos estilos y una misma idea: la música se disfruta más cuando se comparte."} />
          <div className="dec-music-grid">{decemberMusic.slice(side * 3, side * 3 + 3).map((track, index) => (
            <article key={track.title} className={`dec-music-card dec-tone-${track.color}`} data-dec-reveal>
              <a className="dec-record-art dec-photo-frame" href={track.href} target="_blank" rel="noreferrer" aria-label={`Escuchar ${track.title}, de ${track.artist} (abre otra pestaña)`}>
                <Image src={track.image} alt={track.alt} width={900} height={560} sizes="(max-width: 720px) 100vw, 420px" className="dec-editorial-photo" />
                <span className="dec-record-number">DIC / {String(side * 3 + index + 1).padStart(2, "0")}</span>
                <span className="dec-video-play" aria-hidden="true">▷</span>
                <span className="dec-photo-credit">Video oficial · YouTube</span>
              </a>
              <div className="dec-track-info"><p className="dec-card-eyebrow">{track.artist}</p><h3>{track.title}</h3><p className="dec-track-mood">{track.mood}</p><p className="dec-recommender"><span>RECOMIENDA</span>{track.recommender}</p><a className="dec-listen" href={track.href} target="_blank" rel="noreferrer"><span className="dec-play-icon" aria-hidden="true">▷</span> Escuchar en YouTube<span className="dec-sr-only">: {track.title} (abre otra pestaña)</span></a></div>
            </article>
          ))}</div>
        </div>
      </section>)}

      {[0, 1].map((side) => <section key={side} className={`dec-section dec-places-section dec-slide${side ? " dec-places-side-b" : ""}`} id={side ? "diciembre-lugares-b" : "diciembre-lugares"} data-december-slide>
        <div className="dec-container"><SectionHeading eyebrow="MEDELLÍN, EN BUENA COMPAÑÍA" title={side ? "Siempre hay otra excusa para vernos." : "El mejor plan es encontrarnos."} description={`Lugares recomendados por ${placesRecommender}. Elige el tuyo y arma el encuentro.`} />
          <div className="dec-places-grid">{decemberPlaces.slice(side * 3, side * 3 + 3).map((place) => (
            <article key={place.name} className={`dec-place-card dec-tone-${place.color}`} data-dec-reveal>
              <a className="dec-place-art dec-photo-frame" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`} target="_blank" rel="noreferrer" aria-label={`Buscar ubicación de ${place.name} (abre otra pestaña)`}>
                <Image src={place.image} alt={place.alt} width={900} height={560} sizes="(max-width: 720px) 100vw, 420px" className="dec-editorial-photo" />
                <span className="dec-photo-emblem"><DecemberIcon name={place.icon} /></span>
              </a>
              <div className="dec-place-info"><p className="dec-card-eyebrow">{place.tag}</p><h3>{place.name}</h3><p>{place.description}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`} target="_blank" rel="noreferrer">Buscar ubicación<span className="dec-sr-only"> de {place.name} (abre otra pestaña)</span></a><a className="dec-image-source" href={place.imageSource} target="_blank" rel="noreferrer">Imagen: {place.imageCredit}<span className="dec-sr-only"> (abre otra pestaña)</span></a></div>
            </article>
          ))}</div>
          <p className="dec-source-note">Antes de ir, consulta la sede, los horarios y las reservas directamente con el lugar.</p>
        </div>
      </section>)}

      <section className="dec-section dec-movies-section dec-slide" id="diciembre-peliculas" data-december-slide>
        <div className="dec-container"><SectionHeading eyebrow="UNA PAUSA, UNA BUENA HISTORIA" title="Diciembre también se ve en pantalla." description="Cuatro películas elegidas para acompañar una tarde libre o una noche de cine." />
          <div className="dec-movies-grid">{decemberMovies.map((movie) => <article className="dec-movie-card" key={movie.title} data-dec-reveal>
            <a className="dec-movie-poster" href={movie.href} target="_blank" rel="noreferrer" aria-label={`Consultar ficha de ${movie.title} (abre otra pestaña)`}><Image src={movie.image} alt={`Cartel de ${movie.title}`} width={400} height={600} sizes="(max-width: 720px) 50vw, 240px" /></a>
            <div className="dec-movie-info"><p className="dec-card-eyebrow">{movie.category}</p><h3>{movie.title}</h3><p className="dec-movie-original">{movie.original}</p><p className="dec-movie-description">{movie.description}</p>{"recommender" in movie && <p className="dec-movie-recommender">Recomienda: {movie.recommender}</p>}<a href={movie.href} target="_blank" rel="noreferrer">Consultar ficha<span className="dec-sr-only"> de {movie.title} (abre otra pestaña)</span></a></div>
          </article>)}</div>
        </div>
      </section>

      <section className="dec-section dec-birthdays-section dec-slide" id="diciembre-cumpleanos" data-december-slide>
        <div className="dec-container"><SectionHeading eyebrow="EL MEJOR MOTIVO PARA CELEBRAR" title="Diez cumpleaños, muchas sonrisas." description="Entre luces y buenos deseos, también celebramos a quienes hacen parte de nuestro equipo." />
          <div className="dec-birthdays-grid">{decemberBirthdays.map((person, index) => {
            const date = `2026-12-${String(person.day).padStart(2, "0")}`;
            const names = person.name.split(/\s+/);
            const initials = `${names[0][0]}${names.at(-2)![0]}`;
            const birthdayToday = today === date;
            return <article className={`dec-birthday-card dec-tone-${["pine", "wine", "gold"][index % 3]}`} key={person.name} data-birthday-date={date} data-birthday-today={birthdayToday} data-dec-reveal>
              <div className={`dec-birthday-avatar${person.emoji ? " dec-birthday-avatar-emoji" : ""}`} style={{ "--dec-photo-x": `${person.photoFrame?.x ?? 50}%`, "--dec-photo-y": `${person.photoFrame?.y ?? 50}%`, "--dec-photo-width": `${(person.photoFrame?.zoom ?? 1) * 100}%`, "--dec-photo-ratio": person.photoFrame?.ratio ?? "auto" } as CSSProperties}>{person.photo ? <Image src={person.photo} alt={`Fotografía de ${person.name}`} width={160} height={160} /> : <span aria-hidden="true">{person.emoji ?? initials}</span>}</div>
              <div className="dec-birthday-info"><p className="dec-birthday-date"><time dateTime={date}>{person.day} de diciembre</time>{birthdayToday && <span>¡Hoy!</span>}</p><h3>{person.name}</h3></div>
            </article>;
          })}</div>
        </div>
      </section>

      <section className="dec-section dec-memes-section dec-slide" id="diciembre-memes" data-december-slide>
        <div className="dec-container"><SectionHeading eyebrow="TAMBIÉN HAY ESPACIO PARA REÍR" title="Una pausa para la buena energía." description="Las risas también se comparten. Este es el rincón del humor de nuestro equipo." />
          {decemberMemes.length ? <div className="dec-memes-grid" data-count={decemberMemes.length}>{decemberMemes.map((meme) => <figure className={`dec-meme-card${meme.kind === "video" ? " dec-meme-card-video" : ""}`} key={meme.id} data-dec-reveal>{meme.kind === "video" ? <MemeVideo src={meme.video} poster={meme.poster} title={meme.title} /> : <Image src={meme.image} alt={meme.alt} width={1000} height={800} className="dec-meme-photo" />}<figcaption><strong>{meme.title}</strong>{meme.kind === "video" && <p>{meme.description}</p>}</figcaption></figure>)}</div> : <div className="dec-memes-coming" data-dec-reveal>
            <div className="dec-meme-art" aria-hidden="true"><span className="dec-smile-bubble">:)</span><span className="dec-laugh-bubble">ja, ja</span><span className="dec-meme-star">✦</span></div>
            <div><p className="dec-card-eyebrow">PRÓXIMAMENTE</p><h3>El humor del equipo tiene su lugar.</h3><p>Muy pronto, una nueva selección para compartir una sonrisa.</p></div>
          </div>}
        </div>
      </section>

      <section className="dec-closing dec-slide" id="diciembre-cierre" data-december-slide>
        <div className="dec-closing-stars" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span></div><div className="dec-container"><p className="dec-eyebrow">GRACIAS POR SER PARTE DE ESTE AÑO</p><h2 tabIndex={-1}>Lo mejor del año<br />fue <em>compartirlo.</em></h2><p>Que esta Navidad nos encuentre cerca de lo que importa: las personas, las ideas y los momentos que hacen que todo valga la pena.</p><div className="dec-closing-wish">Feliz Navidad <span aria-hidden="true">✦</span> y un gran 2027</div><Link href="/" className="dec-closing-link">Explorar todas las ediciones</Link><span className="dec-closing-signature">Con cariño, Gerencia de Transformación Digital</span></div>
      </section>
    </DecemberShell>
  );
}
