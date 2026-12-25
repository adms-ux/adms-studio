"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { ArrowUpRight } from "lucide-react";
import { useQualityTier } from "@/hooks/useQualityTier";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TOTAL_FRAMES = 144;
const PRIORITY_PRELOAD_COUNT = 12;
const MOBILE_BREAKPOINT_QUERY = "(max-width: 767px)";
const HERO_CUTOFF_PROGRESS = 0.002;
const OUTRO_ACTIVATION_PROGRESS = 0.992;

const ROULETTE_ITEMS = [
  "NEGOCIOS",
  "TIENDAS ONLINE",
  "EVENTOS",
  "PORTAFOLIOS",
] as const;

const DARK_CTA_CLASS =
  "inline-flex items-center justify-center gap-3 rounded-[2px] border border-[#F8F9FA]/45 bg-[#071426]/55 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F8F9FA] backdrop-blur-md transition-colors duration-200 hover:border-[#F8F9FA] hover:bg-[#F8F9FA] hover:text-[#071426] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4A438] sm:px-8 sm:py-4 sm:text-xs";

function buildFrameUrl(variant: "desktop" | "mobile", index: number): string {
  const num = String(index + 1).padStart(4, "0");
  return `/media/${variant}/frames/frame-${num}.webp`;
}

/**
 * Maps normalized scroll progress (0..1) into 0-based frame indices (0..143)
 * with 4 editorial reading plateaus so each scene rests cleanly before moving on:
 * - 0.00 - 0.08: Scene 1 rest (frame 1 / index 0)
 * - 0.08 - 0.34: Sequence 1 -> 48 (index 0 -> 47)
 * - 0.34 - 0.44: Scene 2 plateau (frame 48 / index 47)
 * - 0.44 - 0.66: Sequence 48 -> 96 (index 47 -> 95)
 * - 0.66 - 0.76: Scene 3 plateau (frame 96 / index 95)
 * - 0.76 - 0.93: Sequence 96 -> 144 (index 95 -> 143)
 * - 0.93 - 1.00: Scene 4 closing plateau (frame 144 / index 143)
 */
function mapProgressToFrame(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0.08) return 0;
  if (p <= 0.34) return ((p - 0.08) / 0.26) * 47;
  if (p <= 0.44) return 47;
  if (p <= 0.66) return 47 + ((p - 0.44) / 0.22) * 48;
  if (p <= 0.76) return 95;
  if (p <= 0.93) return 95 + ((p - 0.76) / 0.17) * 48;
  return TOTAL_FRAMES - 1;
}

/**
 * Maps Scene 2 scroll progress (0.335..0.45) to a stepped vertical roulette index (0..3)
 * with brief holds on each category so every item lands crisply inside the mask.
 */
function computeRouletteIndex(progress: number): number {
  const t = Math.max(0, Math.min(1, (progress - 0.335) / 0.115));
  if (t <= 0.18) return 0;
  if (t < 0.28) return (t - 0.18) / 0.1;
  if (t <= 0.46) return 1;
  if (t < 0.56) return 1 + (t - 0.46) / 0.1;
  if (t <= 0.74) return 2;
  if (t < 0.84) return 2 + (t - 0.74) / 0.1;
  return 3;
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
      {/* Scene 1 Fallback */}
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
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start px-6 pt-24 pb-12 sm:px-8 md:items-center md:py-24 lg:px-12">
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
              <Link href="/cotizar" className={DARK_CTA_CLASS}>
                <span>Cotizar proyecto</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Scene 2 Fallback */}
      <section className="relative flex min-h-[100lvh] w-full overflow-hidden bg-[#071426]">
        <picture className="absolute inset-0 h-full w-full">
          <source
            media="(min-width: 768px)"
            srcSet="/media/desktop/keyframe-02.webp"
          />
          <img
            src="/media/mobile/keyframe-02.webp"
            alt="Nave retro-futurista blanca y oro surcando el cielo estrellado frente a la luna"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#071426]/75 via-[#071426]/20 to-[#071426]/35 md:bg-gradient-to-r md:from-[#071426]/65 md:via-transparent md:to-[#071426]/30"
        />
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start px-6 pt-24 pb-12 sm:px-8 md:pt-28 lg:px-12">
          <div className="max-w-lg">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C2CBD6]">
              PÁGINAS WEB A MEDIDA PARA
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] text-[#F8F9FA] uppercase sm:text-4xl lg:text-5xl">
              NEGOCIOS, TIENDAS ONLINE, EVENTOS Y PORTAFOLIOS
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
              Sin plantillas repetidas. Construidas desde cero para destacar
              desde el primer segundo.
            </p>
          </div>
        </div>
      </section>

      {/* Scene 3 Fallback */}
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
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start px-6 pt-24 pb-12 sm:px-8 md:items-center md:justify-end md:py-24 lg:px-12">
          <div className="max-w-md md:text-right lg:max-w-lg">
            <h2 className="font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] uppercase sm:text-4xl lg:text-5xl">
              <span className="block text-[#F8F9FA]">DISEÑO QUE SE SIENTE.</span>
              <span className="mt-1 block text-[#C2CBD6]">
                PRECISIÓN QUE VENDE.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
              Rápida en celular, impecable en computadora y pensada para que tus
              clientes te contacten sin rodeos.
            </p>
          </div>
        </div>
      </section>

      {/* Scene 4 Fallback */}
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
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start px-6 pt-24 pb-12 sm:px-8 md:items-center md:py-24 lg:px-12">
          <div className="max-w-md border-l-2 border-[#D4A438]/80 pl-5 lg:max-w-lg">
            <h2 className="font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] text-[#F8F9FA] uppercase sm:text-4xl lg:text-[2.75rem]">
              HAGAMOS REALIDAD TU PROYECTO
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
              Cuéntanos qué tienes en mente y te enviamos una propuesta clara
              directo a tu correo.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link href="/cotizar" className={DARK_CTA_CLASS}>
                <span>Cotizar ahora</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/servicios"
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8F9FA] underline decoration-[#C2CBD6]/50 underline-offset-4 transition-colors hover:text-[#D4A438] hover:decoration-[#D4A438] sm:text-xs"
              >
                Ver servicios
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ScrollWorld() {
  const { tier, maxDpr, enableLenis } = useQualityTier();
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const outroVideoRef = useRef<HTMLVideoElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const scene3Ref = useRef<HTMLDivElement>(null);
  const scene4Ref = useRef<HTMLDivElement>(null);
  const rouletteTrackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const rawProgressRef = useRef(0);

  const [mediaVariant, setMediaVariant] = useState<"desktop" | "mobile" | null>(
    null
  );

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_BREAKPOINT_QUERY);
    const sync = () => setMediaVariant(mq.matches ? "mobile" : "desktop");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Single Lenis lifecycle exclusively on the homepage when quality tier is high
  useEffect(() => {
    if (tier !== "high" || !enableLenis) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1,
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
      const track = trackRef.current;
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      if (!track || !stage || !canvas) return;

      ScrollTrigger.config({ ignoreMobileResize: true });

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const mm = gsap.matchMedia();

      const setupOrientation = (variant: "desktop" | "mobile") => {
        let cancelled = false;
        const frames: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(
          null
        );
        let lastValidImage: HTMLImageElement | null = null;
        let lastCssWidth = 0;
        let lastCssHeight = 0;
        const playhead = { progress: 0 };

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

        const renderFrame = (requestedIndex: number) => {
          const idx = Math.max(
            0,
            Math.min(TOTAL_FRAMES - 1, Math.round(requestedIndex))
          );
          const candidate = frames[idx];

          // Strict last-valid-frame lock: NEVER clearRect or paint empty if image isn't decoded.
          if (candidate && candidate.complete && candidate.naturalWidth > 0) {
            lastValidImage = candidate;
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
          const rect = stage.getBoundingClientRect();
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
            renderFrame(mapProgressToFrame(playhead.progress));
          }
        };

        syncCanvasSize(true);

        const loadFrame = (index: number, priority: boolean) => {
          if (cancelled || frames[index]) return;
          const img = new Image();
          img.decoding = priority ? "sync" : "async";
          img.onload = () => {
            if (cancelled) return;
            const activeIndex = Math.round(mapProgressToFrame(playhead.progress));
            if (!lastValidImage && index === 0) {
              lastValidImage = img;
              drawCover(img);
            } else if (activeIndex === index) {
              lastValidImage = img;
              drawCover(img);
            }
          };
          img.src = buildFrameUrl(variant, index);
          frames[index] = img;
        };

        // Progressive preload: first 12 frames immediately, rest in background batches.
        for (let i = 0; i < Math.min(PRIORITY_PRELOAD_COUNT, TOTAL_FRAMES); i++) {
          loadFrame(i, true);
        }

        let nextBatchIndex = PRIORITY_PRELOAD_COUNT;
        let bgTimerId: number | null = null;
        const scheduleNextBatch = () => {
          if (cancelled || nextBatchIndex >= TOTAL_FRAMES) return;
          const batchEnd = Math.min(nextBatchIndex + 8, TOTAL_FRAMES);
          for (let i = nextBatchIndex; i < batchEnd; i++) {
            loadFrame(i, false);
          }
          nextBatchIndex = batchEnd;
          if (nextBatchIndex < TOTAL_FRAMES) {
            bgTimerId = window.setTimeout(scheduleNextBatch, 60);
          }
        };
        bgTimerId = window.setTimeout(scheduleNextBatch, 120);

        // Instant, zero-fade loop visibility switching (eliminates double exposure against canvas)
        const syncLoopVideos = (rawProgress: number) => {
          rawProgressRef.current = rawProgress;

          const heroVid = heroVideoRef.current;
          if (heroVid) {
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
          }

          const outroVid = outroVideoRef.current;
          if (outroVid) {
            if (rawProgress >= OUTRO_ACTIVATION_PROGRESS) {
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
          }
        };

        const updateEditorialState = (scrubbedProgress: number) => {
          // Scroll hint fades cleanly as Scene 1 exits
          if (scrollHintRef.current) {
            const hintOpacity = Math.max(
              0,
              Math.min(1, 1 - scrubbedProgress / 0.045)
            );
            scrollHintRef.current.style.opacity = hintOpacity.toFixed(3);
          }

          // Bottom ultra-thin horizontal progress bar
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.max(
              0,
              Math.min(1, scrubbedProgress)
            ).toFixed(4)})`;
          }

          // Vertical typography roulette synchronized to Scene 2 reading plateau
          if (rouletteTrackRef.current) {
            const rouletteIndex = computeRouletteIndex(scrubbedProgress);
            const shiftPercent = rouletteIndex * (100 / ROULETTE_ITEMS.length);
            rouletteTrackRef.current.style.transform = `translate3d(0, -${shiftPercent.toFixed(3)}%, 0)`;
          }

          // Editorial blocks synchronized strictly to the 4 reading plateaus
          const s1 = computeSceneEnvelope(scrubbedProgress, 0, 0, 0.075, 0.115);
          const s2 = computeSceneEnvelope(
            scrubbedProgress,
            0.31,
            0.34,
            0.445,
            0.48
          );
          const s3 = computeSceneEnvelope(
            scrubbedProgress,
            0.63,
            0.665,
            0.755,
            0.79
          );
          const s4 = computeSceneEnvelope(scrubbedProgress, 0.9, 0.935, 1, 1);

          applySceneStyle(scene1Ref.current, s1.opacity, s1.translateY);
          applySceneStyle(scene2Ref.current, s2.opacity, s2.translateY);
          applySceneStyle(scene3Ref.current, s3.opacity, s3.translateY);
          applySceneStyle(scene4Ref.current, s4.opacity, s4.translateY);
        };

        // Initial resting state at progress = 0
        syncLoopVideos(0);
        updateEditorialState(0);

        const tween = gsap.to(playhead, {
          progress: 1,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.1,
            onUpdate: (self) => {
              syncLoopVideos(self.progress);
            },
          },
          onUpdate: () => {
            renderFrame(mapProgressToFrame(playhead.progress));
            updateEditorialState(playhead.progress);
          },
        });

        const onResize = () => syncCanvasSize(false);
        const onOrientationChange = () => {
          window.setTimeout(() => syncCanvasSize(true), 180);
        };
        const onVisibilityChange = () => {
          if (document.visibilityState === "visible") {
            syncCanvasSize(false);
            renderFrame(mapProgressToFrame(playhead.progress));
            syncLoopVideos(rawProgressRef.current);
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
          window.removeEventListener("resize", onResize);
          window.removeEventListener("orientationchange", onOrientationChange);
          document.removeEventListener("visibilitychange", onVisibilityChange);
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      };

      mm.add("(min-width: 768px)", () => setupOrientation("desktop"));
      mm.add(MOBILE_BREAKPOINT_QUERY, () => setupOrientation("mobile"));

      return () => {
        mm.revert();
      };
    },
    { dependencies: [tier, maxDpr], scope: trackRef }
  );

  if (tier === "fallback") {
    return <FallbackEditorialFlow />;
  }

  return (
    <div
      ref={trackRef}
      style={{ touchAction: "pan-y" }}
      className="relative h-[650lvh] w-full bg-[#071426] md:h-[700lvh]"
    >
      <div
        ref={stageRef}
        style={{ touchAction: "pan-y" }}
        className="sticky top-0 h-[100lvh] w-full overflow-hidden bg-[#071426]"
      >
        {/* Shared full-bleed media container so posters, canvas, and loops share exact geometry */}
        <div className="pointer-events-none absolute inset-0 h-full w-full">
          {/* 0ms LCP instant poster behind canvas — zero blocking preloader */}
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

          {/* Single continuous Image Sequence canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 block h-full w-full"
          />

          {/* Boomerang Hero Micro-Loop (instant cut at progress > 0.002, zero fade) */}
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
                if (rawProgressRef.current <= HERO_CUTOFF_PROGRESS) {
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

          {/* Boomerang Outro Micro-Loop (instant cut at progress >= 0.992 && readyState >= 2, zero fade) */}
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
                if (rawProgressRef.current >= OUTRO_ACTIVATION_PROGRESS) {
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

        {/* Subtle editorial scrims preserving full brightness of photographic subjects */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071426]/65 via-transparent to-[#071426]/45 md:bg-gradient-to-b md:from-[#071426]/35 md:via-transparent md:to-[#071426]/35"
        />

        {/* Scene 1 (Hero — Architectural anchor with horizon line) */}
        <div
          ref={scene1Ref}
          className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col justify-start px-6 pt-20 sm:px-8 md:justify-center md:pt-0 lg:px-12"
        >
          <div className="max-w-sm md:max-w-[400px] lg:max-w-[445px]">
            <h1 className="font-display text-[1.6rem] leading-[0.98] font-bold tracking-[-0.03em] text-[#F8F9FA] uppercase drop-shadow-[0_2px_18px_rgba(7,20,38,0.65)] sm:text-4xl lg:text-[2.7rem]">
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
              <Link href="/cotizar" className={DARK_CTA_CLASS}>
                <span>Cotizar proyecto</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Scene 2 (La Órbita — Scroll-driven vertical typography roulette) */}
        <div
          ref={scene2Ref}
          style={{ opacity: 0, pointerEvents: "none" }}
          aria-hidden="true"
          className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col items-start justify-start px-6 pt-22 sm:px-8 md:pt-28 lg:px-12"
        >
          <div className="w-full max-w-[360px] sm:max-w-[560px] md:max-w-[640px] lg:max-w-[720px]">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C2CBD6] drop-shadow-[0_1px_10px_rgba(7,20,38,0.85)]">
              PÁGINAS WEB A MEDIDA PARA
            </p>

            {/* Vertical scroll-driven roulette window */}
            <div
              aria-label="Negocios, tiendas online, eventos y portafolios"
              className="mt-2.5 h-[2.25rem] overflow-hidden sm:mt-3 sm:h-[3rem] lg:h-[3.5rem]"
            >
              <div
                ref={rouletteTrackRef}
                style={{ transform: "translate3d(0, 0%, 0)" }}
                className="flex flex-col will-change-transform"
              >
                {ROULETTE_ITEMS.map((item) => (
                  <div
                    key={item}
                    className="flex h-[2.25rem] shrink-0 items-center overflow-hidden sm:h-[3rem] lg:h-[3.5rem]"
                  >
                    <span className="whitespace-nowrap font-display text-[1.4rem] leading-none font-extrabold tracking-[-0.03em] text-[#F8F9FA] uppercase drop-shadow-[0_2px_18px_rgba(7,20,38,0.65)] sm:text-[2.15rem] lg:text-[2.65rem]">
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
            <p className="mt-3.5 max-w-md text-[13px] leading-relaxed text-[#F8F9FA]/90 drop-shadow-[0_1px_12px_rgba(7,20,38,0.85)] sm:text-base">
              Sin plantillas repetidas. Construidas desde cero para destacar
              desde el primer segundo.
            </p>
          </div>
        </div>

        {/* Scene 3 (El Prisma — Monumental two-tone manifesto) */}
        <div
          ref={scene3Ref}
          style={{ opacity: 0, pointerEvents: "none" }}
          aria-hidden="true"
          className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col items-start justify-start px-6 pt-22 sm:px-8 md:items-end md:justify-center md:pt-0 lg:px-12"
        >
          <div className="max-w-sm md:max-w-[460px] md:text-right lg:max-w-[520px]">
            <h2 className="font-display text-[1.8rem] leading-[0.98] font-bold tracking-[-0.03em] uppercase drop-shadow-[0_2px_18px_rgba(7,20,38,0.65)] sm:text-4xl lg:text-[3.1rem]">
              <span className="block text-[#F8F9FA]">DISEÑO QUE SE SIENTE.</span>
              <span className="mt-1.5 block text-[#C2CBD6]">
                PRECISIÓN QUE VENDE.
              </span>
            </h2>
            <p className="mt-4 text-[13px] leading-relaxed text-[#F8F9FA]/90 drop-shadow-[0_1px_12px_rgba(7,20,38,0.85)] sm:text-base md:ml-auto md:max-w-md">
              Rápida en celular, impecable en computadora y pensada para que tus
              clientes te contacten sin rodeos.
            </p>
          </div>
        </div>

        {/* Scene 4 (El Computador — Closing panel with vertical gold accent bar) */}
        <div
          ref={scene4Ref}
          style={{ opacity: 0, pointerEvents: "none" }}
          aria-hidden="true"
          className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col items-start justify-start px-6 pt-20 sm:px-8 md:justify-center md:pt-0 lg:px-12"
        >
          <div className="max-w-sm border-l-2 border-[#D4A438]/80 pl-5 md:max-w-[430px] lg:max-w-[475px]">
            <h2 className="font-display text-[1.65rem] leading-[0.98] font-bold tracking-[-0.03em] text-[#F8F9FA] uppercase drop-shadow-[0_2px_18px_rgba(7,20,38,0.65)] sm:text-4xl lg:text-[2.65rem]">
              HAGAMOS REALIDAD TU PROYECTO
            </h2>
            <p className="mt-3.5 text-[13px] leading-relaxed text-[#F8F9FA]/90 drop-shadow-[0_1px_12px_rgba(7,20,38,0.85)] sm:mt-4 sm:text-base">
              Cuéntanos qué tienes en mente y te enviamos una propuesta clara
              directo a tu correo.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 sm:mt-7 sm:gap-6">
              <Link href="/cotizar" className={DARK_CTA_CLASS}>
                <span>Cotizar ahora</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/servicios"
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8F9FA] underline decoration-[#C2CBD6]/55 underline-offset-4 transition-colors hover:text-[#D4A438] hover:decoration-[#D4A438] sm:text-xs"
              >
                Ver servicios
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle vertical scroll indicator centered at bottom edge (Scene 1) */}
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

        {/* Ultra-thin horizontal progress bar fixed at bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] w-full bg-[#F8F9FA]/15"
        >
          <div
            ref={progressBarRef}
            style={{ transform: "scaleX(0)", transformOrigin: "left" }}
            className="h-full w-full bg-[#D4A438] will-change-transform"
          />
        </div>
      </div>
    </div>
  );
}
