import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { spawn } from "node:child_process";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";
import path from "node:path";

const duration = Math.max(5, Math.min(180, Number(process.env.DURATION || 123)));
const fps = 24;
const total = duration * fps;
const outDir = path.resolve("output");
const framesDir = path.resolve("frames");
await mkdir(outDir, { recursive: true });
await mkdir(framesDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto(new URL("../src/scene.html", import.meta.url).href, { waitUntil: "domcontentloaded", timeout: 30000 });
// External archive images may be blocked or slow on hosted runners. Wait briefly,
// then replace unavailable images with a clean in-frame archive placeholder.
await page.evaluate(async () => {
  const images = [...document.images];
  await Promise.race([
    Promise.all(images.map(img => img.decode().catch(() => {}))),
    new Promise(resolve => setTimeout(resolve, 12000))
  ]);
  for (const img of images) {
    if (!img.complete || img.naturalWidth === 0) {
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1100" viewBox="0 0 900 1100"><rect width="900" height="1100" fill="#172126"/><path d="M120 850 Q220 620 390 650 Q520 430 700 650 L790 850Z" fill="#34434a" stroke="#9aa7a5" stroke-width="8"/><circle cx="450" cy="430" r="170" fill="none" stroke="#78888a" stroke-width="5" stroke-dasharray="12 14"/><text x="450" y="980" fill="#d8d4c8" font-family="Arial" font-size="30" text-anchor="middle" letter-spacing="5">ARCHIVE IMAGE UNAVAILABLE</text></svg>';
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      img.alt = 'Placeholder arsip; foto eksternal tidak dapat dimuat';
    }
  }
});

for (let i = 0; i < total; i++) {
  const seconds = i / fps;
  await page.evaluate(({ seconds, duration }) => window.renderAt(seconds, duration), { seconds, duration });
  await page.screenshot({ path: path.join(framesDir, `frame-${String(i).padStart(5, "0")}.png`) });
  if (i % 240 === 0) console.log(`Rendered ${i}/${total} frames`);
}
await browser.close();

const silent = path.join(outDir, "flores-hobbit-silent.mp4");
const output = path.join(outDir, "flores-hobbit-archive.mp4");
await new Promise((resolve, reject) => {
  const ff = spawn("ffmpeg", ["-y", "-framerate", String(fps), "-i", path.join(framesDir, "frame-%05d.png"), "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", silent], { stdio: "inherit" });
  ff.on("error", reject);
  ff.on("close", code => code === 0 ? resolve() : reject(new Error(`FFmpeg exited with ${code}`)));
});

const voiceUrl = process.env.VOICEOVER_URL;
if (!voiceUrl) throw new Error("VOICEOVER_URL is required: narration MP3 was not provided.");
const audioPath = path.join(outDir, "narration.mp3");
const response = await fetch(voiceUrl);
if (!response.ok) throw new Error(`Could not download narration: HTTP ${response.status}`);
await pipeline(Readable.fromWeb(response.body), createWriteStream(audioPath));
await new Promise((resolve, reject) => {
  const ff = spawn("ffmpeg", ["-y", "-i", silent, "-i", audioPath, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", output], { stdio: "inherit" });
  ff.on("error", reject);
  ff.on("close", code => code === 0 ? resolve() : reject(new Error(`FFmpeg mux exited with ${code}`)));
});
console.log(`Video created: ${output}`);
