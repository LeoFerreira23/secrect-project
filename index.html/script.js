// Lista completa dos arquivos organizados em src/img
const STORY_SLIDES = [
  { id: 1, file: "src/img/imagem 1.jpg", type: "image", duration: 5000 },
  { id: 2, file: "src/img/imagem 2.jpg", type: "image", duration: 5000 },
  { id: 3, file: "src/img/imagem 3.jpg", type: "image", duration: 5000 },
  { id: 4, file: "src/img/imagem 4.jpg", type: "image", duration: 5000 },
  { id: 5, file: "src/img/imagem 5.jpg", type: "image", duration: 5000 },
  { id: 6, file: "src/img/imagem 6.jpg", type: "image", duration: 5000 },
  { id: 7, file: "src/img/imagem 7.jpg", type: "image", duration: 5000 },
  { id: 8, file: "src/img/video 1.mp4", type: "video", duration: 6200 },
  { id: 9, file: "src/img/imagem 8.jpg", type: "image", duration: 5000 },
  { id: 10, file: "src/img/imagem 9.jpg", type: "image", duration: 5000 },
  { id: 11, file: "src/img/imagem 10.jpg", type: "image", duration: 5200 },
  { id: 12, file: "src/img/imagem 11.jpg", type: "image", duration: 5200 },
  { id: 13, file: "src/img/imagem 12.jpg", type: "image", duration: 5000 },
  { id: 14, file: "src/img/imagem 13.jpg", type: "image", duration: 5000 },
  { id: 15, file: "src/img/imagem 14.jpg", type: "image", duration: 5000 },
  { id: 16, file: "src/img/imagem 15.jpg", type: "image", duration: 5400 },
  { id: 17, file: "src/img/imagem 16.jpg", type: "image", duration: 5200 },
  { id: 18, file: "src/img/imagem 17.jpg", type: "image", duration: 5000 },
  { id: 19, file: "src/img/imagem 18.jpg", type: "image", duration: 5200 },
  { id: 20, file: "src/img/imagem 19.jpg", type: "image", duration: 5200 },
  { id: 21, file: "src/img/imagem 20.jpg", type: "image", duration: 5200 },
  { id: 22, file: "src/img/imagem 21.jpeg", type: "image", duration: 12000, isFinal: true }
];

// Estado da aplicação
let currentIndex = 0;
let isPaused = false;
let isCoverOpen = false;
let elapsedInSlide = 0;
let lastFrameTime = performance.now();
const particlesEnabled = true;

// Elementos DOM
const coverScreenEl = document.getElementById("coverScreen");
const openStoriesBtn = document.getElementById("openStoriesBtn");
const progressBarsEl = document.getElementById("progressBars");
const storyCounterEl = document.getElementById("storyCounter");
const mediaFrameEl = document.getElementById("mediaFrame");
const ambientBlurEl = document.getElementById("ambientBlur");
const fileNameLabelEl = document.getElementById("fileNameLabel");
const toggleMusicBtn = document.getElementById("toggleMusicBtn");
const musicOnIconEl = document.getElementById("musicOnIcon");
const musicOffIconEl = document.getElementById("musicOffIcon");
const togglePauseBtn = document.getElementById("togglePauseBtn");
const pauseIconEl = document.getElementById("pauseIcon");
const playIconEl = document.getElementById("playIcon");
const restartBtn = document.getElementById("restartBtn");
const leftRippleEl = document.getElementById("leftRipple");
const rightRippleEl = document.getElementById("rightRipple");
const tapLeftEl = document.getElementById("tapLeft");
const tapRightEl = document.getElementById("tapRight");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const storyShellEl = document.getElementById("storyShell");
const mediaStageEl = document.getElementById("mediaStage");

// Canvas de partículas douradas e explosão de confetes no último story
const celebrationCanvas = document.getElementById("celebrationCanvas");
const ctx = celebrationCanvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  celebrationCanvas.width = window.innerWidth;
  celebrationCanvas.height = window.innerHeight;
}

function spawnConfettiBurst(count = 130) {
  if (!particlesEnabled || !ctx) return;
  const palette = ["#e6c170", "#fde68a", "#38bdf8", "#f472b6", "#34d399", "#ffffff"];
  const originX = celebrationCanvas.width * 0.5;
  const originY = celebrationCanvas.height * 0.36;

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8.5;
    particles.push({
      x: originX + (Math.random() - 0.5) * 80,
      y: originY + (Math.random() - 0.5) * 40,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3.2,
      size: 5 + Math.random() * 6,
      color: palette[Math.floor(Math.random() * palette.length)],
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      gravity: 0.14 + Math.random() * 0.06,
      drag: 0.985,
      alpha: 1,
      decay: 0.0055 + Math.random() * 0.0045,
      isConfetti: true
    });
  }
}

function spawnAmbientSparkle() {
  if (!particlesEnabled || !ctx) return;
  particles.push({
    x: Math.random() * celebrationCanvas.width,
    y: celebrationCanvas.height + 10,
    vx: (Math.random() - 0.5) * 0.8,
    vy: -(0.7 + Math.random() * 1.3),
    size: 1.8 + Math.random() * 2.4,
    color: "rgba(230, 193, 112, 0.85)",
    rotation: 0,
    vRot: 0,
    gravity: 0,
    drag: 1,
    alpha: 0.9,
    decay: 0.004,
    isConfetti: false
  });
}

function updateAndDrawParticles() {
  if (!ctx) return;
  ctx.clearRect(0, 0, celebrationCanvas.width, celebrationCanvas.height);

  const activeSlide = STORY_SLIDES[currentIndex] || STORY_SLIDES[0];
  if (particlesEnabled && !isPaused && isCoverOpen) {
    if (activeSlide && activeSlide.isFinal && Math.random() < 0.35) {
      spawnConfettiBurst(6);
    } else if (Math.random() < 0.25) {
      spawnAmbientSparkle();
    }
  }

  const nextParticles = [];
  for (const p of particles) {
    p.vx *= p.drag;
    p.vy = p.vy * p.drag + p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.vRot;
    p.alpha -= p.decay;

    if (p.alpha > 0 && p.y < celebrationCanvas.height + 40) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.isConfetti) {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      nextParticles.push(p);
    }
  }
  particles = nextParticles;
}

// =========================================================================
// MÚSICA (corrigido)
// Um único elemento Audio, com play() chamado direto no clique do usuário.
// =========================================================================
const AUDIO_CANDIDATES = [
  "src/mp3/musica.mp3"
];

let audioEl = null;
let audioCandidateIdx = 0;
let isMusicPlaying = false;
let lastAudioError = "";
let isAudioLoading = false;

function updateMusicButtonUI() {
  musicOnIconEl.classList.toggle("hidden", !isMusicPlaying);
  musicOffIconEl.classList.toggle("hidden", isMusicPlaying);
  toggleMusicBtn.classList.toggle("text-amber-300", isMusicPlaying);
  toggleMusicBtn.classList.toggle("border-amber-300/60", isMusicPlaying);
  toggleMusicBtn.classList.toggle("opacity-70", isAudioLoading);
  toggleMusicBtn.title = isAudioLoading
    ? "Carregando música..."
    : isMusicPlaying
      ? "Desligar música"
      : lastAudioError
        ? `Áudio indisponível: ${lastAudioError}`
        : "Ligar música";
}

function ensureAudio() {
  if (audioEl) return audioEl;

  audioEl = new Audio();
  audioEl.loop = true;
  audioEl.volume = 0.75;
  audioEl.preload = "auto";
  audioEl.src = encodeURI(AUDIO_CANDIDATES[audioCandidateIdx]);

  // Mantém o estado do botão sincronizado com o áudio real
  audioEl.addEventListener("playing", () => {
    isMusicPlaying = true;
    isAudioLoading = false;
    lastAudioError = "";
    updateMusicButtonUI();
  });
  audioEl.addEventListener("pause", () => {
    isMusicPlaying = false;
    updateMusicButtonUI();
  });

  // Se o arquivo não for encontrado, tenta o próximo caminho
  audioEl.addEventListener("error", () => {
    const codeMap = {
      1: "MEDIA_ERR_ABORTED",
      2: "MEDIA_ERR_NETWORK",
      3: "MEDIA_ERR_DECODE (arquivo corrompido?)",
      4: "arquivo não encontrado ou formato não suportado"
    };
    const code = audioEl.error ? audioEl.error.code : 0;
    console.warn(`Falha ao carregar ${AUDIO_CANDIDATES[audioCandidateIdx]}:`, codeMap[code] || code);

    audioCandidateIdx++;
    if (audioCandidateIdx < AUDIO_CANDIDATES.length) {
      audioEl.src = encodeURI(AUDIO_CANDIDATES[audioCandidateIdx]);
      audioEl.load();
      audioEl.play().catch(() => {});
    } else {
      lastAudioError = codeMap[code] || "erro desconhecido";
      isAudioLoading = false;
      isMusicPlaying = false;
      audioCandidateIdx = 0;
      audioEl.src = encodeURI(AUDIO_CANDIDATES[0]); // permite tentar de novo
      updateMusicButtonUI();
    }
  });

  return audioEl;
}

function startBackgroundMusic() {
  const audio = ensureAudio();
  isAudioLoading = true;
  updateMusicButtonUI();

  // play() chamado direto no clique = o navegador libera o som
  const p = audio.play();
  if (p && typeof p.then === "function") {
    p.catch((err) => {
      if (err && err.name === "AbortError") return; // trocou de src, normal
      lastAudioError = err && err.message ? err.message : "reprodução bloqueada";
      isAudioLoading = false;
      isMusicPlaying = false;
      updateMusicButtonUI();
    });
  }
}

function stopBackgroundMusic() {
  if (audioEl) audioEl.pause();
  isAudioLoading = false;
  isMusicPlaying = false;
  updateMusicButtonUI();
}

function toggleBackgroundMusic() {
  if (isMusicPlaying) {
    stopBackgroundMusic();
  } else {
    startBackgroundMusic();
  }
}

// =========================================================================
// STORIES
// =========================================================================
function buildProgressBars() {
  progressBarsEl.innerHTML = "";
  STORY_SLIDES.forEach((slide, idx) => {
    const track = document.createElement("div");
    track.className = "progress-track";
    track.title = `Story ${idx + 1}`;

    const fill = document.createElement("div");
    fill.className = "progress-fill";
    fill.id = `progress-fill-${idx}`;

    track.addEventListener("click", (e) => {
      e.stopPropagation();
      goToSlide(idx);
    });

    track.appendChild(fill);
    progressBarsEl.appendChild(track);
  });
}

function syncProgressBars() {
  STORY_SLIDES.forEach((slide, idx) => {
    const fill = document.getElementById(`progress-fill-${idx}`);
    if (!fill) return;
    if (idx < currentIndex) {
      fill.style.width = "100%";
    } else if (idx > currentIndex) {
      fill.style.width = "0%";
    } else {
      const pct = Math.min(100, Math.max(0, (elapsedInSlide / slide.duration) * 100));
      fill.style.width = `${pct}%`;
    }
  });
}

function resolveMediaSrc(fileName) {
  const normalizedTarget = fileName.replace(/\\/g, "/").trim();
  const domMedia = Array.from(document.querySelectorAll("#localImagesPool img, #localImagesPool video"));
  const matchedMedia = domMedia.find((el) => {
    const rawSrc = (el.getAttribute("src") || "").replace(/\\/g, "/").trim();
    if (!rawSrc) return false;
    return rawSrc === normalizedTarget || rawSrc.endsWith(`/${normalizedTarget}`);
  });

  if (matchedMedia) {
    return matchedMedia.getAttribute("src").replace(/\\/g, "/").trim();
  }

  return normalizedTarget;
}

function createFallbackContent(slide) {
  const box = document.createElement("div");
  box.className = "media-fallback";
  box.innerHTML = `
    <div class="w-14 h-14 rounded-2xl gold-badge flex items-center justify-center font-serif-display font-bold text-xl mb-3">
      SJ
    </div>
    <p class="text-xs text-slate-300/80 max-w-[260px]">
      Arquivo <span class="text-amber-200 font-mono">${slide.file}</span> não encontrado em <span class="text-amber-200 font-mono">src/img</span>.
    </p>
  `;
  return box;
}

function renderSlide(index) {
  const total = STORY_SLIDES.length;
  currentIndex = ((index % total) + total) % total;
  elapsedInSlide = 0;

  const slide = STORY_SLIDES[currentIndex];
  const src = resolveMediaSrc(slide.file);

  storyCounterEl.textContent = `${currentIndex + 1} / ${total}`;
  fileNameLabelEl.textContent = slide.file;

  ambientBlurEl.style.backgroundImage = slide.type === "image" ? `url("${encodeURI(src)}")` : "none";

  if (slide.isFinal) {
    spawnConfettiBurst(160);
  }

  mediaFrameEl.classList.remove("is-active");
  mediaFrameEl.innerHTML = "";

  if (slide.type === "video") {
    const video = document.createElement("video");
    video.src = src;
    video.autoplay = !isPaused;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.addEventListener("error", () => {
      mediaFrameEl.innerHTML = "";
      mediaFrameEl.appendChild(createFallbackContent(slide));
    });
    mediaFrameEl.appendChild(video);
  } else {
    const img = document.createElement("img");
    img.src = src;
    img.alt = `Story ${slide.id}`;
    img.loading = "eager";
    img.addEventListener("error", () => {
      mediaFrameEl.innerHTML = "";
      mediaFrameEl.appendChild(createFallbackContent(slide));
    });
    mediaFrameEl.appendChild(img);
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      mediaFrameEl.classList.add("is-active");
    });
  });

  syncProgressBars();
}

function goToSlide(index) {
  renderSlide(index);
}

function nextSlide() {
  if (currentIndex >= STORY_SLIDES.length - 1) {
    const lastSlide = STORY_SLIDES[currentIndex];
    if (lastSlide) {
      elapsedInSlide = lastSlide.duration;
    }
    syncProgressBars();
    return;
  }
  goToSlide(currentIndex + 1);
}

function prevSlide() {
  if (currentIndex <= 0) {
    elapsedInSlide = 0;
    syncProgressBars();
    return;
  }
  goToSlide(currentIndex - 1);
}

function triggerRipple(rippleEl) {
  rippleEl.classList.add("show");
  window.setTimeout(() => rippleEl.classList.remove("show"), 220);
}

function setPausedState(paused) {
  isPaused = paused;
  pauseIconEl.classList.toggle("hidden", isPaused);
  playIconEl.classList.toggle("hidden", !isPaused);

  const activeVideo = mediaFrameEl.querySelector("video");
  if (activeVideo) {
    if (isPaused) {
      activeVideo.pause();
    } else {
      activeVideo.play().catch(() => {});
    }
  }
}

function tickProgress(now) {
  const dt = Math.min(200, Math.max(0, now - lastFrameTime));
  lastFrameTime = now;

  const currentSlide = STORY_SLIDES[currentIndex];
  if (!isPaused && isCoverOpen && currentSlide) {
    elapsedInSlide += dt;
    syncProgressBars();

    if (elapsedInSlide >= currentSlide.duration) {
      if (currentIndex < STORY_SLIDES.length - 1) {
        nextSlide();
      } else {
        elapsedInSlide = currentSlide.duration;
        syncProgressBars();
      }
    }
  }

  updateAndDrawParticles();
  requestAnimationFrame(tickProgress);
}

function openStoriesWithAnimation() {
  if (isCoverOpen || !coverScreenEl) return;
  isCoverOpen = true;
  elapsedInSlide = 0;

  // Chamado dentro do clique/tecla do usuário, então o navegador permite o som
  if (!isMusicPlaying) {
    startBackgroundMusic();
  }

  coverScreenEl.classList.add("is-opening");
  mediaFrameEl.classList.remove("is-active");

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      mediaFrameEl.classList.add("is-active");
    });
  });

  window.setTimeout(() => {
    coverScreenEl.classList.add("is-hidden");
  }, 740);
}

if (openStoriesBtn) {
  openStoriesBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openStoriesWithAnimation();
  });
}

if (coverScreenEl) {
  coverScreenEl.addEventListener("click", (e) => {
    e.stopPropagation();
    openStoriesWithAnimation();
  });
}

toggleMusicBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleBackgroundMusic();
});

// (Removido) O listener "pointerdown" no storyShell iniciava a música antes do
// "click" do botão, e o toggle acabava desligando o áudio logo em seguida.

tapLeftEl.addEventListener("click", (e) => {
  e.stopPropagation();
  triggerRipple(leftRippleEl);
  prevSlide();
});

tapRightEl.addEventListener("click", (e) => {
  e.stopPropagation();
  triggerRipple(rightRippleEl);
  nextSlide();
});

prevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  triggerRipple(leftRippleEl);
  prevSlide();
});

nextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  triggerRipple(rightRippleEl);
  nextSlide();
});

togglePauseBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  setPausedState(!isPaused);
});

restartBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  setPausedState(false);
  renderSlide(0);
});

let holdPauseTimer = null;
let didHoldPause = false;

mediaStageEl.addEventListener("pointerdown", () => {
  didHoldPause = false;
  holdPauseTimer = window.setTimeout(() => {
    didHoldPause = true;
    setPausedState(true);
  }, 240);
});

const releaseHoldPause = () => {
  if (holdPauseTimer) {
    window.clearTimeout(holdPauseTimer);
    holdPauseTimer = null;
  }
  if (didHoldPause) {
    didHoldPause = false;
    setPausedState(false);
  }
};

mediaStageEl.addEventListener("pointerup", releaseHoldPause);
mediaStageEl.addEventListener("pointercancel", releaseHoldPause);

window.addEventListener("keydown", (e) => {
  if (!isCoverOpen && (e.key === "Enter" || e.key === " " || e.key === "ArrowRight")) {
    e.preventDefault();
    openStoriesWithAnimation();
    return;
  }

  if (e.key === "ArrowRight") {
    triggerRipple(rightRippleEl);
    nextSlide();
  } else if (e.key === "ArrowLeft") {
    triggerRipple(leftRippleEl);
    prevSlide();
  } else if (e.key === " ") {
    e.preventDefault();
    setPausedState(!isPaused);
  }
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
buildProgressBars();
updateMusicButtonUI();
renderSlide(0);
requestAnimationFrame(tickProgress);