// Full-page screenshots of every page (desktop + mobile) for review.
// Usage: node scripts/snapshots.mjs <baseUrl> <outDir>
import puppeteer from "puppeteer-core";
import fs from "node:fs";
const [base = "http://localhost:3000", out = "snapshots"] = process.argv.slice(2);
const pages = ["/", "/the-house", "/neighborhood", "/greenville", "/things-to-do", "/book", "/contact"];
const exe = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find((p) => fs.existsSync(p));
fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ["--no-sandbox"] });
for (const [name, vp] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }]]) {
  const page = await browser.newPage();
  await page.setViewport(vp);
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: "networkidle2", timeout: 60000 });
    // exact first screen (full-page captures can distort the hero)
    await new Promise((r) => setTimeout(r, 2500));
    await page.screenshot({ path: `${out}/${name}${p === "/" ? "-home" : p.replace(/\//g, "-")}-firstscreen.jpg`, type: "jpeg", quality: 80 });
    // scroll through so lazy images load and reveal animations fire
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = "auto";
      for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
      document.querySelectorAll(".reveal").forEach((e) => e.classList.add("is-visible"));
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 1500));
    });
    const file = `${out}/${name}${p === "/" ? "-home" : p.replace(/\//g, "-")}.png`;
    await page.screenshot({ path: file, fullPage: true });
    const h = await page.evaluate(() => document.body.scrollHeight);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    console.log(file, "height", h, overflow ? "HORIZONTAL OVERFLOW!" : "");
  }
  await page.close();
}
await browser.close();
