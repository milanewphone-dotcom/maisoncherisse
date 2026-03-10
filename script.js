/* ============================================================
   Maison Cherisse – Love Diary  |  script.js
   ============================================================ */

/* ── Custom Heart Cursor ── */
const cursorEl = document.getElementById('cursor-heart');
document.addEventListener('mousemove', e => {
  if (cursorEl) {
    cursorEl.style.left = e.clientX + 'px';
    cursorEl.style.top  = e.clientY + 'px';
  }
});

/* ── Floating Background Hearts ── */
function createFloatHeart(container) {
  const el = document.createElement('span');
  el.className = 'float-heart';
  el.textContent = ['❤', '♡', '💕', '💗', '💓'][Math.floor(Math.random() * 5)];
  el.style.left = Math.random() * 100 + '%';
  el.style.fontSize = (10 + Math.random() * 16) + 'px';
  el.style.animationDuration = (6 + Math.random() * 10) + 's';
  el.style.animationDelay    = (Math.random() * 8) + 's';
  el.style.opacity = (0.2 + Math.random() * 0.5).toString();
  container.appendChild(el);
}
const floatLayer = document.querySelector('.float-layer');
if (floatLayer) {
  for (let i = 0; i < 18; i++) createFloatHeart(floatLayer);
}

/* ── Intro Sparkles & Hearts ── */
(function initIntroParticles() {
  const sparkContainer = document.querySelector('.intro-sparkles');
  const heartContainer = document.querySelector('.intro-deco-hearts');
  const doodleContainer = document.querySelector('.intro-doodles');
  const sparkSyms = ['✨', '⭐', '💫', '✦', '✧'];
  const heartSyms = ['❤', '♡', '💕', '💗', '🩷'];
  const doodleSyms = ['✦', '✧', '⁕', '⋆', '★', '☆', '❋'];

  if (sparkContainer) {
    for (let i = 0; i < 22; i++) {
      const s = document.createElement('span');
      s.className = 'intro-spark';
      s.textContent = sparkSyms[Math.floor(Math.random() * sparkSyms.length)];
      s.style.left = Math.random() * 100 + '%';
      s.style.bottom = (Math.random() * 60) + '%';
      s.style.animationDuration = (4 + Math.random() * 8) + 's';
      s.style.animationDelay    = (Math.random() * 6) + 's';
      sparkContainer.appendChild(s);
    }
  }
  if (heartContainer) {
    for (let i = 0; i < 28; i++) {
      const h = document.createElement('span');
      h.textContent = heartSyms[Math.floor(Math.random() * heartSyms.length)];
      h.style.left = Math.random() * 100 + '%';
      h.style.bottom = Math.random() * 30 + '%';
      h.style.fontSize = (12 + Math.random() * 14) + 'px';
      h.style.animationDuration = (5 + Math.random() * 9) + 's';
      h.style.animationDelay    = (Math.random() * 7) + 's';
      heartContainer.appendChild(h);
    }
  }
  if (doodleContainer) {
    const positions = [
      [5, 10], [15, 80], [80, 15], [90, 70], [50, 5],
      [30, 90], [70, 40], [10, 50], [85, 85], [45, 60]
    ];
    positions.forEach(([l, t], i) => {
      const d = document.createElement('span');
      d.className = 'intro-doodle';
      d.textContent = doodleSyms[i % doodleSyms.length];
      d.style.left = l + '%';
      d.style.top  = t + '%';
      d.style.animationDelay = (i * 0.4) + 's';
      doodleContainer.appendChild(d);
    });
  }
})();

/* ── Intro Button Click ── */
const introBtn  = document.getElementById('intro-btn');
const introEl   = document.getElementById('intro');
const mainContent = document.getElementById('main-content');
const musicPlayerUI = document.getElementById('music-player-ui');
const bunnyEl   = document.querySelector('.bunny-hop');
const introBear = document.querySelector('.intro-bear');

if (introBtn) {
  introBtn.addEventListener('click', () => {
    /* 1. Show teddy bear wave */
    if (introBear) introBear.classList.add('show');

    /* 2. After 1.2s fade out intro */
    setTimeout(() => {
      if (introEl) introEl.classList.add('fade-out');

      setTimeout(() => {
        if (mainContent) mainContent.classList.add('visible');
        if (musicPlayerUI) musicPlayerUI.classList.add('visible');
        if (bunnyEl) bunnyEl.classList.add('active');
        startTimer();
        initTimerHearts();
        initPopupCharacters();
      }, 800);
    }, 1200);
  });
}

/* ── Love Timer ── */
// Set your relationship start date here (YYYY, MM-1, DD)
const START_DATE = new Date(2024, 0, 14); // Jan 14 2024 – adjust as needed

function startTimer() {
  function update() {
    const now  = new Date();
    const diff = now - START_DATE;
    if (diff < 0) return;

    const totalSec  = Math.floor(diff / 1000);
    const totalMin  = Math.floor(totalSec / 60);
    const totalHr   = Math.floor(totalMin / 60);
    const totalDays = Math.floor(totalHr  / 24);

    const years   = Math.floor(totalDays / 365);
    const months  = Math.floor((totalDays % 365) / 30);
    const days    = totalDays % 30;
    const hours   = totalHr  % 24;
    const minutes = totalMin % 60;
    const seconds = totalSec % 60;

    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val).padStart(2, '0');
    };
    set('t-years',   years);
    set('t-months',  months);
    set('t-days',    days);
    set('t-hours',   hours);
    set('t-minutes', minutes);
    set('t-seconds', seconds);
  }
  update();
  setInterval(update, 1000);
}

function initTimerHearts() {
  const container = document.querySelector('.timer-hearts');
  if (!container) return;
  setInterval(() => {
    const h = document.createElement('span');
    h.className = 'timer-heart-float';
    h.textContent = ['❤', '♡', '💕'][Math.floor(Math.random() * 3)];
    h.style.left = (10 + Math.random() * 80) + '%';
    h.style.bottom = (20 + Math.random() * 60) + '%';
    h.style.animationDuration = (2 + Math.random() * 3) + 's';
    h.style.animationDelay = '0s';
    container.appendChild(h);
    setTimeout(() => h.remove(), 5000);
  }, 600);
}

/* ── Pop-Up Characters ── */
const CHARS = ['🧸', '🐰', '🩷', '❤️', '🐻', '🌸', '💝', '🌷'];
function initPopupCharacters() {
  setInterval(() => {
    const el = document.createElement('div');
    el.className = 'popup-char';
    el.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
    el.style.left   = (5 + Math.random() * 85) + '%';
    el.style.bottom = (10 + Math.random() * 60) + '%';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 5200);
  }, 7000);
}

/* ── Scrapbook Page Flip ── */
(function initScrapbook() {
  const pages   = Array.from(document.querySelectorAll('.book-page'));
  const btnPrev = document.getElementById('book-prev');
  const btnNext = document.getElementById('book-next');
  const counter = document.getElementById('page-counter');
  let current   = 0;

  function updateCounter() {
    if (counter) counter.textContent = 'page ' + (current + 1) + ' of ' + pages.length;
  }
  function goTo(idx) {
    if (idx < 0 || idx >= pages.length) return;
    const outPage = pages[current];
    const inPage  = pages[idx];

    outPage.classList.add('flip-out');
    outPage.classList.remove('active');
    setTimeout(() => {
      outPage.classList.remove('flip-out');
      inPage.classList.add('active', 'flip-in');
      setTimeout(() => inPage.classList.remove('flip-in'), 400);
    }, 400);

    current = idx;
    if (btnPrev) btnPrev.disabled = current === 0;
    if (btnNext) btnNext.disabled = current === pages.length - 1;
    updateCounter();
  }

  if (btnPrev) btnPrev.addEventListener('click', () => goTo(current - 1));
  if (btnNext) btnNext.addEventListener('click', () => goTo(current + 1));

  if (pages.length) {
    pages[0].classList.add('active');
    if (btnPrev) btnPrev.disabled = true;
    updateCounter();
  }
})();

/* ── Mini Games ── */
/* Tab switching */
const gameTabs = document.querySelectorAll('.game-tab');
const gameAreas = document.querySelectorAll('.game-area');
gameTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    gameTabs.forEach(t => t.classList.remove('active'));
    gameAreas.forEach(a => a.classList.remove('active'));
    tab.classList.add('active');
    const target = document.getElementById(tab.dataset.game);
    if (target) target.classList.add('active');
  });
});

/* ---------- GAME 1: Catch the Hearts ---------- */
(function initCatchGame() {
  const canvas  = document.getElementById('catch-game-canvas');
  const scoreEl = document.getElementById('catch-score');
  const winMsg  = document.getElementById('catch-win');
  const startBtn = document.getElementById('catch-start');
  if (!canvas) return;

  let score = 0, running = false, raf = null;
  const hearts = [];
  let basketX = canvas.offsetWidth / 2;

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    basketX = e.clientX - rect.left;
  });
  canvas.addEventListener('touchmove', e => {
    const rect = canvas.getBoundingClientRect();
    basketX = e.touches[0].clientX - rect.left;
  }, { passive: true });

  function spawnHeart() {
    hearts.push({
      x: 20 + Math.random() * (canvas.offsetWidth - 40),
      y: -20,
      speed: 1.5 + Math.random() * 2.5,
      sym: ['❤', '♡', '💕', '💗'][Math.floor(Math.random() * 4)],
      size: 16 + Math.random() * 10
    });
  }

  let frameCount = 0;
  function loop() {
    if (!running) return;
    frameCount++;
    /* Clear */
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    /* Basket */
    ctx.font = '2rem serif';
    ctx.textAlign = 'center';
    ctx.fillText('🧺', basketX, canvas.height - 20);

    /* Hearts */
    hearts.forEach((h, i) => {
      h.y += h.speed;
      ctx.font = h.size + 'px serif';
      ctx.fillStyle = '#FF8FAB';
      ctx.fillText(h.sym, h.x, h.y);

      /* Catch check */
      if (h.y > canvas.height - 50 && Math.abs(h.x - basketX) < 45) {
        hearts.splice(i, 1);
        score++;
        if (scoreEl) scoreEl.textContent = 'Score: ' + score;
        if (score >= 10) {
          running = false;
          if (winMsg) winMsg.classList.add('show');
          cancelAnimationFrame(raf);
          return;
        }
      }
      /* Off-screen */
      if (h.y > canvas.height + 10) hearts.splice(i, 1);
    });

    /* Spawn */
    if (frameCount % 45 === 0) spawnHeart();
    raf = requestAnimationFrame(loop);
  }

  if (startBtn) {
    startBtn.addEventListener('click', () => {
      score = 0; running = true; hearts.length = 0;
      frameCount = 0;
      if (scoreEl) scoreEl.textContent = 'Score: 0';
      if (winMsg) winMsg.classList.remove('show');
      /* Size canvas */
      canvas.width  = canvas.offsetWidth;
      canvas.height = 320;
      startBtn.style.display = 'none';
      loop();
    });
  }
})();

/* ---------- GAME 2: Love Quiz ---------- */
(function initQuiz() {
  const questions = [
    {
      q: "who is more clingy? 🥺",
      opts: ["you are", "i am", "both equally", "neither of us"],
      results: [
        "aww, clingy in the cutest way possible 💕",
        "i admit it — you just feel like home 🏡",
        "matching energy. that's the most adorable thing 🩷",
        "two independent people who still choose each other ❤"
      ]
    },
    {
      q: "who misses the other more? 💭",
      opts: ["you do", "i do", "we miss equally", "we don't admit it"],
      results: [
        "you miss me? that made my heart skip 💗",
        "i think about you more than i let on 🌸",
        "we both just keep it in our hearts quietly 💕",
        "it's okay. actions speak louder anyway ❤"
      ]
    },
    {
      q: "who would say 'i love you' first? 🗣️",
      opts: ["you would", "i would", "we'd say it at the same time", "it would be implied, not said"],
      results: [
        "brave and soft — that's you 💝",
        "i think i already feel it in every message 🩷",
        "accidental sync? the most romantic thing 💞",
        "some things don't need words after all 🌷"
      ]
    },
    {
      q: "whose playlist would we listen to? 🎵",
      opts: ["yours", "mine", "shuffle both", "we fight over it gently"],
      results: [
        "sold. your taste is already part of my personality 🎶",
        "okay fine, my songs tell our story better 🎵",
        "the perfect mix of us both 💿",
        "the gentle argument over songs is low-key adorable ❤"
      ]
    }
  ];

  let qIdx = 0;
  const qEl      = document.getElementById('quiz-question');
  const optsEl   = document.getElementById('quiz-opts');
  const resultEl = document.getElementById('quiz-result');
  const nextBtn  = document.getElementById('quiz-next');
  if (!qEl) return;

  function loadQuestion() {
    const q = questions[qIdx % questions.length];
    if (qEl) qEl.textContent = q.q;
    if (optsEl) {
      optsEl.innerHTML = '';
      q.opts.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-opt';
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          if (resultEl) {
            resultEl.textContent = q.results[i];
            resultEl.classList.add('show');
          }
          if (nextBtn) nextBtn.classList.add('show');
          Array.from(optsEl.children).forEach(b => b.disabled = true);
        });
        optsEl.appendChild(btn);
      });
    }
    if (resultEl) resultEl.classList.remove('show');
    if (nextBtn)  nextBtn.classList.remove('show');
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      qIdx++;
      loadQuestion();
    });
  }
  loadQuestion();
})();

/* ---------- GAME 3: Memory Card ---------- */
(function initMemory() {
  const grid    = document.getElementById('memory-grid');
  const winMsg  = document.getElementById('memory-win');
  const restBtn = document.getElementById('memory-restart');
  const cheer   = document.getElementById('memory-cheer');
  if (!grid) return;

  const symbols = ['❤', '🌸', '⭐', '🎀', '🩷', '💫', '🌷', '🐰'];
  let cards = [], flipped = [], matched = 0, locked = false;

  function build() {
    matched = 0; flipped = []; locked = false;
    if (winMsg) winMsg.classList.remove('show');
    if (cheer)  cheer.classList.remove('show');
    grid.innerHTML = '';

    const deck = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    cards = deck.map((sym, i) => {
      const card = document.createElement('div');
      card.className = 'mem-card';
      card.innerHTML = '<div class="mem-front"></div><div class="mem-back">' + sym + '</div>';
      card.dataset.sym = sym;
      card.addEventListener('click', () => flipCard(card));
      grid.appendChild(card);
      return card;
    });
  }

  function flipCard(card) {
    if (locked || card.classList.contains('flipped') || flipped.length >= 2) return;
    card.classList.add('flipped');
    flipped.push(card);
    if (flipped.length === 2) check();
  }

  function check() {
    locked = true;
    const [a, b] = flipped;
    if (a.dataset.sym === b.dataset.sym) {
      matched++;
      flipped = [];
      locked  = false;
      if (matched === symbols.length) {
        setTimeout(() => {
          if (winMsg) winMsg.classList.add('show');
          if (cheer)  cheer.classList.add('show');
        }, 400);
      }
    } else {
      setTimeout(() => {
        a.classList.remove('flipped');
        b.classList.remove('flipped');
        flipped = [];
        locked  = false;
      }, 900);
    }
  }

  if (restBtn) restBtn.addEventListener('click', build);
  build();
})();

/* ── Wish Jar ── */
(function initJar() {
  const jarWrap = document.getElementById('jar-wrap');
  if (!jarWrap) return;

  const wishes = [
    "i hope we travel somewhere beautiful together.",
    "i hope we laugh about silly things forever.",
    "i hope years from now we still talk the same way.",
    "i hope our story keeps growing.",
    "i hope we make more memories we never want to forget.",
    "i hope one day we share a sunrise together.",
    "i hope you always feel how much you matter.",
    "i hope we find new places to love together."
  ];
  let wishIdx = 0;

  jarWrap.addEventListener('click', () => {
    const rect = jarWrap.getBoundingClientRect();
    const note = document.createElement('div');
    note.className = 'wish-note-fly';
    note.textContent = wishes[wishIdx % wishes.length];
    note.style.left  = (rect.left + rect.width / 2 - 100) + 'px';
    note.style.top   = (rect.top + rect.height / 2) + 'px';
    note.style.transform = 'rotate(' + (Math.random() * 20 - 10) + 'deg)';
    document.body.appendChild(note);
    wishIdx++;
    setTimeout(() => note.remove(), 3600);
  });
})();

/* ── Secret Heart ── */
(function initSecret() {
  const lockWrap = document.getElementById('heart-lock-wrap');
  const lockEl   = document.getElementById('heart-lock');
  const revealEl = document.getElementById('secret-reveal');
  if (!lockWrap) return;

  lockWrap.addEventListener('click', () => {
    if (lockEl)   lockEl.classList.add('unlocked');
    if (revealEl) revealEl.classList.add('show');
    spawnConfetti();
  });

  function spawnConfetti() {
    for (let i = 0; i < 36; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-heart';
      el.textContent = ['❤', '♡', '💕', '💗', '🩷'][Math.floor(Math.random() * 5)];
      el.style.left  = (10 + Math.random() * 80) + 'vw';
      el.style.top   = (10 + Math.random() * 40) + 'vh';
      el.style.animationDuration  = (0.8 + Math.random() * 1.4) + 's';
      el.style.animationDelay = (Math.random() * 0.6) + 's';
      el.style.fontSize = (14 + Math.random() * 18) + 'px';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 2500);
    }
  }
})();

/* ── Closing / Final Hearts ── */
(function initClosingHearts() {
  ['closing-hearts', 'final-hearts'].forEach(id => {
    const container = document.getElementById(id);
    if (!container) return;
    for (let i = 0; i < 20; i++) {
      const h = document.createElement('span');
      h.className = 'float-heart';
      h.textContent = ['❤', '♡', '💕', '💗'][Math.floor(Math.random() * 4)];
      h.style.left = Math.random() * 100 + '%';
      h.style.fontSize = (12 + Math.random() * 18) + 'px';
      h.style.animationDuration = (8 + Math.random() * 14) + 's';
      h.style.animationDelay    = (Math.random() * 10) + 's';
      h.style.opacity = (0.15 + Math.random() * 0.45).toString();
      container.appendChild(h);
    }
  });
})();

/* ── Music Toggle ── */
(function initMusicToggle() {
  const togBtn    = document.getElementById('music-toggle-btn');
  const iframe    = document.getElementById('spotify-hidden');
  let playing     = true;

  if (togBtn) {
    togBtn.addEventListener('click', () => {
      playing = !playing;
      togBtn.textContent = playing ? '⏸' : '▶';
      if (iframe) {
        /* Spotify embed doesn't allow JS control directly;
           toggle display as a visual cue */
        iframe.style.opacity = playing ? '1' : '0.3';
      }
    });
  }
})();
