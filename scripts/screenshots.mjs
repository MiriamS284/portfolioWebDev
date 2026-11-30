/**
 * Einheitliche Screenshots für Referenzen und Case Studies
 *
 * Voraussetzung (einmalig):
 *   npm i -D playwright && npx playwright install chromium
 *
 * Usage:
 *   node scripts/screenshots.mjs --login=coaching --url=http://localhost:3000/login
 *       Öffnet ein Browserfenster. Mit einem DEMO-Konto anmelden, dann das Fenster schließen.
 *       Die Sitzung wird unter .auth/coaching.json gespeichert (nicht im Repo).
 *   node scripts/screenshots.mjs                 # alle Aufnahmen aus docs/screenshots/shots.json
 *   node scripts/screenshots.mjs --only=coaching # nur ein Projekt
 *
 * Ergebnis: docs/screenshots/<projekt>/<name>-<viewport>.png
 */

import { chromium } from "playwright";
import { existsSync, mkdirSync, readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "docs", "screenshots");
const AUTH = join(ROOT, ".auth");
const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=").slice(1).join("=");

async function login(name, url) {
  mkdirSync(AUTH, { recursive: true });
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ viewport: { width: 1400, height: 900 } });
  const page = await context.newPage();
  await page.goto(url);
  console.log(`\n🔐 Bitte im geöffneten Fenster mit einem Demo-Konto anmelden und das Fenster danach schließen.\n`);
  await page.waitForEvent("close", { timeout: 0 });
  await context.storageState({ path: join(AUTH, `${name}.json`) });
  await browser.close();
  console.log(`✅ Sitzung gespeichert: .auth/${name}.json`);
}

async function shoot() {
  const config = JSON.parse(readFileSync(join(OUT, "shots.json"), "utf8"));
  const only = arg("only");
  const shots = config.shots.filter((s) => !only || s.project === only);
  const browser = await chromium.launch();

  for (const shot of shots) {
    for (const vpName of shot.viewports || ["desktop"]) {
      const vp = config.viewports[vpName];
      const authFile = shot.auth ? join(AUTH, `${shot.auth}.json`) : undefined;
      if (authFile && !existsSync(authFile)) {
        console.warn(`⚠ ${shot.project}/${shot.name}: erst anmelden mit --login=${shot.auth}`);
        continue;
      }
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.deviceScaleFactor || 1,
        isMobile: !!vp.isMobile,
        hasTouch: !!vp.isMobile,
        colorScheme: shot.colorScheme || "light",
        locale: "de-DE",
        ...(authFile ? { storageState: authFile } : {}),
      });
      const page = await context.newPage();
      try {
        await page.goto(shot.url, { waitUntil: "networkidle", timeout: 30000 });
        if (shot.waitFor) await page.waitForSelector(shot.waitFor, { timeout: 15000 });
        // Cookie-Banner, Dev-Overlays u. Ä. ausblenden
        await page.addStyleTag({
          content: (shot.hide || ["nextjs-portal", "[data-cookie-banner]"]).map((s) => `${s}{display:none!important}`).join(""),
        });
        await page.waitForTimeout(shot.delay || 500);
        const dir = join(OUT, shot.project);
        mkdirSync(dir, { recursive: true });
        const file = join(dir, `${shot.name}-${vpName}.png`);
        await page.screenshot({ path: file, fullPage: !!shot.fullPage });
        console.log(`📸 ${shot.project}/${shot.name}-${vpName}.png`);
      } catch (err) {
        console.warn(`⚠ ${shot.project}/${shot.name}-${vpName}: ${err.message.split("\n")[0]}`);
      }
      await context.close();
    }
  }
  await browser.close();
}

const loginName = arg("login");
if (loginName) {
  const url = arg("url");
  if (!url) {
    console.error("--url=<Anmeldeseite> fehlt");
    process.exit(1);
  }
  await login(loginName, url);
} else {
  await shoot();
}
