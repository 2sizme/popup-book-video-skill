import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const scenesRoot = path.resolve(getArg("--scenes-dir", "hyperframes-scenes"));
const compDir = path.join(scenesRoot, "compositions");
const outDir = path.resolve(getArg("--out-dir", "remotion-video/public/clips"));
const fps = getArg("--fps", "30");

if (!fs.existsSync(compDir)) {
  console.error(`Missing compositions directory: ${compDir}`);
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

const htmlFiles = fs
  .readdirSync(compDir)
  .filter((f) => f.endsWith(".html"))
  .sort();

if (htmlFiles.length === 0) {
  console.error(`No .html compositions found in ${compDir}`);
  process.exit(1);
}

const npxCmd = process.platform === "win32" ? "npx.cmd" : "npx";

for (const file of htmlFiles) {
  const compRel = path.join("compositions", file);
  const outMp4 = path.join(outDir, file.replace(/\.html$/i, ".mp4"));
  console.log(`\n=== Rendering ${file} -> ${outMp4} ===`);
  execFileSync(
    npxCmd,
    [
      "--yes",
      "hyperframes",
      "render",
      "-c",
      compRel,
      "-o",
      outMp4,
      "--fps",
      fps,
      "--low-memory-mode",
    ],
    { cwd: scenesRoot, stdio: "inherit", shell: process.platform === "win32" }
  );
}

console.log(`\nRendered ${htmlFiles.length} HyperFrames clips successfully!`);
