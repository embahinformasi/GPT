import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";

const duration = Math.max(5, Math.min(120, Number(process.env.DURATION || 15)));
const fps = 24;
const total = duration * fps;
const outDir = path.resolve("output");
const framesDir = path.resolve("frames");
await mkdir(outDir, { recursive: true });
await mkdir(framesDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto(new URL("../src/scene.html", import.meta.url).href);
await page.waitForTimeout(500);

for (let i = 0; i < total; i++) {
  const seconds = i / fps;
  await page.evaluate(({ seconds, duration }) => window.renderAt(seconds, duration), { seconds, duration });
  await page.screenshot({ path: path.join(framesDir, `frame-${String(i).padStart(5, "0")}.png`) });
  if (i % 120 === 0) console.log(`Rendered ${i}/${total} frames`);
}
await browser.close();

const output = path.join(outDir, "jakarta-miniature.mp4");
await new Promise((resolve, reject) => {
  const ff = spawn("ffmpeg", ["-y", "-framerate", String(fps), "-i", path.join(framesDir, "frame-%05d.png"), "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", output], { stdio: "inherit" });
  ff.on("error", reject);
  ff.on("close", code => code === 0 ? resolve() : reject(new Error(`FFmpeg exited with ${code}`)));
});
console.log(`Video created: ${output}`);
