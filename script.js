
const scenes = [...document.querySelectorAll(".scene")];

const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");

// Turn the existing butterfly decorations into animated, detailed winged butterflies.
// The original HTML layout and butterfly positions remain unchanged.
function dressButterflies() {
  document.querySelectorAll(".butterfly").forEach((butterfly, index) => {
    butterfly.innerHTML = `
      <svg class="butterfly-art" viewBox="0 0 100 82" role="img" aria-label="Butterfly">
        <defs>
          <linearGradient id="wingA${index}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#fff0c5"/>
            <stop offset=".38" stop-color="#f4a6d5"/>
            <stop offset="1" stop-color="#7843a8"/>
          </linearGradient>
          <linearGradient id="wingB${index}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#fff5dc"/>
            <stop offset=".45" stop-color="#e77eae"/>
            <stop offset="1" stop-color="#6d3d9b"/>
          </linearGradient>
        </defs>
        <g class="butterfly-left">
          <path d="M48 39 C35 5 5 2 8 28 C10 43 27 49 47 45 C22 49 16 67 31 72 C43 76 49 57 50 43Z" fill="url(#wingA${index})" stroke="#ffe8f5" stroke-width="1.5"/>
          <path d="M43 39 Q25 23 13 15 M43 44 Q26 43 14 35 M39 51 Q29 59 28 67" fill="none" stroke="#fff2fa" stroke-opacity=".8" stroke-width="1.2"/>
          <circle cx="22" cy="25" r="4" fill="#fff0c5" opacity=".9"/>
        </g>
        <g class="butterfly-right">
          <path d="M52 39 C65 5 95 2 92 28 C90 43 73 49 53 45 C78 49 84 67 69 72 C57 76 51 57 50 43Z" fill="url(#wingB${index})" stroke="#ffe8f5" stroke-width="1.5"/>
          <path d="M57 39 Q75 23 87 15 M57 44 Q74 43 86 35 M61 51 Q71 59 72 67" fill="none" stroke="#fff2fa" stroke-opacity=".8" stroke-width="1.2"/>
          <circle cx="78" cy="25" r="4" fill="#fff0c5" opacity=".9"/>
        </g>
        <path d="M50 35 Q45 21 39 19 M50 35 Q55 21 61 19" fill="none" stroke="#f9e7c7" stroke-width="1.5" stroke-linecap="round"/>
        <ellipse cx="50" cy="48" rx="3.2" ry="13" fill="#34203c"/>
        <path d="M50 44 Q43 34 38 35 M50 44 Q57 34 62 35" fill="none" stroke="#34203c" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    butterfly.setAttribute("aria-hidden", "true");
    butterfly.classList.add("butterfly-dressed");
    butterfly.style.setProperty("--flight-delay", `${index * -0.7}s`);
  });
}

function createButterflySwarm(amount = 8) {
  const activeScene = document.querySelector(".scene.active");
  if (!activeScene) return;

  for (let i = 0; i < amount; i++) {
    const butterfly = document.createElement("div");
    butterfly.className = "flying-butterfly";
    butterfly.innerHTML = `<svg viewBox="0 0 100 82" aria-hidden="true">
      <path d="M48 39 C35 5 5 2 8 28 C10 43 27 49 47 45 C22 49 16 67 31 72 C43 76 49 57 50 43Z" fill="#f5a4cf" stroke="#fff0d2" stroke-width="2"/>
      <path d="M52 39 C65 5 95 2 92 28 C90 43 73 49 53 45 C78 49 84 67 69 72 C57 76 51 57 50 43Z" fill="#9b79d4" stroke="#fff0d2" stroke-width="2"/>
      <ellipse cx="50" cy="48" rx="3" ry="13" fill="#34203c"/>
    </svg>`;
    butterfly.style.left = `${Math.random() * 90 + 5}%`;
    butterfly.style.top = `${Math.random() * 65 + 10}%`;
    butterfly.style.setProperty("--drift-x", `${(Math.random() - .5) * 220}px`);
    butterfly.style.setProperty("--drift-y", `${-80 - Math.random() * 180}px`);
    butterfly.style.animationDelay = `${Math.random() * .9}s`;
    activeScene.appendChild(butterfly);
    setTimeout(() => butterfly.remove(), 6500);
  }
}


// Eight butterflies continuously fly through the heavenly doorway on the opening scene.
function createOpeningButterflies() {
  const opening = document.getElementById("opening");
  if (!opening || opening.dataset.butterfliesReady === "true") return;
  opening.dataset.butterfliesReady = "true";
  for (let i = 0; i < 8; i++) {
    const butterfly = document.createElement("div");
    butterfly.className = "opening-fly-butterfly";
    butterfly.innerHTML = `<svg viewBox="0 0 100 82" aria-hidden="true">
      <g class="opening-wing left-wing"><path d="M48 39 C35 5 5 2 8 28 C10 43 27 49 47 45 C22 49 16 67 31 72 C43 76 49 57 50 43Z" fill="url(#openingWingPink)" stroke="#fff0d2" stroke-width="2"/></g>
      <g class="opening-wing right-wing"><path d="M52 39 C65 5 95 2 92 28 C90 43 73 49 53 45 C78 49 84 67 69 72 C57 76 51 57 50 43Z" fill="url(#openingWingGold)" stroke="#fff0d2" stroke-width="2"/></g>
      <defs><linearGradient id="openingWingPink"><stop stop-color="#fff2c8"/><stop offset="1" stop-color="#e85caa"/></linearGradient><linearGradient id="openingWingGold"><stop stop-color="#ffe9b2"/><stop offset="1" stop-color="#8b70dc"/></linearGradient></defs>
      <ellipse cx="50" cy="48" rx="3" ry="13" fill="#38233d"/>
    </svg>`;
    butterfly.style.setProperty("--butterfly-x", `${8 + i * 11}%`);
    butterfly.style.setProperty("--butterfly-y", `${18 + (i % 4) * 16}%`);
    butterfly.style.setProperty("--butterfly-delay", `${-i * 1.15}s`);
    butterfly.style.setProperty("--butterfly-duration", `${8 + (i % 3) * 2}s`);
    opening.appendChild(butterfly);
  }
}

function createLoveHearts(amount = 18) {
  const scene = document.getElementById("gift");
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-love-heart";
    heart.textContent = Math.random() > .25 ? "♥" : "♡";
    heart.style.left = `${12 + Math.random() * 76}%`;
    heart.style.setProperty("--heart-drift", `${(Math.random() - .5) * 180}px`);
    heart.style.setProperty("--heart-size", `${14 + Math.random() * 27}px`);
    heart.style.animationDelay = `${Math.random() * .9}s`;
    scene.appendChild(heart);
    setTimeout(() => heart.remove(), 4200);
  }
}

function launchCrackerStorm(waves = 7) {
  const colors = ["#fff1b8", "#ffd166", "#ff78a8", "#b79cff", "#ffffff"];
  for (let wave = 0; wave < waves; wave++) {
    setTimeout(() => {
      const count = 3 + Math.floor(Math.random() * 3);
      for (let n = 0; n < count; n++) {
        const x = window.innerWidth * (.08 + Math.random() * .84);
        const y = window.innerHeight * (.08 + Math.random() * .56);
        createFirecracker(x, y, colors[Math.floor(Math.random() * colors.length)]);
      }
    }, wave * 240);
  }
}

function createFirecracker(x, y, color) {
  const burst = document.createElement("div");
  burst.className = "firecracker-burst";
  burst.style.left = `${x}px`;
  burst.style.top = `${y}px`;
  burst.style.setProperty("--burst-color", color);

  for (let i = 0; i < 34; i++) {
    const spark = document.createElement("i");
    const angle = Math.PI * 2 * i / 34;
    const distance = 45 + Math.random() * 105;
    spark.style.setProperty("--spark-x", `${Math.cos(angle) * distance}px`);
    spark.style.setProperty("--spark-y", `${Math.sin(angle) * distance}px`);
    spark.style.animationDelay = `${Math.random() * 100}ms`;
    burst.appendChild(spark);
  }

  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), 1500);
}

// Heart-shaped balloons released when the surprise gift is unwrapped.
function launchHeartBalloons(amount = 24) {
  const colors = ["#ff6b9d", "#ff8ab5", "#e8c77b", "#c99cff", "#ffb6c9"];
  for (let i = 0; i < amount; i++) {
    const balloon = document.createElement("span");
    balloon.className = "love-balloon";
    balloon.textContent = "♥";
    balloon.style.left = `${4 + Math.random() * 92}%`;
    balloon.style.color = colors[i % colors.length];
    balloon.style.setProperty("--balloon-size", `${25 + Math.random() * 27}px`);
    balloon.style.setProperty("--balloon-drift", `${(Math.random() - .5) * 180}px`);
    balloon.style.setProperty("--balloon-duration", `${4.2 + Math.random() * 2.4}s`);
    balloon.style.animationDelay = `${Math.random() * .9}s`;
    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), 7600);
  }
}

// A cinematic burst follows the doors opening: butterflies and heart balloons first,
// then the glowing heart is revealed as the final focal point.
let openingRevealTimer = null;
function runOpeningGrandReveal() {
  const opening = document.getElementById("opening");
  if (!opening || !opening.classList.contains("active")) return;
  if (openingRevealTimer) clearTimeout(openingRevealTimer);
  const heart = opening.querySelector(".gateway-heart");
  const next = document.getElementById("gatewayNext");
  heart.style.animation = "none";
  heart.style.opacity = "0";
  next.classList.remove("opening-continue-ready");
  next.style.animation = "none";
  next.style.opacity = "0";
  next.style.visibility = "hidden";
  next.style.pointerEvents = "none";
  // Door movement finishes at about 6.6 seconds. Release a full-screen swarm.
  openingRevealTimer = setTimeout(() => {
    if (!opening.classList.contains("active")) return;
    createButterflySwarm(30);
    launchHeartBalloons(58);
    launchCrackerStorm(8);
    createCelebrationBurst(window.innerWidth / 2, window.innerHeight * .42);
    setTimeout(() => {
      if (!opening.classList.contains("active")) return;
      heart.style.animation = "gatewayHeartReveal 2.2s cubic-bezier(.18,1.4,.3,1) forwards, gatewayHeartBeat 1.25s 2.2s ease-in-out infinite";
      heart.style.opacity = "";
    }, 1500);
    setTimeout(() => {
      if (!opening.classList.contains("active")) return;
      // The button is hidden during the opening choreography. Make it visible
      // before starting the reveal animation; opacity alone cannot override
      // visibility:hidden, which previously left it invisible and unclickable.
      // A later stylesheet rule used animation:none!important, which can
      // cancel the keyframe that normally changes opacity from 0 to 1.
      // Reveal the control directly so it is visible even with reduced-motion
      // styles, cached CSS, or a browser that suppresses the animation.
      next.classList.add("opening-continue-ready");
      next.style.setProperty("display", "inline-flex", "important");
      next.style.setProperty("visibility", "visible", "important");
      next.style.setProperty("opacity", "1", "important");
      next.style.setProperty("pointer-events", "auto", "important");
      next.style.setProperty("z-index", "999", "important");
      next.style.setProperty("transform", "translate(-50%, 0) scale(1)", "important");
      next.style.setProperty("animation", "gatewayButtonPulse 1.5s ease-in-out infinite", "important");
    }, 3900);
  }, 6600);
}

let musicStarted = false;
let fireworksAnimation = null;
let petalTimer = null;
let fireworksResizeHandler = null;
let proposalOpened = false;
const DOOR_OPEN_START_MS = 5000;
let openingStartedAt = performance.now();

function updateMusicButton() {
  const playing = !music.paused;
  musicIcon.textContent = playing ? "♫" : "♪";
  musicLabel.textContent = playing ? "Music on" : "Music off";
}

function fadeMusicIn() {
  music.volume = 0;
  const fade = setInterval(() => {
    music.volume = Math.min(.82, music.volume + .055);
    if (music.volume >= .82) clearInterval(fade);
  }, 120);
}

async function startMusic(fadeIn = false) {
  try {
    if (fadeIn) music.volume = 0;
    else music.volume = .82;
    await music.play();
    musicStarted = true;
    if (fadeIn) fadeMusicIn();
    updateMusicButton();
  } catch {
    musicLabel.textContent = "Tap for music";
  }
}

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    await startMusic(false);
  } else {
    music.pause();
    updateMusicButton();
  }
});

// Browsers block sound until the visitor interacts. Unlock the song on the
// first tap, keep it silent until the doors begin to open, then fade it in.
document.addEventListener("click", async () => {
  if (musicStarted || !music.paused) return;
  const elapsed = performance.now() - openingStartedAt;
  const waitForDoors = Math.max(0, DOOR_OPEN_START_MS - elapsed);
  try {
    music.volume = 0;
    await music.play();
    musicStarted = true;
    updateMusicButton();
    if (waitForDoors > 0) {
      setTimeout(() => {
        if (!music.paused) fadeMusicIn();
      }, waitForDoors);
    } else {
      fadeMusicIn();
    }
  } catch {
    musicLabel.textContent = "Tap for music";
  }
}, { once: true });

// If there has been no interaction, show a clear hint rather than pretending
// that autoplay succeeded (modern browsers require a user gesture for audio).
setTimeout(() => {
  if (music.paused && !musicStarted) musicLabel.textContent = "Tap for music";
}, DOOR_OPEN_START_MS + 250);

function showScene(id) {
  scenes.forEach(scene => scene.classList.remove("active"));

  const target = document.getElementById(id);
  if (!target) return;

  target.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (id === "opening") {
    openingStartedAt = performance.now();
    createOpeningButterflies();
    runOpeningGrandReveal();
  }
  if (id === "letter") createLetterStars();
  if (id === "finale") startFireworks();

  if (["envelope", "letter", "memories", "gift", "cake", "children", "finale"].includes(id)) {
    createPetals(22);
  }

  if (id === "children") {
    const lyrics = document.getElementById("birthdayLyrics");
    lyrics.classList.remove("lyric-reset");
    void lyrics.offsetWidth;
    lyrics.classList.add("lyric-reset");
  }
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScene(button.dataset.next));
});

// Envelope
document.getElementById("openLetter").addEventListener("click", () => {
  document.getElementById("envelopeWrap").classList.add("open");
  createPetals(35);

  setTimeout(() => showScene("letter"), 1500);
});

// Stars inside letter
function createLetterStars() {
  const holder = document.getElementById("letterStars");
  holder.innerHTML = "";

  for (let i = 0; i < 70; i++) {
    const star = document.createElement("span");
    star.className = "letter-star";
    star.textContent = Math.random() > .5 ? "✦" : "✧";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = (8 + Math.random() * 19) + "px";
    star.style.animationDelay = Math.random() * 1.4 + "s";
    holder.appendChild(star);
  }
}

// Gift: reveal the existing romantic message, then the proposal-style promise.
document.getElementById("openGift").addEventListener("click", () => {
  const giftButton = document.getElementById("openGift");
  const proposal = document.getElementById("promiseMoment");

  document.getElementById("giftStage").classList.add("open");
  giftButton.disabled = true;
  createPetals(48);
  launchHeartBalloons(32);
  createCelebrationBurst(window.innerWidth / 2, window.innerHeight * .48);

  setTimeout(() => {
    document.getElementById("giftReveal").classList.add("show");
    proposal.classList.add("show");
    giftButton.classList.add("hidden");
    // A small celebratory cracker welcome frames the proposal letter.
    launchCrackerStorm(5);
    createButterflySwarm(7);
  }, 900);
});

function createUniverseSparkles(amount = 70) {
  const holder = document.getElementById("heartUniverseScreen");
  for (let i = 0; i < amount; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "universe-sparkle";
    sparkle.textContent = Math.random() > .5 ? "✦" : "✧";
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.setProperty("--spark-delay", `${Math.random() * 2.5}s`);
    sparkle.style.setProperty("--spark-size", `${9 + Math.random() * 20}px`);
    holder.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 7000);
  }
}

document.getElementById("openPromise").addEventListener("click", () => {
  if (proposalOpened) return;
  proposalOpened = true;

  document.getElementById("ringBox").classList.add("opened");
  document.getElementById("promiseMoment").classList.add("promise-accepted");
  const giftScene = document.getElementById("gift");
  const universe = document.getElementById("heartUniverseScreen");
  giftScene.classList.add("heart-universe-active");
  universe.classList.add("show");

  // A full-screen love reveal: fireworks, roses, butterflies and floating hearts
  // surround the message rather than keeping it inside the small proposal card.
  launchCrackerStorm(22);
  createPetals(220);
  createButterflySwarm(34);
  createLoveHearts(70);
  createUniverseSparkles(95);

  setTimeout(() => {
    document.getElementById("giftContinue").classList.remove("hidden");
  }, 2600);
});

// Background stars
function createStars() {
  const holder = document.getElementById("stars");

  for (let i = 0; i < 90; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.animationDuration = (1.5 + Math.random() * 3) + "s";
    holder.appendChild(star);
  }
}

// Rose petals
function createPetals(amount = 12) {
  const holder = document.getElementById("petals");

  for (let i = 0; i < amount; i++) {
    const petal = document.createElement("span");
    petal.className = "rose-petal";
    petal.style.left = Math.random() * 100 + "%";
    petal.style.animationDuration = (6 + Math.random() * 7) + "s";
    petal.style.animationDelay = Math.random() * 1.5 + "s";
    petal.style.transform = `rotate(${Math.random() * 360}deg)`;
    holder.appendChild(petal);

    setTimeout(() => petal.remove(), 16000);
  }
}

// Gentle rose shower throughout the experience.
petalTimer = setInterval(() => {
  if (document.querySelector(".scene.active")) createPetals(2);
}, 2200);

// Sparkle burst
function createCelebrationBurst(x, y) {
  for (let i = 0; i < 24; i++) {
    const spark = document.createElement("span");

    spark.textContent = Math.random() > .5 ? "✦" : "•";
    spark.style.position = "fixed";
    spark.style.left = x + "px";
    spark.style.top = y + "px";
    spark.style.zIndex = "50";
    spark.style.pointerEvents = "none";
    spark.style.color = Math.random() > .5 ? "#ffe7a1" : "#ff7897";
    spark.style.fontSize = (10 + Math.random() * 16) + "px";

    document.body.appendChild(spark);

    const angle = Math.random() * Math.PI * 2;
    const distance = 35 + Math.random() * 90;

    spark.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      {
        transform: `translate(${Math.cos(angle) * distance}px,${Math.sin(angle) * distance}px) scale(.1)`,
        opacity: 0
      }
    ], {
      duration: 750 + Math.random() * 400,
      easing: "ease-out"
    });

    setTimeout(() => spark.remove(), 1300);
  }
}

// A rose blooms at the exact spot whenever an individual candle is blown out.
function createCandleRose(x, y, index) {
  const rose = document.createElement("span");
  rose.className = "candle-rose-bloom";
  rose.textContent = "🌹";
  rose.setAttribute("aria-hidden", "true");
  rose.style.left = `${x}px`;
  rose.style.top = `${y}px`;
  rose.style.setProperty("--rose-delay", `${index * 45}ms`);
  rose.style.setProperty("--rose-size", `${58 + Math.random() * 22}px`);
  document.body.appendChild(rose);
  setTimeout(() => rose.remove(), 2600);
  createCelebrationBurst(x, y);
}

// Short, bright fireworks erupt around and just above the cake during cutting.
function launchCakeFireworks() {
  const stage = document.getElementById("cakeStage");
  const cakeScene = document.getElementById("cake");
  const rect = stage.getBoundingClientRect();
  const colors = ["#fff4c7", "#ffd166", "#ff75b8", "#a9e7ff", "#c9a3ff"];
  for (let wave = 0; wave < 5; wave++) {
    setTimeout(() => {
      for (let n = 0; n < 3; n++) {
        // Alternate left and right page edges so sparks frame the cake.
        const fromLeft = (wave + n) % 2 === 0;
        const x = fromLeft
          ? 24 + Math.random() * Math.max(30, rect.left * .72)
          : window.innerWidth - 24 - Math.random() * Math.max(30, (window.innerWidth - rect.right) * .72);
        const y = Math.max(90, Math.min(window.innerHeight - 110, rect.top + rect.height * (.18 + Math.random() * .55)));
        createFirecracker(x, y, colors[(wave + n) % colors.length]);
      }
    }, wave * 260);
  }
  stage.classList.remove("cake-fireworks-active");
  cakeScene.classList.remove("cake-cutting-celebration");
  void stage.offsetWidth;
  stage.classList.add("cake-fireworks-active");
  cakeScene.classList.add("cake-cutting-celebration");
  setTimeout(() => {
    stage.classList.remove("cake-fireworks-active");
    cakeScene.classList.remove("cake-cutting-celebration");
  }, 2600);
}

// One-button birthday flow: blow the candles, then the cake cuts and the
// children's celebration begins automatically. No extra buttons are needed.
const candleList = [...document.querySelectorAll(".candle")];
const blowButton = document.getElementById("blowCandles");
const cutButton = document.getElementById("cutCake");
const cakeContinue = document.getElementById("cakeContinue");
const candleInstruction = document.getElementById("candleInstruction");

let candlesBlown = false;
let cakeCut = false;

function launchFullScreenBirthdayBalloons(amount = 105) {
  const colors = ["#ff4f91", "#ff86b4", "#ffd166", "#b99aff", "#7de4ef", "#fff0c2"];
  for (let i = 0; i < amount; i++) {
    const balloon = document.createElement("span");
    balloon.className = "love-balloon celebration-balloon";
    balloon.textContent = Math.random() > .15 ? "♥" : "♡";
    balloon.style.left = `${Math.random() * 100}%`;
    balloon.style.color = colors[i % colors.length];
    balloon.style.setProperty("--balloon-size", `${30 + Math.random() * 44}px`);
    balloon.style.setProperty("--balloon-drift", `${(Math.random() - .5) * 260}px`);
    balloon.style.setProperty("--balloon-duration", `${5 + Math.random() * 3}s`);
    balloon.style.animationDelay = `${Math.random() * 1.8}s`;
    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), 10000);
  }
}

// A focused burst of heart balloons shoots outward from the cake instead
// of continuously filling the screen with unrelated petals and effects.
function launchCakeBalloonBlast(amount = 64) {
  const stage = document.getElementById("cakeStage");
  const rect = stage.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height * .62;
  const colors = ["#ff4f91", "#ff86b4", "#ffd166", "#b99aff", "#fff0c2"];
  for (let i = 0; i < amount; i++) {
    const balloon = document.createElement("span");
    balloon.className = "love-balloon cake-blast-balloon";
    balloon.textContent = Math.random() > .12 ? "♥" : "♡";
    balloon.style.left = `${originX}px`;
    balloon.style.top = `${originY}px`;
    balloon.style.color = colors[i % colors.length];
    balloon.style.setProperty("--balloon-size", `${24 + Math.random() * 34}px`);
    const angle = (Math.PI * 2 * i / amount) + (Math.random() - .5) * .5;
    const distance = 180 + Math.random() * Math.max(window.innerWidth, window.innerHeight) * .48;
    balloon.style.setProperty("--blast-x", `${Math.cos(angle) * distance}px`);
    balloon.style.setProperty("--blast-y", `${Math.sin(angle) * distance - 120}px`);
    balloon.style.animationDelay = `${Math.random() * .28}s`;
    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), 4200);
  }
}

function performCakeCut() {
  if (cakeCut) return;
  cakeCut = true;
  candleInstruction.textContent = "A beautiful celebration is beginning... ❤️";

  const knife = document.getElementById("cakeKnife");
  const cutLine = document.getElementById("cakeCutLine");
  const slice = document.getElementById("cakeSlice");
  const slicePlate = document.querySelector(".slice-plate");
  const cakeStage = document.getElementById("cakeStage");
  const originalCake = cakeStage.querySelector(".cake");

  cakeStage.querySelectorAll(".cake-half").forEach(half => half.remove());
  const leftHalf = originalCake.cloneNode(true);
  const rightHalf = originalCake.cloneNode(true);
  leftHalf.classList.add("cake-half", "cake-half-left");
  rightHalf.classList.add("cake-half", "cake-half-right");
  cakeStage.append(leftHalf, rightHalf);

  knife.classList.add("cutting");
  launchCrackerStorm(6);
  launchCakeBalloonBlast(72);

  setTimeout(() => {
    cutLine.classList.add("visible");
  }, 850);

  setTimeout(() => {
    slice.classList.add("separated");
    slicePlate.classList.add("visible");
    cakeStage.classList.add("cake-is-splitting");
    const rect = cakeStage.getBoundingClientRect();
    launchCrackerStorm(5);
    launchCakeBalloonBlast(58);
  }, 1900);

  // Let the cake-cutting moment breathe before bringing the children on screen.
  setTimeout(() => {
    candleInstruction.textContent = "Happy Birthday, My Dear Wife, Mahalakshmi! ❤️";
    launchCrackerStorm(3);
    launchCakeBalloonBlast(30);
  }, 3900);

  setTimeout(() => {
    showScene("children");
    launchFullScreenBirthdayBalloons(95);
    launchCrackerStorm(14);
    createPetals(90);
  }, 6500);
}

blowButton.addEventListener("click", () => {
  if (candlesBlown) return;
  candlesBlown = true;
  blowButton.disabled = true;
  candleInstruction.textContent = "One wish after another... ❤️";

  candleList.forEach((candle, index) => {
    setTimeout(() => {
      candle.classList.add("blowing");
      const rect = candle.getBoundingClientRect();
      createCandleRose(rect.left + rect.width / 2, rect.top - 8, index);

      if (index === candleList.length - 1) {
        setTimeout(() => {
          candleInstruction.textContent = "All your wishes are in the stars, Mahalakshmi! ✨";
          blowButton.classList.add("hidden");
          // The cake cutting starts automatically after a short emotional pause.
          setTimeout(performCakeCut, 1800);
        }, 1200);
      }
    }, index * 650);
  });
});

// Keep legacy controls inert/hidden: the visitor only needs the candle button.
cutButton.classList.add("hidden");
cakeContinue.classList.add("hidden");

// Grand cinematic fireworks: repeated large bursts across the full screen.
function startFireworks() {
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");

  if (fireworksAnimation) cancelAnimationFrame(fireworksAnimation);
  if (fireworksResizeHandler) window.removeEventListener("resize", fireworksResizeHandler);

  let width = window.innerWidth;
  let height = window.innerHeight;
  let ratio = window.devicePixelRatio || 1;

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    ratio = window.devicePixelRatio || 1;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  resizeCanvas();
  fireworksResizeHandler = resizeCanvas;
  window.addEventListener("resize", fireworksResizeHandler);

  const particles = [];
  let frame = 0;
  const palette = [42, 48, 330, 285, 195, 0];

  function burst(x, y, power = 1) {
    const count = Math.floor(105 * power);
    const hue = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < count; i++) {
      const angle = Math.PI * 2 * i / count + Math.random() * .08;
      const speed = (1.5 + Math.random() * 5.4) * power;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: .018 + Math.random() * .025,
        friction: .985,
        life: 65 + Math.random() * 55,
        maxLife: 120,
        radius: 1.1 + Math.random() * 2.8,
        hue: hue + (Math.random() * 24 - 12)
      });
    }
  }

  function animate() {
    if (!document.getElementById("finale").classList.contains("active")) {
      cancelAnimationFrame(fireworksAnimation);
      fireworksAnimation = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);
    frame++;

    if (frame % 17 === 0) {
      burst(width * (.06 + Math.random() * .88), height * (.08 + Math.random() * .52), .72 + Math.random() * .65);
    }
    if (frame % 90 === 0) {
      burst(width * .5, height * .25, 1.5);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= p.friction;
      p.vy = p.vy * p.friction + p.gravity;
      p.life--;

      const opacity = Math.max(0, p.life / p.maxLife);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue},100%,${65 + Math.random() * 18}%,${opacity})`;
      ctx.shadowBlur = 18;
      ctx.shadowColor = `hsla(${p.hue},100%,70%,${opacity})`;
      ctx.fill();

      if (p.life <= 0) particles.splice(i, 1);
    }

    fireworksAnimation = requestAnimationFrame(animate);
  }

  burst(width * .2, height * .28, 1.35);
  burst(width * .8, height * .24, 1.35);
  burst(width * .5, height * .16, 1.1);
  animate();
}

// Reset all interactive scenes for replay
function resetExperience() {
  if (fireworksAnimation) {
    cancelAnimationFrame(fireworksAnimation);
    fireworksAnimation = null;
  }

  document.getElementById("envelopeWrap").classList.remove("open");

  document.getElementById("giftStage").classList.remove("open");
  document.getElementById("giftReveal").classList.remove("show");
  document.getElementById("promiseMoment").classList.remove("show", "promise-accepted");
  document.getElementById("ringBox").classList.remove("opened");
  document.getElementById("loveHeartReveal")?.classList.remove("show");
  document.getElementById("heartUniverseScreen").classList.remove("show");
  document.getElementById("gift").classList.remove("heart-universe-active");
  document.getElementById("heartUniverseScreen").querySelectorAll(".universe-sparkle").forEach(node => node.remove());
  document.getElementById("giftContinue").classList.add("hidden");
  document.getElementById("openGift").classList.remove("hidden");
  document.getElementById("openGift").disabled = false;
  proposalOpened = false;

  candlesBlown = false;
  cakeCut = false;

  candleList.forEach(candle => candle.classList.remove("blowing"));

  document.getElementById("cakeKnife").classList.remove("cutting");
  document.getElementById("cakeStage").classList.remove("cake-is-splitting");
  document.getElementById("cakeStage").querySelectorAll(".cake-half").forEach(half => half.remove());
  document.getElementById("cakeCutLine").classList.remove("visible");
  document.getElementById("cakeSlice").classList.remove("separated");
  document.querySelector(".slice-plate").classList.remove("visible");

  blowButton.classList.remove("hidden");
  blowButton.disabled = false;

  cutButton.classList.add("hidden");
  cutButton.disabled = false;

  cakeContinue.classList.add("hidden");

  candleInstruction.textContent = "Five candles, five beautiful wishes.";
}

document.getElementById("replay").addEventListener("click", () => {
  resetExperience();
  showScene("opening");
});

// Initial effects
dressButterflies();
createOpeningButterflies();
runOpeningGrandReveal();
createStars();
createPetals(25);
