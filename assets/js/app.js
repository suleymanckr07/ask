/* ═══════════════════════════════════════════════
   Bilge & Süleyman — Bizim Hikâyemiz
   ═══════════════════════════════════════════════ */
(() => {
  "use strict";
  document.documentElement.classList.remove("no-js");

  const START = new Date("2026-03-21T00:00:00+03:00");
  const PROPOSAL = new Date("2026-06-26T00:00:00+03:00");
  const HERO_PHOTO = "images/IMG_4911.jpeg";
  const PROPOSAL_PHOTO = "images/IMG_3395.jpeg";
  const HEARTS_KEY = "ask-memory-hearts";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, "0");
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const shuffle = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dayStart = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const formatDate = (iso) => { if (!iso) return ""; const [y, m, d] = iso.split("-").map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };
  const monthKey = (iso) => (iso ? iso.slice(0, 7) : "");
  const monthLabel = (key) => { const [y, m] = key.split("-").map(Number); return `${MONTHS[m - 1]} ${y}`; };
  const duration = (s) => (s ? `${Math.floor(s / 60)}:${pad(Math.round(s % 60))}` : "");

  /* ─── Medya ─── */
  const manifest = window.MEDIA_MANIFEST || {};
  const photos = (manifest.photos || []).filter((p) => p && (p.full || p.src) && !/\.heic$/i.test(p.full || p.src))
    .map((p) => ({ ...p, full: p.full || p.src, thumb: p.thumb || p.full || p.src }));
  photos.sort((a, b) => (a.date && b.date ? a.date.localeCompare(b.date) : a.date ? -1 : b.date ? 1 : 0));
  const videos = manifest.videos || [];
  const songs = manifest.songs && manifest.songs.length ? manifest.songs : [
    { src: "ask.mp3", title: "Aşkımızın Melodisi" },
    { src: "sivesi.mp3", title: "Şivesi Sensin Aşkın" },
    { src: "tesadufum.mp3", title: "En Güzel Tesadüfüm" }
  ];
  const featured = new Set([HERO_PHOTO, PROPOSAL_PHOTO]);
  const archive = photos.filter((p) => !featured.has(p.src));

  const captions = [
    "Gülüşünün ışığı bu karede de kalmış.", "Yan yana olunca dünya biraz daha güzel.", "Kalbimin en sevdiği manzara: sen.",
    "Birlikteyken zamanın telaşı azalıyor.", "Dönüp dönüp hatırlamak istediğim bir an.", "İyi ki yollarımız aynı hikâyede buluşmuş.",
    "Bu karede saklı, kocaman bir iyi ki var.", "Seninle her şey biraz daha ev gibi.", "Birlikte biriktirdiğimiz küçük mutluluklardan.",
    "Gözlerimde değil, kalbimde kaldın.", "Bir an durup sadece bize baktığım zaman.", "Sen yanımdayken içim hep daha sakin.",
    "Ömrümden bir kare, kalbimden bir ömür.", "Her şeyin arasında en güzeli: biz.", "Bu gülüşü hep saklamak istiyorum.",
    "Birlikteyken en sıradan gün bile özel.", "İyi ki bu anın içinde sen varsın.", "Hatırladıkça içimi ısıtan bir kare.",
    "Seninle başlayan her şey güzel.", "Yanında kendim, yanında evimdeyim.", "Güzel günlerimizin sessiz bir hatırası.",
    "Ne güzel denk gelmişiz birbirimize.", "Sana baktığım her an biraz daha şanslıyım.", "Biriktire biriktire koca bir biz olduk."
  ];
  photos.forEach((p, i) => { p.caption = captions[i % captions.length]; p.index = i; });

  /* ─── Karşılama ─── */
  const welcome = $("welcome");
  const welcomeMessage = $("welcomeMessage");
  const welcomeEnter = $("welcomeEnter");
  const soundToggle = $("typeSoundToggle");
  const soundLabel = $("typeSoundLabel");
  let typeSound = true;
  let audioCtx = null;
  let noiseBuffer = null;
  let welcomeClosed = false;
  let typePos = 0;
  let autoCloseTimer = null;
  let typeTimer = null;

  function welcomeText(now) {
    $("welcomeDate").textContent = `${pad(now.getDate())} · ${pad(now.getMonth() + 1)} · ${now.getFullYear()}`;
    const eyebrow = $("welcomeEyebrow");
    const years = now.getFullYear() - 2026;
    if (now.getMonth() === 1 && now.getDate() === 14) {
      eyebrow.textContent = "14 ŞUBAT · SEVGİLİLER GÜNÜ";
      return "Sevgililer Günümüz kutlu olsun. Sana duyduğum sevgi bir güne sığmaz; ama bu günü de seninle karşılamak kalbime çok yakışıyor. İyi ki varsın sevgilim.";
    }
    if (now.getMonth() === 2 && now.getDate() === 21) {
      if (years > 0) {
        eyebrow.textContent = `21 MART · ${years}. YIL DÖNÜMÜMÜZ`;
        return `Bir ${years}. yılımız daha… 21 Mart’ta başlayan hikâyemizin her sayfası, seninle daha güzel. Yıl dönümümüz kutlu olsun sevgilim. Nice yılları el ele karşılayalım.`;
      }
      eyebrow.textContent = "21 MART · HİKÂYEMİZİN BAŞLANGICI";
      return "Bugün, bizim hikâyemiz başladı. Bu küçük defterin her sayfasını seninle doldurmak ve birlikte nice güzel anılar biriktirmek dileğiyle.";
    }
    if (now.getMonth() === 5 && now.getDate() === 26) {
      eyebrow.textContent = "26 HAZİRAN · EVET DEDİĞİN GÜN";
      return "Bugün, sana o soruyu sorduğum ve “evet” dediğin gün. Gözlerindeki o mutluluğu hiç unutmayacağım. İyi ki benimlesin sevgilim.";
    }
    if (now.getDate() === 21 && now >= START) {
      const months = (now.getFullYear() - 2026) * 12 + now.getMonth() - 2;
      eyebrow.textContent = `AY GÜNÜMÜZ · ${months}. AYIMIZ`;
      return `${months}. ayımız kutlu olsun sevgilim. Her ayın 21’i, birbirimizi bulduğumuz için yeniden mutlu olduğum gün. Birlikte daha nice güzel aylara…`;
    }
    eyebrow.textContent = "BİZİM KÜÇÜK EVRENİMİZ";
    return "Hoş geldin sevgilim. Bu küçük defter, seninle biriktirdiğim güzel anların evi. Her sayfasında biraz biz, her satırında sana duyduğum sevgi var.";
  }
  const text = Array.from(welcomeText(new Date()));

  function prepareAudio() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return Promise.resolve(false);
    if (!audioCtx) {
      audioCtx = new Ctx();
      const n = Math.floor(audioCtx.sampleRate * 0.04);
      noiseBuffer = audioCtx.createBuffer(1, n, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < n; i += 1) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (n * 0.16));
    }
    return audioCtx.resume().then(() => true).catch(() => false);
  }
  function click() {
    if (!typeSound || !audioCtx || audioCtx.state !== "running") return;
    const now = audioCtx.currentTime;
    const src = audioCtx.createBufferSource();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();
    filter.type = "highpass"; filter.frequency.value = 1050;
    gain.gain.setValueAtTime(0.022, now); gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
    src.buffer = noiseBuffer; src.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
    src.start(now); src.stop(now + 0.034);
  }
  function typeNext() {
    if (welcomeClosed) return;
    if (reduceMotion) { welcomeMessage.textContent = text.join(""); typePos = text.length; }
    else { const ch = text[typePos++]; welcomeMessage.textContent += ch; click(); if (typePos < text.length) { typeTimer = setTimeout(typeNext, /[.,!?;:…]/u.test(ch) ? 330 : 62); return; } }
    welcome.classList.add("is-ready");
    welcomeEnter.disabled = false;
    autoCloseTimer = setTimeout(closeWelcome, 2600);
  }
  function restartTyping() {
    clearTimeout(autoCloseTimer); clearTimeout(typeTimer);
    typePos = 0; welcomeMessage.textContent = ""; welcomeEnter.disabled = true; welcome.classList.remove("is-ready");
    typeNext();
  }
  function closeWelcome() {
    if (welcomeClosed) return;
    welcomeClosed = true;
    clearTimeout(autoCloseTimer); clearTimeout(typeTimer);
    welcome.classList.add("is-leaving");
    document.body.classList.remove("is-welcoming");
    setTimeout(() => welcome.remove(), 900);
    startHeroHearts();
  }
  // Karşılamada yükselen kalpler
  const heartLayer = welcome.querySelector(".welcome-hearts");
  for (let i = 0; i < 16; i += 1) {
    const s = document.createElement("span");
    s.textContent = i % 3 ? "♥" : "♡";
    s.style.left = `${Math.random() * 100}%`;
    s.style.fontSize = `${10 + Math.random() * 18}px`;
    s.style.animationDuration = `${9 + Math.random() * 10}s`;
    s.style.animationDelay = `${-Math.random() * 15}s`;
    heartLayer.appendChild(s);
  }
  prepareAudio();
  welcome.addEventListener("pointerdown", async (e) => {
    if (e.target.closest("button")) return;
    const wasRunning = audioCtx && audioCtx.state === "running";
    const ok = await prepareAudio();
    if (!wasRunning && ok && typeSound && typePos >= text.length && !welcomeClosed) restartTyping();
  });
  welcomeEnter.addEventListener("click", closeWelcome);
  $("welcomeSkip").addEventListener("click", closeWelcome);
  soundToggle.addEventListener("click", async () => {
    if (!(window.AudioContext || window.webkitAudioContext)) { soundLabel.textContent = "Ses desteklenmiyor"; return; }
    await prepareAudio();
    typeSound = !typeSound;
    soundToggle.setAttribute("aria-pressed", String(typeSound));
    soundToggle.classList.toggle("is-on", typeSound);
    soundLabel.textContent = typeSound ? "Daktilo sesi açık" : "Daktilo sesini aç";
    if (typeSound && typePos >= text.length) restartTyping();
  });
  document.addEventListener("keydown", (e) => { if (!welcomeClosed && e.key === "Escape") closeWelcome(); });
  typeNext();

  /* ─── Header ─── */
  const header = $("siteHeader");
  const nav = $("mainNav");
  const menuToggle = $("menuToggle");
  let lastY = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    header.classList.toggle("is-hidden", y > 400 && y > lastY + 4 && !nav.classList.contains("is-open"));
    if (y < lastY - 4) header.classList.remove("is-hidden");
    lastY = y;
  }, { passive: true });
  const setMenu = (open) => { nav.classList.toggle("is-open", open); menuToggle.setAttribute("aria-expanded", String(open)); menuToggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç"); };
  menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", (e) => { if (nav.classList.contains("is-open") && !e.target.closest("#mainNav, #menuToggle")) setMenu(false); });
  const navLinks = [...nav.querySelectorAll("a")];
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) sectionObserver.observe(s); });

  /* ─── Beliren öğeler ─── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  const observeReveal = (root = document) => {
    root.querySelectorAll(".reveal:not(.is-visible)").forEach((el, i) => {
      if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", `${Math.min(i % 4, 3) * 0.08}s`);
      revealObserver.observe(el);
    });
  };

  /* ─── Birlikte geçen zaman ─── */
  function tick() {
    const now = new Date();
    const diff = Math.max(0, now - START);
    const days = Math.floor(diff / 86400000);
    $("tDays").textContent = days.toLocaleString("tr-TR");
    $("tHours").textContent = pad(Math.floor(diff / 3600000) % 24);
    $("tMinutes").textContent = pad(Math.floor(diff / 60000) % 60);
    $("tSeconds").textContent = pad(Math.floor(diff / 1000) % 60);
  }
  tick();
  setInterval(tick, 1000);

  const now = new Date();
  const daysTogether = Math.max(0, Math.floor((dayStart(now) - dayStart(START)) / 86400000));
  const daysSinceYes = Math.max(0, Math.floor((dayStart(now) - dayStart(PROPOSAL)) / 86400000));
  const monthsCount = Math.max(0, (now.getFullYear() - 2026) * 12 + now.getMonth() - 2 + (now.getDate() >= 21 ? 1 : 0));
  const statTargets = { statDays: daysTogether, statMonths: monthsCount, statYes: daysSinceYes, statPhotos: photos.length };
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target.querySelector("strong");
      const target = statTargets[el.id] || 0;
      const t0 = performance.now();
      const run = (t) => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))).toLocaleString("tr-TR"); if (k < 1) requestAnimationFrame(run); };
      if (reduceMotion) el.textContent = target.toLocaleString("tr-TR"); else requestAnimationFrame(run);
      statObserver.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll(".stat").forEach((s) => statObserver.observe(s));
  if (daysSinceYes > 0) $("yesSince").textContent = `♥ “Evet”ten beri ${daysSinceYes} gün`;

  /* ─── Hero kalpleri ─── */
  let heartsStarted = false;
  function startHeroHearts() {
    if (heartsStarted || reduceMotion) return;
    heartsStarted = true;
    const canvas = $("heroHearts");
    const ctx = canvas.getContext("2d");
    let w = 0; let h = 0; let visible = true; let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => { w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize(); window.addEventListener("resize", resize);
    const make = (initial) => ({ x: Math.random() * w, y: initial ? Math.random() * h : h + 20, s: 6 + Math.random() * 12, v: 0.25 + Math.random() * 0.6, a: 0.15 + Math.random() * 0.45, p: Math.random() * Math.PI * 2 });
    const hearts = Array.from({ length: window.innerWidth < 700 ? 14 : 24 }, () => make(true));
    const drawHeart = (x, y, s, a) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s / 16, s / 16); ctx.globalAlpha = a; ctx.fillStyle = "#ff8fae";
      ctx.beginPath(); ctx.moveTo(0, 4); ctx.bezierCurveTo(0, 0, -8, -2, -8, -7); ctx.bezierCurveTo(-8, -12, -2, -13, 0, -8); ctx.bezierCurveTo(2, -13, 8, -12, 8, -7); ctx.bezierCurveTo(8, -2, 0, 0, 0, 4); ctx.fill(); ctx.restore();
    };
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      hearts.forEach((p, i) => { p.y -= p.v; p.p += 0.012; const x = p.x + Math.sin(p.p) * 14; drawHeart(x, p.y, p.s, p.a * Math.min(1, p.y / (h * 0.4))); if (p.y < -20) hearts[i] = make(false); });
      if (visible) raf = requestAnimationFrame(loop);
    };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); } }).observe(canvas);
  }

  /* ─── Kalp patlaması & bildirim ─── */
  function burst(x, y) {
    if (reduceMotion) return;
    for (let i = 0; i < 8; i += 1) {
      const b = document.createElement("span");
      b.className = "burst"; b.textContent = "♥";
      const ang = (Math.PI * 2 * i) / 8; const r = 40 + Math.random() * 30;
      b.style.left = `${x - 8}px`; b.style.top = `${y - 10}px`;
      b.style.setProperty("--dx", `${Math.cos(ang) * r}px`); b.style.setProperty("--dy", `${Math.sin(ang) * r}px`);
      document.body.appendChild(b); setTimeout(() => b.remove(), 950);
    }
  }
  let toastTimer = 0;
  function toast(msg) { const t = $("toast"); t.textContent = msg; t.classList.add("is-visible"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2000); }

  /* ─── Kalbe eklenenler ─── */
  let saved;
  try { saved = new Set(JSON.parse(localStorage.getItem(HEARTS_KEY) || "[]")); } catch { saved = new Set(); }
  const persist = () => { try { localStorage.setItem(HEARTS_KEY, JSON.stringify([...saved])); } catch { /* yer yok */ } };
  function toggleHeart(photo, x, y) {
    const on = !saved.has(photo.src);
    if (on) saved.add(photo.src); else saved.delete(photo.src);
    persist();
    if (on && x != null) burst(x, y);
    toast(on ? "Kalbine eklendi ♥" : "Kalpten çıkarıldı");
    document.querySelectorAll(`[data-heart="${CSS.escape(photo.src)}"]`).forEach(syncHeartButton);
    updateFilterCounts();
    return on;
  }
  function syncHeartButton(btn) {
    const on = saved.has(btn.dataset.heart);
    btn.classList.toggle("is-saved", on); btn.textContent = on ? "♥" : "♡";
    btn.setAttribute("aria-pressed", String(on)); btn.setAttribute("aria-label", on ? "Kalpten çıkar" : "Kalbe ekle");
  }

  /* ─── Günün notu & anısı ─── */
  const dailyReasons = [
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
  const dayOfYear = Math.floor((dayStart(now) - new Date(now.getFullYear(), 0, 0)) / 86400000);
  $("dailyLoveReason").textContent = dailyReasons[(dayOfYear - 1) % dailyReasons.length];

  const memoryNotes = ["Bazen tek bir kare, koca bir günü yeniden hatırlatır.", "Arşivimizden bugün karşımıza çıkan küçük bir ‘iyi ki’.", "Bu kareye biraz uzun bak; içinde bizden bir parça var.", "Güzel anılar, hatırlandıkça yeniden yaşanır."];
  let dailyPhoto = null;
  function chooseDaily() {
    if (!archive.length) { document.querySelector(".today-memory").hidden = true; return; }
    const options = archive.filter((p) => p !== dailyPhoto);
    dailyPhoto = pick(options.length ? options : archive);
    const img = $("dailyMemoryImage");
    img.style.opacity = 0;
    img.onload = () => { img.style.opacity = 1; };
    img.onerror = () => { chooseDaily(); };
    img.src = dailyPhoto.full;
    $("dailyMemoryNote").textContent = pick(memoryNotes);
    $("dailyMemoryDate").textContent = dailyPhoto.date ? formatDate(dailyPhoto.date) : "";
  }
  chooseDaily();
  $("dailyMemoryRefresh").addEventListener("click", chooseDaily);
  $("dailyMemoryOpen").addEventListener("click", () => { if (dailyPhoto) openLightbox([dailyPhoto], 0); });

  /* ─── Sebepler & sözler ─── */
  const reasons = [
    { icon: "✨", title: "Ruhunun zarafeti", text: "Kalbinin temizliği, insanlara ve bana olan o şefkatli yaklaşımın beni her gün sana yeniden hayran bırakıyor." },
    { icon: "🌸", title: "İçimi rahatlatan sesin", text: "Günün ne kadar yorucu geçerse geçsin, sesini duyduğum an bütün yorgunluğum bir anda yok oluyor." },
    { icon: "☕", title: "En küçük anı bile şölene çevirmen", text: "Sıradan bir kahveyi, yolda yürümeyi ya da sessizce oturmayı bile dünyanın en tatlı hatırasına dönüştürüyorsun." },
    { icon: "🌙", title: "Bana ev hissi vermen", text: "Senin yanındayken hiçbir maskeye gerek duymuyorum. Yanında en saf, en huzurlu kendim olabiliyorum." },
    { icon: "🤝", title: "Güven ve samimiyetin", text: "Birlikte bir ekip gibi olmamız, zorluklara gülümseyerek el ele göğüs germemiz bana inanılmaz bir güç veriyor." },
    { icon: "🫶", title: "Dünyanın en tatlı gülüşü", text: "Gözlerinin kısılarak güldüğü o an var ya sevgilim... O kareyi kalbime kazıdım, ömrümce unutmam." }
  ];
  $("reasonsGrid").innerHTML = reasons.map((r, i) => `<article class="reason reveal" style="--d:${(i % 3) * 0.08}s"><div class="reason-top"><span class="reason-icon" aria-hidden="true">${r.icon}</span><span class="reason-num">${pad(i + 1)}</span></div><h3>${r.title}</h3><p>${r.text}</p></article>`).join("");
  document.querySelectorAll(".reason").forEach((card) => card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`); card.style.setProperty("--my", `${e.clientY - r.top}px`);
  }));
  const promises = [
    { title: "Daima yanında olmak", text: "Ne olursa olsun, elini bırakmadan her fırtınada seninle limanda kalacağım." },
    { title: "Gülüşünü korumak", text: "Yüzündeki o çocuksu neşeyi ve gülüşü ömrüm yettiğince korumak için çabalayacağım." },
    { title: "Birlikte büyümek", text: "Her geçen gün sevgimizi daha da olgunlaştırıp, birbirimize hep aşkla bakacağız." }
  ];
  $("promiseGrid").innerHTML = promises.map((p, i) => `<article class="promise reveal" style="--d:${i * 0.1}s"><h3>${p.title}</h3><p>${p.text}</p></article>`).join("");

  /* ─── Ayın 21'i ─── */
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
  let rotation = 0;
  function updateAnniversary() {
    const n = new Date();
    const today = dayStart(n);
    const section = $("our-day");
    const isOurDay = n.getDate() === 21 && today >= dayStart(START);
    $("headerDateLabel").textContent = isOurDay ? "Bugün bizim günümüz" : "Her ayın 21’i";
    const monthDiff = (n.getFullYear() - 2026) * 12 + n.getMonth() - 2;
    const prev = new Date(n.getFullYear(), n.getMonth() - (n.getDate() >= 21 ? 0 : 1), 21);
    const next = new Date(n.getFullYear(), n.getMonth() + (n.getDate() >= 21 ? 1 : 0), 21);
    const daysLeft = Math.round((next - today) / 86400000);
    const progress = isOurDay ? 1 : (today - prev) / (next - prev);
    $("ringFill").style.strokeDashoffset = String(326.7 * (1 - progress));
    if (isOurDay) {
      $("anniversaryEyebrow").textContent = monthDiff === 0 ? "Bugün hikâyemizin ilk günü" : `Ay günümüz · ${monthDiff} aydır biz`;
      $("anniversaryTitle").innerHTML = monthDiff === 0 ? "Hikâyemizin ilk günü,<br /><em>iyi ki sen.</em>" : monthDiff % 12 === 0 ? `Bir ${monthDiff / 12}. yılımız,<br /><em>nice yıllara.</em>` : `${monthDiff}. ayımız,<br /><em>iyi ki biz.</em>`;
      $("anniversaryMessage").textContent = anniversaryMessages[(monthDiff + rotation * 7) % anniversaryMessages.length];
      $("anniversaryStatus").textContent = monthDiff > 0 && monthDiff % 12 === 0 ? "Yıl dönümümüz kutlu olsun sevgilim" : "Ay günümüz kutlu olsun sevgilim";
      $("anniversaryCountdown").textContent = monthDiff > 0 && monthDiff % 12 === 0 ? `♥ ${monthDiff / 12}. yılımız kutlu olsun` : "♥ 21’imiz kutlu olsun";
      $("ringSub").textContent = "bugün!";
      section.classList.add("is-our-day");
    } else {
      $("anniversaryStatus").textContent = "Bir sonraki küçük bayramımıza…";
      $("anniversaryCountdown").textContent = `${daysLeft} gün kaldı`;
      $("ringSub").textContent = `${daysLeft} gün kaldı`;
      section.classList.remove("is-our-day");
    }
  }
  updateAnniversary();
  setInterval(updateAnniversary, 60000);
  document.querySelectorAll('a[href="#our-day"]').forEach((a) => a.addEventListener("click", () => { if (new Date().getDate() === 21) { rotation += 1; updateAnniversary(); } }));

  /* ─── Albüm ─── */
  const gallery = $("gallery");
  const filtersEl = $("galleryFilters");
  const moreBtn = $("galleryMore");
  const PAGE = 24;
  let filter = "all";
  let shown = 0;
  let current = [];
  const months = [...new Set(photos.map((p) => monthKey(p.date)).filter(Boolean))].sort();
  const filterDefs = [
    { key: "all", label: "Tümü", match: () => true },
    ...months.map((m) => ({ key: m, label: monthLabel(m), match: (p) => monthKey(p.date) === m })),
    ...(photos.some((p) => !p.date) ? [{ key: "other", label: "Diğer anılar", match: (p) => !p.date }] : []),
    { key: "hearts", label: "♥ Kalbimdekiler", match: (p) => saved.has(p.src) }
  ];
  filtersEl.innerHTML = filterDefs.map((f) => `<button class="filter${f.key === "all" ? " is-active" : ""}" type="button" data-filter="${f.key}" aria-pressed="${f.key === "all"}">${f.label}<small></small></button>`).join("");
  function updateFilterCounts() {
    filtersEl.querySelectorAll(".filter").forEach((b) => { const def = filterDefs.find((f) => f.key === b.dataset.filter); b.querySelector("small").textContent = photos.filter(def.match).length; });
  }
  updateFilterCounts();
  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    filter = b.dataset.filter;
    filtersEl.querySelectorAll(".filter").forEach((x) => { const on = x === b; x.classList.toggle("is-active", on); x.setAttribute("aria-pressed", String(on)); });
    renderGallery();
  });
  function galleryItem(p, idx) {
    const fig = document.createElement("figure");
    fig.className = "g-item";
    fig.style.animationDelay = `${(idx % PAGE) * 0.03}s`;
    const ratio = p.w && p.h ? ` width="${p.w}" height="${p.h}"` : "";
    fig.innerHTML = `<img src="${p.thumb}" alt="Bilge ve Süleyman — ${p.date ? formatDate(p.date) : "bir anı"}" loading="lazy" decoding="async"${ratio}><button class="g-open" type="button" aria-label="Fotoğrafı büyüt: ${p.caption}"></button><figcaption class="g-cap">${p.caption}</figcaption><button class="g-heart" type="button" data-heart="${p.src}"></button>`;
    syncHeartButton(fig.querySelector(".g-heart"));
    fig.querySelector(".g-open").addEventListener("click", () => openLightbox(current, current.indexOf(p)));
    fig.querySelector(".g-open").addEventListener("dblclick", (e) => { if (!saved.has(p.src)) toggleHeart(p, e.clientX, e.clientY); });
    fig.querySelector(".g-heart").addEventListener("click", (e) => { e.stopPropagation(); const on = toggleHeart(p, e.clientX, e.clientY); e.currentTarget.classList.add("pop"); setTimeout(() => e.currentTarget && e.currentTarget.classList.remove("pop"), 450); if (!on && filter === "hearts") renderGallery(); });
    fig.querySelector("img").addEventListener("error", () => fig.remove());
    return fig;
  }
  function renderGallery() {
    const def = filterDefs.find((f) => f.key === filter);
    current = photos.filter(def.match);
    gallery.innerHTML = "";
    shown = 0;
    if (!current.length) {
      gallery.innerHTML = `<p class="gallery-empty">${filter === "hearts" ? "Henüz kalbine eklediğin bir kare yok. Bir fotoğraftaki ♡’ye dokun, buraya gelsin." : "Bu bölümde henüz fotoğraf yok."}</p>`;
      moreBtn.hidden = true; return;
    }
    showMore();
  }
  function showMore() {
    const frag = document.createDocumentFragment();
    current.slice(shown, shown + PAGE).forEach((p, i) => frag.appendChild(galleryItem(p, shown + i)));
    gallery.appendChild(frag);
    shown = Math.min(current.length, shown + PAGE);
    moreBtn.hidden = shown >= current.length;
    moreBtn.textContent = `Daha fazla anı göster (${current.length - shown})`;
  }
  moreBtn.addEventListener("click", showMore);
  renderGallery();

  /* ─── Fotoğraf görüntüleyici ─── */
  const lb = $("lightbox");
  const lbImg = $("lbImage");
  const lbHeart = $("lbHeart");
  let lbList = [];
  let lbIndex = 0;
  function showLightbox() {
    const p = lbList[lbIndex];
    lbImg.classList.add("is-loading");
    lbImg.onload = () => lbImg.classList.remove("is-loading");
    lbImg.src = p.full;
    lbImg.alt = p.caption;
    $("lbCaption").textContent = p.caption;
    $("lbDate").textContent = p.date ? formatDate(p.date) : "";
    $("lbCounter").textContent = lbList.length > 1 ? `${pad(lbIndex + 1)} / ${pad(lbList.length)}` : "";
    lbHeart.dataset.heart = p.src; syncHeartButton(lbHeart);
    $("lbPrev").hidden = $("lbNext").hidden = lbList.length < 2;
    [lbList[lbIndex + 1], lbList[lbIndex - 1]].forEach((n) => { if (n) { const im = new Image(); im.src = n.full; } });
  }
  function openLightbox(list, index) {
    if (!list.length || index < 0) return;
    lbList = list; lbIndex = index; showLightbox();
    if (!lb.open) lb.showModal();
  }
  const step = (d) => { if (lbList.length < 2) return; lbIndex = (lbIndex + d + lbList.length) % lbList.length; showLightbox(); };
  $("lbPrev").addEventListener("click", () => step(-1));
  $("lbNext").addEventListener("click", () => step(1));
  $("lbClose").addEventListener("click", () => lb.close());
  lbHeart.addEventListener("click", (e) => toggleHeart(lbList[lbIndex], e.clientX, e.clientY));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.id === "lbStage") lb.close(); });
  lb.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
  lb.addEventListener("close", () => { if (filter === "hearts") renderGallery(); });
  let touchX = null; let touchY = null;
  $("lbStage").addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; }, { passive: true });
  $("lbStage").addEventListener("touchend", (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX; const dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) lb.close();
    touchX = null;
  });
  let lastTap = 0;
  lbImg.addEventListener("click", (e) => { const t = Date.now(); if (t - lastTap < 320 && !saved.has(lbList[lbIndex].src)) toggleHeart(lbList[lbIndex], e.clientX, e.clientY); lastTap = t; });

  /* ─── Polaroidler ─── */
  const polaroidNotes = [
    "Bu kareye her baktığımda, ne kadar şanslı olduğumu hatırlıyorum.", "Yan yana olduğumuz anların bende bıraktığı huzur hiç değişmiyor.",
    "Günün en güzel kısmı bazen yalnızca senin yanında olmak.", "Bu anı sakladım; çünkü içinde gülüşün var.",
    "Bir fotoğraftan fazlası: dönüp dönüp gelmek istediğim bir his.", "Seninle geçen zaman, kalbimin en sevdiği hikâye.",
    "O anı tekrar yaşayamam belki ama seninle yenilerini biriktirebilirim.", "İyi ki bu karede sen varsın; iyi ki hayatımda da.",
    "Bazen tek bir bakış, sayfalarca şey anlatıyor.", "Bu fotoğrafın arkasına şunu yazıyorum: hep böyle yan yana.",
    "Birlikteyken dünya biraz daha yavaş ve güzel.", "Bu anı, gelecekte de gülümseyerek hatırlayalım diye saklıyorum."
  ];
  const wall = $("polaroidWall");
  const labels = ["bir gün bizden", "güzel bir an", "yan yana", "iyi ki biz"];
  shuffle(archive).slice(0, Math.min(12, archive.length)).forEach((p, i) => {
    const card = document.createElement("button");
    card.type = "button"; card.className = "polaroid";
    card.style.setProperty("--tilt", `${[-4, 3, -2, 4, -3, 2][i % 6]}deg`);
    card.setAttribute("aria-label", "Polaroidi çevir, arkasındaki notu oku");
    card.innerHTML = `<div class="polaroid-inner"><div class="polaroid-face"><img src="${p.thumb}" alt="" loading="lazy" decoding="async"><span class="p-cap">${p.date ? formatDate(p.date) : labels[i % 4]}</span></div><div class="polaroid-face polaroid-back"><p>${polaroidNotes[i % polaroidNotes.length]}</p><small>Seni seviyorum ♥</small></div></div>`;
    card.addEventListener("click", () => card.classList.toggle("is-flipped"));
    card.querySelector("img").addEventListener("error", () => card.remove());
    wall.appendChild(card);
  });
  if (!wall.children.length) $("polaroids").hidden = true;

  /* ─── Filmler ─── */
  const video = $("featuredVideo");
  const stage = video.parentElement;
  const list = $("videoList");
  const videoName = (v, i) => { const m = (v.src || "").match(/kalp(\d)/i); return m ? `Kalp ${m[1]} · Bizim anımız` : captions[(i + 5) % captions.length]; };
  function selectVideo(i, play) {
    const v = videos[i]; if (!v) return;
    video.poster = v.poster || "";
    video.src = v.file || v.src;
    $("videoTitle").textContent = videoName(v, i);
    $("videoCounter").textContent = `Anımız · ${pad(i + 1)}`;
    list.querySelectorAll(".film-item").forEach((b, j) => { b.classList.toggle("active", j === i); b.setAttribute("aria-current", j === i ? "true" : "false"); });
    if (play) video.play().catch(() => {});
  }
  if (videos.length) {
    $("videoTotal").textContent = `${pad(videos.length)} film`;
    videos.forEach((v, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "film-item";
      const sub = [v.date ? formatDate(v.date) : "", duration(v.duration)].filter(Boolean).join(" · ");
      b.innerHTML = `<span class="film-thumb">${v.poster ? `<img src="${v.poster}" alt="" loading="lazy" decoding="async">` : ""}</span><span class="film-meta"><span class="film-name">${videoName(v, i)}</span><span class="film-sub">${sub}</span></span><span class="film-num">${pad(i + 1)}</span>`;
      b.addEventListener("click", () => { selectVideo(i, true); if (window.innerWidth < 1020) stage.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" }); });
      list.appendChild(b);
    });
    selectVideo(0, false);
  } else $("films").hidden = true;
  video.addEventListener("play", () => { stage.classList.add("is-playing"); if (!audio.paused) { audio.pause(); setPlaying(false); } });
  video.addEventListener("pause", () => stage.classList.remove("is-playing"));
  video.addEventListener("ended", () => { stage.classList.remove("is-playing"); const i = videos.findIndex((v) => (v.file || v.src) === video.getAttribute("src")); if (i > -1 && i < videos.length - 1) selectVideo(i + 1, true); });

  /* ─── Teklif ─── */
  const proposalDialog = $("proposalDialog");
  $("proposalOpen").addEventListener("click", (e) => { proposalDialog.showModal(); burst(e.clientX, e.clientY); });
  $("proposalClose").addEventListener("click", () => proposalDialog.close());
  proposalDialog.addEventListener("click", (e) => { if (e.target === proposalDialog) proposalDialog.close(); });

  /* ─── Mektup ─── */
  const envelope = $("envelope");
  const paper = $("letterPaper");
  $("sealButton").addEventListener("click", (e) => {
    burst(e.clientX, e.clientY);
    envelope.classList.add("is-open");
    paper.classList.add("is-open");
    e.currentTarget.setAttribute("aria-expanded", "true");
    setTimeout(() => paper.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }), 500);
  });

  /* ─── Müzik ─── */
  const audio = $("loveAudio");
  const player = $("player");
  const playBtn = $("playerPlay");
  let songIndex = 0;
  function loadSong(i) {
    songIndex = (i + songs.length) % songs.length;
    audio.src = songs[songIndex].src;
    $("playerTitle").textContent = songs[songIndex].title || "Bizim şarkımız";
    $("playerLabel").textContent = `Bizim şarkımız · ${songIndex + 1} / ${songs.length}`;
  }
  function setPlaying(on) { player.classList.toggle("is-playing", on); playBtn.textContent = on ? "❚❚" : "▶"; playBtn.setAttribute("aria-label", on ? "Şarkıyı duraklat" : "Şarkıyı çal"); }
  async function play() { try { await audio.play(); setPlaying(true); } catch { setPlaying(false); toast("Şarkı açılamadı"); } }
  loadSong(0);
  playBtn.addEventListener("click", () => { if (audio.paused) play(); else { audio.pause(); setPlaying(false); } });
  $("playerNext").addEventListener("click", () => { const was = !audio.paused; loadSong(songIndex + 1); if (was) play(); });
  $("playerPrev").addEventListener("click", () => { const was = !audio.paused; loadSong(songIndex - 1); if (was) play(); });
  audio.addEventListener("ended", () => { loadSong(songIndex + 1); play(); });
  audio.addEventListener("pause", () => setPlaying(false));
  audio.addEventListener("play", () => setPlaying(true));

  observeReveal();
})();
