export type MediaVariant = "desktop" | "mobile";

export interface VariantFrameConfig {
  totalFrames: number;
  width: number;
  height: number;
  /** 0-based frame index where seq-visor-burbuja settles on the intact bubble */
  bubbleSeamIndex: number;
  /** 0-based final frame index (retro-futuristic computer) */
  lastFrameIndex: number;
}

export const SCROLL_FRAME_CONFIG: Record<MediaVariant, VariantFrameConfig> = {
  desktop: {
    totalFrames: 128,
    width: 960,
    height: 540,
    bubbleSeamIndex: 59,
    lastFrameIndex: 127,
  },
  mobile: {
    totalFrames: 128,
    width: 540,
    height: 960,
    bubbleSeamIndex: 59,
    lastFrameIndex: 127,
  },
};
