import assert from "node:assert/strict";
import test from "node:test";
import { editions, getEdition, getEditionHref, getPublishedEditions } from "../src/content/editions.ts";

test("el catálogo publica diciembre antes de noviembre y genera sus enlaces directos", () => {
  assert.deepEqual(getPublishedEditions().map((edition) => edition.id), ["2026-diciembre", "2026-noviembre"]);
  assert.equal(getEditionHref(getPublishedEditions()[0]), "/boletines/2026/diciembre");
  assert.equal(getEdition("2026", "diciembre")?.sectionCount, 13);
  assert.equal(getEdition("2026", "noviembre")?.id, "2026-noviembre");
});

test("ediciones inexistentes y años no canónicos no obtienen contenido", () => {
  for (const [year, month] of [["2026", "octubre"], ["2025", "noviembre"], ["02026", "noviembre"], ["2026", "Noviembre"]]) {
    assert.equal(getEdition(year, month), undefined);
  }
});

test("los borradores se excluyen y las publicaciones se ordenan sin mutar el catálogo", () => {
  const base = editions.find((edition) => edition.id === "2026-noviembre")!;
  const source = [
    { ...base, id: "older", year: 2025 },
    { ...base, id: "draft", year: 2028, published: false },
    { ...base, id: "december", month: 12 },
    base,
    { ...base, id: "newer", year: 2027, month: 1 },
  ];
  const initialOrder = source.map((entry) => entry.id);
  assert.deepEqual(getPublishedEditions(source).map((entry) => entry.id), ["newer", "december", "2026-noviembre", "older"]);
  assert.deepEqual(source.map((entry) => entry.id), initialOrder);
});
