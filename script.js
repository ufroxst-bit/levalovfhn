/* =========================================================
   SCRIPT.JS — Letter Edition (For you, Always. inspired)
   Tema: Kenangan 2026 & Selamat Tahun Baru 2027
   Semua data yang mudah diedit berada di dalam objek CONFIG.
   ========================================================= */

const CONFIG = {
  // 1. PASSCODE (Ubah enablePasscode ke false untuk langsung ke amplop)
  enablePasscode: true,
  passcode: "2026",
  passcodePrompt: "Masukkan 4 digit kode ",
  passcodeHint: "Clue: tahun di judul surat ini 😉",
  passcodeWrongMsg: "Belum tepat, coba ketik pelan-pelan ya.",

  // 2. IDENTITAS SURAT & TANGGAL
  recipientName: "Levanii My Love",
  senderName: "Dari Fargann",
  letterDate: "31 Desember 2026",
  envelopeIntro: "Untuk {nama}, ada satu surat terakhir di 2026.",
  letterSalutation: "Sayangku,",

  // 3. PARAGRAF SURAT (Muncul satu per satu dengan efek typewriter)
  letterParagraphs: [
    "Kadang aku masih suka senyum sendiri tiap inget awal kita kenal — cuma dari pertanyaan soal password WiFi dan ajakan muncak, tapi rasanya kayak nemu seseorang yang selama ini bikin hariku jauh lebih tenang.",
    "Bareng kamu, entah kenapa semua beban selalu terasa lebih ringan. Aku nggak pernah ngerasa harus pura-pura atau jaga image; cukup ketawa sama candaan recehmu di antara dinginnya Prau sampai hari-hari biasa, rasanya sudah lebih dari cukup.",
    "Di malam-malam panjang waktu kita cerita sampai larut di bawah lampu kota, aku sadar satu hal yang nggak pernah kusangka sebelumnya — kamu diam-diam sudah jadi tempat pulang paling nyaman buat semua ceritaku.",
    "Aku nggak pernah peduli ke mana tujuan kita pergi, karena yang selalu kutunggu cuma waktu berdua sama kamu. Bahkan dari foto spontan sampai photobox lucu kita, semuanya selalu punya ruang sendiri di hatiku.",
    "Terima kasih sudah hadir dan jadi alasan kenapa 2026 terasa begitu hangat dan berarti. Selamat Tahun Baru 2027 — semoga aku masih terus bisa jagain kamu, ketawa bareng kamu, dan nambah lebih banyak cerita buat kita simpan nanti."
  ],

  // 4. TEKS PENUTUP
  closingTitle: "Selamat Tahun Baru 2027.",
  closingSub: "Terima kasih sudah tinggal, mendengar, dan membuat setiap hari di 2026 terasa lebih hangat.",

  // 5. DAFTAR LAGU (Folder: assets/audio/)
  songs: [
    { title: "Kota Ini Tak Sama Tanpamu", artist: "Lagu Pembuka Kita", duration: "Audio", url: "assets/audio/lagu-kotainitaksamatanpamu.mp3" },
    { title: "Perfect", artist: "Ed Sheeran", duration: "4:23", url: "assets/audio/lagu-perfect.mp3" },
    { title: "A Thousand Years", artist: "Christina Perri", duration: "4:45", url: "assets/audio/lagu-thousand.mp3" },
    { title: "All of Me", artist: "John Legend", duration: "4:29", url: "assets/audio/lagu-allofme.mp3" }
  ],

  // 5B. JEJAK KISAH KITA (TIMELINE 2026)
  timeline: [
    {
      date: "Pertengahan 2026",
      title: "Obrolan Awal",
      text: "Berawal dari tanya password WIFI dan ngajakin agenda Muncak. Siapa sangka, obrolan sederhana malah bikin kita jadi ada sampai sekarang."
    },
    {
      date: "Muncak MT. PRAU 2026",
      title: "Ketemu & Ketawa Bareng ",
      text: "Dari Kejadian tersebut jadi tau setiap kali jalan bareng rasanya selalu ringan dan seru. Nggak perlu jaim, nggak perlu canggung — cukup ditemani senyum dan candaan receh yang bikin waktu terasa cepat banget."
    },
    {
      date: "Tiap Malem 2026",
      title: "Percakapan Tengah Malam & Satu Frame",
      text: "Malam-malam di bawah lampu kota dan cerita panjang sampai larut. Di situ aku sadar, kita udah jadi tempat pulang untuk berbagi segala rasa."
    },
    {
      date: "Oktober – November 2026",
      title: "Jalan-Jalan Berdua",
      text: "Nggak peduli mau ke mana tujuannya, yang penting perjalanannya bareng kamu. Dari foto-foto spontan sampai photobox lucu, semua jadi bagian paling seru dari hidupku."
    },
    {
      date: "Desember 2026 → 2027",
      title: "Terima Kasih untuk 2026",
      text: "Terima kasih sudah hadir dan bikin tahun 2026 jauh lebih berwarna. Semoga cerita kita tetap hangat, seru, dan terus berlanjut ke tahun-tahun berikutnya."
    }
  ],

  // 6. DAFTAR FOTO ROLL FILM 35MM (Folder: assets/photos/)
  photos: [
    { src: "assets/photos/stitched-final.jpg", caption: "Potongan Cerita", date: "2026", story: "Kolase favorit kita sepanjang 2026." },
    { src: "assets/photos/01a1dac3-747c-7183-9f6c-3380938ff486.jpg", caption: "Momen Manis", date: "2026", story: "Salah satu foto yang selalu bikin senyum." },
    { src: "assets/photos/01a1dac4-f875-7101-ae9a-0483015273f1-pose1.jpg", caption: "Pose Terbaik", date: "2026", story: "Sesi photobox yang seru banget." },
    { src: "assets/photos/01a1dac4-f875-7101-ae9a-0483015273f1-pose2.jpg", caption: "Tawa Kecil", date: "2026", story: "Nggak pernah gagal bikin suasana hangat." },
    { src: "assets/photos/20260925_220435987.jpg", caption: "Malam Hangat #1", date: "25 Sep 2026", story: "Malam di bawah lampu kota." },
    { src: "assets/photos/20260925_220457966.jpg", caption: "Date Dump Cover", date: "25 Sep 2026", story: "Foto asli di balik cover Date Dump." },
    { src: "assets/photos/20260925_220608212.jpg", caption: "Senyum Favorit", date: "25 Sep 2026", story: "Malam yang ingin selalu diulang." },
    { src: "assets/photos/20260925_220614003.jpg", caption: "Satu Frame", date: "25 Sep 2026", story: "Potret terbaik sepanjang September." },
    { src: "assets/photos/IMG-20261019-WA0006.jpg", caption: "Cerita Oktober #1", date: "19 Okt 2026", story: "Sore santai penuh canda." },
    { src: "assets/photos/IMG-20261019-WA0009.jpg", caption: "Cerita Oktober #2", date: "19 Okt 2026", story: "Momen spontan di pertengahan Oktober." },
    { src: "assets/photos/IMG-20261019-WA0031.jpg", caption: "Cerita Oktober #3", date: "19 Okt 2026", story: "Tersimpan rapi di roll film." },
    { src: "assets/photos/IMG-20261115-WA0002.jpg", caption: "Waktu Singkat", date: "15 Nov 2026", story: "Singkat tapi berkesan." },
    { src: "assets/photos/IMG-20261122-WA0008.jpg", caption: "Akhir Pekan #1", date: "22 Nov 2026", story: "Weekend hangat bersama." },
    { src: "assets/photos/IMG-20261122-WA0010.jpg", caption: "Akhir Pekan #2", date: "22 Nov 2026", story: "Momen spesial November." },
    { src: "assets/photos/IMG-20261202-WA0003.jpg", caption: "Awal Desember #1", date: "2 Des 2026", story: "Lampu malam yang cantik." },
    { src: "assets/photos/IMG-20261202-WA0005.jpg", caption: "Awal Desember #2", date: "2 Des 2026", story: "Cerita pembuka bulan Desember." },
    { src: "assets/photos/IMG-20261204-WA0045.jpg", caption: "Hangat di Desember", date: "4 Des 2026", story: "Penghujung tahun yang makin manis." },
    { src: "assets/photos/VID-20261220-WA0003_exported_16266.jpg", caption: "Cuplikan Favorit", date: "20 Des 2026", story: "Tangkap layar favorit di akhir tahun." },
    { src: "assets/photos/raw-capture-01.jpg", caption: "Capture Spontan #1", date: "2026", story: "Hasil jepretan cepat tanpa rencana." },
    { src: "assets/photos/raw-capture-02.jpg", caption: "Capture Spontan #2", date: "2026", story: "Makin spontan makin lucu." },
    { src: "assets/photos/raw-capture-gif-1796471842178-03678377.gif", caption: "GIF Lucu Kita", date: "2026", story: "Kenangan bergerak yang selalu bikin kangen." },
    { src: "assets/photos/IMG_1095.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1096.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1098.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1101.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1112.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1134.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1139.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1140.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1170.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1171.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1172.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1173.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1194.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1197.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1198.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1199.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1201.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_1210.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." },
    { src: "assets/photos/IMG_9731.JPG", caption: "Frame Kenangan", date: "2026", story: "Ubah cerita singkat di CONFIG.photos." }
  ]
};

/* =========================================================
   LOGIKA UTAMA
   ========================================================= */
function pad(n) { return n < 10 ? "0" + n : String(n); }

const stagePasscode = document.getElementById("stagePasscode");
const stageEnvelope = document.getElementById("stageEnvelope");
const stageLetter = document.getElementById("stageLetter");
const stageMemories = document.getElementById("stageMemories");
const allStages = [stagePasscode, stageEnvelope, stageLetter, stageMemories];

function showStage(target) {
  allStages.forEach((s) => s.classList.toggle("is-active", s === target));
}

// ---------- 1. Kanvas Ambient (Kelopak & Debu Cahaya) ----------
const canvas = document.getElementById("ambientCanvas");
const ctx = canvas.getContext("2d");
let cw = (canvas.width = window.innerWidth);
let ch = (canvas.height = window.innerHeight);
window.addEventListener("resize", () => {
  cw = canvas.width = window.innerWidth;
  ch = canvas.height = window.innerHeight;
});

const specks = [];
const colors = ["#ecd2a2", "#cf8a80", "#f3e9d8", "#d6b276"];
const count = window.innerWidth < 640 ? 18 : 30;
for (let i = 0; i < count; i++) {
  specks.push({
    x: Math.random() * cw,
    y: Math.random() * ch,
    r: Math.random() * 2.4 + 1,
    isPetal: i % 4 === 0,
    vy: Math.random() * 0.35 + 0.14,
    vx: Math.random() * 0.2 - 0.1,
    alpha: Math.random() * 0.35 + 0.12,
    rot: Math.random() * Math.PI * 2,
    color: colors[i % colors.length]
  });
}

function animateAmbient() {
  ctx.clearRect(0, 0, cw, ch);
  for (const s of specks) {
    s.y += s.isPetal ? s.vy * 1.4 : -s.vy * 0.65;
    s.x += s.vx + Math.sin(s.y * 0.01) * 0.2;
    s.rot += 0.01;
    if (s.y > ch + 16) { s.y = -12; s.x = Math.random() * cw; }
    if (s.y < -16) { s.y = ch + 12; s.x = Math.random() * cw; }

    ctx.save();
    ctx.globalAlpha = s.alpha;
    ctx.fillStyle = s.color;
    ctx.translate(s.x, s.y);
    if (s.isPetal) {
      ctx.rotate(s.rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, s.r * 2.2, s.r * 1.2, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  requestAnimationFrame(animateAmbient);
}

// ---------- 2. Musik Latar + Fade-In Halus ----------
const audioEl = document.getElementById("audioEl");
const musicPlayer = document.getElementById("musicPlayer");
const mpTitle = document.getElementById("mpTitle");
const mpPlayIcon = document.getElementById("mpPlayIcon");
const mpPauseIcon = document.getElementById("mpPauseIcon");
const TARGET_VOL = 0.62;
let trackIdx = 0;
let fadeTimer = null;

function fadeVolume(to, duration = 600, onDone = null) {
  clearInterval(fadeTimer);
  const from = audioEl.volume;
  const steps = 18;
  const stepMs = Math.max(16, Math.floor(duration / steps));
  let i = 0;
  fadeTimer = setInterval(() => {
    i++;
    audioEl.volume = Math.max(0, Math.min(1, from + (to - from) * (i / steps)));
    if (i >= steps) { clearInterval(fadeTimer); if (onDone) onDone(); }
  }, stepMs);
}

function updatePlayerUI(playing) {
  mpTitle.textContent = CONFIG.songs[trackIdx].title;
  mpPlayIcon.style.display = playing ? "none" : "block";
  mpPauseIcon.style.display = playing ? "block" : "none";
  musicPlayer.classList.toggle("is-playing", playing);
  document.querySelectorAll(".track-row").forEach((row, i) => {
    const active = i === trackIdx && playing;
    row.classList.toggle("is-active", active);
    const icon = row.querySelector(".track-play");
    if (icon) icon.innerHTML = active ? "&#10074;&#10074;" : "&#9654;";
  });
}

function renderTimelineAndTracks() {
  const tlEl = document.getElementById("timelineList");
  if (tlEl) {
    tlEl.innerHTML = CONFIG.timeline.map((item) => `
      <article class="tl-item">
        <span class="tl-date">${item.date}</span>
        <h4>${item.title}</h4>
        <p>${item.text}</p>
      </article>
    `).join("");
  }

  const trEl = document.getElementById("trackList");
  if (trEl) {
    trEl.innerHTML = CONFIG.songs.map((song, idx) => `
      <button type="button" class="track-row" data-track="${idx}">
        <span class="track-play" aria-hidden="true">&#9654;</span>
        <span class="track-meta">
          <span class="track-name">${song.title}</span>
          <span class="track-artist">${song.artist || "Soundtrack Kita"}</span>
        </span>
        <span class="track-dur">${song.duration || "Audio"}</span>
      </button>
    `).join("");

    trEl.querySelectorAll(".track-row").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.track);
        if (idx === trackIdx && !audioEl.paused) {
          fadeVolume(0, 300, () => { audioEl.pause(); updatePlayerUI(false); });
        } else {
          playTrack(idx);
        }
      });
    });
  }
}

function playTrack(idx) {
  trackIdx = (idx + CONFIG.songs.length) % CONFIG.songs.length;
  audioEl.src = CONFIG.songs[trackIdx].url;
  audioEl.volume = 0;
  musicPlayer.classList.add("is-visible");
  audioEl.play().then(() => {
    updatePlayerUI(true);
    fadeVolume(TARGET_VOL, 1200);
  }).catch(() => updatePlayerUI(false));
}

document.getElementById("playPauseBtn").addEventListener("click", () => {
  if (!audioEl.src) { playTrack(trackIdx); return; }
  if (audioEl.paused) {
    audioEl.volume = 0;
    audioEl.play().then(() => { updatePlayerUI(true); fadeVolume(TARGET_VOL, 500); }).catch(() => {});
  } else {
    fadeVolume(0, 320, () => { audioEl.pause(); updatePlayerUI(false); });
  }
});
document.getElementById("prevTrackBtn").addEventListener("click", () => playTrack(trackIdx - 1));
document.getElementById("nextTrackBtn").addEventListener("click", () => playTrack(trackIdx + 1));

// ---------- 3. Passcode ----------
const passcodeForm = document.getElementById("passcodeForm");
const passcodeInput = document.getElementById("passcodeInput");
const passcodeMsg = document.getElementById("passcodeMsg");
const passcodeHintBtn = document.getElementById("passcodeHintBtn");
const passcodeHintText = document.getElementById("passcodeHintText");

document.getElementById("passcodePrompt").textContent = CONFIG.passcodePrompt;
passcodeHintText.textContent = CONFIG.passcodeHint;
passcodeHintBtn.addEventListener("click", () => {
  passcodeHintText.hidden = !passcodeHintText.hidden;
});

passcodeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (passcodeInput.value.trim() === String(CONFIG.passcode).trim()) {
    passcodeMsg.textContent = "";
    showStage(stageEnvelope);
  } else {
    passcodeMsg.textContent = CONFIG.passcodeWrongMsg;
    passcodeInput.classList.remove("is-shake");
    void passcodeInput.offsetWidth;
    passcodeInput.classList.add("is-shake");
    passcodeInput.value = "";
  }
});

// ---------- 4. Amplop Digital ----------
const envelopeBtn = document.getElementById("envelopeBtn");
document.getElementById("envelopeIntro").textContent =
  CONFIG.envelopeIntro.replace("{nama}", CONFIG.recipientName);
document.getElementById("letterDateLabel").textContent = CONFIG.letterDate;
document.getElementById("letterSalutation").textContent = CONFIG.letterSalutation;
document.getElementById("letterSender").textContent = CONFIG.senderName;
document.getElementById("closingTitle").textContent = CONFIG.closingTitle;
document.getElementById("closingSub").textContent = CONFIG.closingSub;

envelopeBtn.addEventListener("click", () => {
  if (envelopeBtn.classList.contains("is-open")) return;
  envelopeBtn.classList.add("is-open");
  playTrack(0);
  setTimeout(() => {
    showStage(stageLetter);
    startLetterSequence();
  }, 850);
});

// ---------- 5. Surat Efek Typewriter Per Paragraf ----------
const letterParagraphsEl = document.getElementById("letterParagraphs");
const letterProgressEl = document.getElementById("letterProgress");
const letterSignWrap = document.getElementById("letterSignWrap");
const nextParaBtn = document.getElementById("nextParaBtn");
const skipBtn = document.getElementById("skipBtn");
const revealMemoriesBtn = document.getElementById("revealMemoriesBtn");
const letterViewport = document.querySelector(".letter-viewport");

let paraIdx = 0;
let typeTimer = null;
let isTyping = false;
let currentPEl = null;

function updateLetterButtons() {
  const total = CONFIG.letterParagraphs.length;
  letterProgressEl.textContent = `${pad(Math.min(paraIdx + 1, total))} / ${pad(total)}`;
  const allDone = !isTyping && paraIdx >= total - 1;
  nextParaBtn.hidden = allDone;
  skipBtn.hidden = allDone;
  revealMemoriesBtn.hidden = !allDone;
  letterSignWrap.hidden = !allDone;
}

function typeParagraph(index) {
  clearTimeout(typeTimer);
  const text = CONFIG.letterParagraphs[index];
  if (text === undefined) return;

  paraIdx = index;
  isTyping = true;
  document.querySelectorAll(".letter-p.is-typing").forEach((el) => el.classList.remove("is-typing"));

  const p = document.createElement("p");
  p.className = "letter-p is-typing";
  letterParagraphsEl.appendChild(p);
  currentPEl = p;
  updateLetterButtons();

  let i = 0;
  function tick() {
    if (i < text.length) {
      const ch = text.charAt(i);
      p.textContent += ch;
      i++;
      letterViewport.scrollTop = letterViewport.scrollHeight;
      const delay = ch === "." || ch === "," ? 110 : 28;
      typeTimer = setTimeout(tick, delay);
    } else {
      p.classList.remove("is-typing");
      isTyping = false;
      updateLetterButtons();
      letterViewport.scrollTop = letterViewport.scrollHeight;
    }
  }
  tick();
}

function finishCurrentParagraph() {
  if (!isTyping || !currentPEl) return;
  clearTimeout(typeTimer);
  currentPEl.textContent = CONFIG.letterParagraphs[paraIdx];
  currentPEl.classList.remove("is-typing");
  isTyping = false;
  updateLetterButtons();
  letterViewport.scrollTop = letterViewport.scrollHeight;
}

function startLetterSequence() {
  clearTimeout(typeTimer);
  letterParagraphsEl.innerHTML = "";
  letterSignWrap.hidden = true;
  revealMemoriesBtn.hidden = true;
  nextParaBtn.hidden = false;
  skipBtn.hidden = false;
  paraIdx = 0;
  isTyping = false;
  typeParagraph(0);
}

nextParaBtn.addEventListener("click", () => {
  if (isTyping) {
    finishCurrentParagraph();
  } else if (paraIdx < CONFIG.letterParagraphs.length - 1) {
    typeParagraph(paraIdx + 1);
  }
});

skipBtn.addEventListener("click", () => {
  clearTimeout(typeTimer);
  isTyping = false;
  letterParagraphsEl.innerHTML = CONFIG.letterParagraphs
    .map((txt) => `<p class="letter-p">${txt}</p>`)
    .join("");
  paraIdx = CONFIG.letterParagraphs.length - 1;
  updateLetterButtons();
  letterViewport.scrollTop = letterViewport.scrollHeight;
});

revealMemoriesBtn.addEventListener("click", () => {
  showStage(stageMemories);
  const dd = document.getElementById("dateDumpScene");
  if (dd) {
    dd.classList.remove("is-entered");
    void dd.offsetWidth;
    setTimeout(() => dd.classList.add("is-entered"), 180);
  }
});

document.getElementById("replayBtn").addEventListener("click", () => {
  envelopeBtn.classList.remove("is-open");
  showStage(stageEnvelope);
});

// ---------- 6. Roll Film 35mm Auto-Scroll + Swipe ----------
const filmViewport = document.getElementById("filmViewport");
const filmTrack = document.getElementById("filmTrack");
const filmToggleBtn = document.getElementById("filmToggleBtn");
document.getElementById("filmCount").textContent = `${CONFIG.photos.length} FRAMES`;

let autoScrollOn = true;
let filmPaused = false;
let isDragging = false;
let startX = 0;
let startScroll = 0;
let acc = 0;

function renderFilm() {
  filmTrack.innerHTML = CONFIG.photos.map((p, idx) => `
    <article class="film-frame" data-idx="${idx}" role="button" tabindex="0">
      <div class="film-frame-top">
        <span>#${pad(idx + 1)}</span>
        <span>35MM</span>
      </div>
      <div class="film-frame-media">
        <img src="${p.src}" alt="${p.caption}" loading="lazy" decoding="async" />
      </div>
      <div class="film-frame-cap">
        <span class="film-frame-title">${p.caption}</span>
        <span class="film-frame-date">${p.date}</span>
      </div>
    </article>
  `).join("");

  filmTrack.querySelectorAll(".film-frame").forEach((el) => {
    const idx = Number(el.dataset.idx);
    el.addEventListener("click", () => openLightbox(idx));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(idx); }
    });
  });
}

function stepFilm() {
  if (
    stageMemories.classList.contains("is-active") &&
    autoScrollOn &&
    !filmPaused &&
    !isDragging &&
    !lightbox.classList.contains("is-open")
  ) {
    acc += 0.6;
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
filmViewport.addEventListener("mouseleave", () => { filmPaused = false; isDragging = false; filmViewport.classList.remove("is-dragging"); });
filmViewport.addEventListener("touchstart", () => { filmPaused = true; }, { passive: true });
filmViewport.addEventListener("touchend", () => { setTimeout(() => { filmPaused = false; }, 1600); }, { passive: true });

filmViewport.addEventListener("mousedown", (e) => {
  isDragging = true; startX = e.pageX - filmViewport.offsetLeft; startScroll = filmViewport.scrollLeft;
  filmViewport.classList.add("is-dragging");
});
filmViewport.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  e.preventDefault();
  filmViewport.scrollLeft = startScroll - (e.pageX - filmViewport.offsetLeft - startX) * 1.4;
});
window.addEventListener("mouseup", () => { isDragging = false; filmViewport.classList.remove("is-dragging"); });

filmToggleBtn.addEventListener("click", () => {
  autoScrollOn = !autoScrollOn;
  filmToggleBtn.textContent = autoScrollOn ? "JEDA" : "PUTAR";
});

// ---------- 7. Lightbox ----------
const lightbox = document.getElementById("lightbox");
const lbImage = document.getElementById("lbImage");
const lbCaption = document.getElementById("lbCaption");
const lbMeta = document.getElementById("lbMeta");
const lbStory = document.getElementById("lbStory");
let lbIdx = 0;

function updateLightbox() {
  const item = CONFIG.photos[lbIdx];
  if (!item) return;
  lbImage.src = item.src;
  lbImage.alt = item.caption;
  lbCaption.textContent = item.caption;
  lbMeta.textContent = `#${pad(lbIdx + 1)} • ${item.date}`;
  lbStory.textContent = item.story || "";
}

function openLightbox(idx) {
  lbIdx = idx; updateLightbox();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
}

document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => { lbIdx = (lbIdx - 1 + CONFIG.photos.length) % CONFIG.photos.length; updateLightbox(); });
document.getElementById("lbNext").addEventListener("click", () => { lbIdx = (lbIdx + 1) % CONFIG.photos.length; updateLightbox(); });
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("is-open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") { lbIdx = (lbIdx - 1 + CONFIG.photos.length) % CONFIG.photos.length; updateLightbox(); }
  if (e.key === "ArrowRight") { lbIdx = (lbIdx + 1) % CONFIG.photos.length; updateLightbox(); }
});

// ---------- INIT ----------
document.addEventListener("DOMContentLoaded", () => {
  animateAmbient();
  renderTimelineAndTracks();
  renderFilm();
  stepFilm();
  if (CONFIG.enablePasscode) showStage(stagePasscode);
  else showStage(stageEnvelope);
});
