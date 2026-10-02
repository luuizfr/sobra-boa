import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIAG = resolve(__dirname, "../../docs/diagramas");
const OUT = resolve(__dirname, "../../docs/imagens");

const browser = await chromium.launch();
const ctx = await browser.newContext({ deviceScaleFactor: 2 });
const page = await ctx.newPage();

// Kanban
await page.goto(pathToFileURL(resolve(DIAG, "kanban.html")).href, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
await page.locator("#board").screenshot({ path: `${OUT}/kanban.png` });
console.log("kanban");

// Fluxos (Mermaid via CDN)
await page.goto(pathToFileURL(resolve(DIAG, "fluxos.html")).href, { waitUntil: "networkidle" });
await page.waitForFunction(() => document.querySelectorAll("svg[id^='mermaid']").length >= 3, { timeout: 15000 });
await page.waitForTimeout(500);
for (const id of ["f-doador", "f-entidade", "f-admin"]) {
  await page.locator("#" + id).screenshot({ path: `${OUT}/fluxo-${id.slice(2)}.png` });
  console.log(id);
}

await browser.close();
console.log("OK ->", OUT);
