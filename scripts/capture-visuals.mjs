import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = process.env.BASE_URL || "http://127.0.0.1:3000/examgen-ai/";
const output = "assets/screenshots";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
page.setDefaultTimeout(15000);
let ready = false;
for (let attempt = 0; attempt < 20; attempt++) {
  try {
    await page.goto(base, { waitUntil: "domcontentloaded", timeout: 5000 });
    await page.locator("main.shell").waitFor({ timeout: 5000 });
    ready = true;
    break;
  } catch {
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}
if (!ready) throw new Error(`ExamGen site did not become available at ${base}`);

await page.screenshot({ path: `${output}/examgen-workspace.png`, fullPage: true });
const marks = page.locator('input[type="number"]').first();
await marks.fill("150");
await page.getByRole("button", { name: /generate examination/i }).click();
const error = page.locator(".error");
await error.waitFor();
if (!(await error.innerText()).includes("Total marks must be a whole number")) {
  throw new Error("Expected invalid-marks validation was not displayed.");
}
await page.screenshot({ path: `${output}/examgen-validation.png`, fullPage: true });

await marks.fill("40");
await page.getByRole("button", { name: /generate examination/i }).click();
await error.waitFor();
if (!(await error.innerText()).includes("The AI service is not connected yet.")) {
  throw new Error("Expected external AI API configuration boundary was not displayed.");
}
await page.screenshot({ path: `${output}/examgen-api-boundary.png`, fullPage: true });
await browser.close();
console.log("Captured real ExamGen workspace, validation and unconfigured-API boundary states.");
