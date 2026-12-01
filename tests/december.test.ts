import assert from "node:assert/strict";
import test from "node:test";
import { decemberCells, eventsForDay, triggerBuffer, type DecemberEvent } from "../src/editions/2026/diciembre/calendar-model.ts";
import { canOpenAdventDay, revealedAdventActivities } from "../src/editions/2026/diciembre/advent-model.ts";
import { adventActivities } from "../src/editions/2026/diciembre/advent-data.ts";
import { getCalendarDate } from "../src/lib/calendar.ts";

test("diciembre de 2026 alinea el martes 1 y el jueves 31 en semanas completas", () => {
  const cells = decemberCells();
  assert.equal(cells.length % 7, 0);
  assert.equal(cells[0], null);
  assert.equal(cells[1], 1);
  assert.equal(cells.indexOf(31) % 7, 3);
  assert.deepEqual(cells.filter((day) => day !== null), Array.from({ length: 31 }, (_, index) => index + 1));
});

test("el filtro incluye los extremos de eventos de varios días y combina fecha y categoría", () => {
  const events: DecemberEvent[] = [
    { id: "festival", title: "Festival", start: 4, end: 6, location: "Parque", kind: "ciudad" },
    { id: "tradicion", title: "Celebración", start: 6, location: "Ciudad", kind: "tradicion" },
  ];
  assert.deepEqual(eventsForDay(events, 3), []);
  assert.deepEqual(eventsForDay(events, 4).map((event) => event.id), ["festival"]);
  assert.deepEqual(eventsForDay(events, 6).map((event) => event.id), ["festival", "tradicion"]);
  assert.deepEqual(eventsForDay(events, 7), []);
  assert.deepEqual(eventsForDay(events, 6, "ciudad").map((event) => event.id), ["festival"]);
  assert.deepEqual(eventsForDay(events, null, "tradicion").map((event) => event.id), ["tradicion"]);
});

test("la frase navidad se reconoce sin distinguir mayúsculas y las teclas especiales cortan la secuencia", () => {
  assert.equal([..."xxNaViDaD"].reduce(triggerBuffer, ""), "navidad");
  assert.equal(triggerBuffer("navi", "Escape"), "");
  assert.notEqual([..."navidax"].reduce(triggerBuffer, ""), "navidad");
});

test("adviento se abre a medianoche de Colombia y nunca permite casillas futuras", () => {
  const before = getCalendarDate(new Date("2026-12-01T04:59:59Z"), "America/Bogota").iso;
  const midnight = getCalendarDate(new Date("2026-12-01T05:00:00Z"), "America/Bogota").iso;
  assert.equal(canOpenAdventDay(1, before), false);
  assert.equal(canOpenAdventDay(1, midnight), true);
  assert.equal(canOpenAdventDay(2, midnight), false);
  assert.equal(canOpenAdventDay(11, "2026-12-11"), true);
  assert.equal(canOpenAdventDay(12, "2026-12-11"), false);
  assert.equal(canOpenAdventDay(24, "2027-01-01"), true);
  assert.equal(canOpenAdventDay(1, "2025-12-25"), false);
  for (const day of [0, 25, -1, 1.5, NaN]) assert.equal(canOpenAdventDay(day, midnight), false);
  assert.equal(canOpenAdventDay(1, "2026-12-99"), false);
});

test("el servidor solo revela actividades disponibles y mantiene el 14 y el 15 sin asignar", () => {
  assert.deepEqual(revealedAdventActivities(adventActivities, "2026-11-30"), []);
  assert.deepEqual(revealedAdventActivities(adventActivities, "2026-12-04").map((activity) => activity.day), [1, 2, 3]);
  assert.equal(adventActivities.find((activity) => activity.day === 14), undefined);
  assert.equal(adventActivities.find((activity) => activity.day === 15), undefined);
  assert.equal(adventActivities.find((activity) => activity.day === 21)!.title, "Premios navideños GTD");
});
