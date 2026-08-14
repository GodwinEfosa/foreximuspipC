/**
 * Generates placeholder frame images for local testing.
 * Run: node scripts/generate-placeholder-frames.js
 *
 * Creates assets/frames/frame_0001.jpg … frame_NNNN.jpg
 * Delete these once you add your real truck sequence.
 */
const fs = require("fs");
const path = require("path");

const TOTAL = 120;
const OUT_DIR = path.join(__dirname, "..", "assets", "frames");

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

/** Valid 320×180 dark JPEG (generated once, reused with hue shift via re-encode not needed for scrub test) */
function createSolidJpeg(width, height, r, g, b) {
  const { createCanvas } = tryRequireCanvas();
  if (createCanvas) {
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, 0, width, height);

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, `rgba(227, 30, 36, ${0.08 + (r / 255) * 0.12})`);
    grad.addColorStop(1, "rgba(13, 13, 13, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText(`Frame ${r}`, 12, 24);
    return canvas.toBuffer("image/jpeg", { quality: 0.85 });
  }

  return Buffer.from(MINIMAL_JPEG_B64, "base64");
}

function tryRequireCanvas() {
  try {
    return require("canvas");
  } catch {
    return {};
  }
}

const MINIMAL_JPEG_B64 =
  "/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDAREAAhEBAxEBAP/CABEIAAEAAQMAAwEAAAAAAAAAAAAAAQIDBAUGBwj/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAADmitCt/wD/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAEFAv/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQMBAT8Bf//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQIBAT8Bf//EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEABj8Cf//EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAT8hf//Z";

console.log(`Generating ${TOTAL} placeholder frames in ${OUT_DIR}…`);

for (let i = 0; i < TOTAL; i++) {
  const t = i / Math.max(TOTAL - 1, 1);
  const r = Math.round(20 + t * 60);
  const g = Math.round(13 + t * 15);
  const b = Math.round(13 + t * 25);
  const num = String(i + 1).padStart(4, "0");
  const filePath = path.join(OUT_DIR, `frame_${num}.jpg`);
  fs.writeFileSync(filePath, createSolidJpeg(640, 360, r, g, b));
}

console.log("Done. Replace these with your real truck frame sequence.");
