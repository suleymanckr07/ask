/*
 * Yeni eklenen fotoğraf ve videoların telefona uygun, küçük kopyalarını media/ klasörüne üretir.
 * Orijinal dosyalara dokunmaz. Sonra media-manifest.js dosyasını yeniler.
 *
 *   node tools/optimize-media.js
 *
 * Fotoğraflar: Mac'te hazır gelen `sips` ile (yoksa ffmpeg ile) küçültülür.
 * Videolar: ffmpeg gerekir (Mac'te: brew install ffmpeg). ffmpeg yoksa video orijinal hâliyle kullanılır.
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.join(__dirname, "..");
const IMAGE_EXT = [".jpg", ".jpeg", ".png", ".webp", ".heic"];
const VIDEO_EXT = [".mp4", ".mov", ".webm", ".m4v"];
const EXCLUDE = ["solitaire_ring.jpg"];
const slugOf = (file) => path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const has = (cmd) => { try { execFileSync(cmd, ["-version"], { stdio: "ignore" }); return true; } catch (e) { return e.code !== "ENOENT"; } };
const run = (cmd, args) => execFileSync(cmd, args, { stdio: "ignore" });
const list = (folder, exts) => {
  const dir = path.join(root, folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => exts.includes(path.extname(f).toLowerCase()) && !EXCLUDE.includes(f)).map((f) => path.join(dir, f));
};
["media/photos/full", "media/photos/thumb", "media/videos", "media/posters"].forEach((d) => fs.mkdirSync(path.join(root, d), { recursive: true }));

const useSips = process.platform === "darwin" && has("sips");
const useFfmpeg = has("ffmpeg");
let made = 0; let failed = 0;

for (const file of list("images", IMAGE_EXT)) {
  const slug = slugOf(file);
  const done = ["webp", "jpg"].some((ext) => fs.existsSync(path.join(root, `media/photos/full/${slug}.${ext}`)));
  if (done) continue;
  const full = path.join(root, `media/photos/full/${slug}.jpg`);
  const thumb = path.join(root, `media/photos/thumb/${slug}.jpg`);
  try {
    if (useSips) {
      run("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "80", "-Z", "1800", file, "--out", full]);
      run("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "74", "-Z", "640", file, "--out", thumb]);
    } else if (useFfmpeg) {
      const scale = (n) => `scale='if(gt(iw,ih),min(${n},iw),-2)':'if(gt(iw,ih),-2,min(${n},ih))'`;
      run("ffmpeg", ["-y", "-v", "error", "-i", file, "-vf", scale(1800), "-q:v", "3", full]);
      run("ffmpeg", ["-y", "-v", "error", "-i", file, "-vf", scale(640), "-q:v", "5", thumb]);
    } else { console.log("Fotoğrafları küçültmek için sips (Mac) ya da ffmpeg gerekli."); break; }
    made += 1; console.log(`✓ ${path.basename(file)}`);
  } catch { failed += 1; [full, thumb].forEach((f) => fs.existsSync(f) && fs.unlinkSync(f)); console.log(`✗ ${path.basename(file)} küçültülemedi (dosya bozuk olabilir)`); }
}

const videos = [...list("video", VIDEO_EXT), ...list("images", VIDEO_EXT)];
if (videos.length && !useFfmpeg) console.log("Videoları küçültmek için ffmpeg gerekli (Mac: brew install ffmpeg). Şimdilik orijinal videolar kullanılacak.");
for (const file of useFfmpeg ? videos : []) {
  const slug = slugOf(file);
  const out = path.join(root, `media/videos/${slug}.mp4`);
  if (fs.existsSync(out)) continue;
  try {
    console.log(`… ${path.basename(file)} dönüştürülüyor`);
    run("ffmpeg", ["-y", "-v", "error", "-i", file, "-map", "0:v:0", "-map", "0:a:0?",
      "-vf", "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))',format=yuv420p",
      "-c:v", "libx264", "-preset", "medium", "-crf", "26", "-movflags", "+faststart", "-c:a", "aac", "-b:a", "128k", "-ac", "2", out]);
    run("ffmpeg", ["-y", "-v", "error", "-ss", "1", "-i", out, "-frames:v", "1", "-vf", "scale='if(gt(iw,ih),960,-2)':'if(gt(iw,ih),-2,960)'", "-q:v", "4", path.join(root, `media/posters/${slug}.jpg`)]);
    made += 1; console.log(`✓ ${path.basename(file)}`);
  } catch { failed += 1; if (fs.existsSync(out)) fs.unlinkSync(out); console.log(`✗ ${path.basename(file)} dönüştürülemedi`); }
}

console.log(`${made} yeni dosya hazırlandı${failed ? `, ${failed} dosya atlandı` : ""}.`);
require(path.join(root, "refresh-media-manifest.js"));
