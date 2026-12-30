// Starts a new drawing from a template or an example.
//   npm run new -- server/retries
//   npm run new -- server/retries --from examples/server/queue.html
//   npm run new -- system-design/my-app --from templates/system-design.html
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const args = process.argv.slice(2);
const i = args.indexOf("--from");
const from = i >= 0 ? args.splice(i, 2)[1] : "templates/vertical.html";
const base = resolve(root, from);
const [name] = args;
if (!name) throw new Error("The name is missing. For example: npm run new -- server/retries");

const target = resolve(root, "examples", `${name.replace(/\.html$/, "")}.html`);
if (existsSync(target)) throw new Error(`${relative(root, target)} already exists`);
mkdirSync(dirname(target), { recursive: true });

// The path to the CSS depends on how deep the file is.
const css = relative(dirname(target), resolve(root, "css/ui-diagramas.css"));
writeFileSync(target, readFileSync(base, "utf8").replace(/href="[^"]*ui-diagramas\.css"/, `href="${css}"`));
console.log(relative(root, target));
