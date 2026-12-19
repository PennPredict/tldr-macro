import path from "node:path";
import {spawn} from "node:child_process";
import http from "node:http";
import {chromium} from "playwright";

const root = process.cwd();
const base = "http://127.0.0.1:4193";
const failures = [];
const server = spawn("python3", ["-m", "http.server", "4193", "--directory", "out"], {stdio: "ignore"});

for (let attempt = 0; attempt < 30; attempt += 1) {
  const ready = await new Promise((resolve) => {
    const request = http.get(base, (response) => { response.resume(); resolve(response.statusCode === 200); });
    request.on("error", () => resolve(false));
  });
  if (ready) break;
  await new Promise((resolve) => setTimeout(resolve, 200));
}

const browser = await chromium.launch({headless: true});
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({viewport: {width, height: 1000}, hasTouch: width === 390});
    await page.goto(base, {waitUntil: "networkidle"});
    await page.screenshot({path: path.join(root, "reports", `portfolio-edition-${width}.png`), fullPage: true});
    const sections = [".portfolio-hero", ".portfolio-market", "#developments-title", ".portfolio-connect", "#notable-title", ".portfolio-watch", ".portfolio-bottom"];
    for (const section of sections) if (await page.locator(section).count() !== 1) failures.push(`${width}px ${section} is not canonical`);
    const tops = [];
    for (const section of sections) tops.push((await page.locator(section).boundingBox())?.y ?? -1);
    if (tops.slice(0, 5).some((top, index, values) => index > 0 && top <= values[index - 1])) failures.push(`${width}px editorial sections are out of order`);
    if (tops[5] <= tops[4] || tops[6] <= tops[4]) failures.push(`${width}px closing modules appear before notable updates`);
    if (await page.locator(".portfolio-market-card").count() !== 6) failures.push(`${width}px must render six market cards`);
    if (await page.locator(".portfolio-development").count() !== 4) failures.push(`${width}px must render four development cards`);
    if (await page.locator(".portfolio-connect li").count() !== 5) failures.push(`${width}px must render five connection stages`);
    if (await page.locator(".portfolio-notable-grid article").count() !== 4) failures.push(`${width}px must render four secondary updates`);
    if (await page.locator(".portfolio-watch article").count() !== 4) failures.push(`${width}px must render four future events`);
    if (await page.locator(".portfolio-market-card svg").count() !== 6) failures.push(`${width}px each market card needs one sparkline`);
    if (await page.locator('a[href^="http"]:not([rel*="noreferrer"])').count()) failures.push(`${width}px external source link lacks noreferrer`);
    if ((await page.locator(".portfolio-edition span").textContent())?.trim() !== "Sample Edition") failures.push(`${width}px fixed historical label is missing`);
    if (!/Dec 4, 2026/.test(await page.locator(".portfolio-edition time").textContent() ?? "")) failures.push(`${width}px fixed edition date is missing`);
    if (await page.locator("body").evaluate((node) => node.scrollWidth > node.clientWidth + 1)) failures.push(`${width}px page overflows horizontally`);
    await page.close();
  }
} finally {
  await browser.close();
  server.kill();
}

if (failures.length) {
  console.error([...new Set(failures)].join("\n"));
  process.exit(1);
}
console.log("Portfolio browser contract passed at 1440px and 390px: order, counts, sources, sparklines, dates, and overflow checked.");
