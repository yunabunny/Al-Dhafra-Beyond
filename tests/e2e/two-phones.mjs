// End-to-end check of the two-phone encounter handshake, driven only through the UI.
// Two isolated browser contexts act as two separate phones (no shared storage).
//
//   npm run build && npx vite preview --port 4173 &
//   npm i --no-save playwright && npx playwright install chromium   # once
//   npm run test:e2e                      # or: node tests/e2e/two-phones.mjs <url> [--shots]
//
// --shots also writes phone-sized screenshots to docs/screenshots/.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const url = process.argv.find((a) => a.startsWith("http")) || "http://127.0.0.1:4173/";
const shots = process.argv.includes("--shots");
const dir = new URL("../../docs/screenshots/", import.meta.url).pathname;
if (shots) mkdirSync(dir, { recursive: true });

let failed = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
  if (!ok) failed++;
};

// CHROME_PATH lets you point at an existing Chromium instead of downloading one.
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const errors = [];
const phone = async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url);
  await page.waitForTimeout(600);
  return page;
};
const shot = (page, name, fullPage = false) => shots && page.screenshot({ path: dir + name, fullPage });

try {
  const visitor = await phone();
  const ambassador = await phone();
  await shot(visitor, "01-home.png");

  // Visitor shows their pass.
  await visitor.click("text=Show my BEYOND pass");
  await visitor.waitForTimeout(400);
  const id = (await visitor.textContent(".pass-id")).trim();
  const code = (await visitor.textContent(".pass-code")).replace(/\D/g, "");
  check("visitor pass shows an ID and a 6-digit code", /^BYD-/.test(id) && code.length === 6, `${id} ${code}`);
  await shot(visitor, "02-visitor-pass.png");

  // Ambassador verifies: wrong code first, then the real one.
  await ambassador.click('.demo-bar button:has-text("Ambassador")');
  await ambassador.fill('input[placeholder="BYD-XXXX-XXXX"]', id);
  await ambassador.fill('input[placeholder="000000"]', code === "123456" ? "654321" : "123456");
  await ambassador.click("text=Verify visitor");
  check("wrong visitor code is rejected", !/verified/i.test(await ambassador.textContent(".desk-result")));
  await ambassador.fill('input[placeholder="000000"]', code);
  await ambassador.click("text=Verify visitor");
  check("correct visitor code verifies", /verified/i.test(await ambassador.textContent(".desk-result")));

  // Ambassador issues a stamp code.
  await ambassador.click('.desk-encounters button:has-text("Liwa Oasis")');
  await ambassador.waitForTimeout(300);
  const stampCode = (await ambassador.textContent(".issued-code")).trim();
  check("stamp code issued", /^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(stampCode), stampCode);
  await shot(ambassador, "03-ambassador-desk.png", true);

  // Visitor redeems: a made-up code fails, the real one works.
  await visitor.fill('input[placeholder="XXXX-XXXX"]', "ABCD-EFGH");
  await visitor.click("text=Collect stamp");
  check("made-up stamp code is rejected", await visitor.isVisible("[role=alert]"));
  await visitor.fill('input[placeholder="XXXX-XXXX"]', stampCode.toLowerCase());
  await visitor.click("text=Collect stamp");
  await visitor.waitForTimeout(1500);
  const reveal = (await visitor.textContent(".reveal")) || "";
  check("stamp reveal shows the ambassador's story", /Mariam/.test(reveal));
  await shot(visitor, "04-stamp-reveal.png");

  const earned = (page) =>
    page.evaluate(() => JSON.parse(localStorage.getItem("beyond-demo-v3")).stamps.filter((s) => s.earned).map((s) => `${s.id}:${s.ambassadorId}`));
  const v = await earned(visitor);
  check("stamp lands on the visitor's phone, signed by Mariam", v.includes("s-liwa:amb-mariam"), v.join(","));
  check("ambassador's phone gets no stamp", (await earned(ambassador)).length === 0);

  check("no page errors", errors.length === 0, errors.join(" | "));
} catch (e) {
  check("run completed", false, e.message);
} finally {
  await browser.close();
}
console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
