/*
 * media-manifest.js dosyasını yeniden oluşturur.
 *
 *   node refresh-media-manifest.js
 *
 * - images/ klasöründeki fotoğrafları ve video/ (ve yanlışlıkla images/) klasöründeki videoları tarar.
 * - media/ klasöründe telefona uygun (küçültülmüş) kopyası varsa onu kullanır, yoksa orijinali kullanır.
 *   Küçültülmüş kopyaları oluşturmak için önce: node tools/optimize-media.js
 * - Fotoğrafların çekim tarihini EXIF bilgisinden okur; albüm aylara bu tarihle ayrılır.
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = __dirname;
const manifestPath = path.join(root, "media-manifest.js");
const IMAGE_EXT = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".heic"];
const VIDEO_EXT = [".mp4", ".mov", ".webm", ".m4v"];
const EXCLUDE = ["solitaire_ring.jpg"];
const SONGS = [
  { src: "ask.mp3", title: "Aşkımızın Melodisi" },
  { src: "sivesi.mp3", title: "Şivesi Sensin Aşkın" },
  { src: "tesadufum.mp3", title: "En Güzel Tesadüfüm" }
];

const slugOf = (file) => path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const exists = (rel) => fs.existsSync(path.join(root, rel));
const firstExisting = (list) => list.find(exists) || null;

const scan = (folder, exts) => {
  const dir = path.join(root, folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile() && exts.includes(path.extname(e.name).toLowerCase()) && !EXCLUDE.includes(e.name))
    .map((e) => `${folder}/${e.name}`)
    .sort((a, b) => a.localeCompare(b, "tr"));
};

// Eski manifestteki bilgileri (tarih, süre) korumak için oku
let previous = {};
try {
  const sandbox = { window: {} };
  new Function("window", fs.readFileSync(manifestPath, "utf8"))(sandbox.window);
  const old = sandbox.window.MEDIA_MANIFEST || {};
  [...(old.photos || []), ...(old.videos || [])].forEach((item) => { if (item && item.src) previous[item.src] = item; });
} catch { previous = {}; }

// JPEG içindeki EXIF çekim tarihini oku (DateTimeOriginal, yoksa DateTime)
function exifDate(file) {
  try {
    const buf = fs.readFileSync(file);
    if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
    let off = 2;
    while (off < buf.length - 4) {
      if (buf[off] !== 0xff) return null;
      const marker = buf[off + 1];
      const len = buf.readUInt16BE(off + 2);
      if (marker === 0xe1 && buf.toString("ascii", off + 4, off + 8) === "Exif") {
        const tiff = off + 10;
        const le = buf.toString("ascii", tiff, tiff + 2) === "II";
        const u16 = (o) => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
        const u32 = (o) => (le ? buf.readUInt32LE(o) : buf.readUInt32BE(o));
        const readIfd = (ifd) => {
          const out = {};
          const n = u16(tiff + ifd);
          for (let i = 0; i < n; i += 1) {
            const e = tiff + ifd + 2 + i * 12;
            out[u16(e)] = { type: u16(e + 2), count: u32(e + 4), value: u32(e + 8) };
          }
          return out;
        };
        const str = (entry) => (entry ? buf.toString("ascii", tiff + entry.value, tiff + entry.value + entry.count - 1) : null);
        const ifd0 = readIfd(u32(tiff + 4));
        let date = null;
        if (ifd0[0x8769]) date = str(readIfd(ifd0[0x8769].value)[0x9003]);
        date = date || str(ifd0[0x0132]);
        return date && /^\d{4}:\d{2}:\d{2}/.test(date) ? date.slice(0, 10).replace(/:/g, "-") : null;
      }
      if (marker === 0xda) return null;
      off += 2 + len;
    }
  } catch { /* okunamadı */ }
  return null;
}

// Görsel boyutu (WebP ve JPEG)
function imageSize(file) {
  try {
    const b = fs.readFileSync(file);
    if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
      const chunk = b.toString("ascii", 12, 16);
      if (chunk === "VP8X") return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
      if (chunk === "VP8 ") return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
      if (chunk === "VP8L") { const bits = b.readUInt32LE(21); return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 }; }
    }
    if (b[0] === 0xff && b[1] === 0xd8) {
      let off = 2;
      while (off < b.length) {
        const marker = b[off + 1];
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { w: b.readUInt16BE(off + 7), h: b.readUInt16BE(off + 5) };
        off += 2 + b.readUInt16BE(off + 2);
      }
    }
  } catch { /* okunamadı */ }
  return null;
}

let ffprobe = true;
function videoInfo(file) {
  if (!ffprobe) return {};
  try {
    const out = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration:format_tags", "-of", "json", file], { encoding: "utf8" }));
    const tags = out.format.tags || {};
    const apple = tags["com.apple.quicktime.creationdate"];
    return { duration: Math.round(Number(out.format.duration) * 10) / 10 || undefined, date: apple ? apple.slice(0, 10) : undefined, sortKey: apple || tags.creation_time };
  } catch (e) { if (e.code === "ENOENT") ffprobe = false; return {}; }
}

const photos = scan("images", IMAGE_EXT).map((src) => {
  const slug = slugOf(src);
  const full = firstExisting([`media/photos/full/${slug}.webp`, `media/photos/full/${slug}.jpg`]);
  const thumb = firstExisting([`media/photos/thumb/${slug}.webp`, `media/photos/thumb/${slug}.jpg`]);
  if (!full && /\.heic$/i.test(src)) return null; // tarayıcılar HEIC gösteremez
  if (!full && fs.statSync(path.join(root, src)).size < 20000 && !imageSize(path.join(root, src))) return null; // bozuk dosya
  const size = imageSize(path.join(root, full || src));
  const item = { src, full: full || src, thumb: thumb || full || src };
  if (size) { item.w = size.w; item.h = size.h; }
  const date = exifDate(path.join(root, src)) || (previous[src] && previous[src].date);
  if (date) item.date = date;
  return item;
}).filter(Boolean);

const videos = [...scan("video", VIDEO_EXT), ...scan("images", VIDEO_EXT)].map((src) => {
  const slug = slugOf(src);
  const info = videoInfo(path.join(root, src));
  const old = previous[src] || {};
  const item = { src, file: firstExisting([`media/videos/${slug}.mp4`]) || src };
  const poster = firstExisting([`media/posters/${slug}.jpg`]);
  if (poster) item.poster = poster;
  const date = info.date || old.date; if (date) item.date = date;
  const duration = info.duration || old.duration; if (duration) item.duration = duration;
  item._sort = info.sortKey || old._sort || old.date || "9999";
  return item;
}).sort((a, b) => a._sort.localeCompare(b._sort)).map(({ _sort, ...rest }) => rest);

const manifest = {
  generatedAt: new Date().toISOString(),
  photos,
  videos,
  songs: SONGS.filter((s) => exists(s.src))
};

fs.writeFileSync(manifestPath, `window.MEDIA_MANIFEST = ${JSON.stringify(manifest, null, 2)};\n`, "utf8");
const optimizedPhotos = photos.filter((p) => p.full.startsWith("media/")).length;
const optimizedVideos = videos.filter((v) => v.file.startsWith("media/")).length;
console.log(`media-manifest.js güncellendi: ${photos.length} fotoğraf (${optimizedPhotos} küçültülmüş), ${videos.length} video (${optimizedVideos} küçültülmüş).`);
if (optimizedPhotos < photos.length || optimizedVideos < videos.length) console.log("İpucu: yeni eklenen dosyaları küçültmek için önce `node tools/optimize-media.js` çalıştır.");
