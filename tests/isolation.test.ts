import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import postcss from "postcss";

for (const [month, prefix] of [["noviembre", "november"], ["diciembre", "december"]]) {
test(`el CSS de ${month} no puede alterar el catálogo ni otras ediciones`, () => {
  const css = postcss.parse(readFileSync(new URL(`../src/editions/2026/${month}/${prefix}.css`, import.meta.url), "utf8"));
  css.walkRules((rule) => {
    for (let parent = rule.parent; parent; parent = parent.parent) {
      if (parent.type === "atrule" && /keyframes$/.test(parent.name)) return;
    }
    for (const selector of rule.selectors) {
      assert.ok(selector.startsWith(`.${prefix}-edition`), `Selector aislado: ${selector}`);
    }
  });
  css.walkAtRules(/keyframes$/, (rule) => {
    assert.ok(rule.params.startsWith(`${prefix}-`), `Animación propia: ${rule.params}`);
  });
});
}
