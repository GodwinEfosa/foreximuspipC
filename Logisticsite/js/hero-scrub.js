/**
 * Hero canvas scroll-scrub engine.
 * Maps scroll position → frame index and draws on canvas via rAF.
 */
(function () {
  "use strict";

  const config = window.HERO_FRAME_CONFIG;
  if (!config) {
    console.error("[hero-scrub] HERO_FRAME_CONFIG not found.");
    return;
  }

  const container = document.getElementById("hero-scroll");
  const pin = document.querySelector(".hero-pin");
  const canvas = document.getElementById("hero-canvas");
  const loader = document.getElementById("hero-loader");
  const loaderProgress = document.getElementById("hero-loader-progress");
  const loaderText = document.querySelector(".hero-loader-text");

  if (!container || !canvas) return;

  const ctx = canvas.getContext("2d", { alpha: false });
  let frames = [];
  let isReady = false;
  let currentFrame = -1;
  let pendingUpdate = false;
  let canvasW = 0;
  let canvasH = 0;

  function getDpr() {
    return Math.min(window.devicePixelRatio || 1, 2);
  }

  function frameSrc(index) {
    return config.basePath + config.fileName(index);
  }

  function setLoaderProgress(text) {
    if (loaderProgress) loaderProgress.textContent = text;
  }

  function setLoaderText(text) {
    if (loaderText) loaderText.textContent = text;
  }

  /** Read layout size from pin element (reliable even when canvas rect is 0) */
  function getLayoutSize() {
    const el = pin || canvas.parentElement || canvas;
    const rect = el.getBoundingClientRect();
    return {
      width: Math.max(rect.width, window.innerWidth, 1),
      height: Math.max(rect.height, window.innerHeight, 1),
    };
  }

  function resizeCanvas() {
    const dpr = getDpr();
    const { width, height } = getLayoutSize();
    const w = Math.round(width * dpr);
    const h = Math.round(height * dpr);

    if (w === canvasW && h === canvasH) return;

    canvasW = w;
    canvasH = h;
    canvas.width = w;
    canvas.height = h;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    currentFrame = -1;
    scheduleUpdate();
  }

  function drawCover(img) {
    const cw = getLayoutSize().width;
    const ch = getLayoutSize().height;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;

    if (!iw || !ih || !cw || !ch) return;

    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;

    ctx.fillStyle = "#0d0d0d";
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function getScrollProgress() {
    const scrollable = container.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return 0;

    const rect = container.getBoundingClientRect();
    const scrolled = -rect.top;
    return Math.max(0, Math.min(1, scrolled / scrollable));
  }

  function progressToFrame(progress) {
    const total = frames.length;
    if (total <= 1) return 0;
    return Math.min(total - 1, Math.round(progress * (total - 1)));
  }

  function drawFrameAt(index) {
    const img = frames[index];
    if (img) drawCover(img);
  }

  function update() {
    pendingUpdate = false;

    if (!isReady || frames.length === 0) return;

    const frameIndex = progressToFrame(getScrollProgress());

    if (frameIndex !== currentFrame) {
      currentFrame = frameIndex;
      drawFrameAt(frameIndex);
    }
  }

  function scheduleUpdate() {
    if (pendingUpdate) return;
    pendingUpdate = true;
    requestAnimationFrame(update);
  }

  /**
   * Build in-memory placeholder frames so the scrub always works —
   * even on file://, with missing assets, or corrupt JPEGs.
   */
  function buildProceduralFrames(count) {
    const W = 1280;
    const H = 720;
    const built = [];

    for (let i = 0; i < count; i++) {
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const c = off.getContext("2d");
      const t = i / Math.max(count - 1, 1);

      const sky = c.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#0a1520");
      sky.addColorStop(0.45, "#0d0d0d");
      sky.addColorStop(1, "#111");
      c.fillStyle = sky;
      c.fillRect(0, 0, W, H);

      c.fillStyle = "rgba(227, 30, 36, 0.08)";
      c.beginPath();
      c.ellipse(W * 0.72, H * 0.22, W * 0.28, H * 0.12, 0, 0, Math.PI * 2);
      c.fill();

      const roadY = H * 0.72;
      c.fillStyle = "#141414";
      c.fillRect(0, roadY, W, H - roadY);

      c.strokeStyle = "rgba(255,255,255,0.08)";
      c.lineWidth = 2;
      for (let lane = 0; lane < 8; lane++) {
        const offset = ((lane * 140 - t * 900) % 1120 + 1120) % 1120;
        c.beginPath();
        c.moveTo(offset - 160, roadY + 36);
        c.lineTo(offset, roadY + 36);
        c.stroke();
      }

      const truckX = W * (0.38 + t * 0.34);
      const truckY = roadY - 10;

      c.fillStyle = "rgba(227, 30, 36, 0.25)";
      c.beginPath();
      c.ellipse(truckX + 80, truckY - 20, 120, 40, 0, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = "#1c1c1c";
      c.fillRect(truckX, truckY - 90, 220, 90);
      c.fillRect(truckX + 200, truckY - 130, 280, 130);

      c.fillStyle = "#2a2a2a";
      c.fillRect(truckX + 215, truckY - 115, 90, 70);

      c.fillStyle = "#e31e24";
      c.fillRect(truckX + 8, truckY - 82, 180, 12);

      c.fillStyle = "#ffe8a0";
      c.beginPath();
      c.arc(truckX + 470, truckY - 20, 14, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.arc(truckX + 30, truckY - 20, 14, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = "#222";
      c.beginPath();
      c.arc(truckX + 80, truckY + 8, 34, 0, Math.PI * 2);
      c.arc(truckX + 180, truckY + 8, 34, 0, Math.PI * 2);
      c.arc(truckX + 360, truckY + 8, 34, 0, Math.PI * 2);
      c.arc(truckX + 440, truckY + 8, 34, 0, Math.PI * 2);
      c.fill();

      const img = new Image();
      img.src = off.toDataURL("image/jpeg", 0.82);
      built.push(img);
    }

    return Promise.all(
      built.map(
        (img) =>
          new Promise((resolve) => {
            if (img.complete && img.naturalWidth) {
              resolve(img);
              return;
            }
            img.onload = () => resolve(img);
            img.onerror = () => resolve(img);
          })
      )
    );
  }

  /** Try loading real frame files from assets/frames/ */
  async function loadExternalFrames() {
    const total = config.totalFrames;
    const loaded = new Array(total);
    let successCount = 0;

    const loadOne = (index) =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = "async";

        img.onload = () => {
          const finish = () => {
            if (img.naturalWidth > 0) {
              loaded[index] = img;
              successCount++;
            }
            resolve();
          };
          if (img.decode) img.decode().then(finish).catch(finish);
          else finish();
        };

        img.onerror = () => resolve();
        img.src = frameSrc(index);
      });

    const batchSize = 10;
    for (let i = 0; i < total; i += batchSize) {
      const batch = [];
      for (let j = i; j < Math.min(i + batchSize, total); j++) {
        batch.push(loadOne(j));
        setLoaderProgress(`${Math.round((j / total) * 100)}%`);
      }
      await Promise.all(batch);
    }

    if (successCount === total) {
      return loaded;
    }

    console.warn(
      `[hero-scrub] Loaded ${successCount}/${total} external frames — using built-in sequence until all frames are available.`
    );
    return null;
  }

  function applyScrollHeight() {
    const vh = config.scrollHeightVh + 1;
    container.style.setProperty("--hero-scroll-height", `${vh * 100}vh`);
  }

  function reveal() {
    isReady = true;
    if (loader) loader.classList.add("is-hidden");
    currentFrame = -1;
    resizeCanvas();
    scheduleUpdate();
    requestAnimationFrame(() => {
      currentFrame = -1;
      scheduleUpdate();
    });
    // Dispatch event to signal animations can start
    window.dispatchEvent(new CustomEvent("heroLoaderComplete"));
  }

  async function init() {
    applyScrollHeight();
    resizeCanvas();

    if (window.ResizeObserver && pin) {
      const ro = new ResizeObserver(() => resizeCanvas());
      ro.observe(pin);
    }

    setLoaderText("Preparing animation");

    try {
      const external = await loadExternalFrames();
      if (external) {
        frames = external;
        setLoaderText("Loading experience");
      } else {
        setLoaderText("Building preview frames");
        frames = await buildProceduralFrames(config.totalFrames);
      }
      reveal();
    } catch (err) {
      console.error("[hero-scrub]", err);
      frames = await buildProceduralFrames(config.totalFrames);
      reveal();
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", () => {
      resizeCanvas();
      scheduleUpdate();
    }, { passive: true });

    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", () => {
        resizeCanvas();
        scheduleUpdate();
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        currentFrame = -1;
        scheduleUpdate();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.HeroScrub = { scheduleUpdate, getScrollProgress };
})();
