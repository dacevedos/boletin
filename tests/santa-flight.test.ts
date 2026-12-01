import assert from "node:assert/strict";
import test from "node:test";
import { createSantaRoute } from "../src/components/auth/santa/flight-path.ts";

test("Santa entra y sale completamente de la pantalla en las dos direcciones", () => {
  const viewport = { width: 1440, height: 900, spriteWidth: 400, spriteHeight: 200 };
  const right = createSantaRoute(viewport, () => .2);
  const left = createSantaRoute(viewport, () => .8);
  assert.equal(right.direction, "right");
  assert.ok(right.points[0].x + viewport.spriteWidth < 0);
  assert.ok(right.points.at(-1)!.x > viewport.width);
  assert.equal(left.direction, "left");
  assert.ok(left.points[0].x > viewport.width);
  assert.ok(left.points.at(-1)!.x + viewport.spriteWidth < 0);
});

test("las trayectorias se mantienen dentro de la altura visible en móvil y escritorio", () => {
  for (const viewport of [
    { width: 390, height: 844, spriteWidth: 235, spriteHeight: 117.5 },
    { width: 1366, height: 768, spriteWidth: 380, spriteHeight: 190 },
  ]) {
    for (const value of [0, .2, .5, .8, 1]) {
      const route = createSantaRoute(viewport, () => value);
      for (const point of route.points) {
        assert.ok(point.y >= 0);
        assert.ok(point.y + viewport.spriteHeight <= viewport.height);
        assert.ok(Math.abs(point.tilt) <= 6);
      }
      assert.equal(route.points[0].offset, 0);
      assert.equal(route.points.at(-1)!.offset, 1);
      assert.ok(route.duration >= 13_000 && route.duration <= 22_000);
      assert.ok(route.gap >= 600 && route.gap <= 1800);
    }
  }
});

test("la altura y la velocidad cambian con cada nueva selección aleatoria", () => {
  const viewport = { width: 1366, height: 768, spriteWidth: 380, spriteHeight: 190 };
  const first = createSantaRoute(viewport, () => .1);
  const second = createSantaRoute(viewport, () => .4);
  assert.notDeepEqual(first.points, second.points);
  assert.notEqual(first.duration, second.duration);
});
