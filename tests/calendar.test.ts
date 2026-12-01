import assert from "node:assert/strict";
import test from "node:test";
import { getCalendarDate, getCountdown, getDatePreview, isEditionBirthday } from "../src/lib/calendar.ts";

test("el día cambia a medianoche de Bogotá y no a medianoche UTC", () => {
  assert.equal(getCalendarDate(new Date("2026-11-26T04:59:59Z"), "America/Bogota").iso, "2026-11-25");
  assert.equal(getCalendarDate(new Date("2026-11-26T05:00:00Z"), "America/Bogota").iso, "2026-11-26");
});

test("una edición archivada no vuelve a celebrar cumpleaños en otro año", () => {
  const edition = { year: 2026, month: 11 };
  assert.equal(isEditionBirthday(26, getCalendarDate(new Date("2026-11-26T12:00:00Z"), "America/Bogota"), edition), true);
  assert.equal(isEditionBirthday(26, getCalendarDate(new Date("2027-11-26T12:00:00Z"), "America/Bogota"), edition), false);
  assert.equal(isEditionBirthday(26, getCalendarDate(new Date("2026-12-26T12:00:00Z"), "America/Bogota"), edition), false);
});

test("la vista previa rechaza fechas inexistentes y las de otras ediciones", () => {
  assert.equal(getDatePreview("2026-11-26", 2026, 11), "2026-11-26");
  for (const value of [null, "2026-11-31", "2026-12-01", "2027-11-26", "2026-11-00", "2026-11-1", "texto"]) {
    assert.equal(getDatePreview(value, 2026, 11), null);
  }
});

test("la cuenta regresiva incluye el último día y se detiene al vencer", () => {
  const deadline = "2026-11-16T00:00:00-05:00";
  const before = getCountdown(deadline, Date.parse("2026-11-15T23:59:59-05:00"));
  assert.equal(before.remaining, 1);
  assert.equal(before.seconds, 1);
  assert.deepEqual(getCountdown(deadline, Date.parse(deadline)), { remaining: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });
  assert.equal(getCountdown(deadline, Date.parse("2027-11-01T00:00:00Z")).remaining, 0);
});
