"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { useQualityTier } from "@/hooks/useQualityTier";
import {
  SCROLL_FRAME_CONFIG,
  type MediaVariant,
} from "@/data/scrollConfig";
import { EditorialButton } from "@/components/EditorialButton";
import { ArchitecturalFrame } from "@/components/ArchitecturalFrame";
import { LiquidWaveTransition } from "@/components/LiquidWaveTransition";
import { QuickQuoteSection } from "@/components/QuickQuoteSection";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PRIORITY_PRELOAD_COUNT = 12;
const MOBILE_BREAKPOINT_QUERY = "(max-width: 767px)";
const HERO_CUTOFF_PROGRESS = 0.002;
const LERP_FACTOR = 0.1;

const ROULETTE_ITEMS = [
  "NEGOCIOS",
  "TIENDAS ONLINE",
  "EVENTOS",
  "PORTAFOLIOS",
] as const;

const FAQ_ITEMS = [
  {
    question: "¿Cuánto tarda y cómo se cotiza?",
    answer:
      "Cada proyecto se cotiza según su alcance y objetivos. Recibes una propuesta clara con tiempos reales desde el inicio.",
  },
  {
    question: "¿Qué incluye mi sitio web?",
    answer:
      "Diseño a medida para celular y computadora, velocidad optimizada, formulario conectado a tu correo y publicación lista para compartir.",
  },
  {
    question: "¿Cómo empezamos?",
    answer:
      "Nos cuentas tu idea justo aquí abajo en menos de un minuto y te respondemos directo a tu correo.",
  },
] as const;

function buildFrameUrl(variant: MediaVariant, index: number): string {
  const num = String(index + 1).padStart(4, "0");
  return `/media/${variant}/frames/frame-${num}.webp`;
}

/**
 * Maps Act 1 scroll progress (0..1) into 0-based frame indices from scrollConfig.ts:
 * - 0.00 - 0.18: Hero rest (frame 0 / visor)
 * - 0.18 - 0.48: Visor -> Intact Bubble (0 -> bubbleSeamIndex)
 * - 0.48 - 0.72: Reading plateau on Intact Bubble (bubbleSeamIndex fixed)
 * - 0.72 - 1.00: Slow-motion scroll-controlled bubble burst (bubbleSeamIndex -> lastFrameIndex)
 */
function mapAct1ProgressToFrame(
  progress: number,
  variant: MediaVariant
): number {
  const { bubbleSeamIndex, lastFrameIndex } = SCROLL_FRAME_CONFIG[variant];
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0.18) return 0;
  if (p <= 0.48) {
    return ((p - 0.18) / 0.3) * bubbleSeamIndex;
  }
  if (p <= 0.72) return bubbleSeamIndex;
  return (
    bubbleSeamIndex +
    ((p - 0.72) / 0.28) * (lastFrameIndex - bubbleSeamIndex)
  );
}

/**
 * Maps Act 1 Scene 2 plateau progress (0.48..0.71) to vertical roulette index (0..3)
 * with brief holds on each category so every item lands cleanly inside the mask.
 */
function computeRouletteIndex(progress: number): number {
  const t = Math.max(0, Math.min(1, (progress - 0.48) / 0.23));
  if (t <= 0.17) return 0;
  if (t < 0.27) return (t - 0.17) / 0.1;
  if (t <= 0.45) return 1;
  if (t < 0.55) return 1 + (t - 0.45) / 0.1;
  if (t <= 0.73) return 2;
  if (t < 0.83) return 2 + (t - 0.73) / 0.1;
  return 3;
}

/**
 * Maps Act 4 FAQ scroll progress (0..1) into active card position (0..2)
 * with generous reading plateaus at each of the 3 cards.
 */
function mapFaqProgressToIndex(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0.22) return 0;
  if (p < 0.38) return (p - 0.22) / 0.16;
  if (p <= 0.62) return 1;
  if (p < 0.78) return 1 + (p - 0.62) / 0.16;
  return 2;
}

function computeSceneEnvelope(
  progress: number,
  enterStart: number,
  enterEnd: number,
  exitStart: number,
  exitEnd: number
): { opacity: number; translateY: number } {
  if (progress <= enterStart && enterStart > 0) {
    return { opacity: 0, translateY: 18 };
  }
  if (progress < enterEnd && enterEnd > enterStart) {
    const t = (progress - enterStart) / (enterEnd - enterStart);
    return { opacity: t, translateY: (1 - t) * 18 };
  }
  if (progress <= exitStart) {
    return { opacity: 1, translateY: 0 };
  }
  if (progress < exitEnd && exitEnd > exitStart) {
    const t = (progress - exitStart) / (exitEnd - exitStart);
    return { opacity: 1 - t, translateY: -t * 14 };
  }
  if (exitEnd >= 1) {
    return { opacity: 1, translateY: 0 };
  }
  return { opacity: 0, translateY: -14 };
}

function applySceneStyle(
  el: HTMLDivElement | null,
  opacity: number,
  translateY: number
) {
  if (!el) return;
  const clamped = Math.max(0, Math.min(1, opacity));
  el.style.opacity = clamped.toFixed(3);
  el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
  el.style.pointerEvents = clamped > 0.45 ? "auto" : "none";
  el.setAttribute("aria-hidden", clamped < 0.15 ? "true" : "false");
}

function FallbackEditorialFlow() {
  return (
    <div className="bg-[#071426] text-[#F8F9FA]">
      {/* Hero */}
      <section className="relative flex min-h-[100lvh] w-full overflow-hidden bg-[#071426]">
        <picture className="absolute inset-0 h-full w-full">
          <source
            media="(min-width: 768px)"
            srcSet="/media/desktop/keyframe-01.webp"
          />
          <img
            src="/media/mobile/keyframe-01.webp"
            alt="Retrato editorial retro-futurista con visor blanco reflejando el cielo"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#071426]/75 via-[#071426]/20 to-[#071426]/35 md:bg-gradient-to-r md:from-[#071426]/70 md:via-[#071426]/15 md:to-[#071426]/40"
        />
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start px-6 pt-24 pb-12 sm:px-8 md:items-center md:py-24 lg:px-14">
          <div className="max-w-md lg:max-w-lg">
            <h1 className="font-display text-[1.75rem] leading-[0.98] font-bold tracking-[-0.03em] text-[#F8F9FA] uppercase sm:text-4xl lg:text-[2.85rem]">
              TU MARCA MERECE UNA WEB INOLVIDABLE
            </h1>
            <div
              aria-hidden="true"
              className="my-4 h-px w-full max-w-md bg-[#F8F9FA]/25"
            />
            <p className="text-sm leading-relaxed text-[#C2CBD6] sm:text-base lg:text-lg">
              Diseñamos páginas web fuera de lo común para negocios, tiendas,
              eventos y proyectos personales.
            </p>
            <div className="mt-7">
              <EditorialButton href="#formulario-rapido">
                Cotizar proyecto
              </EditorialButton>
            </div>
          </div>
        </div>
      </section>

      {/* Intact Bubble */}
      <section className="relative flex min-h-[100lvh] w-full overflow-hidden bg-[#071426]">
        <picture className="absolute inset-0 h-full w-full">
          <source
            media="(min-width: 768px)"
            srcSet="/media/desktop/keyframe-03.webp"
          />
          <img
            src="/media/mobile/keyframe-03.webp"
            alt="Burbuja óptica prismática flotando sobre el cielo azul estrellado"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#071426]/75 via-[#071426]/20 to-[#071426]/35 md:bg-gradient-to-l md:from-[#071426]/70 md:via-[#071426]/15 md:to-transparent"
        />
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start px-6 pt-24 pb-12 sm:px-8 md:items-center md:justify-end md:py-24 lg:px-14">
          <div className="max-w-lg">
            <span className="inline-block rounded-[2px] border border-[#F8F9FA]/25 bg-[#071426]/60 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-[#D4A438] backdrop-blur-md">
              A tu medida
            </span>
            <h2 className="mt-4 font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] text-[#F8F9FA] uppercase sm:text-4xl">
              NEGOCIOS, TIENDAS ONLINE, EVENTOS Y PORTAFOLIOS
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
              Sin plantillas repetidas. Construidas desde cero para destacar
              desde el primer segundo.
            </p>
            <div className="mt-7">
              <EditorialButton href="/servicios">Ver servicios</EditorialButton>
            </div>
          </div>
        </div>
      </section>

      {/* Computer Manifesto */}
      <section className="relative flex min-h-[100lvh] w-full overflow-hidden bg-[#071426]">
        <picture className="absolute inset-0 h-full w-full">
          <source
            media="(min-width: 768px)"
            srcSet="/media/desktop/keyframe-04.webp"
          />
          <img
            src="/media/mobile/keyframe-04.webp"
            alt="Computador retro-futurista blanco y oro sobre pedestal de piedra travertino"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#071426]/75 via-[#071426]/20 to-[#071426]/35 md:bg-gradient-to-r md:from-[#071426]/70 md:via-[#071426]/15 md:to-transparent"
        />
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start px-6 pt-24 pb-12 sm:px-8 md:items-center md:py-24 lg:px-14">
          <div className="max-w-md lg:max-w-lg">
            <h2 className="font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] uppercase sm:text-4xl lg:text-5xl">
              <span className="block text-[#F8F9FA]">DISEÑO QUE SE SIENTE.</span>
              <span className="mt-1.5 block text-[#C2CBD6]">
                PRECISIÓN QUE VENDE.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
              Rápida en celular, impecable en computadora y pensada para que tus
              clientes te escriban sin rodeos.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <EditorialButton href="/proceso">Ver proceso</EditorialButton>
              <Link
                href="/proyectos"
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8F9FA] underline decoration-[#C2CBD6]/55 underline-offset-4 transition-colors hover:text-[#D4A438] hover:decoration-[#D4A438] sm:text-xs"
              >
                Ver proyectos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Static FAQs */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D4A438]">
          Preguntas frecuentes
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {FAQ_ITEMS.map((item) => (
            <article
              key={item.question}
              className="rounded-[2px] border border-[#F8F9FA]/18 bg-[#071426]/70 p-7"
            >
              <h3 className="font-display text-xl leading-[1.04] font-bold tracking-[-0.02em] text-[#F8F9FA]">
                {item.question}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C2CBD6]">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      <QuickQuoteSection />
    </div>
  );
}

export function ScrollWorld() {
  const { tier, maxDpr, enableLenis } = useQualityTier();

  // Root & shared chrome refs
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Act 1 refs
  const act1TrackRef = useRef<HTMLDivElement>(null);
  const act1StageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const rouletteTrackRef = useRef<HTMLDivElement>(null);
  const rawAct1ProgressRef = useRef(0);

  // Act 2 refs (Portal + Computer reading pause)
  const act2TrackRef = useRef<HTMLDivElement>(null);
  const portalWindowRef = useRef<HTMLDivElement>(null);
  const portalPanRef = useRef<HTMLDivElement>(null);
  const outroVideoRef = useRef<HTMLVideoElement>(null);
  const act2EditorialRef = useRef<HTMLDivElement>(null);
  const rawAct2ProgressRef = useRef(0);

  // Act 4 refs (Depth FAQ carousel)
  const faqTrackRef = useRef<HTMLDivElement>(null);
  const faqCardRefs = useRef<(HTMLElement | null)[]>([null, null, null]);
  const faqDotRefs = useRef<(HTMLSpanElement | null)[]>([null, null, null]);

  const [mediaVariant, setMediaVariant] = useState<MediaVariant | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_BREAKPOINT_QUERY);
    const sync = () => setMediaVariant(mq.matches ? "mobile" : "desktop");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Single Lenis lifecycle exclusively on the homepage with calibrated touchMultiplier: 0.8
  useEffect(() => {
    if (tier !== "high" || !enableLenis) return;

    const lenis = new Lenis({
      duration: 1.25,
      smoothWheel: true,
      touchMultiplier: 0.8,
    });

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onLenisScroll);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
    };
  }, [tier, enableLenis]);

  useGSAP(
    () => {
      if (tier === "fallback") return;
      const root = rootRef.current;
      const act1Track = act1TrackRef.current;
      const act1Stage = act1StageRef.current;
      const canvas = canvasRef.current;
      const act2Track = act2TrackRef.current;
      const faqTrack = faqTrackRef.current;
      if (!root || !act1Track || !act1Stage || !canvas || !act2Track || !faqTrack)
        return;

      ScrollTrigger.config({ ignoreMobileResize: true });

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const mm = gsap.matchMedia();

      const setupExperience = (variant: MediaVariant) => {
        const isMobile = variant === "mobile";
        const { totalFrames } = SCROLL_FRAME_CONFIG[variant];

        let cancelled = false;
        const frames: (HTMLImageElement | null)[] = new Array(totalFrames).fill(
          null
        );
        let lastValidImage: HTMLImageElement | null = null;
        let lastCssWidth = 0;
        let lastCssHeight = 0;

        // Lerp state inside gsap.ticker (ensures rapid thumb flicks never skip scenes)
        let targetFrame = 0;
        let currentFrame = 0;
        let lastDrawnFrame = -1;

        let targetAct1 = 0;
        let currentAct1 = 0;

        let targetAct2 = 0;
        let currentAct2 = 0;

        let targetFaq = 0;
        let currentFaq = 0;

        let targetGlobal = 0;
        let currentGlobal = 0;

        const drawCover = (img: HTMLImageElement) => {
          const cw = canvas.width;
          const ch = canvas.height;
          const iw = img.naturalWidth;
          const ih = img.naturalHeight;
          if (!cw || !ch || !iw || !ih) return;

          const scale = Math.max(cw / iw, ch / ih);
          const drawW = iw * scale;
          const drawH = ih * scale;
          const dx = (cw - drawW) / 2;
          const dy = (ch - drawH) / 2;

          ctx.drawImage(img, dx, dy, drawW, drawH);
        };

        const renderFrame = (requestedIndex: number, force = false) => {
          const idx = Math.max(
            0,
            Math.min(totalFrames - 1, Math.round(requestedIndex))
          );
          if (!force && idx === lastDrawnFrame) return;

          const candidate = frames[idx];

          // Strict last-valid-frame lock: NEVER clearRect or paint empty if image isn't decoded.
          if (candidate && candidate.complete && candidate.naturalWidth > 0) {
            lastValidImage = candidate;
            lastDrawnFrame = idx;
            drawCover(candidate);
          } else if (
            lastValidImage &&
            lastValidImage.complete &&
            lastValidImage.naturalWidth > 0
          ) {
            drawCover(lastValidImage);
          }
        };

        const syncCanvasSize = (force = false) => {
          const rect = act1Stage.getBoundingClientRect();
          const cssW = Math.round(rect.width);
          const cssH = Math.round(rect.height);
          if (cssW <= 0 || cssH <= 0) return;

          // Ignore mobile browser toolbar micro-height jitter when width is unchanged.
          const widthChanged = cssW !== lastCssWidth;
          const heightDelta = Math.abs(cssH - lastCssHeight);
          if (!force && !widthChanged && heightDelta < 96) {
            return;
          }

          lastCssWidth = cssW;
          lastCssHeight = cssH;

          const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
          const targetW = Math.round(cssW * dpr);
          const targetH = Math.round(cssH * dpr);

          if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
          }

          // Immediately redraw last valid frame after any resize.
          if (lastValidImage) {
            drawCover(lastValidImage);
          } else {
            renderFrame(currentFrame, true);
          }
        };

        syncCanvasSize(true);

        const loadFrame = (index: number, priority: boolean) => {
          if (cancelled || frames[index]) return;
          const img = new Image();
          img.decoding = priority ? "sync" : "async";
          img.onload = () => {
            if (cancelled) return;
            const activeIndex = Math.round(currentFrame);
            if (!lastValidImage && index === 0) {
              lastValidImage = img;
              lastDrawnFrame = 0;
              drawCover(img);
            } else if (activeIndex === index) {
              lastValidImage = img;
              lastDrawnFrame = index;
              drawCover(img);
            }
          };
          img.src = buildFrameUrl(variant, index);
          frames[index] = img;
        };

        // Progressive preload: first 12 frames immediately, rest in background batches.
        for (let i = 0; i < Math.min(PRIORITY_PRELOAD_COUNT, totalFrames); i++) {
          loadFrame(i, true);
        }

        let nextBatchIndex = PRIORITY_PRELOAD_COUNT;
        let bgTimerId: number | null = null;
        const scheduleNextBatch = () => {
          if (cancelled || nextBatchIndex >= totalFrames) return;
          const batchEnd = Math.min(nextBatchIndex + 8, totalFrames);
          for (let i = nextBatchIndex; i < batchEnd; i++) {
            loadFrame(i, false);
          }
          nextBatchIndex = batchEnd;
          if (nextBatchIndex < totalFrames) {
            bgTimerId = window.setTimeout(scheduleNextBatch, 55);
          }
        };
        bgTimerId = window.setTimeout(scheduleNextBatch, 110);

        // Instant, zero-fade switching for hero-loop and outro-loop
        const syncHeroLoop = (rawProgress: number) => {
          rawAct1ProgressRef.current = rawProgress;
          const heroVid = heroVideoRef.current;
          if (!heroVid) return;

          if (rawProgress <= HERO_CUTOFF_PROGRESS) {
            heroVid.style.opacity = "1";
            if (heroVid.paused) {
              heroVid.play().catch(() => {});
            }
          } else {
            heroVid.style.opacity = "0";
            if (!heroVid.paused) {
              heroVid.pause();
            }
          }
        };

        const syncOutroLoop = (rawAct2Progress: number) => {
          rawAct2ProgressRef.current = rawAct2Progress;
          const outroVid = outroVideoRef.current;
          if (!outroVid) return;

          // Active during Act 2 reading pause once portal is fully open
          const shouldShow = rawAct2Progress >= 0.5 && rawAct2Progress <= 0.995;
          if (shouldShow) {
            if (outroVid.paused) {
              outroVid.play().catch(() => {});
            }
            if (outroVid.readyState >= 2) {
              outroVid.style.opacity = "1";
            }
          } else {
            outroVid.style.opacity = "0";
            if (!outroVid.paused) {
              outroVid.pause();
            }
          }
        };

        const applyAct1Visuals = (p: number) => {
          if (scrollHintRef.current) {
            const hintOpacity = Math.max(0, Math.min(1, 1 - p / 0.055));
            scrollHintRef.current.style.opacity = hintOpacity.toFixed(3);
          }

          if (rouletteTrackRef.current) {
            const rouletteIndex = computeRouletteIndex(p);
            const shiftPercent = rouletteIndex * (100 / ROULETTE_ITEMS.length);
            rouletteTrackRef.current.style.transform = `translate3d(0, -${shiftPercent.toFixed(3)}%, 0)`;
          }

          // Scene 1 (0% - 18% rest, exits cleanly before bubble arrives)
          const s1 = computeSceneEnvelope(p, 0, 0, 0.16, 0.22);
          // Scene 2 (48% - 72% reading plateau on intact bubble)
          const s2 = computeSceneEnvelope(p, 0.44, 0.485, 0.705, 0.75);

          applySceneStyle(scene1Ref.current, s1.opacity, s1.translateY);
          applySceneStyle(scene2Ref.current, s2.opacity, s2.translateY);
        };

        const applyAct2PortalVisuals = (p: number) => {
          const portal = portalWindowRef.current;
          const pan = portalPanRef.current;

          // Portal expansion (0 -> 0.44): scale + border-radius (zero clip-path)
          const openT = Math.max(0, Math.min(1, p / 0.44));
          const easedOpen = 1 - Math.pow(1 - openT, 3);

          if (portal) {
            const startScaleX = isMobile ? 0.74 : 0.48;
            const startScaleY = isMobile ? 0.64 : 0.72;
            const sx = startScaleX + (1 - startScaleX) * easedOpen;
            const sy = startScaleY + (1 - startScaleY) * easedOpen;
            const radius = (1 - easedOpen) * 20;
            const borderAlpha = (1 - easedOpen) * 0.45;

            portal.style.transform = `scale3d(${sx.toFixed(4)}, ${sy.toFixed(4)}, 1)`;
            portal.style.borderRadius = `${radius.toFixed(1)}px`;
            portal.style.borderColor = `rgba(248, 249, 250, ${borderAlpha.toFixed(3)})`;
          }

          // Slow vertical pan over computer during reading pause, settling to 0 for Act 3 handoff
          if (pan) {
            const panT = Math.max(0, Math.min(1, (p - 0.35) / 0.53));
            const settleT = Math.max(0, Math.min(1, (p - 0.85) / 0.14));
            const panScale = 1.055 - settleT * 0.055;
            const panY = (1.8 - panT * 3.6) * (1 - settleT);
            pan.style.transform = `translate3d(0, ${panY.toFixed(2)}%, 0) scale(${panScale.toFixed(4)})`;
          }

          // Act 2 two-tone editorial block
          const copy = computeSceneEnvelope(p, 0.4, 0.48, 0.88, 0.96);
          applySceneStyle(act2EditorialRef.current, copy.opacity, copy.translateY);
        };

        const applyFaqDepthVisuals = (p: number) => {
          const activeIndex = mapFaqProgressToIndex(p);
          const stepPercent = isMobile ? 96 : 108;

          for (let i = 0; i < FAQ_ITEMS.length; i++) {
            const card = faqCardRefs.current[i];
            if (card) {
              const dist = i - activeIndex;
              const absDist = Math.min(1, Math.abs(dist));
              const scale = 1 - absDist * 0.1;
              const blurPx = absDist * 3;
              const opacity = 1 - absDist * 0.55;
              const xShift = dist * stepPercent;

              card.style.transform = `translate3d(calc(-50% + ${xShift.toFixed(2)}%), -50%, 0) scale(${scale.toFixed(4)})`;
              card.style.filter =
                blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : "none";
              card.style.opacity = opacity.toFixed(3);
              card.style.zIndex = absDist < 0.5 ? "20" : "10";
            }

            const dot = faqDotRefs.current[i];
            if (dot) {
              const isActive = Math.round(activeIndex) === i;
              dot.style.backgroundColor = isActive
                ? "#D4A438"
                : "rgba(248, 249, 250, 0.22)";
              dot.style.transform = isActive ? "scaleX(1.8)" : "scaleX(1)";
            }
          }
        };

        const applyFrameAndGlobalVisuals = (
          globalP: number,
          act2P: number
        ) => {
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.max(
              0,
              Math.min(1, globalP)
            ).toFixed(4)})`;
          }

          const frameEl = frameRef.current;
          if (frameEl) {
            // Converge frame subtly during Act 2 portal opening (bell curve peaking near portal entry)
            const portalConverge =
              act2P > 0.01 && act2P < 0.48
                ? Math.sin((act2P / 0.48) * Math.PI)
                : 0;
            const microDrift = Math.sin(globalP * Math.PI * 3) * 4;
            const padX = Math.max(
              0,
              portalConverge * (isMobile ? 28 : 110) + microDrift
            );
            const padY = Math.max(
              0,
              portalConverge * (isMobile ? 54 : 58) + Math.abs(microDrift) * 0.5
            );
            const starRot = globalP * 180 + portalConverge * 45;
            const frameAlpha = 0.16 + portalConverge * 0.16;

            frameEl.style.setProperty("--frame-pad-x", `${padX.toFixed(1)}px`);
            frameEl.style.setProperty("--frame-pad-y", `${padY.toFixed(1)}px`);
            frameEl.style.setProperty("--star-rot", `${starRot.toFixed(1)}deg`);
            frameEl.style.setProperty("--frame-alpha", frameAlpha.toFixed(3));
          }
        };

        // Initial resting states
        syncHeroLoop(0);
        syncOutroLoop(0);
        applyAct1Visuals(0);
        applyAct2PortalVisuals(0);
        applyFaqDepthVisuals(0);
        applyFrameAndGlobalVisuals(0, 0);

        // ScrollTriggers (scrub: 1.4, ZERO pin: true)
        const globalTrigger = ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.4,
          onUpdate: (self) => {
            targetGlobal = self.progress;
          },
        });

        const act1Trigger = ScrollTrigger.create({
          trigger: act1Track,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.4,
          onUpdate: (self) => {
            targetAct1 = self.progress;
            targetFrame = mapAct1ProgressToFrame(self.progress, variant);
            syncHeroLoop(self.progress);
          },
        });

        const act2Trigger = ScrollTrigger.create({
          trigger: act2Track,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 1.4,
          onUpdate: (self) => {
            targetAct2 = self.progress;
            syncOutroLoop(self.progress);
          },
        });

        const faqTrigger = ScrollTrigger.create({
          trigger: faqTrack,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.4,
          onUpdate: (self) => {
            targetFaq = self.progress;
          },
        });

        // Smooth lerp ticker for calibrated studio scroll inertia
        const onTicker = () => {
          currentFrame += (targetFrame - currentFrame) * LERP_FACTOR;
          currentAct1 += (targetAct1 - currentAct1) * LERP_FACTOR;
          currentAct2 += (targetAct2 - currentAct2) * LERP_FACTOR;
          currentFaq += (targetFaq - currentFaq) * LERP_FACTOR;
          currentGlobal += (targetGlobal - currentGlobal) * LERP_FACTOR;

          renderFrame(currentFrame);
          applyAct1Visuals(currentAct1);
          applyAct2PortalVisuals(currentAct2);
          applyFaqDepthVisuals(currentFaq);
          applyFrameAndGlobalVisuals(currentGlobal, currentAct2);
        };

        gsap.ticker.add(onTicker);

        const onResize = () => syncCanvasSize(false);
        const onOrientationChange = () => {
          window.setTimeout(() => syncCanvasSize(true), 180);
        };
        const onVisibilityChange = () => {
          if (document.visibilityState === "visible") {
            syncCanvasSize(false);
            renderFrame(currentFrame, true);
            syncHeroLoop(rawAct1ProgressRef.current);
            syncOutroLoop(rawAct2ProgressRef.current);
          }
        };

        window.addEventListener("resize", onResize, { passive: true });
        window.addEventListener("orientationchange", onOrientationChange);
        document.addEventListener("visibilitychange", onVisibilityChange);

        return () => {
          cancelled = true;
          if (bgTimerId !== null) {
            window.clearTimeout(bgTimerId);
          }
          gsap.ticker.remove(onTicker);
          window.removeEventListener("resize", onResize);
          window.removeEventListener("orientationchange", onOrientationChange);
          document.removeEventListener("visibilitychange", onVisibilityChange);
          globalTrigger.kill();
          act1Trigger.kill();
          act2Trigger.kill();
          faqTrigger.kill();
        };
      };

      mm.add("(min-width: 768px)", () => setupExperience("desktop"));
      mm.add(MOBILE_BREAKPOINT_QUERY, () => setupExperience("mobile"));

      return () => {
        mm.revert();
      };
    },
    { dependencies: [tier, maxDpr], scope: rootRef }
  );

  if (tier === "fallback") {
    return <FallbackEditorialFlow />;
  }

  return (
    <div ref={rootRef} style={{ touchAction: "pan-y" }} className="bg-[#071426]">
      {/* Fixed Architectural Viewport Frame with corner stars */}
      <ArchitecturalFrame frameRef={frameRef} />

      {/* Ultra-thin horizontal progress bar fixed at bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-[2px] w-full bg-[#F8F9FA]/15"
      >
        <div
          ref={progressBarRef}
          style={{ transform: "scaleX(0)", transformOrigin: "left" }}
          className="h-full w-full bg-[#D4A438] will-change-transform"
        />
      </div>

      {/* =====================================================================
          ACTO 1 — Cine Interactivo <canvas> (Visor -> Burbuja Intacta -> Estallido)
          ===================================================================== */}
      <section
        ref={act1TrackRef}
        aria-label="Presentación interactiva ADMS Studio"
        style={{ touchAction: "pan-y" }}
        className="relative h-[520lvh] w-full bg-[#071426]"
      >
        <div
          ref={act1StageRef}
          style={{ touchAction: "pan-y" }}
          className="sticky top-0 h-[100lvh] w-full overflow-hidden bg-[#071426]"
        >
          {/* Shared full-bleed media container: posters, canvas, hero-loop */}
          <div className="pointer-events-none absolute inset-0 h-full w-full">
            <img
              src="/media/desktop/poster.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="sync"
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-center md:block"
            />
            <img
              src="/media/mobile/poster-mobile.webp"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="sync"
              className="pointer-events-none absolute inset-0 block h-full w-full object-cover object-center md:hidden"
            />

            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 block h-full w-full"
            />

            {mediaVariant && (
              <video
                ref={heroVideoRef}
                key={`hero-${mediaVariant}`}
                src={`/media/${mediaVariant}/hero-loop.mp4`}
                poster={
                  mediaVariant === "desktop"
                    ? "/media/desktop/poster.webp"
                    : "/media/mobile/poster-mobile.webp"
                }
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                onLoadedData={(event) => {
                  const video = event.currentTarget;
                  if (rawAct1ProgressRef.current <= HERO_CUTOFF_PROGRESS) {
                    video.style.opacity = "1";
                    video.play().catch(() => {});
                  } else {
                    video.style.opacity = "0";
                    if (!video.paused) {
                      video.pause();
                    }
                  }
                }}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-none"
              />
            )}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071426]/65 via-transparent to-[#071426]/45 md:bg-gradient-to-b md:from-[#071426]/35 md:via-transparent md:to-[#071426]/35"
          />

          {/* Scene 1 (0% - 18% | Hero rest) */}
          <div
            ref={scene1Ref}
            className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col justify-start px-7 pt-20 sm:px-10 md:justify-center md:pt-0 lg:px-16"
          >
            <div className="max-w-sm md:max-w-[405px] lg:max-w-[450px]">
              <h1 className="font-display text-[1.55rem] leading-[0.98] font-bold tracking-[-0.03em] text-[#F8F9FA] uppercase drop-shadow-[0_2px_18px_rgba(7,20,38,0.65)] sm:text-4xl lg:text-[2.7rem]">
                TU MARCA MERECE UNA WEB INOLVIDABLE
              </h1>
              <div
                aria-hidden="true"
                className="my-3.5 h-px w-full max-w-md bg-[#F8F9FA]/25 sm:my-4"
              />
              <p className="text-[13px] leading-relaxed text-[#F8F9FA]/90 drop-shadow-[0_1px_12px_rgba(7,20,38,0.85)] sm:text-base">
                Diseñamos páginas web fuera de lo común para negocios, tiendas,
                eventos y proyectos personales.
              </p>
              <div className="mt-5 sm:mt-7">
                <EditorialButton href="#formulario-rapido">
                  Cotizar proyecto
                </EditorialButton>
              </div>
            </div>
          </div>

          {/* Scene 2 (48% - 72% | Intact Bubble Plateau + Typography Roulette) */}
          <div
            ref={scene2Ref}
            style={{ opacity: 0, pointerEvents: "none" }}
            aria-hidden="true"
            className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col items-start justify-start px-7 pt-22 sm:px-10 md:items-end md:justify-center md:pt-0 lg:px-16"
          >
            <div className="w-full max-w-[350px] sm:max-w-[500px] md:max-w-[520px] lg:max-w-[580px]">
              <span className="inline-block rounded-[2px] border border-[#F8F9FA]/25 bg-[#071426]/55 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-[#D4A438] backdrop-blur-md">
                A tu medida
              </span>

              {/* Single-line vertical scroll-driven roulette */}
              <div
                aria-label="Negocios, tiendas online, eventos y portafolios"
                className="mt-3 h-[2.25rem] overflow-hidden sm:h-[3rem] lg:h-[3.4rem]"
              >
                <div
                  ref={rouletteTrackRef}
                  style={{ transform: "translate3d(0, 0%, 0)" }}
                  className="flex flex-col will-change-transform"
                >
                  {ROULETTE_ITEMS.map((item) => (
                    <div
                      key={item}
                      className="flex h-[2.25rem] shrink-0 items-center overflow-hidden sm:h-[3rem] lg:h-[3.4rem]"
                    >
                      <span className="whitespace-nowrap font-display text-[1.4rem] leading-none font-extrabold tracking-[-0.03em] text-[#F8F9FA] uppercase drop-shadow-[0_2px_18px_rgba(7,20,38,0.7)] sm:text-[2.1rem] lg:text-[2.55rem]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                aria-hidden="true"
                className="mt-3 h-px w-16 bg-[#D4A438]/80"
              />
              <p className="mt-3.5 max-w-md text-[13px] leading-relaxed text-[#F8F9FA]/92 drop-shadow-[0_1px_12px_rgba(7,20,38,0.85)] sm:text-base">
                Sin plantillas repetidas. Construidas desde cero para destacar
                desde el primer segundo.
              </p>
              <div className="mt-5 sm:mt-7">
                <EditorialButton href="/servicios">
                  Ver servicios
                </EditorialButton>
              </div>
            </div>
          </div>

          {/* Discreet scroll hint at bottom edge (Scene 1) */}
          <div
            ref={scrollHintRef}
            className="pointer-events-none absolute inset-x-0 bottom-7 z-20 flex flex-col items-center gap-2 sm:bottom-9"
          >
            <span
              aria-hidden="true"
              className="block h-8 w-px overflow-hidden bg-[#C2CBD6]/25"
            >
              <span className="animate-scroll-line block h-full w-full bg-[#D4A438]" />
            </span>
            <span className="text-[10px] font-medium tracking-[0.26em] text-[#F8F9FA]/85 uppercase drop-shadow-[0_1px_8px_rgba(7,20,38,0.9)]">
              Desliza
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACTO 2 — Transición Portal con Marco Convergente + Pausa del Computador
          ===================================================================== */}
      <section
        ref={act2TrackRef}
        aria-label="Manifiesto de diseño y precisión"
        style={{ touchAction: "pan-y" }}
        className="relative h-[300lvh] w-full bg-[#071426]"
      >
        <div
          style={{ touchAction: "pan-y" }}
          className="sticky top-0 flex h-[100lvh] w-full items-center justify-center overflow-hidden bg-[#071426]"
        >
          {/* Luminous vertical portal window scaling via transform + border-radius (zero clip-path) */}
          <div
            ref={portalWindowRef}
            style={{
              transform: "scale3d(0.74, 0.64, 1)",
              borderRadius: "20px",
              borderColor: "rgba(248, 249, 250, 0.45)",
            }}
            className="relative h-full w-full overflow-hidden border bg-[#071426] shadow-[0_0_90px_rgba(212,164,56,0.14)] will-change-transform"
          >
            {/* Slow vertical pan container over retro-futuristic computer */}
            <div
              ref={portalPanRef}
              className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
            >
              <img
                src="/media/desktop/keyframe-04.webp"
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="sync"
                className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-center md:block"
              />
              <img
                src="/media/mobile/keyframe-04.webp"
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="sync"
                className="pointer-events-none absolute inset-0 block h-full w-full object-cover object-center md:hidden"
              />

              {mediaVariant && (
                <video
                  ref={outroVideoRef}
                  key={`outro-${mediaVariant}`}
                  src={`/media/${mediaVariant}/outro-loop.mp4`}
                  poster={`/media/${mediaVariant}/keyframe-04.webp`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  onLoadedData={(event) => {
                    const video = event.currentTarget;
                    const active =
                      rawAct2ProgressRef.current >= 0.5 &&
                      rawAct2ProgressRef.current <= 0.995;
                    if (active) {
                      video.style.opacity = "1";
                      video.play().catch(() => {});
                    } else {
                      video.style.opacity = "0";
                      if (!video.paused) {
                        video.pause();
                      }
                    }
                  }}
                  style={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-none"
                />
              )}
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071426]/70 via-transparent to-[#071426]/35 md:bg-gradient-to-r md:from-[#071426]/72 md:via-[#071426]/20 md:to-transparent"
            />
          </div>

          {/* Two-tone Syne editorial block + contextual links */}
          <div
            ref={act2EditorialRef}
            style={{ opacity: 0, pointerEvents: "none" }}
            aria-hidden="true"
            className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col items-start justify-start px-7 pt-20 sm:px-10 md:justify-center md:pt-0 lg:px-16"
          >
            <div className="max-w-sm md:max-w-[460px] lg:max-w-[510px]">
              <h2 className="font-display text-[1.75rem] leading-[0.98] font-bold tracking-[-0.03em] uppercase drop-shadow-[0_2px_18px_rgba(7,20,38,0.7)] sm:text-4xl lg:text-[3rem]">
                <span className="block text-[#F8F9FA]">
                  DISEÑO QUE SE SIENTE.
                </span>
                <span className="mt-1.5 block text-[#C2CBD6]">
                  PRECISIÓN QUE VENDE.
                </span>
              </h2>
              <p className="mt-4 text-[13px] leading-relaxed text-[#F8F9FA]/92 drop-shadow-[0_1px_12px_rgba(7,20,38,0.85)] sm:text-base">
                Rápida en celular, impecable en computadora y pensada para que
                tus clientes te escriban sin rodeos.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5 sm:mt-8 sm:gap-6">
                <EditorialButton href="/proceso">Ver proceso</EditorialButton>
                <Link
                  href="/proyectos"
                  className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8F9FA] underline decoration-[#C2CBD6]/55 underline-offset-4 transition-colors hover:text-[#D4A438] hover:decoration-[#D4A438] sm:text-xs"
                >
                  Ver proyectos
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACTO 3 — Transición de Ola Líquida Viva con Shader WebGL
          ===================================================================== */}
      <LiquidWaveTransition tier={tier} maxDpr={maxDpr} />

      {/* =====================================================================
          ACTO 4 — Preguntas Frecuentes en Profundidad + Formulario + Cierre
          ===================================================================== */}
      <section
        ref={faqTrackRef}
        aria-label="Preguntas frecuentes"
        style={{ touchAction: "pan-y" }}
        className="relative h-[320lvh] w-full bg-[#071426]"
      >
        <div
          style={{ touchAction: "pan-y" }}
          className="sticky top-0 flex h-[100lvh] w-full flex-col justify-center overflow-hidden bg-[#071426] px-6 sm:px-10"
        >
          {/* Starry sky & subtle constellations matching Act 3 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          >
            <g
              stroke="#C2CBD6"
              strokeOpacity="0.14"
              strokeWidth="0.75"
              fill="none"
            >
              <path d="M90 190 L290 130 L480 230 L640 160" />
              <path d="M890 150 L1080 245 L1260 140 L1380 260" />
              <path d="M160 720 L410 640 L610 760" />
              <path d="M940 710 L1180 620 L1340 730" />
              <circle cx="290" cy="130" r="2.1" fill="#D4A438" fillOpacity="0.7" />
              <circle cx="1080" cy="245" r="2.1" fill="#D4A438" fillOpacity="0.7" />
            </g>
            <g fill="#F8F9FA">
              <circle cx="140" cy="80" r="1.2" opacity="0.6" />
              <circle cx="480" cy="230" r="1.4" opacity="0.7" />
              <circle cx="760" cy="110" r="1.1" opacity="0.55" />
              <circle cx="1260" cy="140" r="1.5" opacity="0.75" />
              <circle cx="230" cy="520" r="1.2" opacity="0.55" />
              <circle cx="1210" cy="490" r="1.3" opacity="0.65" />
              <circle cx="410" cy="640" r="1.4" opacity="0.7" />
              <circle cx="1180" cy="620" r="1.5" opacity="0.75" />
            </g>
          </svg>

          <div className="relative z-10 mx-auto w-full max-w-6xl">
            <div className="text-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#D4A438]">
                Preguntas frecuentes
              </p>
              <h2 className="mt-3 font-display text-2xl leading-[0.98] font-bold tracking-[-0.03em] text-[#F8F9FA] uppercase sm:text-4xl">
                CLARIDAD ANTES DE EMPEZAR
              </h2>
            </div>

            {/* Depth-of-field horizontal FAQ stage */}
            <div className="relative mt-10 h-[270px] w-full sm:mt-14 sm:h-[290px]">
              {FAQ_ITEMS.map((item, idx) => (
                <article
                  key={item.question}
                  ref={(el) => {
                    faqCardRefs.current[idx] = el;
                  }}
                  className="absolute top-1/2 left-1/2 w-[84vw] max-w-[460px] rounded-[2px] border border-[#F8F9FA]/22 bg-[#071426]/75 p-7 backdrop-blur-md will-change-transform sm:p-9"
                >
                  <div className="flex items-center justify-between border-b border-[#F8F9FA]/12 pb-4">
                    <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D4A438]">
                      Respuesta directa
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4A438]/80" />
                  </div>
                  <h3 className="mt-5 font-display text-xl leading-[1.06] font-bold tracking-[-0.02em] text-[#F8F9FA] sm:text-2xl">
                    {item.question}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>

            {/* Minimal architectural card indicator */}
            <div
              aria-hidden="true"
              className="mt-8 flex items-center justify-center gap-3"
            >
              {FAQ_ITEMS.map((item, idx) => (
                <span
                  key={item.question}
                  ref={(el) => {
                    faqDotRefs.current[idx] = el;
                  }}
                  className="block h-[2px] w-6 origin-center bg-[#F8F9FA]/25 transition-transform duration-200"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Integrated Quick Quote Form + Monumental ADMS STUDIO Horizon Closing */}
      <QuickQuoteSection />
    </div>
  );
}
