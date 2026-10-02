import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, "../../docs/imagens");
mkdirSync(OUT, { recursive: true });

const BASE = "http://localhost:5173";

// [arquivo, rota]
const telas = [
  ["01-inicial", "/"],
  ["02-login", "/login"],
  ["03-cadastro", "/cadastro"],
  ["04-aguardando-aprovacao", "/entidade/aguardando"],
  ["05-painel-doador", "/doador"],
  ["06-publicar-doacao", "/doador/publicar"],
  ["07-confirmar-retirada", "/doador/confirmar"],
  ["08-doacoes-disponiveis", "/entidade/doacoes"],
  ["09-detalhe-lote", "/entidade/doacoes/101"],
  ["10-minhas-reservas", "/entidade/reservas"],
  ["11-historico-impacto", "/impacto"],
  ["12-admin-aprovar-entidades", "/admin/entidades"],
];

// telas que também viram print no celular
const mobile = new Set(["01-inicial", "08-doacoes-disponiveis", "05-painel-doador"]);

const browser = await chromium.launch();

// Desktop
const dctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
const dpage = await dctx.newPage();
for (const [nome, rota] of telas) {
  await dpage.goto(BASE + rota, { waitUntil: "networkidle" });
  await dpage.waitForTimeout(350);
  await dpage.screenshot({ path: `${OUT}/${nome}-desktop.png`, fullPage: true });
  console.log("desktop:", nome);
}
await dctx.close();

// Mobile (iPhone-ish)
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
const mpage = await mctx.newPage();
for (const [nome, rota] of telas) {
  if (!mobile.has(nome)) continue;
  await mpage.goto(BASE + rota, { waitUntil: "networkidle" });
  await mpage.waitForTimeout(350);
  await mpage.screenshot({ path: `${OUT}/${nome}-mobile.png`, fullPage: true });
  console.log("mobile:", nome);
}
await mctx.close();

await browser.close();
console.log("OK ->", OUT);
