import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
const base = process.env.BASE_URL || "http://127.0.0.1:3000";
const output = "assets/screenshots";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
let ready = false;
for (let attempt = 0; attempt < 40; attempt++) {
  try { await page.goto(base, { waitUntil: "networkidle", timeout: 5000 }); ready = true; break; }
  catch { await new Promise(resolve => setTimeout(resolve, 1500)); }
}
if (!ready) throw new Error(`ExamGen site did not become available at ${base}`);
await page.screenshot({ path: `${output}/examgen-workspace.png`, fullPage: true });
await page.getByLabel("Total marks").fill("150");
await page.getByRole("button", { name: /generate examination/i }).click();
await page.getByText("Total marks must be a whole number from 1 to 149.").waitFor();
await page.screenshot({ path: `${output}/examgen-validation.png`, fullPage: true });
await page.getByLabel("Total marks").fill("40");
await page.getByRole("button", { name: /generate examination/i }).click();
await page.getByText("The AI service is not connected yet.", { exact: false }).waitFor();
await page.screenshot({ path: `${output}/examgen-api-boundary.png`, fullPage: true });
await browser.close();
console.log("Captured real ExamGen workspace, validation and unconfigured-API boundary states.");
