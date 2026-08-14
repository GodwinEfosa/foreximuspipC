/**
 * SONIC LOGISTICS — Frame sequence configuration
 *
 * Drop your numbered frame images into assets/frames/ and update the
 * values below to match your files.
 *
 * Examples:
 *   frame_0001.jpg, frame_0002.jpg …  →  prefix: "frame_", padStart: 4, extension: "jpg"
 *   001.webp, 002.webp …              →  prefix: "",       padStart: 3, extension: "webp"
 */
window.HERO_FRAME_CONFIG = {
  /** Folder path relative to index.html */
  basePath: "assets/frames/",

  /** Total number of frames in the sequence (1-indexed file names) */
  totalFrames: 133,

  /**
   * Returns the file name for a given frame index (0-based internally).
   * Adjust this function to match your naming pattern.
   */
  fileName(index) {
    const num = String(index + 1).padStart(4, "0");
    return `frame_${num}.jpg`;
  },

  /**
   * How much extra scroll distance (in viewport heights) is needed
   * to play through the full frame sequence after the hero pins.
   * Higher = slower scrub. 3 means ~3 full viewport scrolls while pinned.
   */
  scrollHeightVh: 3,
};
