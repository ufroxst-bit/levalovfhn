/* =========================================================
   SCRIPT.JS — Kenangan 2026 & Selamat Tahun Baru 2027
   8 Slide Terpisah (+ Passcode) + Tugu HNY Poster + Motion
   Semua data yang mudah diedit berada di blok CONFIG!
   ========================================================= */

const CONFIG = {
  // 1. PASSCODE (Ubah enablePasscode ke false untuk langsung ke slide 1)
  enablePasscode: true,
  passcode: "2812",
  passcodePrompt: "Masukkan 4 digit kode",
  passcodeHint: "Besok Tanggal 31 Desember 2026 Yaa.",
  passcodeWrongMsg: "Belum tepat, coba ketik ulang ya.",

  // 2. LOVE TIMER (Format: YYYY-MM-DDTHH:mm:ss)
  startDateISO: "2026-08-11T00:00:00",
  timerLabel: "Setiap detik sejak awal perjalanan kita di 2026.",
  timerSinceNote: "Sejak 11 Agustus 2026",

  // 3. SURAT PENUTUP TAHUN BARU 2027
  letterDate: "31 Desember 2026",
  letterSalutation: "Sayangku,",
  letterSender: "Dari F ",
  letterMessage: [
    "Thank you ya Levani udah jadi the warmest part of my 2026.",
    "",
    "Dari obrolan receh yang selalu nyambung, ketawa-ketawa disetiap perjalan, sampai malem-malem tenang waktu kita saling cerita — semuanya beneran punya tempat sendiri di hati.",
    "",
    "Selamat Tahun Baru 2027 yawww. Semoga selalu melangkah kedepan, bisa terus saling jaga, dan yukk explore alam n lainya sama aku biar lebih banyak cerita seru buat disimpen di roll film berikutnya.",
    "",
    "I Love You, Levani."
    ].join("\n"),

  // 4. DAFTAR LAGU (Folder: assets/audio/) — 1 audio tunggal tersinkron!
  songs: [
    {
      title: "Kota Ini Tak Sama Tanpamu",
      artist: "For Levani",
      url: "assets/audio/lagu-kotainitaksamatanpamu.mp3"
    },
    {
      title: "Anything You Want",
      artist: "Reality Club",
      url: "assets/audio/vidssave.com Reality Club - Anything You Want (Official Lyric Video) 48KBPS.mp3"
    },
    {
      title: "Ini Abadi",
      artist: "Perunggu",
      url: "assets/audio/vidssave.com Perunggu - Ini Abadi (Video Lirik) 128KBPS.mp3"
    },
    {
      title: "Terbuang Dalam Waktu",
      artist: "Barasuara",
      url: "assets/audio/vidssave.com Barasuara - Terbuang Dalam Waktu (Official Video) 128KBPS.mp4"
    }
  ],

  // 5. PERJALANAN KITA (Timeline 2026)
  timeline: [
    { date: "11 Agustus 2026", title: "Awal Tak Terduga", text: "Siapa sangka, semua cerita kita di tahun 2026 berawal dari hal sesederhana tanya password WiFi dan ajakan muncak yang tiba-tiba." },
    { date: "21 Agustus 2026", title: "Pertemuan Kembali", text: "Sejak kita ketemu lagi pas perjalanan ke Gunung Prau itu, aku baru tau kalau tiap jalan bareng kamu semuanya selalu kerasa ringan — nggak perlu jaim, nggak perlu canggung, cukup senyum sama candaan receh yang bikin waktu nggak kerasa udah lewat gitu aja." },
    { date: "Liburan 2026", title: "Malam Hangat & Satu Frame", text: "Dari malem-malem panjang waktu kamu selalu dateng nemenin aku live jualan batik, sampai obrolan kita yang lanjut sampe malam — di situ aku tau satu hal yang nggak pernah aku sangka sebelumnya, ternyata kamu diam-diam udah jadi tempat paling nyaman buat bercerita." },
    { date: "Okt – Nov 2026", title: "Jalan-Jalan Berdua", text: "Dari foto spontan sampai photobox lucu, semua jadi bagian paling seru dari 2026." },
    { date: "Des 2026 → 2027", title: "Terima Kasih untuk 2026", text: "Semoga cerita kita tetap hangat, kompak, dan terus berlanjut ke tahun 2027." }
  ],

  // 6. DAFTAR FOTO ROLL FILM 35MM (Foto solo cewek sudah dihapus)
  photos: [
    { src: "assets/photos/sepatu-rel-kereta.png", caption: "Yang dipost cuma sepatu", date: "2026", story: "Foto sepatu retro kita di dekat rel kereta." },
    { src: "assets/photos/20260925_220457966.jpg", caption: "Malam Kita", date: "25 Sep 2026", story: "Foto asli di bawah lampu kota." },
    { src: "assets/photos/stitched-final.jpg", caption: "Potongan Cerita", date: "2026", story: "Kolase favorit kita di 2026." },
    { src: "assets/photos/01a1dac3-747c-7183-9f6c-3380938ff486.jpg", caption: "Momen Manis", date: "2026", story: "Selalu bikin senyum." },
    { src: "assets/photos/01a1dac4-f875-7101-ae9a-0483015273f1-pose1.jpg", caption: "Pose Terbaik", date: "2026", story: "Photobox seru." },
    { src: "assets/photos/01a1dac4-f875-7101-ae9a-0483015273f1-pose2.jpg", caption: "Tawa Kecil", date: "2026", story: "Momen spontan." },
    { src: "assets/photos/20260925_220435987.jpg", caption: "Malam Hangat #1", date: "25 Sep 2026", story: "Di bawah lampu kota." },
    { src: "assets/photos/20260925_220608212.jpg", caption: "Senyum Favorit", date: "25 Sep 2026", story: "Malam yang hangat." },
    { src: "assets/photos/20260925_220614003.jpg", caption: "Satu Frame", date: "25 Sep 2026", story: "September berkesan." },
    { src: "assets/photos/IMG-20261115-WA0002.jpg", caption: "Waktu Singkat", date: "15 Nov 2026", story: "Singkat tapi manis." },
    { src: "assets/photos/VID-20261220-WA0003_exported_16266.jpg", caption: "Cuplikan Favorit", date: "20 Des 2026", story: "Tangkap layar favorit." },
    { src: "assets/photos/raw-capture-01.jpg", caption: "Capture Spontan #1", date: "2026", story: "Tanpa rencana." },
    { src: "assets/photos/raw-capture-02.jpg", caption: "Capture Spontan #2", date: "2026", story: "Makin spontan makin lucu." },
    { src: "assets/photos/raw-capture-gif-1796471842178-03678377.gif", caption: "GIF Lucu Kita", date: "2026", story: "Kenangan bergerak." },
    { src: "assets/photos/IMG_1095.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1096.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1098.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1101.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1112.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1134.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1139.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1140.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1170.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1171.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1172.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1173.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1194.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1197.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1198.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1199.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1201.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_1210.JPG", caption: "Frame Kenangan", date: "2026", story: "" }
  ]
};

function pad(n) { return n < 10 ? "0" + n : String(n); }
function fmtTime(sec) {
  if (!Number.isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" + s : s}`;
}

// ---------- CANVAS AMBIENT BELAKANG (Partikel Mutiara & Kelopak Melayang) ----------
const ambientCanvas = document.getElementById("ambientCanvas");
const actx = ambientCanvas.getContext("2d");
let aw = (ambientCanvas.width = window.innerWidth);
let ah = (ambientCanvas.height = window.innerHeight);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ambientPalette = ["#FAF8F5", "#EFE6D5", "#E5DAC3", "#D6CFC5"];
const ambientItems = [];

function makeAmbientItem(randomY = false) {
  const isPetal = Math.random() < 0.34;
  return {
    isPetal,
    x: Math.random() * aw,
    y: randomY ? Math.random() * ah : isPetal ? -16 : ah + 12,
    r: isPetal ? Math.random() * 4.5 + 3 : Math.random() * 2 + 0.9,
    vy: isPetal ? Math.random() * 0.55 + 0.25 : -(Math.random() * 0.38 + 0.16),
    vx: (Math.random() - 0.5) * 0.24,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.02,
    alpha: Math.random() * 0.32 + 0.14,
    color: ambientPalette[Math.floor(Math.random() * ambientPalette.length)]
  };
}

if (!reduceMotion) {
  const ambientCount = window.innerWidth < 640 ? 16 : 30;
  for (let i = 0; i < ambientCount; i++) ambientItems.push(makeAmbientItem(true));
}

function drawAmbient() {
  if (reduceMotion) return;
  actx.clearRect(0, 0, aw, ah);
  for (const p of ambientItems) {
    p.x += p.vx + Math.sin(p.y * 0.012) * 0.2;
    p.y += p.vy;
    p.rot += p.vrot;
    if (p.isPetal && p.y > ah + 20) Object.assign(p, makeAmbientItem(false));
    if (!p.isPetal && p.y < -20) Object.assign(p, makeAmbientItem(false));

    actx.save();
    actx.globalAlpha = p.alpha;
    actx.fillStyle = p.color;
    actx.translate(p.x, p.y);
    if (p.isPetal) {
      actx.rotate(p.rot);
      actx.beginPath();
      actx.ellipse(0, 0, p.r * 1.4, p.r * 0.72, 0, 0, Math.PI * 2);
      actx.fill();
    } else {
      actx.beginPath();
      actx.arc(0, 0, p.r, 0, Math.PI * 2);
      actx.fill();
    }
    actx.restore();
  }
  requestAnimationFrame(drawAmbient);
}

// ---------- CANVAS HATI, BINTANG & KEMBANG API ----------
const fxCanvas = document.getElementById("fxCanvas");
const ctx = fxCanvas.getContext("2d");
let cw = (fxCanvas.width = window.innerWidth);
let ch = (fxCanvas.height = window.innerHeight);
window.addEventListener("resize", () => {
  cw = fxCanvas.width = window.innerWidth;
  ch = fxCanvas.height = window.innerHeight;
  aw = ambientCanvas.width = window.innerWidth;
  ah = ambientCanvas.height = window.innerHeight;
});

const bursts = [];
const palette = ["#FAF8F5", "#EFE6D5", "#E5DAC3", "#C8C3BC"];
const fwPalette = ["#FFFFFF", "#F7F2E8", "#EDD9AE", "#E5B3AE", "#DCD6CE"];

function spawnBursts(x, y, mode = "heart", count = 18, colors = palette) {
  const maxParticles = window.innerWidth < 640 ? Math.min(count, 18) : count;
  for (let i = 0; i < maxParticles; i++) {
    const a = (Math.PI * 2 * i) / maxParticles + (Math.random() - 0.5) * 0.35;
    const sp = Math.random() * 3.4 + 1.3;
    bursts.push({
      mode, x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - (mode === "heart" || mode === "petal" ? 1 : 0),
      size: mode === "heart" ? Math.random() * 7 + 6 : mode === "petal" ? Math.random() * 4 + 3 : Math.random() * 2.5 + 1.6,
      rot: Math.random() * Math.PI * 2,
      alpha: 1,
      decay: Math.random() * 0.015 + 0.015,
      color: colors[i % colors.length]
    });
  }
}

function launchCinematicFireworks(salvos = 3) {
  for (let s = 0; s < salvos; s++) {
    setTimeout(() => {
      const fx = window.innerWidth * (0.2 + Math.random() * 0.6);
      const fy = window.innerHeight * (0.18 + Math.random() * 0.28);
      spawnBursts(fx, fy, "spark", 28, fwPalette);
    }, s * 260);
  }
}

function spawnTapBloom(x, y) {
  const colors = ["#F7F2E8", "#EFE6D5", "#E5B3AE", "#E8C69A", "#FAF8F5"];
  const c = colors[Math.floor(Math.random() * colors.length)];
  const el = document.createElement("div");
  el.className = "tap-bloom";
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.innerHTML = `<svg viewBox="0 0 40 40" width="32" height="32" fill="none"><g transform="translate(20,20)">
    <ellipse cx="0" cy="-9" rx="4.5" ry="8" fill="${c}" transform="rotate(0)" />
    <ellipse cx="0" cy="-9" rx="4.5" ry="8" fill="${c}" transform="rotate(72)" />
    <ellipse cx="0" cy="-9" rx="4.5" ry="8" fill="${c}" transform="rotate(144)" />
    <ellipse cx="0" cy="-9" rx="4.5" ry="8" fill="${c}" transform="rotate(216)" />
    <ellipse cx="0" cy="-9" rx="4.5" ry="8" fill="${c}" transform="rotate(288)" />
    <circle cx="0" cy="0" r="3.4" fill="#1F1F22" />
  </g></svg>`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1550);
}

// Percikan mini (bintang kecil / kelopak) di setiap tap kosong pada layar
document.addEventListener("pointerdown", (e) => {
  if (reduceMotion) return;
  if (e.target.closest("button") || e.target.closest("input") || e.target.closest(".film-frame") || e.target.closest(".receipt-row") || e.target.closest(".th-polaroid")) return;
  if (mainSlides[0].classList.contains("is-active") && !slidePasscode.classList.contains("is-active")) return; // ombak bunga punya tapBloom sendiri
  const mode = Math.random() < 0.5 ? "spark" : "petal";
  spawnBursts(e.clientX, e.clientY, mode, 7, fwPalette);
}, { passive: true });

function drawFx() {
  ctx.clearRect(0, 0, cw, ch);
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx;
    b.y += b.vy;
    b.vy += b.mode === "spark" ? 0.05 : 0.03;
    b.rot += 0.05;
    b.alpha -= b.decay;
    if (b.alpha <= 0) {
      bursts.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.globalAlpha = b.alpha;
    ctx.fillStyle = b.color;
    if (b.mode === "heart") {
      const s = b.size;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y + s * 0.3);
      ctx.bezierCurveTo(b.x, b.y, b.x - s / 2, b.y, b.x - s / 2, b.y + s * 0.3);
      ctx.bezierCurveTo(b.x - s / 2, b.y + s * 0.72, b.x, b.y + s, b.x, b.y + s);
      ctx.bezierCurveTo(b.x, b.y + s, b.x + s / 2, b.y + s * 0.72, b.x + s / 2, b.y + s * 0.3);
      ctx.bezierCurveTo(b.x + s / 2, b.y, b.x, b.y, b.x, b.y + s * 0.3);
      ctx.fill();
    } else if (b.mode === "petal") {
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, b.size * 1.4, b.size * 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  requestAnimationFrame(drawFx);
}

// ---------- SLIDE DECK CONTROLLER (8 SLIDE TERPISAH) ----------
const slidePasscode = document.getElementById("slidePasscode");
const mainSlides = [
  document.getElementById("slideOpening"),     // 0: Ombak Bunga
  document.getElementById("slideDateDump"),    // 1: Cover Date Dump
  document.getElementById("slideTimer"),       // 2: Love Timer
  document.getElementById("slidePerjalanan"),  // 3: Perjalanan Kita
  document.getElementById("slideFilmRoll"),    // 4: Roll Film 35mm
  document.getElementById("slideMusic"),       // 5: Favorit Musik (Vinyl)
  document.getElementById("slideLetter"),      // 6: Surat Tahun Baru 2027
  document.getElementById("slideTuguHNY")      // 7: Poster Happy New Year — Tugu Jogja
];
const deckHeader = document.getElementById("deckHeader");
const bottomNav = document.getElementById("bottomNav");
const slideDots = document.getElementById("slideDots");
const slideCounter = document.getElementById("slideCounter");
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");
const dateDumpScene = document.getElementById("dateDumpScene");
const tuguPosterStage = document.getElementById("tuguPosterStage");
const sceneFlash = document.getElementById("sceneFlash");
const slideProgressBar = document.querySelector("#slideProgress span");
let curSlide = 0;

function fireFlash() {
  if (!sceneFlash) return;
  sceneFlash.classList.remove("is-fire");
  void sceneFlash.offsetWidth;
  sceneFlash.classList.add("is-fire");
}

function updateProgress(idx) {
  if (!slideProgressBar) return;
  slideProgressBar.style.width = `${((idx + 1) / mainSlides.length) * 100}%`;
}

function renderDots() {
  slideDots.innerHTML = mainSlides.map((_, i) =>
    `<button type="button" class="slide-dot ${i === 0 ? "is-active" : ""}" data-go="${i}" aria-label="Slide ${i + 1}"></button>`
  ).join("");
  slideDots.querySelectorAll(".slide-dot").forEach((d) => {
    d.addEventListener("click", () => goSlide(Number(d.dataset.go)));
  });
}

function enterMainDeck() {
  fireFlash();
  slidePasscode.classList.remove("is-active");
  deckHeader.hidden = false;
  bottomNav.hidden = false;
  goSlide(0);
}

function goSlide(idx) {
  const next = Math.max(0, Math.min(mainSlides.length - 1, idx));
  if (next !== curSlide && !slidePasscode.classList.contains("is-active")) fireFlash();
  curSlide = next;
  mainSlides.forEach((s, i) => {
    s.classList.remove("is-active", "is-prev");
    if (i === curSlide) s.classList.add("is-active");
    else if (i < curSlide) s.classList.add("is-prev");
  });
  slideDots.querySelectorAll(".slide-dot").forEach((d, i) => d.classList.toggle("is-active", i === curSlide));
  slideCounter.textContent = `${pad(curSlide + 1)} / ${pad(mainSlides.length)}`;
  prevSlideBtn.disabled = curSlide === 0;
  nextSlideBtn.disabled = curSlide === mainSlides.length - 1;
  updateProgress(curSlide);
  document.body.classList.toggle("is-tugu-active", curSlide === 7 && !slidePasscode.classList.contains("is-active"));

  if (curSlide === 1 && dateDumpScene) {
    dateDumpScene.classList.remove("is-entered");
    void dateDumpScene.offsetWidth;
    setTimeout(() => dateDumpScene.classList.add("is-entered"), 160);
  } else if (dateDumpScene) {
    dateDumpScene.style.transform = "";
  }

  if (curSlide === 7 && tuguPosterStage) {
    clearTuguFocus();
    tuguPosterStage.classList.remove("is-entered", "has-interacted");
    void tuguPosterStage.offsetWidth;
    setTimeout(() => {
      tuguPosterStage.classList.add("is-entered");
      if (!reduceMotion) launchTuguPosterFireworks(3);
    }, 120);
  } else if (tuguPosterStage) {
    clearTuguFocus();
    tuguPosterStage.style.setProperty("--th-px", "0px");
    tuguPosterStage.style.setProperty("--th-py", "0px");
  }
}

prevSlideBtn.addEventListener("click", () => goSlide(curSlide - 1));
nextSlideBtn.addEventListener("click", () => goSlide(curSlide + 1));

// Swipe HP (tidak bentrok dengan roll film / kontrol musik / surat / lightbox)
let tx = 0, ty = 0, skipSwipe = false;
document.addEventListener("touchstart", (e) => {
  skipSwipe = slidePasscode.classList.contains("is-active") ||
    Boolean(e.target.closest("[data-no-swipe]") || e.target.closest(".lightbox"));
  tx = e.changedTouches[0].clientX;
  ty = e.changedTouches[0].clientY;
}, { passive: true });
document.addEventListener("touchend", (e) => {
  if (skipSwipe) return;
  const dx = e.changedTouches[0].clientX - tx;
  const dy = e.changedTouches[0].clientY - ty;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    goSlide(dx < 0 ? curSlide + 1 : curSlide - 1);
  }
}, { passive: true });

// Navigasi keyboard desktop
document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("is-open")) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
    return;
  }
  if (slidePasscode.classList.contains("is-active")) return;
  if (e.key === "Escape" && curSlide === 7) { clearTuguFocus(); return; }
  const tag = e.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;
  if (e.key === "ArrowRight") goSlide(curSlide + 1);
  if (e.key === "ArrowLeft") goSlide(curSlide - 1);
});

// Parallax depth halus
(function initParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const nodes = Array.from(document.querySelectorAll("[data-depth]"));
  if (!nodes.length) return;
  let px = 0, py = 0, cx = 0, cy = 0;
  window.addEventListener("pointermove", (e) => {
    px = (e.clientX / window.innerWidth - 0.5) * 2;
    py = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });
  (function tick() {
    cx += (px - cx) * 0.06;
    cy += (py - cy) * 0.06;
    for (const el of nodes) {
      const d = Number(el.dataset.depth) || 0;
      el.style.translate = `${(cx * d).toFixed(2)}px ${(cy * d).toFixed(2)}px`;
    }
    requestAnimationFrame(tick);
  })();
})();

// ---------- PASSCODE ----------
const passcodeForm = document.getElementById("passcodeForm");
const passcodeInput = document.getElementById("passcodeInput");
const lockDots = Array.from(document.querySelectorAll("#lockDots span"));
const lockMsg = document.getElementById("lockMsg");
const lockHintBtn = document.getElementById("lockHintBtn");
const lockHintText = document.getElementById("lockHintText");

document.getElementById("lockPrompt").textContent = CONFIG.passcodePrompt;
lockHintText.textContent = CONFIG.passcodeHint;
lockHintBtn.addEventListener("click", () => { lockHintText.hidden = !lockHintText.hidden; });
passcodeInput.addEventListener("input", () => {
  const len = passcodeInput.value.length;
  lockDots.forEach((d, i) => d.classList.toggle("filled", i < len));
});
passcodeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (passcodeInput.value.trim() === String(CONFIG.passcode).trim()) {
    lockMsg.textContent = "";
    launchCinematicFireworks(3);
    spawnBursts(window.innerWidth / 2, window.innerHeight / 2, "heart", 14, fwPalette);
    setTimeout(enterMainDeck, 360);
  } else {
    lockMsg.textContent = CONFIG.passcodeWrongMsg;
    const wrap = passcodeInput.parentElement;
    wrap.classList.remove("is-shake");
    void wrap.offsetWidth;
    wrap.classList.add("is-shake");
    passcodeInput.value = "";
    lockDots.forEach((d) => d.classList.remove("filled"));
  }
});

// ---------- SLIDE 1: OMBAK BUNGA ----------
const flowerWaveEl = document.getElementById("flowerWave");
function initFlowerWave() {
  const files = Array.from({ length: 8 }, (_, i) => `assets/flowers/flower_${i + 1}.png`);
  const small = window.innerWidth < 640;
  const layers = [
    { cls: "is-back", count: small ? 8 : 11, sMin: small ? 68 : 92, sVar: 26, bMin: 36, bVar: 18, op: 0.72, dBase: 0.05 },
    { cls: "is-mid", count: small ? 7 : 10, sMin: small ? 86 : 118, sVar: 30, bMin: 14, bVar: 18, op: 0.9, dBase: 0.16 },
    { cls: "is-front", count: small ? 6 : 9, sMin: small ? 102 : 140, sVar: 34, bMin: -12, bVar: 14, op: 1, dBase: 0.28 }
  ];
  const frag = document.createDocumentFragment();
  layers.forEach((l, li) => {
    for (let i = 0; i < l.count; i++) {
      const el = document.createElement("div");
      el.className = `fw-item ${l.cls}`;
      const size = l.sMin + ((i * 19 + li * 11) % l.sVar);
      const rot = ((i + li) % 2 === 0 ? 1 : -1) * (2 + ((i * 3) % 8));
      el.style.left = `calc(${((i / (l.count - 1)) * 104 - 2).toFixed(1)}% - ${Math.round(size / 2)}px)`;
      el.style.bottom = `${l.bMin + ((i * 13 + li * 7) % l.bVar)}%`;
      el.style.width = `${size}px`;
      el.style.setProperty("--delay", `${(l.dBase + i * 0.095).toFixed(2)}s`);
      el.style.setProperty("--target-op", String(l.op));
      el.style.setProperty("--rot-start", `${rot * -2}deg`);
      el.style.setProperty("--rot-end", `${rot}deg`);
      el.style.setProperty("--bob", `${-(8 + ((i * 5) % 9))}px`);
      el.style.setProperty("--sway", `${(i % 2 === 0 ? 1 : -1) * 5}deg`);
      el.style.setProperty("--float-dur", `${(3.8 + ((i * 0.37) % 1.8)).toFixed(2)}s`);
      el.innerHTML = `<img src="${files[(i + li * 3) % files.length]}" alt="" decoding="async" />`;
      frag.appendChild(el);
    }
  });
  flowerWaveEl.appendChild(frag);
}

mainSlides[0].addEventListener("pointerdown", (e) => {
  if (e.target.closest("button")) return;
  spawnTapBloom(e.clientX, e.clientY);
  flowerWaveEl.querySelectorAll(".fw-item").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < 110) {
      el.classList.add("is-pop");
      setTimeout(() => el.classList.remove("is-pop"), 400);
    }
  });
});

// Cover Date Dump: Parallax / 3D Tilt halus
if (dateDumpScene && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  mainSlides[1].addEventListener("pointermove", (e) => {
    if (curSlide !== 1) return;
    const rx = ((e.clientY / window.innerHeight) - 0.5) * -9;
    const ry = ((e.clientX / window.innerWidth) - 0.5) * 9;
    dateDumpScene.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  }, { passive: true });
  mainSlides[1].addEventListener("pointerleave", () => {
    dateDumpScene.style.transform = "";
  });
}

document.getElementById("openMemoriesBtn").addEventListener("click", () => {
  playTrack(0);
  spawnBursts(window.innerWidth / 2, window.innerHeight * 0.45, "spark", 22);
  goSlide(1);
});

// ---------- SLIDE 3: LOVE TIMER ----------
const startDate = new Date(CONFIG.startDateISO).getTime();
document.getElementById("timerLabel").textContent = CONFIG.timerLabel;
document.getElementById("timerSinceNote").textContent = CONFIG.timerSinceNote;
const tDays = document.getElementById("tDays");
const tHours = document.getElementById("tHours");
const tMinutes = document.getElementById("tMinutes");
const tSeconds = document.getElementById("tSeconds");

function updateTimer() {
  const diff = Math.max(0, Date.now() - startDate);
  tDays.textContent = pad(Math.floor(diff / 86400000));
  tHours.textContent = pad(Math.floor((diff % 86400000) / 3600000));
  tMinutes.textContent = pad(Math.floor((diff % 3600000) / 60000));
  const nextSec = pad(Math.floor((diff % 60000) / 1000));
  if (tSeconds.textContent !== nextSec) {
    tSeconds.textContent = nextSec;
    tSeconds.classList.remove("is-tick");
    void tSeconds.offsetWidth;
    tSeconds.classList.add("is-tick");
  }
}

// ---------- SLIDE 4: PERJALANAN KITA ----------
function renderTimeline() {
  const el = document.getElementById("timelineList");
  el.innerHTML = CONFIG.timeline.map((t) =>
    `<div class="tl-row"><span class="mono-label">${t.date}</span><h4>${t.title}</h4><p>${t.text}</p></div>`
  ).join("");
}

// ---------- SLIDE 5: ROLL FILM 35MM ----------
const filmViewport = document.getElementById("filmViewport");
const filmTrack = document.getElementById("filmTrack");
const filmToggleBtn = document.getElementById("filmToggleBtn");
document.getElementById("filmCount").textContent = `${CONFIG.photos.length} FRAMES`;

let autoFilm = true;
let filmPaused = false;
let dragging = false;
let didDrag = false;
let dragX = 0;
let dragScroll = 0;
let acc = 0;
let resumeFilmTimer = null;

function renderFilm() {
  filmTrack.innerHTML = CONFIG.photos.map((p, idx) => `
    <article class="film-frame" data-idx="${idx}" role="button" tabindex="0">
      <div class="film-frame-top"><span>#${pad(idx + 1)}</span><span>35MM</span></div>
      <div class="film-frame-media"><img src="${p.src}" alt="${p.caption}" loading="lazy" decoding="async" /></div>
      <div class="film-frame-cap"><span class="film-frame-title">${p.caption}</span><span class="film-frame-date">${p.date}</span></div>
    </article>
  `).join("");
  filmTrack.querySelectorAll(".film-frame").forEach((el) => {
    const idx = Number(el.dataset.idx);
    el.addEventListener("click", () => {
      if (didDrag) return;
      openLightbox(idx);
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });
}

function stepFilm() {
  if (
    curSlide === 4 &&
    !slidePasscode.classList.contains("is-active") &&
    autoFilm &&
    !filmPaused &&
    !dragging &&
    !lightbox.classList.contains("is-open")
  ) {
    acc += 0.65;
    if (acc >= 1) {
      const px = Math.floor(acc);
      acc -= px;
      filmViewport.scrollLeft += px;
      if (filmViewport.scrollLeft + filmViewport.clientWidth >= filmViewport.scrollWidth - 2) {
        filmViewport.scrollLeft = 0;
      }
    }
  }
  requestAnimationFrame(stepFilm);
}

filmViewport.addEventListener("mouseenter", () => { filmPaused = true; });
filmViewport.addEventListener("mouseleave", () => {
  filmPaused = false;
  dragging = false;
  filmViewport.classList.remove("is-dragging");
});
filmViewport.addEventListener("touchstart", () => {
  clearTimeout(resumeFilmTimer);
  filmPaused = true;
}, { passive: true });
filmViewport.addEventListener("touchend", () => {
  clearTimeout(resumeFilmTimer);
  resumeFilmTimer = setTimeout(() => { filmPaused = false; }, 1600);
}, { passive: true });
filmViewport.addEventListener("mousedown", (e) => {
  dragging = true;
  didDrag = false;
  dragX = e.pageX - filmViewport.offsetLeft;
  dragScroll = filmViewport.scrollLeft;
  filmViewport.classList.add("is-dragging");
});
filmViewport.addEventListener("mousemove", (e) => {
  if (!dragging) return;
  const delta = e.pageX - filmViewport.offsetLeft - dragX;
  if (Math.abs(delta) > 6) didDrag = true;
  e.preventDefault();
  filmViewport.scrollLeft = dragScroll - delta * 1.4;
});
window.addEventListener("mouseup", () => {
  if (!dragging) return;
  dragging = false;
  filmViewport.classList.remove("is-dragging");
  setTimeout(() => { didDrag = false; }, 30);
});
filmToggleBtn.addEventListener("click", () => {
  autoFilm = !autoFilm;
  filmToggleBtn.textContent = autoFilm ? "JEDA ROLL" : "PUTAR ROLL";
});

// ---------- SLIDE 6 + FLOATING PLAYER: SINKRON 1 AUDIO TUNGGAL ----------
const audioEl = document.getElementById("audioEl");
const musicPlayer = document.getElementById("musicPlayer");
const mpTitle = document.getElementById("mpTitle");
const playPauseBtn = document.getElementById("playPauseBtn");
const vinylWrap = document.getElementById("vinylWrap");
const vinylSongTitle = document.getElementById("vinylSongTitle");
const vinylSongArtist = document.getElementById("vinylSongArtist");
const vmPlayBtn = document.getElementById("vmPlayBtn");
const vmPrevBtn = document.getElementById("vmPrevBtn");
const vmNextBtn = document.getElementById("vmNextBtn");
const vmSeek = document.getElementById("vmSeek");
const vmCurTime = document.getElementById("vmCurTime");
const vmDurTime = document.getElementById("vmDurTime");
const receiptList = document.getElementById("musicReceiptList");
let trackIdx = 0;

function renderReceipt() {
  receiptList.innerHTML = CONFIG.songs.map((s, i) => `
    <button type="button" class="receipt-row" data-song="${i}">
      <span class="receipt-row-info">
        <span class="receipt-row-title">${s.title}</span>
        <span class="receipt-row-artist">${s.artist}</span>
      </span>
      <span class="receipt-num">${pad(i + 1)}</span>
    </button>
  `).join("");
  receiptList.querySelectorAll(".receipt-row").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.song);
      if (i === trackIdx && !audioEl.paused) {
        audioEl.pause();
        syncAudioUI(false);
      } else {
        playTrack(i);
      }
    });
  });
}

const vinylEq = document.getElementById("vinylEq");
const vinylNotes = document.getElementById("vinylNotes");
let noteSpawnTimer = null;

function spawnVinylNote() {
  if (!vinylNotes || reduceMotion || audioEl.paused || curSlide !== 5) return;
  const glyphs = ["♪", "♫", "•"];
  const n = document.createElement("span");
  n.className = "vinyl-note";
  n.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
  n.style.setProperty("--nx", `${((Math.random() - 0.5) * 90).toFixed(0)}px`);
  n.style.left = `${(32 + Math.random() * 36).toFixed(0)}%`;
  vinylNotes.appendChild(n);
  setTimeout(() => n.remove(), 2450);
}

function syncAudioUI(playing) {
  const song = CONFIG.songs[trackIdx];
  mpTitle.textContent = song.title;
  vinylSongTitle.textContent = song.title;
  vinylSongArtist.textContent = song.artist;
  const icon = playing ? "&#10074;&#10074;" : "&#9654;";
  playPauseBtn.innerHTML = icon;
  vmPlayBtn.innerHTML = icon;
  musicPlayer.classList.toggle("is-playing", playing);
  vinylWrap.classList.toggle("is-spinning", playing);
  if (vinylEq) vinylEq.classList.toggle("is-playing", playing);
  receiptList.querySelectorAll(".receipt-row").forEach((r, i) => r.classList.toggle("is-active", i === trackIdx));
  if (playing && !noteSpawnTimer) noteSpawnTimer = setInterval(spawnVinylNote, 780);
  if (!playing && noteSpawnTimer) { clearInterval(noteSpawnTimer); noteSpawnTimer = null; }
}

function playTrack(idx) {
  trackIdx = (idx + CONFIG.songs.length) % CONFIG.songs.length;
  audioEl.src = CONFIG.songs[trackIdx].url;
  audioEl.volume = 0.65;
  audioEl.play().then(() => syncAudioUI(true)).catch(() => syncAudioUI(false));
}

function toggleAudio() {
  if (!audioEl.src) {
    playTrack(trackIdx);
    return;
  }
  if (audioEl.paused) {
    audioEl.play().then(() => syncAudioUI(true)).catch(() => {});
  } else {
    audioEl.pause();
    syncAudioUI(false);
  }
}

playPauseBtn.addEventListener("click", toggleAudio);
vmPlayBtn.addEventListener("click", toggleAudio);
document.getElementById("prevTrackBtn").addEventListener("click", () => playTrack(trackIdx - 1));
document.getElementById("nextTrackBtn").addEventListener("click", () => playTrack(trackIdx + 1));
vmPrevBtn.addEventListener("click", () => playTrack(trackIdx - 1));
vmNextBtn.addEventListener("click", () => playTrack(trackIdx + 1));

audioEl.addEventListener("timeupdate", () => {
  vmCurTime.textContent = fmtTime(audioEl.currentTime);
  if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
    vmDurTime.textContent = fmtTime(audioEl.duration);
    vmSeek.value = String((audioEl.currentTime / audioEl.duration) * 100);
  }
});
audioEl.addEventListener("pause", () => syncAudioUI(false));
audioEl.addEventListener("play", () => syncAudioUI(true));
vmSeek.addEventListener("input", () => {
  if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
    audioEl.currentTime = (Number(vmSeek.value) / 100) * audioEl.duration;
  }
});

// ---------- LIGHTBOX ----------
const lightbox = document.getElementById("lightbox");
let lbIdx = 0;

function updateLightbox() {
  const item = CONFIG.photos[lbIdx];
  document.getElementById("lbImage").src = item.src;
  document.getElementById("lbImage").alt = item.caption;
  document.getElementById("lbCaption").textContent = item.caption;
  document.getElementById("lbMeta").textContent = `#${pad(lbIdx + 1)} • ${item.date}`;
  document.getElementById("lbStory").textContent = item.story || "";
}
function openLightbox(idx) {
  lbIdx = idx;
  updateLightbox();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
}
function stepLightbox(dir) {
  lbIdx = (lbIdx + dir + CONFIG.photos.length) % CONFIG.photos.length;
  updateLightbox();
}

document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

// ---------- SLIDE 7: SURAT TYPEWRITER & REPLAY ----------
const envelopeBtn = document.getElementById("envelopeBtn");
const letterPaper = document.getElementById("letterPaper");
const typewriterBody = document.getElementById("typewriterBody");
document.getElementById("letterDate").textContent = CONFIG.letterDate;
document.getElementById("letterSalutation").textContent = CONFIG.letterSalutation;
document.getElementById("letterSender").textContent = CONFIG.letterSender;

let typeTimer = null;
function startTyping() {
  clearTimeout(typeTimer);
  typewriterBody.textContent = "";
  typewriterBody.classList.remove("done");
  let i = 0;
  (function tick() {
    if (i < CONFIG.letterMessage.length) {
      const ch = CONFIG.letterMessage.charAt(i++);
      typewriterBody.textContent += ch;
      typeTimer = setTimeout(tick, ch === "\n" ? 160 : ch === "." || ch === "," ? 80 : 22);
    } else {
      typewriterBody.classList.add("done");
      launchCinematicFireworks(4);
    }
  })();
}

envelopeBtn.addEventListener("click", () => {
  if (envelopeBtn.classList.contains("is-open")) return;
  envelopeBtn.classList.add("is-open");
  launchCinematicFireworks(2);
  setTimeout(() => {
    envelopeBtn.classList.add("is-hidden");
    letterPaper.classList.add("is-visible");
    letterPaper.setAttribute("aria-hidden", "false");
    startTyping();
  }, 450);
});
document.getElementById("closeLetterBtn").addEventListener("click", () => {
  clearTimeout(typeTimer);
  letterPaper.classList.remove("is-visible");
  letterPaper.setAttribute("aria-hidden", "true");
  envelopeBtn.classList.remove("is-hidden", "is-open");
});
document.getElementById("celebrateBtn").addEventListener("click", () => {
  launchCinematicFireworks(4);
  spawnBursts(window.innerWidth * 0.5, window.innerHeight * 0.48, "heart", 18, fwPalette);
});
document.getElementById("replayDeckBtn").addEventListener("click", () => goSlide(0));

// ---------- SLIDE 8: POSTER HAPPY NEW YEAR — TUGU JOGJA ----------
const thFocusDim = document.getElementById("thFocusDim");
const thPolaroids = Array.from(document.querySelectorAll(".th-polaroid"));
const tuguFwCanvas = document.getElementById("tuguFwCanvas");
const tctx = tuguFwCanvas ? tuguFwCanvas.getContext("2d") : null;
const thSparks = [];
let thBurstTimer = null;

function resizeTuguCanvas() {
  if (!tuguFwCanvas || !tuguPosterStage) return;
  const rect = tuguPosterStage.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0) {
    tuguFwCanvas.width = Math.round(rect.width);
    tuguFwCanvas.height = Math.round(rect.height);
  }
}

function spawnTuguBurst(rx, ry, count = 20) {
  if (!tuguFwCanvas || reduceMotion) return;
  resizeTuguCanvas();
  const w = tuguFwCanvas.width;
  const h = tuguFwCanvas.height;
  if (!w || !h) return;
  const cx = w * rx;
  const cy = h * ry;
  const n = window.innerWidth < 640 ? Math.min(count, 16) : count;
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.25;
    const sp = Math.random() * 2.2 + 0.7;
    thSparks.push({
      x: cx,
      y: cy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      r: Math.random() * 2 + 1,
      alpha: 1,
      decay: Math.random() * 0.016 + 0.012,
      color: fwPalette[i % fwPalette.length]
    });
  }
}

function launchTuguPosterFireworks(salvos = 2) {
  for (let s = 0; s < salvos; s++) {
    setTimeout(() => {
      spawnTuguBurst(0.18 + Math.random() * 0.64, 0.1 + Math.random() * 0.28, 22);
    }, s * 340);
  }
}

function drawTuguFireworks() {
  if (tctx && tuguFwCanvas && !reduceMotion) {
    if (curSlide === 7) {
      tctx.clearRect(0, 0, tuguFwCanvas.width, tuguFwCanvas.height);
      for (let i = thSparks.length - 1; i >= 0; i--) {
        const p = thSparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.032;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          thSparks.splice(i, 1);
          continue;
        }
        tctx.save();
        tctx.globalAlpha = p.alpha;
        tctx.fillStyle = p.color;
        tctx.beginPath();
        tctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        tctx.fill();
        tctx.restore();
      }
    } else if (thSparks.length) {
      thSparks.length = 0;
      tctx.clearRect(0, 0, tuguFwCanvas.width, tuguFwCanvas.height);
    }
  }
  requestAnimationFrame(drawTuguFireworks);
}

function clearTuguFocus() {
  thPolaroids.forEach((p) => {
    p.classList.remove("is-focused");
    p.style.setProperty("--fx", "0px");
    p.style.setProperty("--fy", "0px");
    p.style.setProperty("--fs", "1");
  });
  if (thFocusDim) thFocusDim.classList.remove("is-visible");
}

function focusTuguPolaroid(el) {
  if (!tuguPosterStage) return;
  tuguPosterStage.classList.add("has-interacted");
  const already = el.classList.contains("is-focused");
  clearTuguFocus();
  if (already) return;
  const sr = tuguPosterStage.getBoundingClientRect();
  const er = el.getBoundingClientRect();
  const dx = sr.left + sr.width / 2 - (er.left + er.width / 2);
  const dy = sr.top + sr.height * 0.45 - (er.top + er.height / 2);
  const scale = Math.min(3.0, (sr.width * 0.68) / Math.max(1, er.width), (sr.height * 0.56) / Math.max(1, er.height), 360 / Math.max(1, er.width));
  el.style.setProperty("--fx", `${dx.toFixed(1)}px`);
  el.style.setProperty("--fy", `${dy.toFixed(1)}px`);
  el.style.setProperty("--fs", scale.toFixed(2));
  el.classList.add("is-focused");
  if (thFocusDim) thFocusDim.classList.add("is-visible");
}

thPolaroids.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    focusTuguPolaroid(btn);
  });
});

if (thFocusDim) {
  thFocusDim.addEventListener("click", clearTuguFocus);
}

if (tuguPosterStage && !reduceMotion) {
  tuguPosterStage.addEventListener("pointermove", (e) => {
    if (curSlide !== 7) return;
    const r = tuguPosterStage.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const py = ((e.clientY - r.top) / r.height - 0.5) * 2;
    tuguPosterStage.style.setProperty("--th-px", `${(px * 10).toFixed(1)}px`);
    tuguPosterStage.style.setProperty("--th-py", `${(py * 8).toFixed(1)}px`);
  }, { passive: true });
  tuguPosterStage.addEventListener("pointerleave", () => {
    tuguPosterStage.style.setProperty("--th-px", "0px");
    tuguPosterStage.style.setProperty("--th-py", "0px");
  });
}

const tuguFireworksBtn = document.getElementById("tuguFireworksBtn");
if (tuguFireworksBtn) {
  tuguFireworksBtn.addEventListener("click", () => {
    launchTuguPosterFireworks(4);
    launchCinematicFireworks(3);
  });
}
const tuguReplayBtn = document.getElementById("tuguReplayBtn");
if (tuguReplayBtn) {
  tuguReplayBtn.addEventListener("click", () => goSlide(0));
}

window.addEventListener("resize", () => {
  clearTuguFocus();
  resizeTuguCanvas();
});

// ---------- INIT ----------
document.addEventListener("DOMContentLoaded", () => {
  renderDots();
  initFlowerWave();
  renderTimeline();
  renderFilm();
  renderReceipt();
  syncAudioUI(false);
  drawAmbient();
  drawFx();
  resizeTuguCanvas();
  drawTuguFireworks();
  if (!reduceMotion) {
    thBurstTimer = setInterval(() => {
      if (curSlide === 7 && !slidePasscode.classList.contains("is-active")) {
        spawnTuguBurst(0.16 + Math.random() * 0.68, 0.1 + Math.random() * 0.28, 16);
      }
    }, 2600);
  }
  updateTimer();
  setInterval(updateTimer, 1000);
  stepFilm();
  if (!CONFIG.enablePasscode) enterMainDeck();
});
