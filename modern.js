const media = window.MEDIA_MANIFEST || { images: [], videos: [] };
const photoFiles = (media.images || []).filter((src) => !/\.heic$/i.test(src));
const videoFiles = media.videos || [];

const welcomeScreen = document.getElementById("welcomeScreen");
const welcomeEyebrow = document.getElementById("welcomeEyebrow");
const welcomeDateMark = document.getElementById("welcomeDateMark");
const welcomeMessage = document.getElementById("welcomeMessage");
const welcomeEnter = document.getElementById("welcomeEnter");
const welcomeSkip = document.getElementById("welcomeSkip");
const typeSoundToggle = document.getElementById("typeSoundToggle");
const typeSoundLabel = document.getElementById("typeSoundLabel");
const welcomeText = getWelcomeText(new Date());
let welcomePosition = 0;
let welcomeClosed = false;
let typeSoundEnabled = true;
let typeAudioContext = null;
let typeNoiseBuffer = null;
let welcomeAutoCloseTimer = null;

function prepareTypeAudio() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return Promise.resolve(false);
  if (!typeAudioContext) {
    typeAudioContext = new AudioContextClass();
    const samples = Math.floor(typeAudioContext.sampleRate * 0.04);
    typeNoiseBuffer = typeAudioContext.createBuffer(1, samples, typeAudioContext.sampleRate);
    const noise = typeNoiseBuffer.getChannelData(0);
    for (let i = 0; i < samples; i += 1) noise[i] = (Math.random() * 2 - 1) * Math.exp(-i / (samples * 0.16));
  }
  return typeAudioContext.resume().then(() => true).catch(() => false);
}

function playTypeClick() {
  if (!typeSoundEnabled || !typeAudioContext || typeAudioContext.state !== "running") return;
  const now = typeAudioContext.currentTime;
  const source = typeAudioContext.createBufferSource();
  const filter = typeAudioContext.createBiquadFilter();
  const volume = typeAudioContext.createGain();
  filter.type = "highpass";
  filter.frequency.value = 1050;
  volume.gain.setValueAtTime(0.022, now);
  volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
  source.buffer = typeNoiseBuffer;
  source.connect(filter);
  filter.connect(volume);
  volume.connect(typeAudioContext.destination);
  source.start(now);
  source.stop(now + 0.034);
}

function getWelcomeText(now) {
  const date = `${String(now.getDate()).padStart(2, "0")} · ${String(now.getMonth() + 1).padStart(2, "0")} · ${now.getFullYear()}`;
  const start = new Date(2026, 2, 21);
  const years = now.getFullYear() - start.getFullYear();
  welcomeDateMark.textContent = date;

  if (now.getMonth() === 1 && now.getDate() === 14) {
    welcomeEyebrow.textContent = "14 ŞUBAT · SEVGİLİLER GÜNÜ";
    return "Sevgililer Günümüz kutlu olsun. Sana duyduğum sevgi bir güne sığmaz; ama bu günü de seninle karşılamak kalbime çok yakışıyor. İyi ki varsın sevgilim.";
  }
  if (now.getMonth() === 2 && now.getDate() === 21) {
    if (years > 0) {
      welcomeEyebrow.textContent = `21 MART · ${years}. YIL DÖNÜMÜMÜZ`;
      return `Bir ${years}. yılımız daha… 21 Mart’ta başlayan hikâyemizin her sayfası, seninle daha güzel. Yıl dönümümüz kutlu olsun sevgilim. Nice yılları el ele karşılayalım.`;
    }
    welcomeEyebrow.textContent = "21 MART · HİKÂYEMİZİN BAŞLANGICI";
    return "Bugün, bizim hikâyemiz başladı. Bu küçük defterin her sayfasını seninle doldurmak ve birlikte nice güzel anılar biriktirmek dileğiyle.";
  }
  if (now.getDate() === 21 && now >= start) {
    const months = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
    welcomeEyebrow.textContent = `AY GÜNÜMÜZ · ${months}. AYIMIZ`;
    return `${months}. ayımız kutlu olsun sevgilim. Her ayın 21’i, birbirimizi bulduğumuz için yeniden mutlu olduğum gün. Birlikte daha nice güzel aylara…`;
  }
  welcomeEyebrow.textContent = "BİZİM KÜÇÜK EVRENİMİZ";
  return "Hoş geldin sevgilim. Bu küçük defter, seninle biriktirdiğim güzel anların evi. Her sayfasında biraz biz, her satırında sana duyduğum sevgi var.";
}

function closeWelcome() {
  if (welcomeClosed) return;
  welcomeClosed = true;
  window.clearTimeout(welcomeAutoCloseTimer);
  welcomeScreen.classList.add("is-leaving");
  document.body.classList.remove("is-welcoming");
  window.setTimeout(() => welcomeScreen.remove(), 750);
}

function typeWelcome() {
  const chars = Array.from(welcomeText);
  const speed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 78;
  const writeNext = () => {
    if (welcomeClosed) return;
    const character = chars[welcomePosition++];
    welcomeMessage.textContent += character;
    playTypeClick();
    if (welcomePosition < chars.length) {
      const pause = /[.,!?;:…]/u.test(character) ? 330 : speed;
      window.setTimeout(writeNext, pause);
    }
    else {
      welcomeScreen.classList.add("is-ready");
      welcomeEnter.disabled = false;
      welcomeAutoCloseTimer = window.setTimeout(closeWelcome, 1900);
    }
  };
  writeNext();
}

document.body.classList.add("is-welcoming");
typeSoundToggle.classList.add("is-on");
prepareTypeAudio();
welcomeScreen.addEventListener("pointerdown", async (event) => {
  if (event.target.closest("#typeSoundToggle")) return;
  const wasRunning = typeAudioContext?.state === "running";
  const resumed = await prepareTypeAudio();
  if (!wasRunning && resumed && typeSoundEnabled && !welcomeClosed && welcomePosition >= Array.from(welcomeText).length) {
    window.clearTimeout(welcomeAutoCloseTimer);
    welcomePosition = 0;
    welcomeMessage.textContent = "";
    welcomeEnter.disabled = true;
    welcomeScreen.classList.remove("is-ready");
    typeWelcome();
  }
});
welcomeEnter.addEventListener("click", closeWelcome);
welcomeSkip.addEventListener("click", closeWelcome);
typeSoundToggle.addEventListener("click", async () => {
  if (!(window.AudioContext || window.webkitAudioContext)) {
    typeSoundLabel.textContent = "Ses desteklenmiyor";
    return;
  }
  try {
    await prepareTypeAudio();
    typeSoundEnabled = !typeSoundEnabled;
    typeSoundToggle.setAttribute("aria-pressed", String(typeSoundEnabled));
    typeSoundToggle.classList.toggle("is-on", typeSoundEnabled);
    typeSoundLabel.textContent = typeSoundEnabled ? "Daktilo sesi açık" : "Daktilo sesini aç";
    if (typeSoundEnabled && welcomePosition >= Array.from(welcomeText).length && !welcomeClosed) {
      window.clearTimeout(welcomeAutoCloseTimer);
      welcomePosition = 0;
      welcomeMessage.textContent = "";
      welcomeEnter.disabled = true;
      welcomeScreen.classList.remove("is-ready");
      typeWelcome();
    }
  } catch {
    typeSoundLabel.textContent = "Ses açılamadı";
  }
});
typeWelcome();

const randomMemoryPhoto = document.querySelector(".letter-photo img[data-random-image]");
if (randomMemoryPhoto && photoFiles.length) {
  const choices = photoFiles.filter((src) => src !== "images/IMG_4911.jpeg" && src !== "images/IMG_3395.jpeg");
  randomMemoryPhoto.src = choices[Math.floor(Math.random() * choices.length)] || photoFiles[0];
}

const dailyLoveReasons = [
  "Gülüşün, en uzun günün bile rengini değiştiriyor.", "Yanında kendim gibi olabilmek bana çok iyi geliyor.",
  "Bir şey anlatırken gözlerinin nasıl parladığını seviyorum.", "Sesini duyunca içimdeki telaş biraz olsun duruluyor.",
  "En sıradan anı bile birlikte güzelleştirebiliyoruz.", "Dünyaya baktığın o güzel, kendine özgü hâli seviyorum.",
  "Yanımda oluşun, kendimi evimde hissettiriyor.", "Küçük şeylere birlikte gülebilmemizi seviyorum.",
  "Hayallerini anlatırken içindeki ışığı görmeyi seviyorum.", "Elini tuttuğumda her şeyin biraz daha yoluna gireceğini biliyorum.",
  "Bana gösterdiğin incelikleri ve güzel kalbini seviyorum.", "Birlikte susmanın bile huzurlu olmasını seviyorum.",
  "Her gün yeniden tanıdığım o güzel insan sensin.", "Beni ben olduğum hâlimle karşılamanı seviyorum.",
  "Birlikte kurduğumuz küçük dünyada kendime yer buluyorum.", "Bana kattığın sakinliği ve neşeyi seviyorum.",
  "Günün sonunda aklımın yine sana dönmesini seviyorum.", "Seninle gelecekten söz etmek içimi umutla dolduruyor.",
  "Bakışında hâlâ her seferinde yeni bir şey buluyorum.", "İyi ki dediğim bütün cümlelerin içinde sen varsın.",
  "Ne olursa olsun aynı takımda olduğumuzu hissetmeyi seviyorum.", "Kalbinin güzelliği, seni her gün biraz daha sevmeme yetiyor.",
  "Seninle geçen zamanın nasıl da çabuk ve güzel aktığını seviyorum.", "Sana her baktığımda içimden yine ‘iyi ki biz’ geçiyor."
];
const dayNumber = Math.floor((new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
const dailyLoveReason = document.getElementById("dailyLoveReason");
if (dailyLoveReason) dailyLoveReason.textContent = dailyLoveReasons[(dayNumber - 1) % dailyLoveReasons.length];

const dailyMemoryImage = document.getElementById("dailyMemoryImage");
const dailyMemoryNote = document.getElementById("dailyMemoryNote");
const dailyMemoryPhoto = document.getElementById("dailyMemoryOpen");
const dailyMemoryChoices = photoFiles.filter((src) => src !== "images/IMG_4911.jpeg" && src !== "images/IMG_3395.jpeg");
let dailyMemoryCurrent = "";
function chooseDailyMemory() {
  if (!dailyMemoryImage || !dailyMemoryChoices.length) return;
  const choices = dailyMemoryChoices.filter((src) => src !== dailyMemoryCurrent);
  dailyMemoryCurrent = choices[Math.floor(Math.random() * choices.length)] || dailyMemoryChoices[0];
  dailyMemoryImage.src = dailyMemoryCurrent;
  dailyMemoryPhoto.hidden = false;
  dailyMemoryImage.onerror = () => { dailyMemoryPhoto.hidden = true; };
  if (dailyMemoryNote) dailyMemoryNote.textContent = ["Bazen tek bir kare, koca bir günü yeniden hatırlatır.", "Arşivimizden bugün karşımıza çıkan küçük bir ‘iyi ki’.", "Bu kareye biraz uzun bak; içinde bizden bir parça var.", "Güzel anılar, hatırlandıkça yeniden yaşanır."][Math.floor(Math.random() * 4)];
}
chooseDailyMemory();
document.getElementById("dailyMemoryRefresh")?.addEventListener("click", chooseDailyMemory);
const dailyMemoryDialog = document.getElementById("photoDialog");
document.getElementById("dailyMemoryOpen")?.addEventListener("click", () => {
  if (!dailyMemoryCurrent || !dailyMemoryDialog?.showModal) return;
  dialogImage.src = dailyMemoryCurrent;
  dialogCaption.textContent = dailyMemoryNote?.textContent || "Günün anısı · bizden";
  dailyMemoryDialog.showModal();
});

const captions = [
  "Gülüşünün ışığı bu karede de kalmış.",
  "Yan yana olunca dünya biraz daha güzel.",
  "Kalbimin en sevdiği manzara: sen.",
  "Birlikteyken zamanın telaşı azalıyor.",
  "Dönüp dönüp hatırlamak istediğim bir an.",
  "İyi ki yollarımız aynı hikâyede buluşmuş.",
  "Bu karede saklı, kocaman bir iyi ki var.",
  "Seninle her şey biraz daha ev gibi.",
  "Birlikte biriktirdiğimiz küçük mutluluklardan.",
  "Gözlerimde değil, kalbimde kaldın.",
  "Bir an durup sadece bize baktığım zaman.",
  "Sen yanımdayken içim hep daha sakin.",
  "Ömrümden bir kare, kalbimden bir ömür.",
  "Her şeyin arasında en güzeli: biz.",
  "Bu gülüşü hep saklamak istiyorum.",
  "Birlikteyken en sıradan gün bile özel.",
  "İyi ki bu anın içinde sen varsın.",
  "Hatırladıkça içimi ısıtan bir kare.",
  "Seninle başlayan her şey güzel.",
  "Yanında kendim, yanında evimdeyim.",
  "Güzel günlerimizin sessiz bir hatırası.",
  "Ne güzel denk gelmişiz birbirimize.",
  "Sana baktığım her an biraz daha şanslıyım.",
  "Biriktire biriktire koca bir biz olduk."
];
const photoGrid = document.getElementById("photoGrid");
const photoDialog = document.getElementById("photoDialog");
const dialogImage = document.getElementById("dialogImage");
const dialogCaption = document.getElementById("dialogCaption");
const savedHearts = new Set(JSON.parse(localStorage.getItem("ask-memory-hearts") || "[]"));

photoFiles.forEach((src, index) => {
  const card = document.createElement("figure");
  card.className = "memory-card";
  const caption = captions[index % captions.length];
  card.innerHTML = `<img src="${src}" alt="Bilge ve Süleyman — anı ${index + 1}" loading="lazy"><button class="memory-heart${savedHearts.has(src) ? " is-saved" : ""}" type="button" aria-label="${savedHearts.has(src) ? "Kalpten çıkar" : "Kalbe ekle"}" aria-pressed="${savedHearts.has(src)}">${savedHearts.has(src) ? "♥" : "♡"}</button><figcaption><span>${caption}</span><span>${String(index + 1).padStart(2, "0")} / ${String(photoFiles.length).padStart(2, "0")}</span></figcaption>`;
  card.addEventListener("click", () => {
    dialogImage.src = src;
    dialogCaption.textContent = caption;
    photoDialog.showModal();
  });
  card.querySelector(".memory-heart").addEventListener("click", (event) => {
    event.stopPropagation();
    const heart = event.currentTarget;
    if (savedHearts.has(src)) savedHearts.delete(src);
    else savedHearts.add(src);
    localStorage.setItem("ask-memory-hearts", JSON.stringify([...savedHearts]));
    const isSaved = savedHearts.has(src);
    heart.classList.toggle("is-saved", isSaved);
    heart.textContent = isSaved ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isSaved));
    heart.setAttribute("aria-label", isSaved ? "Kalpten çıkar" : "Kalbe ekle");
  });
  card.querySelector("img").addEventListener("error", () => card.remove());
  photoGrid.appendChild(card);
});

const polaroidWall = document.getElementById("polaroidWall");
const polaroidDialog = document.getElementById("polaroidDialog");
const polaroidNote = document.getElementById("polaroidNote");
const polaroidNotes = [
  "Bu kareye her baktığımda, ne kadar şanslı olduğumu hatırlıyorum.", "Yan yana olduğumuz anların bende bıraktığı huzur hiç değişmiyor.",
  "Günün en güzel kısmı bazen yalnızca senin yanında olmak.", "Bu anı sakladım; çünkü içinde gülüşün var.",
  "Bir fotoğraftan fazlası: dönüp dönüp gelmek istediğim bir his.", "Seninle geçen zaman, kalbimin en sevdiği hikâye.",
  "O anı tekrar yaşayamam belki ama seninle yenilerini biriktirebilirim.", "İyi ki bu karede sen varsın; iyi ki hayatımda da.",
  "Bazen tek bir bakış, sayfalarca şey anlatıyor.", "Bu fotoğrafın arkasına şunu yazıyorum: hep böyle yan yana.",
  "Birlikteyken dünya biraz daha yavaş ve güzel.", "Bu anı, gelecekte de gülümseyerek hatırlayalım diye saklıyorum."
];
if (polaroidWall && photoFiles.length) {
  const picks = [...photoFiles].sort(() => Math.random() - 0.5).slice(0, Math.min(12, photoFiles.length));
  picks.forEach((src, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid-card";
    card.style.setProperty("--tilt", `${[-5, 3, -2, 5, -4, 2][index % 6]}deg`);
    card.innerHTML = `<img src="${src}" alt="Birlikte biriktirdiğimiz anı ${index + 1}" loading="lazy"><span>${["bir gün bizden", "güzel bir an", "yan yana", "iyi ki biz"][index % 4]} · ${String(index + 1).padStart(2, "0")}</span>`;
    card.addEventListener("click", () => {
      polaroidNote.textContent = polaroidNotes[index % polaroidNotes.length];
      polaroidDialog.showModal();
    });
    card.querySelector("img").addEventListener("error", () => card.remove());
    polaroidWall.appendChild(card);
  });
}
document.getElementById("polaroidClose")?.addEventListener("click", () => polaroidDialog.close());
polaroidDialog?.addEventListener("click", (event) => { if (event.target === polaroidDialog) polaroidDialog.close(); });

document.getElementById("dialogClose").addEventListener("click", () => photoDialog.close());
photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) photoDialog.close();
});

const featuredVideo = document.getElementById("featuredVideo");
const videoList = document.getElementById("videoList");
const videoTitle = document.getElementById("videoTitle");
const videoCounter = document.getElementById("videoCounter");
const videoTotal = document.getElementById("videoTotal");
const getVideoName = (src, index) => {
  const heartClip = src.match(/kalp(\d)/i);
  return heartClip ? `Kalp ${heartClip[1]} · Bizim anımız` : captions[index % captions.length];
};

function selectVideo(index, play = false) {
  const src = videoFiles[index];
  if (!src) return;
  featuredVideo.src = src;
  featuredVideo.load();
  videoTitle.textContent = getVideoName(src, index);
  videoCounter.textContent = `ANIMIZ · ${String(index + 1).padStart(2, "0")}`;
  videoList.querySelectorAll(".film-item").forEach((item, itemIndex) => {
    item.classList.toggle("active", itemIndex === index);
    item.setAttribute("aria-current", itemIndex === index ? "true" : "false");
  });
  if (play) featuredVideo.play().catch(() => {});
}

videoTotal.textContent = `${String(videoFiles.length).padStart(2, "0")} FİLM`;
videoFiles.forEach((src, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `film-item${index === 0 ? " active" : ""}`;
  button.innerHTML = `<span class="film-item-number">${String(index + 1).padStart(2, "0")}</span><span class="film-item-name">${getVideoName(src, index)}</span><span class="film-item-play" aria-hidden="true">▶</span>`;
  button.addEventListener("click", () => selectVideo(index, true));
  videoList.appendChild(button);
});
if (videoFiles.length) selectVideo(0);
else document.querySelector(".film-section").hidden = true;

const anniversaryMessages = [
  "Bugün hikâyemizin ilk 21’i. Bu sayfanın ilk satırından itibaren, en güzel yerinde sen varsın.",
  "Bir ay daha geçti; sana baktığımda içimde büyüyen o huzur hâlâ ilk günkü kadar güzel.",
  "Takvim yeni bir 21’i gösteriyor. Ben yine en çok, seninle kurduğumuz küçük dünyayı seviyorum.",
  "Birlikte geçen zamanın en güzel yanı, her yeni günde seni biraz daha iyi tanımak.",
  "Bugün bizim günümüz. Kalbimde biriken bütün güzel şeylerin ortak adı sensin.",
  "Bir 21 daha geldi; yan yana olduğumuz her anın kıymetini yeniden hatırladım.",
  "Aylar değişiyor, mevsimler geçiyor; sana duyduğum sevgi her gün yeniden yerini buluyor.",
  "Bu ayın küçük kutlaması sana: iyi ki varsın, iyi ki hikâyemiz kesişmiş.",
  "Birlikte biriktirdiğimiz günler, kalbimde en sevdiğim albümü oluşturuyor.",
  "Bugün de içimden aynı şey geçiyor: bütün yolların sonunda sen ol.",
  "Bir 21 daha… Seninle geçen zaman, en güzel hâliyle zaman.",
  "Her ay günümüzde, sana yeniden teşekkür ediyorum: hayatımda olduğun için.",
  "Bir yılımız geride kaldı; hâlâ en sevdiğim şey, geleceği seninle düşünmek.",
  "Bugün, birlikte yazdığımız sayfalardan bir yılı daha kalbime koyuyorum.",
  "Nice 21’lere sevgilim; her birinde elini tutup aynı yere, sana dönmek istiyorum.",
  "Birlikte geçen her ay, ‘biz’ dediğim şeyin ne kadar kıymetli olduğunu anlatıyor.",
  "Bugün sana küçük bir not: varlığın, sıradan günlerimi bile güzelleştiriyor.",
  "Takvimdeki bu gün, kalbimin en sevdiği hatırlatıcılardan biri.",
  "Ay günümüz kutlu olsun. Seninle aynı hikâyede olmak bana çok iyi geliyor.",
  "Bir 21 daha, bir sürü güzel anı ve hepsinin içinde sen.",
  "Bugün de seni seçerdim; bütün başlangıçları ve bütün yarınlarıyla.",
  "Seninle yan yana geçen zaman, içimde sakin ve güzel bir yere dönüşüyor.",
  "Bu ayın 21’inde de kalbim aynı şeyi söylüyor: iyi ki biz.",
  "Nice güzel aylara; her yeni sayfayı seninle açmak dileğiyle."
];
let anniversaryMessageRotation = 0;

function updateAnniversary() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const start = new Date(2026, 2, 21);
  const daysUntilStart = Math.ceil((start - today) / 86400000);
  const eyebrow = document.getElementById("anniversaryEyebrow");
  const title = document.getElementById("anniversaryTitle");
  const message = document.getElementById("anniversaryMessage");
  const status = document.getElementById("anniversaryStatus");
  const countdown = document.getElementById("anniversaryCountdown");
  const headerDateLabel = document.getElementById("headerDateLabel");
  const isOurDay = now.getDate() === 21 && daysUntilStart <= 0;
  if (headerDateLabel) headerDateLabel.textContent = isOurDay ? "Bugün bizim günümüz" : "Her ayın 21’i";

  if (daysUntilStart > 0) {
    eyebrow.textContent = "21 MART 2026’DA BAŞLAYAN HİKÂYEMİZ";
    title.innerHTML = "Her ayın 21’i,<br /><em>birlikte attığımız imza.</em>";
    status.textContent = "Hikâyemizin ilk gününe";
    countdown.textContent = `${daysUntilStart} GÜN KALDI`;
    return;
  }

  const monthDiff = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
  const nextDay = new Date(now.getFullYear(), now.getMonth() + (now.getDate() > 21 ? 1 : 0), 21);
  const daysLeft = Math.round((nextDay - today) / 86400000);

  if (isOurDay) {
    eyebrow.textContent = monthDiff === 0 ? "BUGÜN HİKÂYEMİZİN İLK AY GÜNÜ" : `AY GÜNÜMÜZ · ${monthDiff} AYDIR BİZ`;
    if (monthDiff === 0) title.innerHTML = "Hikâyemizin ilk 21’i,<br /><em>iyi ki sen.</em>";
    else if (monthDiff % 12 === 0) title.innerHTML = `Bir ${monthDiff / 12}. yılımız,<br /><em>nice yıllara.</em>`;
    else title.innerHTML = `${monthDiff}. ayımız,<br /><em>iyi ki biz.</em>`;
    const messageIndex = (monthDiff + anniversaryMessageRotation * 7) % anniversaryMessages.length;
    message.textContent = anniversaryMessages[messageIndex];
    status.textContent = monthDiff > 0 && monthDiff % 12 === 0 ? "Yıl dönümümüz kutlu olsun sevgilim" : "Ay günümüz kutlu olsun sevgilim";
    countdown.textContent = monthDiff > 0 && monthDiff % 12 === 0 ? `♥ ${monthDiff / 12}. YILIMIZ KUTLU OLSUN ♥` : "♥ 21’İMİZ KUTLU OLSUN ♥";
    document.getElementById("our-day").classList.add("is-our-day");
  } else {
    status.textContent = "Bir sonraki küçük bayramımıza";
    countdown.textContent = `${daysLeft} GÜN KALDI`;
    document.getElementById("our-day").classList.remove("is-our-day");
  }
}
updateAnniversary();
window.setInterval(updateAnniversary, 60_000);
document.querySelectorAll('a[href="#our-day"]').forEach((link) => link.addEventListener("click", () => {
  if (new Date().getDate() === 21) {
    anniversaryMessageRotation += 1;
    updateAnniversary();
  }
}));

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const proposalDialog = document.getElementById("proposalDialog");
document.getElementById("proposalOpen").addEventListener("click", () => proposalDialog.showModal());
document.getElementById("proposalClose").addEventListener("click", () => proposalDialog.close());
proposalDialog.addEventListener("click", (event) => {
  if (event.target === proposalDialog) proposalDialog.close();
});

const loveAudio = document.getElementById("loveAudio");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const songs = ["ask.mp3", "sivesi.mp3", "tesadufum.mp3"];
let songIndex = 0;
loveAudio.src = songs[songIndex];
musicToggle.addEventListener("click", async () => {
  if (loveAudio.paused) {
    try {
      await loveAudio.play();
      musicLabel.textContent = "Şarkıyı duraklat";
      musicToggle.classList.add("is-playing");
    } catch {
      musicLabel.textContent = "Şarkı açılamadı";
    }
  } else {
    loveAudio.pause();
    musicLabel.textContent = "Bizim şarkımızı dinle";
    musicToggle.classList.remove("is-playing");
  }
});
loveAudio.addEventListener("ended", () => {
  songIndex = (songIndex + 1) % songs.length;
  loveAudio.src = songs[songIndex];
  loveAudio.play().catch(() => {});
});
