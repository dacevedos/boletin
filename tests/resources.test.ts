import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { editions } from "../src/content/editions.ts";
import { birthdays, newHires, recommendations } from "../src/editions/2026/noviembre/data.ts";
import { localVideos } from "../src/editions/2026/noviembre/config.ts";
import { decemberBirthdays, decemberBooks, decemberMemes, decemberMovies, decemberMusic, decemberNews, decemberPlaces } from "../src/editions/2026/diciembre/data.ts";

test("las portadas, fotos, recomendaciones y videos apuntan a archivos privados existentes", () => {
  const urls = [
    ...editions.map((edition) => edition.cover),
    ...decemberBooks.map((book) => book.image),
    ...decemberBirthdays.flatMap((person) => person.photo ? [person.photo] : []),
    ...decemberNews.map((news) => news.image),
    ...decemberMusic.map((track) => track.image),
    ...decemberPlaces.map((place) => place.image),
    ...decemberMemes.flatMap((meme) => meme.kind === "image" ? [meme.image] : [meme.video, meme.poster]),
    ...decemberMovies.map((movie) => movie.image),
    ...birthdays.map((person) => person.photo),
    ...newHires.map((person) => person.photo),
    ...Object.values(recommendations).flat().map((pick) => pick.image),
    ...Object.values(localVideos),
    "/assets/2026/11-noviembre/especial-gta-vi/Poster.jpg",
    "/assets/2026/11-noviembre/mision/Mis1.avif",
    "/assets/2026/11-noviembre/mision/navidad-regalos.jpeg",
    "/assets/2026/11-noviembre/memes/Mem3.jpg",
    "/assets/2026/11-noviembre/memes/respaldo.svg",
  ];
  for (const url of urls) {
    assert.ok(url.startsWith("/assets/"), `URL absoluta: ${url}`);
    const file = fileURLToPath(new URL(`../private${url}`, import.meta.url));
    assert.ok(existsSync(file), `Recurso existente: ${url}`);
  }
});
