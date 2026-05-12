const siteContent = {
  name: "Akki",
  startDate: "2022-05-01T00:00:00",
  heroSubtitle:
    "Akki, yeh website ek chhota sa love universe hai. Har section me woh baatein hain jo main tumhe roz kehna chahta hoon: tum meri sukoon bhi ho, meri spark bhi, aur meri favorite feeling bhi.",
  letter: [
    "Akki, tumhare saath waqt sirf guzarta nahi, narm ho jaata hai. Tumse baat karke din halka lagta hai aur tumhari yaad se raat thodi aur khoobsurat.",
    "Mujhe tumhari hasi, tumhari aankhon ka noor, tumhara attitude, aur woh tiny gestures sab yaad rehte hain jo shayad tum casually kar deti ho. Mere liye wahi sab pyaar ka real shape hai.",
    "Main grand promises se zyada yeh chahta hoon ki har normal din me bhi tumhe feel ho ki koi tumhe poori shiddat se choose karta hai. Tum meri aadat nahi, meri dil ki sabse pyari jagah ho."
  ],
  signoff: "Tumhara, har version me",
  counterNote:
    "Aur har guzarte second ke saath tum aur bhi zyada home jaisi lagne lagi.",
  reasons: [
    "Because your voice can calm storms I never say out loud.",
    "Because your smile feels like the softest kind of sunrise.",
    "Because you make silence feel intimate instead of empty.",
    "Because the way you care turns ordinary things into love letters.",
    "Because your confidence is beautiful and your softness is unforgettable.",
    "Because even our random chats become memories I want to keep forever.",
    "Because you feel like both peace and spark in the same heartbeat.",
    "Because you make me want to become gentler, better, and braver.",
    "Because your presence changes the whole temperature of a day.",
    "Because your little moods, laughs, and eye-rolls are my favorite universe.",
    "Because forever sounds less like a word and more like your name.",
    "Because loving you feels like the most natural truth I know."
  ],
  gallery: [
    {
      title: "Meri jaan",
      text: "sweetheart ka matlab tum ho, Akki.",
      emoji: "\uD83C\uDF19",
      colors: ["#6f4c5b", "#d98b86"],
      image: "ss 4.jpg"
    },
    {
      title: "Soft Date Energy",
      text: "meri subh ki chai ho tum .",
      emoji: "\u2615",
      colors: ["#d18762", "#f1c38f"],
      image: "ss1.jpg"
    },
    {
      title: "Golden Hour Walks",
      text: "Tum saath ho toh footpath bhi filmy tracking shot lagta hai.",
      emoji: "\u2728",
      colors: ["#a56c7c", "#f0b38f"],
      image: "ss2.jpg"
    },
    {
      title: "The Comfort Zone",
      text: "Bas tum, main, aur duniya thodi der ke liye mute par.",
      emoji: "\uD83E\uDEF6",
      colors: ["#cc6e74", "#f0c6c1"],
      image: "ss3.jpg"
    },
    {
      title: "Stolen Glances",
      text: "Woh chhoti si nazrein jo pura din replay hoti rehti hain.",
      emoji: "\uD83D\uDC40",
      colors: ["#b95562", "#ef9c8f"],
      image: "ss5.jpg"
    },
    {
      title: "Drive Playlist",
      text: "Window down, volume up, aur dil already tumhare paas.",
      emoji: "\uD83D\uDE97",
      colors: ["#7b6a87", "#d3a6a1"],
      image: "ss6.jpg"
    },
    {
      title: "Secret Laughs",
      text: "Those inside jokes jo sirf hum dono ki language lagte hain.",
      emoji: "\uD83D\uDE02",
      colors: ["#c86f68", "#f3c19e"],
      image: "ss7.jpg"
    },
    {
      title: "Future Dreams",
      text: "Har tomorrow ka best version woh hota hai jisme tum ho.",
      emoji: "\uD83D\uDCAD",
      colors: ["#8c5a74", "#d98da0"],
      image: "ss8.jpg"
    }
  ],
  promiseSeeds: [
    "Slow mornings",
    "Long drives",
    "Soft reassurance",
    "Inside jokes",
    "Unfiltered honesty"
  ],
  promiseUnlockedMessage: "Har promise ka center tum ho, Akki.",
  quizQuestions: [
    {
      question: "Mere dil ka permanent address kya hai?",
      options: [
        "Tumhari hasi ke paas",
        "Tumhari baahon me",
        "Tumhare naam ke around",
        "All of the above"
      ],
      answer: 3
    },
    {
      question: "Main tumhe kitna choose karta hoon?",
      options: [
        "Har achhe din me",
        "Har mushkil din me",
        "Har random second me",
        "Har version me"
      ],
      answer: 3
    },
    {
      question: "Sabse romantic place kaunsa hai?",
      options: [
        "Tumhare paas",
        "Tumhare saath",
        "Tumhari nazron ke aas paas",
        "Again, all of the above"
      ],
      answer: 3
    }
  ],
  surpriseTitle: "Akki, tum meri safest chaos ho.",
  surpriseMessage:
    "Is poori website ka matlab simple hai: main tumhe bas pasand nahi karta, main tumhe poori shiddat se choose karta hoon. Aaj, kal, aur har woh din jisme mera dil tumhara naam lega."
};

const heroName = document.querySelector("#hero-name");
const metaName = document.querySelector("#meta-name");
const metaDate = document.querySelector("#meta-date");
const heroSubtitle = document.querySelector("#hero-subtitle");
const letterLines = document.querySelector("#letter-lines");
const letterSignoff = document.querySelector("#letter-signoff");
const galleryGrid = document.querySelector("#gallery-grid");
const galleryModal = document.querySelector("#gallery-modal");
const galleryModalBody = document.querySelector("#gallery-modal-body");
const surpriseModal = document.querySelector("#surprise-modal");
const surpriseTitle = document.querySelector("#surprise-title");
const surpriseMessage = document.querySelector("#surprise-message");
const reasonCard = document.querySelector("#reason-card");
const reasonDots = document.querySelector("#reason-dots");
const candleRow = document.querySelector("#candle-row");
const wishBanner = document.querySelector("#wish-banner");
const counterGrid = document.querySelector("#counter-grid");
const counterNote = document.querySelector("#counter-note");
const floatingHearts = document.querySelector("#floating-hearts");
const catchBoard = document.querySelector("#catch-board");
const gameScore = document.querySelector("#game-score");
const gameTime = document.querySelector("#game-time");
const gameResult = document.querySelector("#game-result");
const gameStart = document.querySelector("#game-start");
const quizShell = document.querySelector("#quiz-shell");
const musicToggle = document.querySelector("#music-toggle");
const musicToggleLabel = document.querySelector(".music-toggle-label");
const musicGate = document.querySelector("#music-gate");
const musicGateButton = document.querySelector("#music-gate-button");

let currentReasonIndex = 0;
let reasonAutoplay = null;
let catchTimer = null;
let catchSpawner = null;
let catchState = {
  running: false,
  score: 0,
  timeLeft: 30
};
let currentQuizIndex = 0;
const melodySequence = [
  { notes: [261.63, 392], duration: 1.15 },
  { notes: [329.63], duration: 0.75 },
  { notes: [392], duration: 0.9 },
  { notes: [329.63], duration: 0.75 },
  { notes: [196, 293.66], duration: 1.15 },
  { notes: [246.94], duration: 0.75 },
  { notes: [293.66], duration: 0.9 },
  { notes: [246.94], duration: 0.75 },
  { notes: [220, 329.63], duration: 1.15 },
  { notes: [261.63], duration: 0.75 },
  { notes: [329.63], duration: 0.9 },
  { notes: [261.63], duration: 0.75 },
  { notes: [174.61, 261.63], duration: 1.15 },
  { notes: [220], duration: 0.75 },
  { notes: [261.63], duration: 0.9 },
  { notes: [329.63, 392], duration: 1.3 }
];
const musicState = {
  context: null,
  filter: null,
  masterGain: null,
  isPlaying: false,
  stepIndex: 0,
  beatLength: 0.42,
  timer: null
};

function setTextContent() {
  document.title = `For ${siteContent.name}`;
  heroName.textContent = siteContent.name;
  metaName.textContent = siteContent.name;
  heroSubtitle.textContent = siteContent.heroSubtitle;
  letterSignoff.textContent = `${siteContent.signoff} \u2764\uFE0F`;
  counterNote.textContent = siteContent.counterNote;
  surpriseTitle.textContent = siteContent.surpriseTitle;
  surpriseMessage.textContent = siteContent.surpriseMessage;
  wishBanner.textContent = siteContent.promiseUnlockedMessage;

  const displayDate = new Date(siteContent.startDate).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
  metaDate.textContent = displayDate;

  letterLines.innerHTML = "";
  siteContent.letter.forEach((line) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = line;
    letterLines.appendChild(paragraph);
  });
}

function ensureMusicEngine() {
  if (musicState.context) {
    return true;
  }

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    return false;
  }

  const context = new AudioContextClass();
  const filter = context.createBiquadFilter();
  const masterGain = context.createGain();

  filter.type = "lowpass";
  filter.frequency.value = 1800;
  filter.Q.value = 0.35;
  masterGain.gain.value = 0.0001;

  filter.connect(masterGain);
  masterGain.connect(context.destination);

  musicState.context = context;
  musicState.filter = filter;
  musicState.masterGain = masterGain;
  return true;
}

function updateMusicUI() {
  if (!musicToggle || !musicToggleLabel) {
    return;
  }

  musicToggle.classList.remove("hidden");
  musicToggle.classList.toggle("is-playing", musicState.isPlaying);
  musicToggle.setAttribute("aria-pressed", String(musicState.isPlaying));
  musicToggleLabel.textContent = musicState.isPlaying ? "Pause Song" : "Play Song";
}

function showMusicGate() {
  if (musicGate) {
    musicGate.classList.remove("hidden");
  }
}

function hideMusicGate() {
  if (musicGate) {
    musicGate.classList.add("hidden");
  }
}

function playTone(frequency, startTime, duration, volume = 1) {
  if (!musicState.context || !musicState.filter) {
    return;
  }

  const primary = musicState.context.createOscillator();
  const shimmer = musicState.context.createOscillator();
  const toneGain = musicState.context.createGain();

  primary.type = "triangle";
  shimmer.type = "sine";
  primary.frequency.setValueAtTime(frequency, startTime);
  shimmer.frequency.setValueAtTime(frequency * 2, startTime);
  shimmer.detune.setValueAtTime(8, startTime);

  toneGain.gain.setValueAtTime(0.0001, startTime);
  toneGain.gain.linearRampToValueAtTime(0.05 * volume, startTime + 0.04);
  toneGain.gain.exponentialRampToValueAtTime(0.018 * volume, startTime + duration * 0.5);
  toneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.24);

  primary.connect(toneGain);
  shimmer.connect(toneGain);
  toneGain.connect(musicState.filter);

  primary.start(startTime);
  shimmer.start(startTime);
  primary.stop(startTime + duration + 0.28);
  shimmer.stop(startTime + duration + 0.28);
}

function queueMelodyStep() {
  if (!musicState.isPlaying || !musicState.context) {
    return;
  }

  const step = melodySequence[musicState.stepIndex];
  const duration = step.duration * musicState.beatLength;
  const startTime = musicState.context.currentTime + 0.03;

  step.notes.forEach((frequency, noteIndex) => {
    playTone(frequency, startTime + noteIndex * 0.02, duration * 0.9, noteIndex === 0 ? 1 : 0.62);
  });

  musicState.stepIndex = (musicState.stepIndex + 1) % melodySequence.length;
  musicState.timer = window.setTimeout(queueMelodyStep, duration * 1000);
}

async function startMusic() {
  if (!ensureMusicEngine()) {
    return false;
  }

  try {
    await musicState.context.resume();
  } catch (error) {
    return false;
  }

  if (musicState.context.state !== "running") {
    return false;
  }

  if (musicState.isPlaying) {
    hideMusicGate();
    updateMusicUI();
    return true;
  }

  musicState.isPlaying = true;
  musicState.stepIndex = 0;
  window.clearTimeout(musicState.timer);
  musicState.masterGain.gain.cancelScheduledValues(musicState.context.currentTime);
  musicState.masterGain.gain.setTargetAtTime(0.18, musicState.context.currentTime, 0.35);
  hideMusicGate();
  updateMusicUI();
  queueMelodyStep();
  return true;
}

function stopMusic() {
  if (!musicState.context || !musicState.masterGain) {
    musicState.isPlaying = false;
    updateMusicUI();
    return;
  }

  musicState.isPlaying = false;
  window.clearTimeout(musicState.timer);
  musicState.masterGain.gain.cancelScheduledValues(musicState.context.currentTime);
  musicState.masterGain.gain.setTargetAtTime(0.0001, musicState.context.currentTime, 0.18);
  hideMusicGate();
  updateMusicUI();
}

function setupMusic() {
  if (!musicToggle || !musicGateButton) {
    return;
  }

  updateMusicUI();

  musicToggle.addEventListener("click", async () => {
    if (musicState.isPlaying) {
      stopMusic();
      return;
    }

    const started = await startMusic();
    if (!started) {
      showMusicGate();
    }
  });

  musicGateButton.addEventListener("click", async () => {
    const started = await startMusic();
    if (!started) {
      showMusicGate();
    }
  });

  window.setTimeout(async () => {
    const started = await startMusic();
    if (!started) {
      showMusicGate();
      updateMusicUI();
    }
  }, 600);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden || !musicState.context || !musicState.isPlaying) {
      return;
    }

    if (musicState.context.state === "suspended") {
      musicState.context.resume().catch(() => {
        showMusicGate();
      });
    }
  });
}

function renderGallery() {
  galleryGrid.innerHTML = "";

  siteContent.gallery.forEach((item, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "gallery-card";
    card.setAttribute("aria-label", `${item.title} gallery card`);

    const media = document.createElement("div");
    media.className = "gallery-media";

    if (item.image) {
      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.title;
      image.loading = "lazy";
      media.appendChild(image);
    } else {
      media.appendChild(createGalleryArt(item));
    }

    const emoji = document.createElement("span");
    emoji.className = "gallery-emoji";
    emoji.textContent = item.emoji;

    const content = document.createElement("div");
    content.className = "gallery-content";
    content.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    `;

    card.append(media, emoji, content);
    card.addEventListener("click", () => openGalleryModal(index));
    galleryGrid.appendChild(card);
  });
}

function createGalleryArt(item) {
  const art = document.createElement("div");
  art.className = "gallery-art";
  art.style.setProperty("--card-start", item.colors[0]);
  art.style.setProperty("--card-end", item.colors[1]);
  return art;
}

function openGalleryModal(index) {
  const item = siteContent.gallery[index];
  galleryModalBody.innerHTML = "";

  const visual = document.createElement("div");
  visual.className = "gallery-modal-visual";

  if (item.image) {
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.title;
    visual.appendChild(image);
  } else {
    visual.appendChild(createGalleryArt(item));
  }

  const copy = document.createElement("div");
  copy.className = "gallery-modal-copy";
  copy.innerHTML = `
    <h3>${item.title} ${item.emoji}</h3>
    <p>${item.text}</p>
  `;

  galleryModalBody.append(visual, copy);
  openModal(galleryModal);
}

function renderReasons() {
  const reason = siteContent.reasons[currentReasonIndex];
  reasonCard.innerHTML = `
    <div>
      <blockquote>"${reason}"</blockquote>
      <div class="reason-index">Truth ${currentReasonIndex + 1} of ${siteContent.reasons.length}</div>
    </div>
  `;

  reasonDots.querySelectorAll(".reason-dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === currentReasonIndex);
  });
}

function setupReasonControls() {
  reasonDots.innerHTML = "";

  siteContent.reasons.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "reason-dot";
    dot.setAttribute("aria-label", `Go to reason ${index + 1}`);
    dot.addEventListener("click", () => {
      currentReasonIndex = index;
      renderReasons();
      restartReasonAutoplay();
    });
    reasonDots.appendChild(dot);
  });

  document.querySelector("#reason-prev").addEventListener("click", () => {
    currentReasonIndex =
      (currentReasonIndex - 1 + siteContent.reasons.length) % siteContent.reasons.length;
    renderReasons();
    restartReasonAutoplay();
  });

  document.querySelector("#reason-next").addEventListener("click", () => {
    currentReasonIndex = (currentReasonIndex + 1) % siteContent.reasons.length;
    renderReasons();
    restartReasonAutoplay();
  });

  renderReasons();
  restartReasonAutoplay();
}

function restartReasonAutoplay() {
  window.clearInterval(reasonAutoplay);
  reasonAutoplay = window.setInterval(() => {
    currentReasonIndex = (currentReasonIndex + 1) % siteContent.reasons.length;
    renderReasons();
  }, 3500);
}

function setupCake() {
  candleRow.innerHTML = "";

  siteContent.promiseSeeds.forEach((promise, index) => {
    const candle = document.createElement("button");
    candle.type = "button";
    candle.className = "candle";
    candle.setAttribute("aria-label", `Unlock promise ${index + 1}: ${promise}`);
    candle.innerHTML = `<span class="flame">${promise}</span>`;
    candle.addEventListener("click", () => {
      if (candle.classList.contains("blown")) {
        return;
      }
      candle.classList.add("blown");
      launchConfetti({
        particleCount: 22,
        spread: 60,
        origin: { y: 0.58 },
        colors: ["#d96c75", "#f2c38b", "#fff8ef"]
      });

      const allBlown = [...candleRow.children].every((item) =>
        item.classList.contains("blown")
      );

      if (allBlown) {
        wishBanner.classList.remove("hidden");
        launchCelebrationBurst();
      }
    });
    candleRow.appendChild(candle);
  });
}

function setupCounter() {
  const parts = ["Years", "Months", "Days", "Hours", "Minutes", "Seconds"];
  counterGrid.innerHTML = "";

  parts.forEach((label) => {
    const box = document.createElement("div");
    box.className = "counter-box";
    box.innerHTML = `
      <span class="counter-value" data-counter-value="${label.toLowerCase()}">00</span>
      <div class="counter-label">${label}</div>
    `;
    counterGrid.appendChild(box);
  });

  updateCounter();
  window.setInterval(updateCounter, 1000);
}

function updateCounter() {
  const start = new Date(siteContent.startDate);
  const now = new Date();
  const diff = getPreciseDiff(start, now);

  Object.entries(diff).forEach(([key, value]) => {
    const node = document.querySelector(`[data-counter-value="${key}"]`);
    if (node) {
      node.textContent = String(value).padStart(2, "0");
    }
  });
}

function getPreciseDiff(startDate, endDate) {
  const safeEnd = endDate > startDate ? new Date(endDate) : new Date(startDate);
  const working = new Date(startDate);

  let years = safeEnd.getFullYear() - working.getFullYear();
  working.setFullYear(working.getFullYear() + years);
  if (working > safeEnd) {
    years -= 1;
    working.setFullYear(working.getFullYear() - 1);
  }

  let months = safeEnd.getMonth() - working.getMonth();
  if (months < 0) {
    months += 12;
  }
  working.setMonth(working.getMonth() + months);
  if (working > safeEnd) {
    months -= 1;
    working.setMonth(working.getMonth() - 1);
  }

  let remainder = safeEnd.getTime() - working.getTime();
  const dayMs = 24 * 60 * 60 * 1000;
  const hourMs = 60 * 60 * 1000;
  const minuteMs = 60 * 1000;
  const secondMs = 1000;

  const days = Math.floor(remainder / dayMs);
  remainder -= days * dayMs;
  const hours = Math.floor(remainder / hourMs);
  remainder -= hours * hourMs;
  const minutes = Math.floor(remainder / minuteMs);
  remainder -= minutes * minuteMs;
  const seconds = Math.floor(remainder / secondMs);

  return { years, months, days, hours, minutes, seconds };
}

function setupTabs() {
  const buttons = document.querySelectorAll(".tab-button");
  const panels = {
    catch: document.querySelector("#catch-panel"),
    quiz: document.querySelector("#quiz-panel")
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      Object.values(panels).forEach((panel) => panel.classList.remove("active"));

      button.classList.add("active");
      panels[button.dataset.tab].classList.add("active");
    });
  });
}

function setupCatchGame() {
  gameStart.addEventListener("click", startCatchGame);
}

function startCatchGame() {
  clearCatchGame();
  catchState = {
    running: true,
    score: 0,
    timeLeft: 30
  };

  gameScore.textContent = "0";
  gameTime.textContent = "30";
  gameResult.textContent = "";
  gameStart.disabled = true;
  gameStart.textContent = "Game On";

  catchSpawner = window.setInterval(spawnBoardHeart, 650);
  catchTimer = window.setInterval(() => {
    catchState.timeLeft -= 1;
    gameTime.textContent = String(catchState.timeLeft);

    if (catchState.timeLeft <= 0) {
      finishCatchGame();
    }
  }, 1000);
}

function spawnBoardHeart() {
  if (!catchState.running) {
    return;
  }

  const heart = document.createElement("button");
  heart.type = "button";
  heart.className = "board-heart";
  heart.textContent = "\uD83D\uDC96";

  const maxX = Math.max(catchBoard.clientWidth - 60, 20);
  const maxY = Math.max(catchBoard.clientHeight - 60, 20);
  heart.style.left = `${Math.random() * maxX}px`;
  heart.style.top = `${Math.random() * maxY}px`;

  heart.addEventListener("click", () => {
    catchState.score += 1;
    gameScore.textContent = String(catchState.score);
    launchConfetti({
      particleCount: 12,
      spread: 55,
      origin: { y: 0.65 },
      colors: ["#ff4fa2", "#ffffff"]
    });
    heart.remove();
  });

  catchBoard.appendChild(heart);
  window.setTimeout(() => heart.remove(), 1400);
}

function finishCatchGame() {
  catchState.running = false;
  window.clearInterval(catchTimer);
  window.clearInterval(catchSpawner);
  gameStart.disabled = false;
  gameStart.textContent = "Play Again";
  gameResult.textContent = `You caught ${catchState.score} hearts. Fair, because mine was already with you.`;
  launchCelebrationBurst();
}

function clearCatchGame() {
  window.clearInterval(catchTimer);
  window.clearInterval(catchSpawner);
  catchBoard.innerHTML = "";
}

function setupQuiz() {
  currentQuizIndex = 0;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const question = siteContent.quizQuestions[currentQuizIndex];

  if (!question) {
    quizShell.innerHTML = `
      <div class="quiz-count">Completed</div>
      <h3>You win. But honestly, you always do.</h3>
      <p>${siteContent.name}, tumne quiz nahi, meri poori soft side unlock kar di hai. \uD83D\uDC98</p>
      <button class="button primary small" type="button" id="quiz-restart">Play Again</button>
    `;

    document.querySelector("#quiz-restart").addEventListener("click", () => {
      currentQuizIndex = 0;
      renderQuizQuestion();
    });
    return;
  }

  quizShell.innerHTML = `
    <div class="quiz-count">Question ${currentQuizIndex + 1} of ${siteContent.quizQuestions.length}</div>
    <h3>${question.question}</h3>
    <p>Fair warning: is quiz me logic se zyada pyaar kaam karta hai.</p>
    <div class="quiz-options"></div>
  `;

  const optionsWrap = quizShell.querySelector(".quiz-options");

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quiz-option";
    button.textContent = option;
    button.addEventListener("click", () => {
      const correct = index === question.answer;
      gameResult.textContent = correct
        ? "Exactly. Dil ne isi answer par sign kiya tha."
        : "Cute answer. Dil ne phir bhi green signal de diya.";
      currentQuizIndex += 1;
      window.setTimeout(renderQuizQuestion, 380);
    });
    optionsWrap.appendChild(button);
  });
}

function setupSurprise() {
  document.querySelector("#surprise-button").addEventListener("click", () => {
    openModal(surpriseModal);
    launchCelebrationBurst();
  });

  document.querySelector("#surprise-again").addEventListener("click", launchCelebrationBurst);
}

function openModal(modal) {
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal(modal) {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");

  const anyOpen = [...document.querySelectorAll(".modal")].some(
    (item) => !item.classList.contains("hidden")
  );
  if (!anyOpen) {
    document.body.classList.remove("modal-open");
  }
}

function setupModals() {
  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.getAttribute("data-close-modal");
      if (target === "gallery") {
        closeModal(galleryModal);
      }
      if (target === "surprise") {
        closeModal(surpriseModal);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal(galleryModal);
      closeModal(surpriseModal);
    }
  });
}

function launchConfetti(options) {
  if (typeof window.confetti !== "function") {
    return;
  }
  window.confetti({
    particleCount: 90,
    spread: 75,
    origin: { y: 0.6 },
    colors: ["#d96c75", "#f2c38b", "#fff8ef", "#b9838d"],
    ...options
  });
}

function launchCelebrationBurst() {
  launchConfetti();
  window.setTimeout(() => {
    launchConfetti({
      particleCount: 120,
      spread: 110,
      origin: { y: 0.7 }
    });
  }, 180);
}

function spawnAmbientHeart() {
  const heart = document.createElement("span");
  heart.className = "ambient-heart";
  heart.textContent = Math.random() > 0.45 ? "\u2764" : "\u2661";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${18 + Math.random() * 26}px`;
  heart.style.setProperty("--drift-x", `${-50 + Math.random() * 100}px`);
  heart.style.animationDuration = `${6 + Math.random() * 5}s`;

  floatingHearts.appendChild(heart);
  window.setTimeout(() => heart.remove(), 11000);
}

function setupAmbientHearts() {
  for (let i = 0; i < 12; i += 1) {
    window.setTimeout(spawnAmbientHeart, i * 340);
  }
  window.setInterval(spawnAmbientHeart, 1400);
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}

function init() {
  setTextContent();
  setupMusic();
  renderGallery();
  setupReasonControls();
  setupCake();
  setupCounter();
  setupTabs();
  setupCatchGame();
  setupQuiz();
  setupSurprise();
  setupModals();
  setupAmbientHearts();
  setupReveal();
}

init();
