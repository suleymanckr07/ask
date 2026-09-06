const fs = require("fs");
const path = require("path");

const rootDir = __dirname;
const manifestPath = path.join(rootDir, "media-manifest.js");

const imageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".heic"];
const videoExtensions = [".mp4", ".mov", ".webm", ".m4v"];

const scanFiles = (folderName, extensions, excludeNames = []) => {
  const folderPath = path.join(rootDir, folderName);
  if (!fs.existsSync(folderPath)) return [];

  return fs
    .readdirSync(folderPath, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((fileName) => {
      const ext = path.extname(fileName).toLowerCase();
      return extensions.includes(ext) && !excludeNames.includes(fileName);
    })
    .sort((left, right) => left.localeCompare(right, "tr"))
    .map((fileName) => `${folderName}/${fileName}`);
};

// images klasöründeki fotoğraflar (solitaire_ring vitrin görseli hariç tutulabilir veya dahil edilebilir)
const imagesFromImages = scanFiles("images", imageExtensions, ["solitaire_ring.jpg"]);

// video klasöründeki videolar + images klasörüne kazara atılmış videolar
const videosFromVideo = scanFiles("video", videoExtensions);
const videosFromImages = scanFiles("images", videoExtensions);
const allVideos = [...videosFromVideo, ...videosFromImages];

// Şarkılar listesi
const songs = ["ask.mp3", "sivesi.mp3", "tesadufum.mp3"].filter(f => fs.existsSync(path.join(rootDir, f)));

const manifest = {
  generatedAt: new Date().toISOString(),
  images: imagesFromImages,
  videos: allVideos,
  songs: songs,
  specialProposalPhoto: "images/IMG_3395.jpeg"
};

const output = `window.MEDIA_MANIFEST = ${JSON.stringify(manifest, null, 2)};\n`;
fs.writeFileSync(manifestPath, output, "utf8");

console.log(
  `media-manifest.js updated: ${manifest.images.length} images, ${manifest.videos.length} videos`
);
