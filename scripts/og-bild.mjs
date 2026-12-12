// Erzeugt das Teilen-Vorschaubild public/og.jpg (1200 × 630) und public/logo.png (512 × 512, für Google).
// Aufruf: npm run og   (einmalig bzw. wenn sich das Logo ändert – das Ergebnis wird mit eingecheckt)
//
// Gerendert wird eine kleine HTML-Seite in einem lokal installierten Chrome oder Edge (playwright-core,
// kein Browser-Download). Schriften kommen aus node_modules (@fontsource), nichts von Fremdservern.
// Logo = Anfangsbild der Startseiten-Animation (Revers, Fliege, drei Punkte, Schriftzug), Koordinaten aus
// src/components/hero.js.txt bzw. hero-svg.html.txt.
import { chromium } from 'playwright-core';
import { writeFileSync, rmSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const font = (p) => pathToFileURL(join(root, 'node_modules/@fontsource', p)).href;

const LOGO_L = [[127.25, 111.75], [93.5, 161.25], [146.38, 230.63], [199.25, 300]];
const LOGO_R = LOGO_L.map(([x, y]) => [400 - x, y]);
const BOW = [[188, 92], [212, 92], [253.25, 59.25], [253.25, 128.25], [212, 107], [188, 107], [146.75, 128.25], [146.75, 59.25]];
const path = (P) => 'M' + P.map(([x, y]) => `${x} ${y}`).join(' L') + ' Z';
const mark = `<path d="${path(LOGO_L)}"/><path d="${path(LOGO_R)}"/><path d="${path(BOW)}"/>
  <circle cx="200" cy="153.75" r="9.75"/><circle cx="200" cy="189" r="9.75"/><circle cx="200" cy="224.25" r="9.75"/>`;
const words = `<text x="200" y="358" font-size="31" letter-spacing="1">MARCO CAVALLI</text><text x="200" y="396" font-size="25">Exclusive</text>`;

const page = (w, h, body) => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="${font('cormorant-garamond/700.css')}">
<link rel="stylesheet" href="${font('manrope/500.css')}">
<style>
html,body{margin:0;width:${w}px;height:${h}px;background:#0E0E0E;overflow:hidden}
body{display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Manrope,sans-serif}
svg{display:block;fill:#C9A24B}
svg text{font-family:'Cormorant Garamond',serif;font-weight:700;text-anchor:middle}
.line{width:64px;height:1px;background:#C9A24B;opacity:.6;margin:26px 0 22px}
.claim{color:#F2EDE4;font-size:30px;letter-spacing:.02em}
.frame{position:absolute;inset:22px;border:1px solid rgba(201,162,75,.28)}
</style></head><body>${body}</body></html>`;

const og = page(1200, 630, `<div class="frame"></div>
  <svg viewBox="40 52 320 352" width="${320 * 1.05}" height="${352 * 1.05}">${mark}${words}</svg>
  <div class="line"></div>
  <div class="claim">Herrenausstatter in Dreieich-Sprendlingen</div>`);
const logo = page(512, 512, `<svg viewBox="80 40 240 280" width="${240 * 1.4}" height="${280 * 1.4}">${mark}</svg>`);

const launch = async () => {
  for (const channel of ['chrome', 'msedge']) {
    try { return await chromium.launch({ channel }); } catch {}
  }
  throw new Error('Kein Chrome oder Edge gefunden – bitte einen der beiden installieren.');
};

const dir = mkdtempSync(join(tmpdir(), 'mc-og-'));
const browser = await launch();
try {
  for (const [name, html, w, h, type] of [['og.jpg', og, 1200, 630, 'jpeg'], ['logo.png', logo, 512, 512, 'png']]) {
    const file = join(dir, name + '.html');
    writeFileSync(file, html);
    const p = await browser.newPage({ viewport: { width: w, height: h } });
    await p.goto(pathToFileURL(file).href);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: join(root, 'public', name), type, ...(type === 'jpeg' ? { quality: 88 } : {}) });
    await p.close();
    console.log('erstellt: public/' + name);
  }
} finally {
  await browser.close();
  rmSync(dir, { recursive: true, force: true });
}
