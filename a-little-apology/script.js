/* =========================================================
   A Little Apology — Interactive Envelope, 3D Bouquet & Finale
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderOliveFabricTexture();
  initDigitalEnvelope();
  initScrollBouquet();
  initFinalDecision();
});

/* ---------------------------------------------------------
   1. PROCEDURAL OLIVE GREEN WOVEN FABRIC TEXTURE
   --------------------------------------------------------- */
function renderOliveFabricTexture() {
  const canvas = document.getElementById("fabricCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const tileSize = 160;
  const offscreen = document.createElement("canvas");
  offscreen.width = tileSize;
  offscreen.height = tileSize;
  const octx = offscreen.getContext("2d");

  // Base deep olive green matching reference fabric
  octx.fillStyle = "#444d33";
  octx.fillRect(0, 0, tileSize, tileSize);

  // Fine woven warp & weft threads
  for (let y = 0; y < tileSize; y += 2) {
    octx.fillStyle = y % 4 === 0 ? "rgba(255, 255, 240, 0.045)" : "rgba(20, 25, 13, 0.14)";
    octx.fillRect(0, y, tileSize, 1);
  }

  for (let x = 0; x < tileSize; x += 2) {
    octx.fillStyle = x % 4 === 0 ? "rgba(235, 242, 215, 0.04)" : "rgba(18, 22, 11, 0.13)";
    octx.fillRect(x, 0, 1, tileSize);
  }

  // Subtle organic linen slub speckles
  for (let i = 0; i < 420; i++) {
    const rx = Math.random() * tileSize;
    const ry = Math.random() * tileSize;
    octx.fillStyle = Math.random() > 0.5 ? "rgba(220, 228, 196, 0.045)" : "rgba(18, 22, 12, 0.08)";
    octx.fillRect(rx, ry, 2, 1);
  }

  function resizeAndDraw() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const pattern = ctx.createPattern(offscreen, "repeat");
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  resizeAndDraw();
  window.addEventListener("resize", resizeAndDraw);
}

/* ---------------------------------------------------------
   2. DIGITAL ENVELOPE OPENING INTERACTION
   --------------------------------------------------------- */
function initDigitalEnvelope() {
  const envelopeWrapper = document.getElementById("envelopeWrapper");
  const openLetterBtn = document.getElementById("openLetterBtn");
  const openingSection = document.getElementById("openingSection");
  const mainExperience = document.getElementById("mainExperience");

  let opened = false;

  function openEnvelope() {
    if (opened) return;
    opened = true;

    envelopeWrapper.classList.add("is-open");

    setTimeout(() => {
      openingSection.classList.add("fade-out");
      document.body.classList.remove("locked");
      mainExperience.classList.add("visible");
      mainExperience.setAttribute("aria-hidden", "false");

      setTimeout(() => {
        openingSection.style.display = "none";
      }, 900);
    }, 950);
  }

  envelopeWrapper.addEventListener("click", openEnvelope);
  envelopeWrapper.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });
  openLetterBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openEnvelope();
  });
}

/* ---------------------------------------------------------
   3. INTERACTIVE 3D FLOWER BOUQUET (MATCHING REFERENCE)
   --------------------------------------------------------- */
function createFlowerSVG(type, uid) {
  if (type === "rose") {
    return `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="roseOuter-${uid}" cx="45%" cy="40%" r="58%">
            <stop offset="0%" stop-color="#ffd9e3"/>
            <stop offset="55%" stop-color="#f59ab2"/>
            <stop offset="100%" stop-color="#d46885"/>
          </radialGradient>
          <radialGradient id="roseMid-${uid}" cx="50%" cy="45%" r="52%">
            <stop offset="0%" stop-color="#ffc8d7"/>
            <stop offset="65%" stop-color="#ec839e"/>
            <stop offset="100%" stop-color="#c45371"/>
          </radialGradient>
          <radialGradient id="roseCore-${uid}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#b84261"/>
            <stop offset="60%" stop-color="#df708e"/>
            <stop offset="100%" stop-color="#f7adc0"/>
          </radialGradient>
        </defs>
        <!-- Outer layered petals -->
        <ellipse cx="60" cy="34" rx="28" ry="22" fill="url(#roseOuter-${uid})"/>
        <ellipse cx="34" cy="58" rx="23" ry="27" transform="rotate(-18 34 58)" fill="url(#roseOuter-${uid})"/>
        <ellipse cx="86" cy="58" rx="23" ry="27" transform="rotate(18 86 58)" fill="url(#roseOuter-${uid})"/>
        <ellipse cx="44" cy="84" rx="25" ry="21" transform="rotate(24 44 84)" fill="url(#roseOuter-${uid})"/>
        <ellipse cx="76" cy="84" rx="25" ry="21" transform="rotate(-24 76 84)" fill="url(#roseOuter-${uid})"/>
        <!-- Middle cupped petals -->
        <path d="M36 56 C36 34, 84 34, 84 56 C84 78, 36 78, 36 56 Z" fill="url(#roseMid-${uid})"/>
        <path d="M40 62 C44 84, 76 84, 80 62" stroke="#b94b68" stroke-width="1.5" fill="none" opacity="0.55"/>
        <path d="M38 52 C52 38, 68 38, 82 52" stroke="#ffe4ec" stroke-width="1.6" fill="none" opacity="0.8"/>
        <!-- Inner spiral -->
        <circle cx="60" cy="58" r="17" fill="url(#roseCore-${uid})"/>
        <path d="M51 58 C51 49, 69 49, 69 58 C69 65, 54 65, 54 58 C54 53, 64 53, 64 58" stroke="#ffe1ea" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </svg>`;
  }

  if (type === "daisy") {
    let petals = "";
    for (let i = 0; i < 16; i++) {
      const angle = i * (360 / 16);
      petals += `<ellipse cx="60" cy="24" rx="6.5" ry="23" transform="rotate(${angle} 60 60)" fill="url(#daisyPetal-${uid})" stroke="#e5e1d8" stroke-width="0.6"/>`;
    }
    return `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="daisyPetal-${uid}" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="78%" stop-color="#faf7f0"/>
            <stop offset="100%" stop-color="#e4dfd3"/>
          </linearGradient>
          <radialGradient id="daisyCenter-${uid}" cx="42%" cy="40%" r="55%">
            <stop offset="0%" stop-color="#ffe26a"/>
            <stop offset="65%" stop-color="#eab324"/>
            <stop offset="100%" stop-color="#b87e12"/>
          </radialGradient>
        </defs>
        ${petals}
        <circle cx="60" cy="60" r="13.5" fill="url(#daisyCenter-${uid})"/>
        <circle cx="57" cy="57" r="4" fill="#fff2a6" opacity="0.55"/>
      </svg>`;
  }

  if (type === "purpleStock") {
    return `
      <svg viewBox="0 0 110 150" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="lavGrad-${uid}" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stop-color="#d8bfff"/>
            <stop offset="55%" stop-color="#9b72dc"/>
            <stop offset="100%" stop-color="#6b44ad"/>
          </radialGradient>
        </defs>
        <path d="M55 142 L55 24" stroke="#6d8d57" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Clustered ruffled stock florets -->
        <g fill="url(#lavGrad-${uid})">
          <circle cx="55" cy="24" r="11"/>
          <circle cx="43" cy="38" r="13"/>
          <circle cx="67" cy="36" r="12"/>
          <circle cx="55" cy="48" r="14"/>
          <circle cx="38" cy="60" r="14"/>
          <circle cx="71" cy="58" r="14"/>
          <circle cx="54" cy="72" r="15"/>
          <circle cx="37" cy="84" r="14"/>
          <circle cx="72" cy="82" r="14"/>
          <circle cx="55" cy="96" r="14"/>
        </g>
        <g fill="#efe3ff" opacity="0.55">
          <circle cx="41" cy="35" r="4"/>
          <circle cx="65" cy="34" r="4"/>
          <circle cx="52" cy="45" r="5"/>
          <circle cx="36" cy="57" r="4.5"/>
          <circle cx="69" cy="55" r="4.5"/>
          <circle cx="52" cy="69" r="5"/>
        </g>
      </svg>`;
  }

  if (type === "freesia") {
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="yellowPetal-${uid}" cx="45%" cy="40%" r="55%">
            <stop offset="0%" stop-color="#fff8d6"/>
            <stop offset="60%" stop-color="#fae08c"/>
            <stop offset="100%" stop-color="#dfb54c"/>
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="26" rx="14" ry="20" fill="url(#yellowPetal-${uid})"/>
        <ellipse cx="28" cy="44" rx="14" ry="20" transform="rotate(-55 28 44)" fill="url(#yellowPetal-${uid})"/>
        <ellipse cx="72" cy="44" rx="14" ry="20" transform="rotate(55 72 44)" fill="url(#yellowPetal-${uid})"/>
        <ellipse cx="35" cy="68" rx="14" ry="19" transform="rotate(-135 35 68)" fill="url(#yellowPetal-${uid})"/>
        <ellipse cx="65" cy="68" rx="14" ry="19" transform="rotate(135 65 68)" fill="url(#yellowPetal-${uid})"/>
        <circle cx="50" cy="49" r="8" fill="#e5a922"/>
      </svg>`;
  }

  if (type === "babysBreath") {
    const dots = [
      [32, 34], [52, 24], [72, 32], [24, 54], [46, 48],
      [66, 52], [82, 48], [38, 70], [58, 72], [74, 68]
    ];
    const blossoms = dots.map(([x, y]) => `
      <circle cx="${x}" cy="${y}" r="5.5" fill="#fffdf8" stroke="#e4decb" stroke-width="0.8"/>
      <circle cx="${x}" cy="${y}" r="1.8" fill="#d9c682"/>
    `).join("");
    return `
      <svg viewBox="0 0 105 105" xmlns="http://www.w3.org/2000/svg">
        <path d="M52 96 L52 48 M52 72 L32 34 M52 64 L72 32 M52 78 L24 54 M52 75 L82 48" stroke="#7d9968" stroke-width="1.6" fill="none"/>
        ${blossoms}
      </svg>`;
  }

  // Silver-dollar eucalyptus sprig
  return `
    <svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="eucaLeaf-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#9cb596"/>
          <stop offset="100%" stop-color="#647f62"/>
        </linearGradient>
      </defs>
      <path d="M50 132 Q48 72 52 14" stroke="#6f8769" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <ellipse cx="52" cy="16" rx="10" ry="12" fill="url(#eucaLeaf-${uid})"/>
      <ellipse cx="33" cy="38" rx="14" ry="11" transform="rotate(-24 33 38)" fill="url(#eucaLeaf-${uid})"/>
      <ellipse cx="69" cy="44" rx="14" ry="11" transform="rotate(24 69 44)" fill="url(#eucaLeaf-${uid})"/>
      <ellipse cx="30" cy="70" rx="16" ry="12" transform="rotate(-18 30 70)" fill="url(#eucaLeaf-${uid})"/>
      <ellipse cx="71" cy="76" rx="16" ry="12" transform="rotate(18 71 76)" fill="url(#eucaLeaf-${uid})"/>
      <ellipse cx="33" cy="102" rx="15" ry="11" transform="rotate(-14 33 102)" fill="url(#eucaLeaf-${uid})"/>
      <ellipse cx="68" cy="106" rx="15" ry="11" transform="rotate(14 68 106)" fill="url(#eucaLeaf-${uid})"/>
    </svg>`;
}

function initScrollBouquet() {
  const bouquetSection = document.getElementById("bouquetSection");
  const flowersLayer = document.getElementById("flowersLayer");
  const wrapBack = document.getElementById("bouquetWrapBack");
  const wrapFront = document.getElementById("bouquetWrapFront");
  const caption = document.getElementById("bouquetCaption");

  // Arranged to match reference bouquet composition (image_64c452)
  const flowerSpecs = [
    // Outer Eucalyptus Stems
    { type: "eucalyptus", size: 112, z: 3, startX: -230, startY: -220, startRot: -65, endX: -125, endY: -78, endRot: -42, arcX: -40, arcY: -30 },
    { type: "eucalyptus", size: 110, z: 3, startX: 235, startY: -200, startRot: 70, endX: 122, endY: -86, endRot: 40, arcX: 45, arcY: -25 },
    { type: "eucalyptus", size: 115, z: 3, startX: -210, startY: 160, startRot: -85, endX: -115, endY: 18, endRot: -58, arcX: -35, arcY: 35 },
    { type: "eucalyptus", size: 108, z: 16, startX: 220, startY: 170, startRot: 80, endX: 112, endY: 22, endRot: 52, arcX: 35, arcY: 30 },
    { type: "eucalyptus", size: 105, z: 3, startX: 45, startY: -260, startRot: 25, endX: 42, endY: -158, endRot: 12, arcX: 20, arcY: -40 },

    // Tall Purple Stock Blossoms (Top & Right)
    { type: "purpleStock", size: 116, z: 5, startX: 85, startY: -250, startRot: 48, endX: 34, endY: -125, endRot: 14, arcX: 30, arcY: -35 },
    { type: "purpleStock", size: 110, z: 5, startX: 220, startY: -120, startRot: 62, endX: 98, endY: -62, endRot: 34, arcX: 40, arcY: -15 },
    { type: "purpleStock", size: 96, z: 5, startX: -95, startY: -245, startRot: -42, endX: -42, endY: -112, endRot: -18, arcX: -25, arcY: -30 },

    // Baby's Breath Airy Clusters
    { type: "babysBreath", size: 95, z: 6, startX: -195, startY: -145, startRot: -50, endX: -88, endY: -102, endRot: -28, arcX: -30, arcY: -20 },
    { type: "babysBreath", size: 86, z: 14, startX: -40, startY: -195, startRot: 30, endX: -6, endY: -46, endRot: 8, arcX: -15, arcY: -25 },
    { type: "babysBreath", size: 88, z: 15, startX: 165, startY: 110, startRot: 55, endX: 66, endY: 24, endRot: 22, arcX: 25, arcY: 20 },

    // Pastel Pink 3D Roses (Focal Blooms)
    { type: "rose", size: 104, z: 9, startX: -175, startY: -65, startRot: -55, endX: -52, endY: -66, endRot: -16, arcX: -35, arcY: -15 },
    { type: "rose", size: 98, z: 8, startX: 185, startY: -75, startRot: 52, endX: 64, endY: -78, endRot: 20, arcX: 35, arcY: -15 },
    { type: "rose", size: 118, z: 12, startX: -25, startY: 195, startRot: -38, endX: 2, endY: -8, endRot: -4, arcX: -20, arcY: 40 },
    { type: "rose", size: 94, z: 11, startX: -185, startY: 95, startRot: -68, endX: -62, endY: 24, endRot: -24, arcX: -30, arcY: 25 },
    { type: "rose", size: 92, z: 10, startX: 190, startY: 45, startRot: 60, endX: 86, endY: -6, endRot: 28, arcX: 32, arcY: 18 },

    // White Shasta Daisies with Golden Centers
    { type: "daisy", size: 84, z: 11, startX: 15, startY: -225, startRot: 45, endX: 8, endY: -98, endRot: 6, arcX: 18, arcY: -30 },
    { type: "daisy", size: 86, z: 13, startX: 175, startY: -15, startRot: 68, endX: 48, endY: -42, endRot: 18, arcX: 30, arcY: -10 },
    { type: "daisy", size: 84, z: 13, startX: -210, startY: 15, startRot: -62, endX: -82, endY: -24, endRot: -22, arcX: -34, arcY: 10 },
    { type: "daisy", size: 82, z: 15, startX: 30, startY: 215, startRot: 44, endX: -4, endY: 44, endRot: 10, arcX: 22, arcY: 35 },

    // Pale Butter-Yellow Freesia Accents
    { type: "freesia", size: 68, z: 12, startX: 135, startY: -165, startRot: 58, endX: 58, endY: -66, endRot: 16, arcX: 24, arcY: -20 },
    { type: "freesia", size: 66, z: 14, startX: 205, startY: 20, startRot: 74, endX: 92, endY: -36, endRot: 26, arcX: 28, arcY: 12 }
  ];

  const flowerEls = flowerSpecs.map((spec, idx) => {
    const el = document.createElement("div");
    el.className = "flower-node";
    el.style.width = `${spec.size}px`;
    el.style.height = `${spec.size}px`;
    el.style.marginLeft = `${-spec.size / 2}px`;
    el.style.marginTop = `${-spec.size / 2}px`;
    el.style.zIndex = spec.z;
    el.innerHTML = createFlowerSVG(spec.type, idx);
    flowersLayer.appendChild(el);
    return { el, spec };
  });

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  let currentProgress = 0;
  let targetProgress = 0;

  function computeScrollTarget() {
    const rect = bouquetSection.getBoundingClientRect();
    const scrollableDistance = bouquetSection.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;
    const scrolled = -rect.top;
    targetProgress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
  }

  function animateBouquet() {
    // Smooth interpolation for fluid 60fps motion
    currentProgress += (targetProgress - currentProgress) * 0.1;

    // Flowers finish gathering by 84% of scroll, holding complete bouquet at bottom
    const gatherRaw = Math.min(1, currentProgress / 0.84);
    const t = easeInOutCubic(gatherRaw);

    flowerEls.forEach(({ el, spec }) => {
      const arc = Math.sin(t * Math.PI);
      const x = spec.startX + (spec.endX - spec.startX) * t + spec.arcX * arc;
      const y = spec.startY + (spec.endY - spec.startY) * t + spec.arcY * arc;
      const rot = spec.startRot + (spec.endRot - spec.startRot) * t;
      const scale = 0.88 + 0.12 * t;

      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    });

    // Reveal wrapping paper and dusty rose ribbon as flowers unite (t > 0.62)
    const wrapProgress = Math.max(0, Math.min(1, (t - 0.62) / 0.38));
    const wrapScale = 0.86 + 0.14 * wrapProgress;
    const wrapY = 26 * (1 - wrapProgress);

    wrapBack.style.opacity = wrapProgress.toFixed(3);
    wrapBack.style.transform = `translate3d(0, ${wrapY.toFixed(2)}px, 0) scale(${wrapScale.toFixed(3)})`;

    wrapFront.style.opacity = wrapProgress.toFixed(3);
    wrapFront.style.transform = `translate3d(0, ${wrapY.toFixed(2)}px, 0) scale(${wrapScale.toFixed(3)})`;

    // Reveal "For You, Always." caption at completion
    const captionProgress = Math.max(0, Math.min(1, (currentProgress - 0.78) / 0.18));
    caption.style.opacity = captionProgress.toFixed(3);
    caption.style.transform = `translate(-50%, ${(14 * (1 - captionProgress)).toFixed(2)}px)`;

    requestAnimationFrame(animateBouquet);
  }

  window.addEventListener("scroll", computeScrollTarget, { passive: true });
  window.addEventListener("resize", computeScrollTarget);
  computeScrollTarget();
  requestAnimationFrame(animateBouquet);
}

/* ---------------------------------------------------------
   4. FINAL PAGE — WILL YOU FORGIVE ME?
   --------------------------------------------------------- */
function initFinalDecision() {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const needTimeBtn = document.getElementById("needTimeBtn");
  const backToQuestionBtn = document.getElementById("backToQuestionBtn");

  const questionCard = document.getElementById("questionCard");
  const forgivenCard = document.getElementById("forgivenCard");
  const spaceCard = document.getElementById("spaceCard");

  let dodgeCount = 0;
  const playfulLabels = [
    "No",
    "Are you sure?",
    "Think again?",
    "Pretty please?",
    "Look at the kitten!",
    "One more chance?"
  ];

  function dodgeNoButton(e) {
    if (e) e.preventDefault();
    dodgeCount++;

    const maxOffsetX = window.innerWidth < 480 ? 85 : 135;
    const maxOffsetY = 48;

    const randomX = (Math.random() * 2 - 1) * maxOffsetX;
    const randomY = (Math.random() * 2 - 1) * maxOffsetY;

    noBtn.style.transform = `translate(${randomX.toFixed(0)}px, ${randomY.toFixed(0)}px)`;
    noBtn.textContent = playfulLabels[dodgeCount % playfulLabels.length];
  }

  noBtn.addEventListener("mouseenter", dodgeNoButton);
  noBtn.addEventListener("touchstart", dodgeNoButton, { passive: false });
  noBtn.addEventListener("click", dodgeNoButton);

  yesBtn.addEventListener("click", () => {
    questionCard.classList.add("hidden");
    spaceCard.classList.add("hidden");
    forgivenCard.classList.remove("hidden");
  });

  needTimeBtn.addEventListener("click", () => {
    questionCard.classList.add("hidden");
    forgivenCard.classList.add("hidden");
    spaceCard.classList.remove("hidden");
  });

  backToQuestionBtn.addEventListener("click", () => {
    spaceCard.classList.add("hidden");
    forgivenCard.classList.add("hidden");
    questionCard.classList.remove("hidden");
  });
}
