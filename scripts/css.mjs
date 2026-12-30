// Joins tokens.json and css/pieces.css into css/ui-diagramas.css.
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const tokens = JSON.parse(read("tokens.json"));

const { color, type, ...rest } = tokens;
const theme = color.themes[0].id;
const vars = [
  ...color.tokens.map((t) => [t.name, typeof t.value === "string" ? t.value : t.value[theme]]),
  ...Object.values(rest).flatMap((family) => family?.tokens ?? []).map((t) => [t.name, t.value]),
  ...Object.entries(type.families).map(([name, value]) => [`font-${name}`, value]),
];
const styles = type.groups.flatMap((group) =>
  group.styles.map(
    (s) =>
      `.${s.name} { font-family: var(--font-${s.family ?? group.family}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight}; letter-spacing: ${s.letterSpacing ?? "normal"};${s.wordSpacing ? ` word-spacing: ${s.wordSpacing};` : ""} }`,
  ),
);

const css = `/* Built by scripts/css.mjs. To change something, edit tokens.json or css/pieces.css. */
@import url("https://fonts.googleapis.com/css2?family=Geist+Mono:wght@500&family=Instrument+Sans:wght@500;600;700&display=swap");

:root {
${vars.map(([name, value]) => `  --${name}: ${value};`).join("\n")}
}

${styles.join("\n")}

${read("css/pieces.css")}`;

writeFileSync(new URL("css/ui-diagramas.css", root), css);
console.log(`css/ui-diagramas.css: ${vars.length} values, ${styles.length} text styles`);
