/* ═══════════════════════════════════════════════════════════════════════════
   BİLGE & SÜLEYMAN — ULTIMATE ROMANTIC EXPERIENCE SCRIPT
   Interactive Vinyl, Wax Seal Envelope, 3D Flip Polaroid, Love Cinema & Particles
   ═══════════════════════════════════════════════════════════════════════════ */

const RELATIONSHIP_START = "2026-03-21T00:00:00+03:00";
const PROPOSAL_DATE = "2026-06-26T00:00:00+03:00";

// Her ayın 21'ini küçük bir kutlamaya dönüştür.
function updateAnniversaryNote() {
  const now = new Date();
  const day = now.getDate();
  const title = document.getElementById("anniversaryTitle");
  const eyebrow = document.getElementById("anniversaryEyebrow");
  const message = document.getElementById("anniversaryMessage");
  const countdown = document.getElementById("anniversaryCountdown");
  if (!title || !eyebrow || !message || !countdown) return;
  if (day === 21) {
    const start = new Date(2026, 2, 21);
    const months = Math.max(0, (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth());
    eyebrow.textContent = "BUGÜN BİZİM KÜÇÜK BAYRAMIMIZ";
    title.innerHTML = `Bir ${months}. ayımız daha… <em>İyi ki biz.</em>`;
    message.textContent = "Takvim yine bizim için durdu sevgilim. Birlikte biriktirdiğimiz her ana, daha nice güzel aylara.";
    countdown.textContent = "21’imiz kutlu olsun ♥";
    document.getElementById("monthlyAnniversary")?.classList.add("is-celebration-day");
  } else {
    const next = new Date(now.getFullYear(), now.getMonth() + (day > 21 ? 1 : 0), 21);
    const days = Math.ceil((next - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
    countdown.textContent = `Bir sonraki 21’imize ${days} gün`;
  }
}
updateAnniversaryNote();

// Fallback Görseller
const fallbackImages = [
  "images/14B9C03C-0E35-4B92-97BA-5F5F65AF3C15_4_5005_c.jpeg",
  "images/33c9807a-1873-4198-beaf-86bbc9e30661.jpg",
  "images/3E97693F-7CBB-4581-9EDA-9B4269B8C159_4_5005_c.jpeg",
  "images/41981F6F-40EF-4A98-998B-ABC03640B3A5_4_5005_c.jpeg",
  "images/608F20EB-C3F6-4EAB-B774-9ECB51DA8E70_4_5005_c.jpeg",
  "images/7A41B715-F7CD-4282-BBAA-5910A211B9DB_4_5005_c.jpeg",
  "images/AD1B853D-19DF-43EC-B5E2-2C0AE268CCCE_4_5005_c.jpeg",
  "images/AFB47F9C-FF79-4E26-9DCC-AC06B9230890_4_5005_c.jpeg",
  "images/B98D70A8-5FC0-4031-93CC-283EE5BD4A6A_4_5005_c.jpeg",
  "images/IMG_0798.jpeg",
  "images/IMG_0799.jpeg",
  "images/IMG_0847.jpeg",
  "images/IMG_0953.jpeg",
  "images/IMG_1135.jpeg",
  "images/IMG_1136.jpeg",
  "images/IMG_1137.jpeg",
  "images/IMG_1210.jpeg",
  "images/IMG_1212.jpeg",
  "images/IMG_1230.jpeg",
  "images/IMG_1267.jpeg",
  "images/IMG_1279.jpeg",
  "images/IMG_1291.jpeg",
  "images/IMG_1386.jpeg",
  "images/IMG_1521.jpeg",
  "images/IMG_1527.jpeg",
  "images/IMG_1562.jpeg",
  "images/IMG_1575.jpeg",
  "images/IMG_1598.jpeg",
  "images/IMG_1612.jpeg",
  "images/IMG_1785.jpeg",
  "images/IMG_1879.jpeg",
  "images/IMG_1891.jpeg",
  "images/IMG_9194.jpeg",
  "images/d93bebba-cf0f-4b8a-8fcd-c5ad492ce48d.jpg",
];

// Fallback Videolar
const fallbackVideos = [
  "video/5FCD01E1-9222-423F-BBD3-2D4ACCD9E427.mov",
  "video/AA8899AE-3F2E-4771-A679-760E168489E0.mov",
  "video/IMG_0817.MOV",
  "video/IMG_1256.MOV",
  "video/IMG_1261.MOV",
  "video/IMG_1295.MOV",
  "video/IMG_2048.MOV",
  "video/IMG_2078.mp4",
  "video/gemini_generated_video_9FBD466C.mov",
];

const mediaManifest = window.MEDIA_MANIFEST || {};
const images = Array.isArray(mediaManifest.images) && mediaManifest.images.length ? mediaManifest.images : fallbackImages;
const videos = Array.isArray(mediaManifest.videos) && mediaManifest.videos.length ? mediaManifest.videos : fallbackVideos;

// Romantik Fısıltılar
const loveWhispers = [
  "Sen geldin ve içimde kocaman, sıcacık bir yer açıldı sevgilim.",
  "21 Mart benim için sadece bir tarih değil; kalbimin yeniden doğduğu gün oldu.",
  "Senin yanında kalbim hiç yorulmuyor, hep sonsuz bir huzur buluyor.",
  "Her sabah uyandığımda seni bir önceki günden daha çok sevdiğimi anlıyorum.",
  "Seninle yaşanan küçücük bir an bile benim için dünyalara bedel.",
  "Gülüşün, karanlık bir günü saniyeler içinde aydınlatacak kadar büyülü.",
  "Seninle her şey daha yumuşak, daha anlamlı ve daha lezzetli geliyor.",
  "İyi ki yollarımız kesişmiş, iyi ki sen benim güzel sevgilim olmuşsun.",
  "Elini tuttuğumda dünyadaki bütün karmaşa bir anda susuyor.",
  "Sen benim en sevdiğim insan, en tatlı alışkanlığım, evimsin.",
  "Gözlerinin içine bakınca kalbimde kelebekler değil, yıldızlar parlıyor.",
  "Seninle kurulacak yarınları düşünmek bile yüzümde tebessüm açtırıyor."
];

// 3D Polaroid Notları (Özel anılar)
const polaroidMemories = [
  { title: "İlk Bakış", note: "Sana ilk baktığım an kalbimin ritminin değiştiğini biliyordum sevgilim.", date: "21 Mart 2026" },
  { title: "Gülüşünün İzi", note: "Bu fotoğrafta öyle içten gülüyordun ki, o an ömrüm uzadı sanki.", date: "En Güzel Günümüz" },
  { title: "Sıcak Bir Sarılma", note: "Dünyanın en güvenli yeri neresi deseler, senin kolların derim.", date: "Birlikteyken" },
  { title: "Sonsuz Huzur", note: "Sen yanımdayken hiçbir telaşım kalmıyor, sadece biz varız.", date: "Bizim Masalımız" },
  { title: "Kahve & Sohbet", note: "Saatlerce konuşsak bile doyamadığım tek insansın.", date: "O Güzel Akşam" },
  { title: "Göz Göze", note: "Sözcüklerin yetmediği yerde gözlerin bana her şeyi anlatıyor.", date: "Unutulmaz An" },
  { title: "O Masum Tebessüm", note: "Sen gülümsediğinde içimdeki bütün çiçekler aynı anda açıyor.", date: "Bizim Günümüz" },
  { title: "Sonsuzluğa Adım", note: "Yolumuz bir, kalbimiz bir sevgilim; seninle her an cennet.", date: "Daima Beraber" }
];

// Neden Seni Seviyorum Kartları
const loveReasons = [
  { icon: "✨", title: "Ruhunun Zarafeti", text: "Kalbinin temizliği, insanlara ve bana olan o şefkatli yaklaşımın beni her gün sana yeniden hayran bırakıyor." },
  { icon: "🌸", title: "İçimi Rahatlatan Sesin", text: "Günün ne kadar yorucu geçerse geçsin, sesini duyduğum an bütün yorgunluğum bir anda yok oluyor." },
  { icon: "☕", title: "En Küçük Anı Bile Şölene Çevirmen", text: "Sıradan bir kahveyi, yolda yürümeyi ya da sessizce oturmayı bile dünyanın en tatlı hatırasına dönüştürüyorsun." },
  { icon: "🌙", title: "Bana Ev Hissi Vermen", text: "Senin yanındayken hiçbir maskeye gerek duymuyorum. Yanında en saf, en huzurlu kendim olabiliyorum." },
  { icon: "🤝", title: "Güven ve Samimiyetin", text: "Birlikte bir ekip gibi olmamız, zorluklara gülümseyerek el ele göğüs germemiz bana inanılmaz bir güç veriyor." },
  { icon: "🫶", title: "Dünyanın En Tatlı Gülüşü", text: "Gözlerinin kısılarak güldüğü o an var ya sevgilim... O kareyi kalbime kazıdım, ömrümce unutmam." }
];

// İlklerimiz (Timeline)
const milestones = [
  { date: "21 Mart 2026", title: "Hikayemizin Başlangıcı", text: "İki kalbin birbiriyle mühürlendiği, 'biz' olduğumuz o büyüleyici gün." },
  { date: "İlk Kahvemiz", title: "Zamanın Durduğu An", text: "Karşı karşıya oturup gözlerinin içine baktığımda zamanın nasıl aktığını unutmuştum." },
  { date: "İlk Uzun Yolculuğumuz", title: "Yolların Güzelliği", text: "Müzikler eşliğinde, yanımda senin varlığınla kilometrelerin su gibi aktığı o unutulmaz seyahat." },
  { date: "26 Haziran 2026", title: "Sonsuzluğa 'Evet!' Dediğimiz Gün 💍", text: "Gözlerinin içine bakıp 'Benimle evlenir misin?' dediğim ve aldığım o 'EVET!' ile dünyanın en mutlu erkeği olduğum an." },
  { date: "İlk Ortak Hayalimiz", title: "Geleceğe Dair", text: "Birlikte kuracağımız yuvayı, gezeceğimiz şehirleri konuştuğumuz o yıldızlı gece." }
];

// Mektup İçeriği
const letterParagraphs = [
  "Benim güzel sevgilim, birtanem Bilge...",
  "Bazen hissettiklerimi sıradan cümlelerle anlatmaya çalıştığımda kelimeler o kadar kifayetsiz kalıyor ki. Sana olan sevgim; öyle sadece iyi günlerde parlayan bir heves değil, her sabah gözlerimi açtığımda içimde büyüyen derin bir kök gibi.",
  "26 Haziran 2026 gününü ömrümün sonuna kadar kalbimin en baş köşesinde taşıyacağım. Karşında durup ellerini tutarak gözlerinin içine o soruyu sorduğumda kalbimin nasıl çarptığını bir bilsen... Gözlerindeki o eşsiz parıltıyla 'Evet!' dediğin an, bana dünyanın en büyük mutluluğunu ve onurunu yaşattın.",
  "Sen benim hayatıma öyle zarif ve öyle yumuşacık girdin ki; içimdeki bütün yorgunlukları, gürültüleri tek bir tebessümünle sildin. Seninle el ele yürüdüğüm her sokak bana dünyanın en huzurlu caddesi gibi geliyor.",
  "Dilerim ki ömrümüz boyunca ellerimiz hiç ayrılmasın sevgilim. Daha binlerce kahve içelim, binlerce kez birlikte kahkahalar atalım, her sabah gözlerimi senin güzel yüzünle açayım. Ben seninle her gün yeniden doğuyorum ve seni her gün biraz daha çok seviyorum.",
  "İyi ki varsın sevgilim, iyi ki bir ömür benimlesin."
];

// Aşk Sözleri Bulutu
const sentimentQuotes = [
  "İyi ki benim sevgilim olmuşsun",
  "Gülüşün içimi aydınlatıyor",
  "Senin yanında huzur buluyorum",
  "Kalbim sana ait",
  "Aklım hep sende",
  "Bana en iyi gelen sensin",
  "Hayatımı güzelleştirdin",
  "En tatlı alışkanlığımsın",
  "Sana hayranım",
  "Sonsuzadek biz"
];

// Vaatler
const promises = [
  { title: "Daima Yanında Olmak", text: "Ne olursa olsun, elini bırakmadan her fırtınada seninle limanda kalacağım." },
  { title: "Gülüşünü Korumak", text: "Yüzündeki o çocuksu neşeyi ve gülüşü ömrüm yettiğince korumak için çabalayacağım." },
  { title: "Birlikte Büyümek", text: "Her geçen gün sevgimizi daha da olgunlaştırıp, birbirimize hep aşkla bakacağız." }
];

/* ═══════════════════════════════════════════════════════════════════════════
   MÜZİK MOTORU & FLOATING VINYL PLAYER
   ═══════════════════════════════════════════════════════════════════════════ */
const loveSong = document.getElementById("loveSong");
const floatingVinylPlayer = document.getElementById("floatingVinylPlayer");
const vinylToggleBtn = document.getElementById("vinylToggleBtn");
const vinylPlayAction = document.getElementById("vinylPlayAction");
const vinylPrevBtn = document.getElementById("vinylPrevBtn");
const vinylNextBtn = document.getElementById("vinylNextBtn");
const vinylSongTitle = document.getElementById("vinylSongTitle");
const vinylPlaylistBadge = document.getElementById("vinylPlaylistBadge");

const lovePlaylist = [
  { title: "Aşkımızın Melodisi", src: "ask.mp3", label: "BİZİM ŞARKIMIZ · 1 / 3" },
  { title: "Şivesi Sensin Aşkın", src: "sivesi.mp3", label: "BİZİM ŞARKIMIZ · 2 / 3" },
  { title: "En Güzel Tesadüfüm", src: "tesadufum.mp3", label: "BİZİM ŞARKIMIZ · 3 / 3" }
];
let currentTrackIndex = 0;
let isAudioPlaying = false;

function updateAudioUI(playing) {
  isAudioPlaying = playing;
  if (playing) {
    floatingVinylPlayer.classList.add("is-playing");
    vinylPlayAction.innerHTML = '<span class="play-icon">❚❚</span>';
  } else {
    floatingVinylPlayer.classList.remove("is-playing");
    vinylPlayAction.innerHTML = '<span class="play-icon">▶</span>';
  }
}

function loadTrack(index, autoPlay = false) {
  if (!loveSong) return;
  currentTrackIndex = (index + lovePlaylist.length) % lovePlaylist.length;
  const track = lovePlaylist[currentTrackIndex];
  
  loveSong.src = track.src;
  if (vinylSongTitle) vinylSongTitle.textContent = track.title;
  if (vinylPlaylistBadge) vinylPlaylistBadge.textContent = track.label;
  
  if (autoPlay) {
    playLoveSong();
  }
}

async function playLoveSong() {
  if (!loveSong) return;
  try {
    loveSong.volume = 0.75;
    await loveSong.play();
    updateAudioUI(true);
  } catch (err) {
    console.log("Autoplay engellendi, kullanıcı etkileşimi bekleniyor.");
    updateAudioUI(false);
  }
}

function pauseLoveSong() {
  if (!loveSong) return;
  loveSong.pause();
  updateAudioUI(false);
}

function toggleAudio() {
  if (isAudioPlaying) {
    pauseLoveSong();
  } else {
    playLoveSong();
  }
}

function nextTrack(autoPlay = true) {
  loadTrack(currentTrackIndex + 1, autoPlay);
}

function prevTrack(autoPlay = true) {
  loadTrack(currentTrackIndex - 1, autoPlay);
}

if (vinylToggleBtn) vinylToggleBtn.addEventListener("click", toggleAudio);
if (vinylPlayAction) vinylPlayAction.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleAudio();
});
if (vinylNextBtn) vinylNextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  nextTrack(true);
});
if (vinylPrevBtn) vinylPrevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  prevTrack(true);
});

// Şarkı bittiğinde otomatik sonraki şarkıya geçme
if (loveSong) {
  loveSong.addEventListener("ended", () => {
    nextTrack(true);
  });
}

// Sayfada ilk etkileşimle müziği başlatma denemesi
document.addEventListener("click", function startOnFirstInteraction() {
  if (!isAudioPlaying && loveSong && loveSong.paused) {
    playLoveSong();
  }
  document.removeEventListener("click", startOnFirstInteraction);
}, { once: true });

/* ═══════════════════════════════════════════════════════════════════════════
   AÇILIŞ KARŞILAMASI (INTRO CURTAIN)
   ═══════════════════════════════════════════════════════════════════════════ */
const introCurtain = document.getElementById("introCurtain");
const enterSiteBtn = document.getElementById("enterSiteBtn");

if (enterSiteBtn && introCurtain) {
  enterSiteBtn.addEventListener("click", () => {
    playLoveSong();
    introCurtain.classList.add("hidden");
    setTimeout(() => {
      introCurtain.style.display = "none";
    }, 950);
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   CANVAS PETALS & STARDUST PARTICLES ENGINE
   ═══════════════════════════════════════════════════════════════════════════ */
const canvas = document.getElementById("particleCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;
let particles = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = Math.random() * (canvas ? canvas.width : window.innerWidth);
    this.y = initial ? Math.random() * (canvas ? canvas.height : window.innerHeight) : -20;
    this.size = Math.random() * 8 + 6;
    this.speedY = Math.random() * 1.2 + 0.6;
    this.speedX = Math.sin(Math.random() * Math.PI) * 0.8 - 0.4;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = (Math.random() - 0.5) * 1.5;
    this.opacity = Math.random() * 0.55 + 0.25;
    this.type = Math.random() > 0.4 ? "petal" : "sparkle"; // gül yaprağı veya altın parıltı
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.rotation += this.rotationSpeed;

    if (canvas && this.y > canvas.height + 20) {
      this.reset();
    }
  }

  draw() {
    if (!ctx) return;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.globalAlpha = this.opacity;

    if (this.type === "petal") {
      ctx.fillStyle = "#e89ba7";
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size, this.size * 1.6, Math.PI / 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = "#d4af37";
      ctx.beginPath();
      ctx.arc(0, 0, this.size * 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

if (canvas && ctx) {
  const particleCount = window.innerWidth < 768 ? 25 : 55;
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function renderParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(renderParticles);
  }
  renderParticles();
}

/* ═══════════════════════════════════════════════════════════════════════════
   CUSTOM CURSOR (DESKTOP)
   ═══════════════════════════════════════════════════════════════════════════ */
const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");

if (cursorDot && cursorRing) {
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  function animateCursorRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    requestAnimationFrame(animateCursorRing);
  }
  animateCursorRing();

  document.querySelectorAll("button, a, .polaroid-card, .masonry-item, .wax-seal").forEach((el) => {
    el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
    el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   ZAMANIN KALP ATIŞI (LIVE LOVE COUNTER)
   ═══════════════════════════════════════════════════════════════════════════ */
const cntYears = document.getElementById("cntYears");
const cntMonths = document.getElementById("cntMonths");
const cntDays = document.getElementById("cntDays");
const cntHours = document.getElementById("cntHours");
const cntMinutes = document.getElementById("cntMinutes");
const cntSeconds = document.getElementById("cntSeconds");

const totalDaysEl = document.getElementById("totalDays");
const totalHoursEl = document.getElementById("totalHours");
const totalMinutesEl = document.getElementById("totalMinutes");
const totalSecondsEl = document.getElementById("totalSeconds");
const fullDurationText = document.getElementById("fullDurationText");
const heroBadgeDays = document.getElementById("heroBadgeDays");

function updateLoveCounter() {
  const startDate = new Date(RELATIONSHIP_START);
  const now = new Date();

  let diff = now.getTime() - startDate.getTime();
  const isFuture = diff < 0;
  if (isFuture) diff = Math.abs(diff);

  const totalSecs = Math.floor(diff / 1000);
  const totalMins = Math.floor(totalSecs / 60);
  const totalHrs = Math.floor(totalMins / 60);
  const totalDys = Math.floor(totalHrs / 24);

  // Yıl, Ay, Gün detaylı hesaplama
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();

  if (days < 0) {
    months--;
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  if (years < 0) years = 0;
  if (months < 0) months = 0;
  if (days < 0) days = 0;

  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  if (cntYears) cntYears.textContent = years;
  if (cntMonths) cntMonths.textContent = months;
  if (cntDays) cntDays.textContent = days;
  if (cntHours) cntHours.textContent = hours < 10 ? "0" + hours : hours;
  if (cntMinutes) cntMinutes.textContent = minutes < 10 ? "0" + minutes : minutes;
  if (cntSeconds) cntSeconds.textContent = seconds < 10 ? "0" + seconds : seconds;

  if (totalDaysEl) totalDaysEl.textContent = totalDys.toLocaleString("tr-TR");
  if (totalHoursEl) totalHoursEl.textContent = totalHrs.toLocaleString("tr-TR");
  if (totalMinutesEl) totalMinutesEl.textContent = totalMins.toLocaleString("tr-TR");
  if (totalSecondsEl) totalSecondsEl.textContent = totalSecs.toLocaleString("tr-TR");
  if (heroBadgeDays) heroBadgeDays.textContent = totalDys;

  if (fullDurationText) {
    fullDurationText.textContent = `${totalDys} gün, ${hours} saat, ${minutes} dakika, ${seconds} saniyedir kalbimdesin sevgilim.`;
  }
}

setInterval(updateLoveCounter, 1000);
updateLoveCounter();

/* ═══════════════════════════════════════════════════════════════════════════
   BANA BİR NEDEN FISILDA (WHISPER PILL)
   ═══════════════════════════════════════════════════════════════════════════ */
const whisperText = document.getElementById("whisperText");
const whisperRefreshBtn = document.getElementById("whisperRefreshBtn");
let currentWhisperIdx = 0;

function refreshWhisper() {
  if (!whisperText) return;
  currentWhisperIdx = (currentWhisperIdx + 1) % loveWhispers.length;
  whisperText.style.opacity = "0";
  setTimeout(() => {
    whisperText.textContent = `"${loveWhispers[currentWhisperIdx]}"`;
    whisperText.style.opacity = "1";
  }, 250);
}

if (whisperRefreshBtn) {
  whisperRefreshBtn.addEventListener("click", refreshWhisper);
}

/* ═══════════════════════════════════════════════════════════════════════════
   HERO GÖRSELİ DÖNÜŞÜMÜ
   ═══════════════════════════════════════════════════════════════════════════ */
const heroImg = document.getElementById("heroImg");
if (heroImg && images.length > 0) {
  heroImg.src = images[0];
  let heroIdx = 0;
  setInterval(() => {
    heroIdx = (heroIdx + 1) % Math.min(images.length, 12);
    heroImg.style.opacity = "0.7";
    setTimeout(() => {
      heroImg.src = images[heroIdx];
      heroImg.style.opacity = "1";
    }, 400);
  }, 7000);
}

/* ═══════════════════════════════════════════════════════════════════════════
   INTERACTIVE WAX SEAL LETTER (Balmumu Mühürlü Zarf & Mektup)
   ═══════════════════════════════════════════════════════════════════════════ */
const envelopeBox = document.getElementById("envelopeBox");
const waxSealBtn = document.getElementById("waxSealBtn");
const closeLetterBtn = document.getElementById("closeLetterBtn");
const letterHeartBtn = document.getElementById("letterHeartBtn");
const letterContent = document.getElementById("letterContent");

if (letterContent) {
  letterContent.innerHTML = letterParagraphs.map(p => `<p>${p}</p>`).join("");
}

if (waxSealBtn && envelopeBox) {
  waxSealBtn.addEventListener("click", () => {
    envelopeBox.classList.add("is-opened");
    // Hafif yumuşak bir ışıltı/kalp patlaması
    if (typeof spawnPopHeart === "function") {
      for (let i = 0; i < 4; i++) {
        setTimeout(() => {
          const rect = waxSealBtn.getBoundingClientRect();
          const fakeE = { clientX: rect.left + rect.width / 2 + (Math.random() * 40 - 20), clientY: rect.top + (Math.random() * 40 - 20) };
          spawnPopHeart(document.body, fakeE);
        }, i * 100);
      }
    }
  });
}

if (closeLetterBtn && envelopeBox) {
  closeLetterBtn.addEventListener("click", () => {
    envelopeBox.classList.remove("is-opened");
    envelopeBox.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

if (letterHeartBtn) {
  letterHeartBtn.addEventListener("click", () => {
    if (typeof triggerProposalCelebration === "function") {
      triggerProposalCelebration();
    }
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   3D POLAROID & DOUBLE TAP HEART POP
   ═══════════════════════════════════════════════════════════════════════════ */
const polaroidDeck = document.getElementById("polaroidDeck");

function spawnPopHeart(target, e) {
  const heart = document.createElement("div");
  heart.className = "pop-heart";
  heart.textContent = "♥";
  target.appendChild(heart);
  setTimeout(() => heart.remove(), 800);
}

if (polaroidDeck) {
  const showcaseCount = Math.min(images.length, 8);
  polaroidDeck.innerHTML = "";

  for (let i = 0; i < showcaseCount; i++) {
    const memory = polaroidMemories[i % polaroidMemories.length];
    const imgSrc = images[i];

    const card = document.createElement("div");
    card.className = "polaroid-card";
    card.innerHTML = `
      <div class="polaroid-inner">
        <div class="polaroid-front">
          <div class="polaroid-img-box">
            <img class="polaroid-img" src="${imgSrc}" alt="${memory.title}" loading="lazy" />
          </div>
          <div class="polaroid-caption-front">
            <span class="p-title">${memory.title}</span>
            <span class="p-hint">↺ Çevirmek için dokun</span>
          </div>
        </div>
        <div class="polaroid-back">
          <div class="back-stamp">❦</div>
          <p class="back-note">"${memory.note}"</p>
          <span class="back-date">${memory.date}</span>
        </div>
      </div>
    `;

    // Çift tıklama kalp patlatma
    let lastTap = 0;
    card.addEventListener("click", (e) => {
      const now = Date.now();
      if (now - lastTap < 300) {
        spawnPopHeart(card, e);
      }
      lastTap = now;
      card.classList.toggle("is-flipped");
    });

    polaroidDeck.appendChild(card);
  }
}

/* ═══════════════════════════════════════════════════════════════════════════
   MEMORY WALL (MASONRY GALLERY) & LIGHTBOX
   ═══════════════════════════════════════════════════════════════════════════ */
const masonryGallery = document.getElementById("masonryGallery");
const luxuryLightbox = document.getElementById("luxuryLightbox");
const lightboxMediaContainer = document.getElementById("lightboxMediaContainer");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxHeartBtn = document.getElementById("lightboxHeartBtn");

let currentMediaIndex = 0;

function openLightbox(index) {
  if (!luxuryLightbox || !images[index]) return;
  currentMediaIndex = index;
  updateLightboxContent();
  luxuryLightbox.showModal();
}

function updateLightboxContent() {
  if (!lightboxMediaContainer) return;
  const src = images[currentMediaIndex];
  lightboxMediaContainer.innerHTML = `<img src="${src}" alt="Anı Fotoğrafı" />`;
  if (lightboxCounter) lightboxCounter.textContent = `${currentMediaIndex + 1} / ${images.length}`;
  if (lightboxCaption) lightboxCaption.textContent = `Bizim en güzel anlarımızdan biri · ${currentMediaIndex + 1}`;
}

function closeLightboxModal() {
  if (luxuryLightbox) luxuryLightbox.close();
}

if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightboxModal);
if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightboxModal);

if (lightboxPrev) {
  lightboxPrev.addEventListener("click", () => {
    currentMediaIndex = (currentMediaIndex - 1 + images.length) % images.length;
    updateLightboxContent();
  });
}

if (lightboxNext) {
  lightboxNext.addEventListener("click", () => {
    currentMediaIndex = (currentMediaIndex + 1) % images.length;
    updateLightboxContent();
  });
}

if (lightboxHeartBtn) {
  lightboxHeartBtn.addEventListener("click", (e) => {
    spawnPopHeart(lightboxMediaContainer, e);
  });
}

// Klavye kontrolleri
window.addEventListener("keydown", (e) => {
  if (!luxuryLightbox || !luxuryLightbox.open) return;
  if (e.key === "Escape") closeLightboxModal();
  if (e.key === "ArrowLeft" && lightboxPrev) lightboxPrev.click();
  if (e.key === "ArrowRight" && lightboxNext) lightboxNext.click();
});

if (masonryGallery) {
  masonryGallery.innerHTML = "";
  images.forEach((imgSrc, idx) => {
    const item = document.createElement("div");
    item.className = "masonry-item";
    item.innerHTML = `
      <img src="${imgSrc}" alt="Anı ${idx + 1}" loading="lazy" />
      <div class="masonry-overlay">
        <span>Büyütmek için tıkla ❦</span>
      </div>
    `;
    item.addEventListener("click", () => openLightbox(idx));
    masonryGallery.appendChild(item);
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   LOVE CINEMA (VIDEO TIYATROSU)
   ═══════════════════════════════════════════════════════════════════════════ */
const mainFeaturedVideo = document.getElementById("mainFeaturedVideo");
const videoFilmstrip = document.getElementById("videoFilmstrip");
const featuredVideoTitle = document.getElementById("featuredVideoTitle");

const videoTitles = [
  "Birlikte Geçen Tatlı Bir An",
  "Gülüşünün Yankılandığı Gün",
  "Ömre Bedel Bir Hatıra",
  "Sessiz ve Huzurlu Bir Bakış",
  "Beraber Olduğumuz O Güzel Gün",
  "Kalbimde Yeri Ayrı Olan Klip",
  "Neşenin En Saf Hali",
  "Seninle Her Yer Cennet",
  "Sonsuzluğa Atılan Bir Adım",
  "Gözlerinin İçinde Kaybolduğum An",
  "Kahkahalarımızın Birleştiği Gün",
  "Bizim En Güzel Hikayemiz",
  "Yollar, Şarkılar ve Sen",
  "Kalbimin Ritmini Değiştiren Gülüşün",
  "Sonsuza Dek Yan Yana"
];

function setMainVideo(index, shouldPlay = false) {
  if (!mainFeaturedVideo || !videos[index]) return;
  mainFeaturedVideo.src = videos[index];
  mainFeaturedVideo.muted = true; // Arka plan şarkısı ile çakışmaması için varsayılan sessiz
  mainFeaturedVideo.load();
  if (shouldPlay) {
    mainFeaturedVideo.play().catch(() => {});
  }
  if (featuredVideoTitle) {
    featuredVideoTitle.textContent = videoTitles[index % videoTitles.length];
  }

  // Filmstrip kart aktifliğini güncelle
  document.querySelectorAll(".filmstrip-card").forEach((c, i) => {
    if (i === index) c.classList.add("active");
    else c.classList.remove("active");
  });
}

if (videoFilmstrip && videos.length > 0) {
  videoFilmstrip.innerHTML = "";
  videos.forEach((vidSrc, idx) => {
    const card = document.createElement("div");
    card.className = `filmstrip-card ${idx === 0 ? "active" : ""}`;
    card.innerHTML = `
      <video src="${vidSrc}" muted playsinline preload="metadata"></video>
      <div class="filmstrip-overlay">▶</div>
    `;
    card.addEventListener("click", () => setMainVideo(idx, true));
    videoFilmstrip.appendChild(card);
  });

  // İlk videoyu sadece hazırla, otomatik çalma (şarkı ile çakışmaması için)
  setMainVideo(0, false);
}

/* ═══════════════════════════════════════════════════════════════════════════
   REASONS, SENTIMENTS, TIMELINE & PROMISES
   ═══════════════════════════════════════════════════════════════════════════ */
const reasonsGlassGrid = document.getElementById("reasonsGlassGrid");
if (reasonsGlassGrid) {
  reasonsGlassGrid.innerHTML = loveReasons.map((r, i) => {
    const isFeatured = (i === 0 || i === 3) ? "featured-bento" : "";
    return `
      <div class="reason-card ${isFeatured}">
        <div class="reason-top">
          <div class="reason-icon-wrap">
            <span class="reason-icon">${r.icon}</span>
          </div>
          <span class="reason-num">0${i + 1}</span>
        </div>
        <h3 class="reason-title">${r.title}</h3>
        <p class="reason-desc">${r.text}</p>
      </div>
    `;
  }).join("");
}

const sentimentChips = document.getElementById("sentimentChips");
if (sentimentChips) {
  sentimentChips.innerHTML = sentimentQuotes.map(q => `
    <span class="sentiment-chip">${q} ❦</span>
  `).join("");
}

const goldenTimeline = document.getElementById("goldenTimeline");
if (goldenTimeline) {
  goldenTimeline.innerHTML = milestones.map(m => {
    const isProposal = m.date.includes("26 Haziran") || m.title.includes("Evet");
    return `
      <div class="timeline-milestone ${isProposal ? "proposal-milestone" : ""}">
        <div class="timeline-node-pin"></div>
        <div class="timeline-content-box">
          <span class="t-date">${m.date}</span>
          <h4 class="t-title">${m.title}</h4>
          <p class="t-text">${m.text}</p>
        </div>
      </div>
    `;
  }).join("");
}

const promisesRow = document.getElementById("promisesRow");
if (promisesRow) {
  promisesRow.innerHTML = promises.map(p => `
    <div class="promise-item">
      <h4>${p.title}</h4>
      <p>${p.text}</p>
    </div>
  `).join("");
}

/* ═══════════════════════════════════════════════════════════════════════════
   GERÇEK THREE.JS WEBGL 3D MÜCEVHER KUTUSU & SİNEMATİK MODAL
   ═══════════════════════════════════════════════════════════════════════════ */
let threeLidPivot = null;
let threeRingMesh = null;
let threeSparkleLight = null;
let is3DBoxOpen = false;
let targetLidAngle = 0;
let currentLidAngle = 0;

function init3DRingBox() {
  const container = document.getElementById("threeBoxContainer");
  if (!container || typeof THREE === "undefined") return;

  const width = container.clientWidth || 320;
  const height = container.clientHeight || 280;

  // Scene & Camera
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(0, 3.2, 5.8);
  camera.lookAt(0, 0.2, 0);

  // Renderer
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  // Işıklar
  const ambientLight = new THREE.AmbientLight(0xfff0f5, 0.85);
  scene.add(ambientLight);

  const mainLight = new THREE.DirectionalLight(0xfff6e6, 1.4);
  mainLight.position.set(4, 8, 5);
  mainLight.castShadow = true;
  scene.add(mainLight);

  const goldRimLight = new THREE.PointLight(0xd4af37, 1.2, 10);
  goldRimLight.position.set(-3, 2, -2);
  scene.add(goldRimLight);

  threeSparkleLight = new THREE.PointLight(0xffffff, 0, 4);
  threeSparkleLight.position.set(0, 1.2, 0);
  scene.add(threeSparkleLight);

  // Materyaller
  const velvetMat = new THREE.MeshStandardMaterial({
    color: 0x480e1b, // Lüks derin şarap kadifesi
    roughness: 0.65,
    metalness: 0.1,
  });

  const velvetDarkMat = new THREE.MeshStandardMaterial({
    color: 0x24050d,
    roughness: 0.8,
    metalness: 0.05,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    roughness: 0.25,
    metalness: 0.85,
  });

  const diamondMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    emissive: 0x223344,
    roughness: 0.05,
    metalness: 0.1,
    transmission: 0.85,
    ior: 2.4,
    reflectivity: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
  });

  // Ana Grup
  const boxRoot = new THREE.Group();
  scene.add(boxRoot);

  const boxW = 2.4, boxH = 0.9, boxD = 2.4;

  // 1. Kutu Tabanı (Base)
  const baseGeo = new THREE.BoxGeometry(boxW, boxH, boxD);
  const baseMesh = new THREE.Mesh(baseGeo, velvetMat);
  baseMesh.position.y = 0;
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  boxRoot.add(baseMesh);

  // Altın Taban Şeridi
  const goldTrimGeo = new THREE.BoxGeometry(boxW + 0.04, 0.08, boxD + 0.04);
  const goldTrim = new THREE.Mesh(goldTrimGeo, goldMat);
  goldTrim.position.y = boxH / 2 - 0.04;
  boxRoot.add(goldTrim);

  // İç Kadife Yastık (Cushion)
  const cushionGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.25, 32);
  const cushionMesh = new THREE.Mesh(cushionGeo, velvetDarkMat);
  cushionMesh.position.y = boxH / 2 + 0.02;
  boxRoot.add(cushionMesh);

  // 2. 3D Pırlanta Tektaş Yüzük
  const ringGroup = new THREE.Group();
  ringGroup.position.set(0, boxH / 2 + 0.42, 0);

  // Yüzük Halkası (Band)
  const ringBandGeo = new THREE.TorusGeometry(0.38, 0.055, 20, 48);
  const ringBandMesh = new THREE.Mesh(ringBandGeo, goldMat);
  ringBandMesh.rotation.y = Math.PI / 4;
  ringGroup.add(ringBandMesh);

  // Pırlanta Taşı (Diamond Gem)
  const diamondGeo = new THREE.OctahedronGeometry(0.24, 2);
  threeRingMesh = new THREE.Mesh(diamondGeo, diamondMat);
  threeRingMesh.position.y = 0.44;
  threeRingMesh.scale.set(1.1, 1.35, 1.1);
  ringGroup.add(threeRingMesh);

  // Tırnaklar (Prongs)
  for (let i = 0; i < 4; i++) {
    const prongGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.18, 12);
    const prong = new THREE.Mesh(prongGeo, goldMat);
    const angle = (i * Math.PI) / 2 + Math.PI / 4;
    prong.position.set(Math.cos(angle) * 0.14, 0.38, Math.sin(angle) * 0.14);
    ringGroup.add(prong);
  }

  boxRoot.add(ringGroup);

  // 3. Menteşeli Kapak (Lid with Pivot)
  const lidH = 0.85;
  threeLidPivot = new THREE.Group();
  threeLidPivot.position.set(0, boxH / 2, -boxD / 2); // Arka menteşe noktası
  boxRoot.add(threeLidPivot);

  const lidMeshGeo = new THREE.BoxGeometry(boxW, lidH, boxD);
  const lidMesh = new THREE.Mesh(lidMeshGeo, velvetMat);
  lidMesh.position.set(0, lidH / 2, boxD / 2);
  lidMesh.castShadow = true;
  threeLidPivot.add(lidMesh);

  // Kapak Altın Kurdelesi
  const lidRibbonGeo = new THREE.BoxGeometry(0.22, lidH + 0.02, boxD + 0.02);
  const lidRibbon = new THREE.Mesh(lidRibbonGeo, goldMat);
  lidRibbon.position.set(0, lidH / 2, boxD / 2);
  threeLidPivot.add(lidRibbon);

  // Kapak Altın Arması / Monogram
  const crestGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.06, 32);
  const crest = new THREE.Mesh(crestGeo, goldMat);
  crest.position.set(0, lidH + 0.02, boxD / 2);
  crest.rotation.x = Math.PI / 2;
  threeLidPivot.add(crest);

  // Mouse / Touch Tilt Etkileşimi
  let targetRotX = 0.12;
  let targetRotY = -0.35;
  let mouseOver = false;

  container.addEventListener("mouseenter", () => (mouseOver = true));
  container.addEventListener("mouseleave", () => {
    mouseOver = false;
    targetRotX = 0.12;
    targetRotY = -0.35;
  });

  window.addEventListener("mousemove", (e) => {
    if (!mouseOver) return;
    const rect = container.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    targetRotY = -0.35 + x * 0.9;
    targetRotX = 0.12 + y * 0.5;
  });

  // Render Döngüsü
  let clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const delta = clock.getDelta();

    // Kapağın açılma/kapanma yumuşak geçişi (lerp)
    currentLidAngle += (targetLidAngle - currentLidAngle) * 0.12;
    if (threeLidPivot) {
      threeLidPivot.rotation.x = currentLidAngle;
    }

    // Kutu rotasyonu
    boxRoot.rotation.y += (targetRotY - boxRoot.rotation.y) * 0.08;
    boxRoot.rotation.x += (targetRotX - boxRoot.rotation.x) * 0.08;

    // Pırlantanın kendi etrafında ışıltılı dönüşü
    if (threeRingMesh) {
      threeRingMesh.rotation.y += delta * 1.2;
    }

    // Pırlanta ışık şiddeti
    if (threeSparkleLight) {
      const targetIntensity = is3DBoxOpen ? 2.5 : 0;
      threeSparkleLight.intensity += (targetIntensity - threeSparkleLight.intensity) * 0.1;
    }

    renderer.render(scene, camera);
  }
  animate();
}

function open3DRingBox() {
  is3DBoxOpen = true;
  targetLidAngle = -Math.PI * 0.68; // Kapağı 120 derece geriye aç

  // Kutu açıldıktan hemen sonra tam ekran sinematik teklif modalı açılır
  setTimeout(() => {
    if (proposalCinematicModal) {
      proposalCinematicModal.showModal();
      spawnCelebrationShower(45);
    }
  }, 420);
}

function close3DRingBox() {
  is3DBoxOpen = false;
  targetLidAngle = 0; // Kapağı yumuşakça kapat
  if (proposalCinematicModal) {
    proposalCinematicModal.close();
  }
}

// Event Listeners
const solitaireRingClickTarget = document.getElementById("solitaireRingClickTarget");
const openProposalModalBtn = document.getElementById("openProposalModalBtn");
const proposalCinematicModal = document.getElementById("proposalCinematicModal");
const closeProposalModalBtn = document.getElementById("closeProposalModalBtn");
const dismissProposalModalBtn = document.getElementById("dismissProposalModalBtn");
const proposalModalBackdrop = document.getElementById("proposalModalBackdrop");
const triggerHeartShowerBtn = document.getElementById("triggerHeartShowerBtn");

function spawnCelebrationShower(count = 35) {
  const symbols = ["💖", "💍", "❤️", "✨", "🌸", "✦", "❦", "💎", "🌹"];
  const container = (proposalCinematicModal && proposalCinematicModal.open) ? proposalCinematicModal : document.body;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const p = document.createElement("div");
      p.className = "celebration-particle";
      p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      p.style.left = `${Math.random() * 92 + 4}vw`;
      p.style.top = "-40px";
      const duration = 2.2 + Math.random() * 2.2;
      const dx = (Math.random() - 0.5) * 180;
      p.style.setProperty("--dx", `${dx}px`);
      p.style.animationDuration = `${duration}s`;
      container.appendChild(p);

      setTimeout(() => p.remove(), duration * 1000 + 200);
    }, i * 45);
  }
}

if (solitaireRingClickTarget) {
  solitaireRingClickTarget.addEventListener("click", open3DRingBox);
}

if (openProposalModalBtn) {
  openProposalModalBtn.addEventListener("click", open3DRingBox);
}

if (closeProposalModalBtn) {
  closeProposalModalBtn.addEventListener("click", close3DRingBox);
}

if (dismissProposalModalBtn) {
  dismissProposalModalBtn.addEventListener("click", close3DRingBox);
}

if (proposalModalBackdrop) {
  proposalModalBackdrop.addEventListener("click", close3DRingBox);
}

if (triggerHeartShowerBtn) {
  triggerHeartShowerBtn.addEventListener("click", () => {
    spawnCelebrationShower(50);
  });
}

// Three.js Başlatma
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init3DRingBox);
} else {
  init3DRingBox();
}




