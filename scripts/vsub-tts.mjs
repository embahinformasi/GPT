import { readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const [inputArg, outputArg] = process.argv.slice(2);
if (!inputArg || !outputArg) {
  console.error("Usage: node scripts/vsub-tts.mjs <script.txt> <output.mp3>");
  process.exit(2);
}

const apiKey = process.env.VSUB_API_KEY;
if (!apiKey) {
  console.error("Missing VSUB_API_KEY. Add it as a GitHub Actions secret; never hardcode it.");
  process.exit(2);
}

const baseUrl = (process.env.VSUB_BASE_URL || "https://api.vsub.io").replace(/\/+$/, "");
const voiceId = process.env.VSUB_VOICE_ID || "15CVCzDByBinCIoCblXo";
const text = (await readFile(resolve(inputArg), "utf8")).trim();
if (!text) throw new Error("Narration script is empty.");
if (text.length > 5000) throw new Error("Vsub TTS accepts up to 5000 characters; got " + text.length + ".");

const authHeaders = { Authorization: "Bearer " + apiKey };
const voicesResponse = await fetch(baseUrl + "/v1/voices", { headers: authHeaders });
if (!voicesResponse.ok) {
  throw new Error("Vsub voice-list check failed (HTTP " + voicesResponse.status + "). Check VSUB_API_KEY.");
}
const voicesData = await voicesResponse.json();
const voices = voicesData.voices ?? [];
if (!voices.some((voice) => voice.id === voiceId)) {
  const names = voices.slice(0, 12).map((voice) => voice.name + " [" + voice.id + "]").join(", ");
  throw new Error("Voice ID " + voiceId + " was not found in this workspace. Available examples: " + names);
}

const response = await fetch(baseUrl + "/v1/text-to-speech", {
  method: "POST",
  headers: { ...authHeaders, "Content-Type": "application/json" },
  body: JSON.stringify({
    text,
    voiceId,
    voiceStyle: { stability: 38, similarityBoost: 75, style: 0, speed: 100 },
  }),
});

if (!response.ok) {
  const detail = await response.text();
  throw new Error("Vsub TTS failed (HTTP " + response.status + "): " + detail.slice(0, 1200));
}

const result = await response.json();
if (!result.url) throw new Error("Vsub response did not contain an audio URL.");

const audioResponse = await fetch(result.url);
if (!audioResponse.ok) {
  throw new Error("Could not download generated audio (HTTP " + audioResponse.status + ").");
}

const outputPath = resolve(outputArg);
await mkdir(dirname(outputPath), { recursive: true });
const audio = Buffer.from(await audioResponse.arrayBuffer());
await writeFile(outputPath, audio);
await writeFile(outputPath.replace(/\.mp3$/i, ".json"), JSON.stringify({
  provider: "Vsub",
  baseUrl,
  voiceId,
  voiceName: voices.find((voice) => voice.id === voiceId)?.name ?? null,
  vsubAudioId: result.id ?? null,
  characters: result.characters ?? text.length,
  expiresAt: result.expiresAt ?? null,
  output: outputPath,
  bytes: audio.length,
}, null, 2) + "\n");

console.log("Vsub narration saved: " + outputPath + " (" + audio.length + " bytes; " + (result.characters ?? text.length) + " characters)");
