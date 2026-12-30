// Exports drawings to PNG with the Chrome you already have installed.
//   npm run png                          all of them
//   npm run png -- examples/server/my-drawing.html
//   npm run png -- --2x examples/server/my-drawing.html
import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const root = fileURLToPath(new URL("../", import.meta.url));
const args = process.argv.slice(2);
const scale = args.includes("--2x") ? 2 : 1;
const requested = args.filter((a) => !a.startsWith("--")).map((a) => resolve(a));
const everything = () =>
  ["examples", "pieces", "guide"].flatMap((folder) =>
    readdirSync(resolve(root, folder), { recursive: true })
      .filter((file) => file.endsWith(".html"))
      .map((file) => resolve(root, folder, file)),
  );
const files = requested.length ? requested : [...everything(), resolve(root, "cover.html")];

const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({ deviceScaleFactor: scale, viewport: { width: 1680, height: 1400 } });

for (const file of files) {
  const page = await context.newPage();
  await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
  await page.evaluate((fonts) => Promise.all(fonts.map((font) => document.fonts.load(font))), [
    '500 80px "Instrument Sans"',
    '600 80px "Instrument Sans"',
    '700 80px "Instrument Sans"',
    '500 80px "Geist Mono"',
  ]);
  await page.evaluate(() => document.fonts.ready);

  // Without Instrument Sans the text comes out in another typeface and width: better to stop than to export it wrong.
  const hasFont = await page.evaluate(() => {
    const pen = document.createElement("canvas").getContext("2d");
    const width = (family) => ((pen.font = `700 80px ${family}`), pen.measureText("Diagramas").width);
    return width('"Instrument Sans", monospace') !== width("monospace");
  });
  if (!hasFont) throw new Error("The Instrument Sans typeface did not load. Check your connection and try again.");

  const output = file.replace(/\.html$/, ".png");
  await page.locator(".dg").first().screenshot({ path: output });
  console.log(output.replace(root, ""));
  await page.close();
}
await browser.close();
