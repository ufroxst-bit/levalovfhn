/* =========================================================
   SCRIPT.JS — Kenangan 2026 & Selamat Tahun Baru 2027
   Edit passcode, tanggal, surat, lagu & caption di CONFIG!
   ========================================================= */

const CONFIG = {
  // 1. PASSCODE (Ubah enablePasscode ke false untuk langsung ke ombak bunga)
  enablePasscode: true,
  passcode: "2026",
  passcodePrompt: "Masukkan 4 digit kode",
  passcodeHint: "Clue: tahun kenangan kita 😉",
  passcodeWrongMsg: "Belum tepat, coba ketik ulang ya.",

  // 2. LOVE TIMER (Format: YYYY-MM-DDTHH:mm:ss)
  startDateISO: "2026-01-01T00:00:00",
  timerLabel: "PERJALANAN KITA",

  // 3. SURAT PENUTUP TAHUN BARU 2027
  letterDate: "31 Desember 2026",
  letterSalutation: "Sayangku,",
  letterSender: "Dari Aku",
  letterMessage: [
    "Terima kasih sudah menjadi bagian paling hangat sepanjang tahun 2026.",
    "",
    "Dari obrolan sederhana yang selalu nyambung, tawa spontan di pinggir jalan, sampai malam-malam tenang saat kita saling bercerita — semuanya punya tempat tersendiri.",
    "",
    "Selamat Tahun Baru 2027. Semoga langkah kita tetap ringan, saling jaga, dan selalu punya banyak cerita baru di roll film berikutnya."
  ].join("\n"),

  // 4. DAFTAR LAGU (Folder: assets/audio/)
  songs: [
    {
      title: "Kota Ini Tak Sama Tanpamu",
      artist: "Lagu Pembuka Kita",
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

  // 5. JEJAK KISAH KITA
  timeline: [
    { date: "Awal 2026", title: "Obrolan Awal yang Nyambung", text: "Berawal dari reply story dan chat random yang nggak pernah kehabisan topik." },
    { date: "Pertengahan 2026", title: "Ketemu & Ketawa Bareng", text: "Setiap kali jalan bareng rasanya selalu ringan, seru, dan waktu terasa cepat." },
    { date: "September 2026", title: "Malam Hangat & Satu Frame", text: "Lampu kota, obrolan tengah malam, dan foto yang jadi cover Date Dump kita." },
    { date: "Okt – Nov 2026", title: "Jalan-Jalan Berdua", text: "Dari foto spontan sampai photobox lucu, semua jadi bagian paling seru dari 2026." },
    { date: "Des 2026 → 2027", title: "Terima Kasih untuk 2026", text: "Semoga cerita kita tetap hangat, kompak, dan terus berlanjut ke tahun 2027." }
  ],

  // 6. DAFTAR FOTO ROLL FILM 35MM (Folder: assets/photos/)
  photos: [
    { src: "assets/photos/sepatu-rel-kereta.png", caption: "Langkah Berdua", date: "2026", story: "Foto sepatu retro kita di dekat rel kereta." },
    { src: "assets/photos/20260925_220457966.jpg", caption: "Date Dump Cover", date: "25 Sep 2026", story: "Foto asli di balik cover Date Dump." },
    { src: "assets/photos/stitched-final.jpg", caption: "Potongan Cerita", date: "2026", story: "Kolase favorit kita di 2026." },
    { src: "assets/photos/01a1dac3-747c-7183-9f6c-3380938ff486.jpg", caption: "Momen Manis", date: "2026", story: "Selalu bikin senyum." },
    { src: "assets/photos/01a1dac4-f875-7101-ae9a-0483015273f1-pose1.jpg", caption: "Pose Terbaik", date: "2026", story: "Photobox seru." },
    { src: "assets/photos/01a1dac4-f875-7101-ae9a-0483015273f1-pose2.jpg", caption: "Tawa Kecil", date: "2026", story: "Momen spontan." },
    { src: "assets/photos/20260925_220435987.jpg", caption: "Malam Hangat #1", date: "25 Sep 2026", story: "Di bawah lampu kota." },
    { src: "assets/photos/20260925_220608212.jpg", caption: "Senyum Favorit", date: "25 Sep 2026", story: "Malam yang hangat." },
    { src: "assets/photos/20260925_220614003.jpg", caption: "Satu Frame", date: "25 Sep 2026", story: "September berkesan." },
    { src: "assets/photos/IMG-20261019-WA0006.jpg", caption: "Cerita Oktober #1", date: "19 Okt 2026", story: "Sore santai." },
    { src: "assets/photos/IMG-20261019-WA0009.jpg", caption: "Cerita Oktober #2", date: "19 Okt 2026", story: "Momen spontan." },
    { src: "assets/photos/IMG-20261019-WA0031.jpg", caption: "Cerita Oktober #3", date: "19 Okt 2026", story: "Tersimpan rapi." },
    { src: "assets/photos/IMG-20261115-WA0002.jpg", caption: "Waktu Singkat", date: "15 Nov 2026", story: "Singkat tapi manis." },
    { src: "assets/photos/IMG-20261122-WA0008.jpg", caption: "Akhir Pekan #1", date: "22 Nov 2026", story: "Weekend bersama." },
    { src: "assets/photos/IMG-20261122-WA0010.jpg", caption: "Akhir Pekan #2", date: "22 Nov 2026", story: "November hangat." },
    { src: "assets/photos/IMG-20261202-WA0003.jpg", caption: "Awal Desember #1", date: "2 Des 2026", story: "Lampu malam." },
    { src: "assets/photos/IMG-20261202-WA0005.jpg", caption: "Awal Desember #2", date: "2 Des 2026", story: "Pembuka Desember." },
    { src: "assets/photos/IMG-20261204-WA0045.jpg", caption: "Hangat Desember", date: "4 Des 2026", story: "Penghujung tahun." },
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
    { src: "assets/photos/IMG_1210.JPG", caption: "Frame Kenangan", date: "2026", story: "" },
    { src: "assets/photos/IMG_9731.JPG", caption: "Frame Kenangan", date: "2026", story: "" }
  ]
};

function pad(n) { return n < 10 ? "0" + n : String(n); }

// ---------- CANVAS HATI & KEMBANG API ----------
const fxCanvas = document.getElementById("fxCanvas");
const ctx = fxCanvas.getContext("2d");
let cw = (fxCanvas.width = window.innerWidth);
let ch = (fxCanvas.height = window.innerHeight);
window.addEventListener("resize", () => {
  cw = fxCanvas.width = window.innerWidth;
  ch = fxCanvas.height = window.innerHeight;
});

const bursts = [];
const palette = ["#edd5a5", "#cf8a80", "#f6ede0", "#d6b276"];

function spawnBursts(x, y, mode = "heart", count = 18) {
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
    const sp = Math.random() * 3.4 + 1.4;
    bursts.push({
      mode, x, y,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (mode === "heart" ? 1 : 0),
      size: mode === "heart" ? Math.random() * 7 + 6 : Math.random() * 2.5 + 1.6,
      alpha: 1, decay: Math.random() * 0.015 + 0.014,
      color: palette[i % palette.length]
    });
  }
}

function drawFx() {
  ctx.clearRect(0, 0, cw, ch);
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx; b.y += b.vy;
    b.vy += b.mode === "spark" ? 0.05 : 0.03;
    b.alpha -= b.decay;
    if (b.alpha <= 0) { bursts.splice(i, 1); continue; }
    ctx.save(); ctx.globalAlpha = b.alpha; ctx.fillStyle = b.color;
    if (b.mode === "heart") {
      const s = b.size;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y + s * 0.3);
      ctx.bezierCurveTo(b.x, b.y, b.x - s / 2, b.y, b.x - s / 2, b.y + s * 0.3);
      ctx.bezierCurveTo(b.x - s / 2, b.y + s * 0.72, b.x, b.y + s, b.x, b.y + s);
      ctx.bezierCurveTo(b.x, b.y + s, b.x + s / 2, b.y + s * 0.72, b.x + s / 2, b.y + s * 0.3);
      ctx.bezierCurveTo(b.x + s / 2, b.y, b.x, b.y, b.x, b.y + s * 0.3);
      ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  requestAnimationFrame(drawFx);
}

// ---------- SLIDE CONTROLLER ----------
const slidePasscode = document.getElementById("slidePasscode");
const mainSlides = [
  document.getElementById("slideOpening"),
  document.getElementById("slideDateDump"),
  document.getElementById("slideFilmRoll"),
  document.getElementById("slideLetter")
];
const deckHeader = document.getElementById("deckHeader");
const bottomNav = document.getElementById("bottomNav");
const slideDots = document.getElementById("slideDots");
const slideCounter = document.getElementById("slideCounter");
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");
const dateDumpScene = document.getElementById("dateDumpScene");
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
  const pct = mainSlides.length > 1 ? ((idx + 1) / mainSlides.length) * 100 : 100;
  slideProgressBar.style.width = `${pct}%`;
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

  if (curSlide === 1 && dateDumpScene) {
    dateDumpScene.classList.remove("is-entered");
    void dateDumpScene.offsetWidth;
    setTimeout(() => dateDumpScene.classList.add("is-entered"), 160);
  }
}

// ---------- PARALLAX DEPTH HALUS (Desktop & Touch) ----------
(function initParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const nodes = Array.from(document.querySelectorAll("[data-depth]"));
  if (!nodes.length) return;
  let tx = 0, ty = 0, cx = 0, cy = 0;

  window.addEventListener("pointermove", (e) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function tick() {
    cx += (tx - cx) * 0.06;
    cy += (ty - cy) * 0.06;
    for (const el of nodes) {
      const depth = Number(el.dataset.depth) || 0;
      el.style.translate = `${(cx * depth).toFixed(2)}px ${(cy * depth).toFixed(2)}px`;
    }
    requestAnimationFrame(tick);
  }
  tick();
})();

prevSlideBtn.addEventListener("click", () => goSlide(curSlide - 1));
nextSlideBtn.addEventListener("click", () => goSlide(curSlide + 1));

// Swipe di HP (diabaikan saat menyentuh roll film / modal / lightbox)
let tx = 0, ty = 0, skipSwipe = false;
document.addEventListener("touchstart", (e) => {
  skipSwipe = slidePasscode.classList.contains("is-active") ||
    Boolean(e.target.closest("[data-no-swipe]") || e.target.closest(".modal") || e.target.closest(".lightbox"));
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

// ---------- SLIDE 1: PASSCODE ----------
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
    spawnBursts(window.innerWidth / 2, window.innerHeight / 2, "heart", 18);
    enterMainDeck();
  } else {
    lockMsg.textContent = CONFIG.passcodeWrongMsg;
    const wrap = passcodeInput.parentElement;
    wrap.classList.remove("is-shake"); void wrap.offsetWidth; wrap.classList.add("is-shake");
    passcodeInput.value = "";
    lockDots.forEach((d) => d.classList.remove("filled"));
  }
});

// ---------- SLIDE 2: OMBAK BUNGA ----------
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
  flowerWaveEl.querySelectorAll(".fw-item").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < 110) {
      el.classList.add("is-pop");
      setTimeout(() => el.classList.remove("is-pop"), 400);
    }
  });
  for (let i = 0; i < 6; i++) {
    const p = document.createElement("span");
    p.className = "fw-petal";
    const a = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
    p.style.left = `${e.clientX}px`; p.style.top = `${e.clientY}px`;
    p.style.background = palette[i % palette.length];
    p.style.setProperty("--dx", `${Math.cos(a) * 48}px`);
    p.style.setProperty("--dy", `${Math.sin(a) * 48 - 16}px`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 980);
  }
});

document.getElementById("openMemoriesBtn").addEventListener("click", () => {
  playTrack(0);
  spawnBursts(window.innerWidth / 2, window.innerHeight * 0.45, "spark", 24);
  goSlide(1);
});

// ---------- LOVE TIMER ----------
const startDate = new Date(CONFIG.startDateISO).getTime();
document.getElementById("timerLabel").textContent = CONFIG.timerLabel;
const timerValue = document.getElementById("timerValue");
function updateTimer() {
  const diff = Math.max(0, Date.now() - startDate);
  const d = pad(Math.floor(diff / 86400000));
  const h = pad(Math.floor((diff % 86400000) / 3600000));
  const m = pad(Math.floor((diff % 3600000) / 60000));
  const s = pad(Math.floor((diff % 60000) / 1000));
  timerValue.textContent = `${d}H : ${h}J : ${m}M : ${s}D`;
}

// ---------- MUSIC PLAYER PERSISTEN ----------
const audioEl = document.getElementById("audioEl");
const musicPlayer = document.getElementById("musicPlayer");
const mpTitle = document.getElementById("mpTitle");
const playPauseBtn = document.getElementById("playPauseBtn");
let trackIdx = 0;

function updatePlayerUI(playing) {
  mpTitle.textContent = CONFIG.songs[trackIdx].title;
  playPauseBtn.innerHTML = playing ? "&#10074;&#10074;" : "&#9654;";
  musicPlayer.classList.toggle("is-playing", playing);
  document.querySelectorAll(".track-row").forEach((r, i) => r.classList.toggle("is-active", i === trackIdx && playing));
}

function playTrack(idx) {
  trackIdx = (idx + CONFIG.songs.length) % CONFIG.songs.length;
  audioEl.src = CONFIG.songs[trackIdx].url;
  audioEl.volume = 0.65;
  audioEl.play().then(() => updatePlayerUI(true)).catch(() => updatePlayerUI(false));
}

playPauseBtn.addEventListener("click", () => {
  if (!audioEl.src) { playTrack(trackIdx); return; }
  if (audioEl.paused) audioEl.play().then(() => updatePlayerUI(true)).catch(() => {});
  else { audioEl.pause(); updatePlayerUI(false); }
});
document.getElementById("prevTrackBtn").addEventListener("click", () => playTrack(trackIdx - 1));
document.getElementById("nextTrackBtn").addEventListener("click", () => playTrack(trackIdx + 1));

// ---------- ROLL FILM 35MM ----------
const filmViewport = document.getElementById("filmViewport");
const filmTrack = document.getElementById("filmTrack");
const filmToggleBtn = document.getElementById("filmToggleBtn");
document.getElementById("filmCount").textContent = `${CONFIG.photos.length} FRAMES`;

let autoFilm = true, filmPaused = false, dragging = false, dragX = 0, dragScroll = 0, acc = 0;

function renderFilm() {
  filmTrack.innerHTML = CONFIG.photos.map((p, idx) => `
    <article class="film-frame" data-idx="${idx}" role="button" tabindex="0">
      <div class="film-frame-top"><span>#${pad(idx + 1)}</span><span>35MM</span></div>
      <div class="film-frame-media"><img src="${p.src}" alt="${p.caption}" loading="lazy" decoding="async" /></div>
      <div class="film-frame-cap"><span class="film-frame-title">${p.caption}</span><span class="film-frame-date">${p.date}</span></div>
    </article>
  `).join("");
  filmTrack.querySelectorAll(".film-frame").forEach((el) => {
    el.addEventListener("click", () => openLightbox(Number(el.dataset.idx)));
  });
}

function stepFilm() {
  if (curSlide === 2 && !slidePasscode.classList.contains("is-active") && autoFilm && !filmPaused && !dragging && !lightbox.classList.contains("is-open")) {
    acc += 0.65;
    if (acc >= 1) {
      const px = Math.floor(acc); acc -= px;
      filmViewport.scrollLeft += px;
      if (filmViewport.scrollLeft + filmViewport.clientWidth >= filmViewport.scrollWidth - 2) filmViewport.scrollLeft = 0;
    }
  }
  requestAnimationFrame(stepFilm);
}

filmViewport.addEventListener("mouseenter", () => { filmPaused = true; });
filmViewport.addEventListener("mouseleave", () => { filmPaused = false; dragging = false; filmViewport.classList.remove("is-dragging"); });
filmViewport.addEventListener("touchstart", () => { filmPaused = true; }, { passive: true });
filmViewport.addEventListener("touchend", () => { setTimeout(() => { filmPaused = false; }, 1600); }, { passive: true });
filmViewport.addEventListener("mousedown", (e) => { dragging = true; dragX = e.pageX - filmViewport.offsetLeft; dragScroll = filmViewport.scrollLeft; filmViewport.classList.add("is-dragging"); });
filmViewport.addEventListener("mousemove", (e) => { if (!dragging) return; e.preventDefault(); filmViewport.scrollLeft = dragScroll - (e.pageX - filmViewport.offsetLeft - dragX) * 1.4; });
window.addEventListener("mouseup", () => { dragging = false; filmViewport.classList.remove("is-dragging"); });
filmToggleBtn.addEventListener("click", () => { autoFilm = !autoFilm; filmToggleBtn.textContent = autoFilm ? "JEDA ROLL" : "PUTAR ROLL"; });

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
function openLightbox(idx) { lbIdx = idx; updateLightbox(); lightbox.classList.add("is-open"); lightbox.setAttribute("aria-hidden", "false"); }
function closeLightbox() { lightbox.classList.remove("is-open"); lightbox.setAttribute("aria-hidden", "true"); }
document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => { lbIdx = (lbIdx - 1 + CONFIG.photos.length) % CONFIG.photos.length; updateLightbox(); });
document.getElementById("lbNext").addEventListener("click", () => { lbIdx = (lbIdx + 1) % CONFIG.photos.length; updateLightbox(); });
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

// ---------- SURAT TYPEWRITER ----------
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
  function tick() {
    if (i < CONFIG.letterMessage.length) {
      const ch = CONFIG.letterMessage.charAt(i++);
      typewriterBody.textContent += ch;
      typeTimer = setTimeout(tick, ch === "\n" ? 160 : ch === "." || ch === "," ? 80 : 22);
    } else typewriterBody.classList.add("done");
  }
  tick();
}

envelopeBtn.addEventListener("click", () => {
  envelopeBtn.classList.add("is-open");
  setTimeout(() => { envelopeBtn.classList.add("is-hidden"); letterPaper.classList.add("is-visible"); startTyping(); }, 450);
});
document.getElementById("closeLetterBtn").addEventListener("click", () => {
  clearTimeout(typeTimer);
  letterPaper.classList.remove("is-visible");
  envelopeBtn.classList.remove("is-hidden", "is-open");
});
document.getElementById("celebrateBtn").addEventListener("click", () => {
  spawnBursts(window.innerWidth * 0.3, window.innerHeight * 0.32, "spark", 24);
  spawnBursts(window.innerWidth * 0.7, window.innerHeight * 0.32, "spark", 24);
  spawnBursts(window.innerWidth * 0.5, window.innerHeight * 0.5, "heart", 20);
});

// ---------- MODAL JEJAK KISAH & LAGU FAVORIT ----------
const infoModal = document.getElementById("infoModal");
const infoEyebrow = document.getElementById("infoModalEyebrow");
const infoTitle = document.getElementById("infoModalTitle");
const infoBody = document.getElementById("infoModalBody");

document.getElementById("openTimelineBtn").addEventListener("click", () => {
  infoEyebrow.textContent = "CHAPTERS • 2026";
  infoTitle.textContent = "Jejak Kisah Kita";
  infoBody.innerHTML = CONFIG.timeline.map((t) =>
    `<div class="tl-row"><span class="mono-label">${t.date}</span><h4>${t.title}</h4><p>${t.text}</p></div>`
  ).join("");
  infoModal.classList.add("is-open");
});

document.getElementById("openPlaylistBtn").addEventListener("click", () => {
  infoEyebrow.textContent = "SOUNDTRACK • 2026";
  infoTitle.textContent = "Lagu Favorit Kita";
  infoBody.innerHTML = CONFIG.songs.map((s, i) =>
    `<button type="button" class="track-row ${i === trackIdx && !audioEl.paused ? "is-active" : ""}" data-t="${i}"><span>&#9654;</span><div><strong>${s.title}</strong><small>${s.artist}</small></div></button>`
  ).join("");
  infoBody.querySelectorAll(".track-row").forEach((b) => {
    b.addEventListener("click", () => playTrack(Number(b.dataset.t)));
  });
  infoModal.classList.add("is-open");
});

document.getElementById("infoModalClose").addEventListener("click", () => infoModal.classList.remove("is-open"));
infoModal.addEventListener("click", (e) => { if (e.target === infoModal) infoModal.classList.remove("is-open"); });

// ---------- INIT ----------
document.addEventListener("DOMContentLoaded", () => {
  renderDots();
  initFlowerWave();
  drawFx();
  updateTimer();
  setInterval(updateTimer, 1000);
  renderFilm();
  stepFilm();
  if (!CONFIG.enablePasscode) enterMainDeck();
});
