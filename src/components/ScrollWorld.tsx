"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { ArrowRight } from "lucide-react";
import { useQualityTier } from "@/hooks/useQualityTier";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TOTAL_FRAMES = 144;
const PRIORITY_PRELOAD_COUNT = 12;
const MOBILE_BREAKPOINT_QUERY = "(max-width: 767px)";
const OUTRO_ACTIVATION_PROGRESS = 0.98;

function buildFrameUrl(variant: "desktop" | "mobile", index: number): string {
  const num = String(index + 1).padStart(4, "0");
  return `/media/${variant}/frames/frame-${num}.webp`;
}

function computeSceneEnvelope(
  progress: number,
  enterStart: number,
  enterEnd: number,
  exitStart: number,
  exitEnd: number
): { opacity: number; translateY: number } {
  if (progress <= enterStart && enterStart > 0) {
    return { opacity: 0, translateY: 20 };
  }
  if (progress < enterEnd && enterEnd > enterStart) {
    const t = (progress - enterStart) / (enterEnd - enterStart);
    return { opacity: t, translateY: (1 - t) * 20 };
  }
  if (progress <= exitStart) {
    return { opacity: 1, translateY: 0 };
  }
  if (progress < exitEnd && exitEnd > exitStart) {
    const t = (progress - exitStart) / (exitEnd - exitStart);
    return { opacity: 1 - t, translateY: -t * 16 };
  }
  if (exitEnd >= 1) {
    return { opacity: 1, translateY: 0 };
  }
  return { opacity: 0, translateY: -16 };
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
  const scenes = [
    {
      id: "escena-1",
      desktopImg: "/media/desktop/keyframe-01.webp",
      mobileImg: "/media/mobile/keyframe-01.webp",
      alt: "Retrato editorial retro-futurista con visor blanco reflejando el cielo",
      isHero: true,
      align: "md:items-center md:justify-start",
      title: "Mundos digitales que se recorren",
      body: "Dirección de arte cinematográfica e ingeniería web para marcas, negocios y proyectos que no quieren parecerse a nadie.",
      primaryCta: { href: "/cotizar", label: "Cotizar proyecto" },
    },
    {
      id: "escena-2",
      desktopImg: "/media/desktop/keyframe-02.webp",
      mobileImg: "/media/mobile/keyframe-02.webp",
      alt: "Nave retro-futurista blanca y oro surcando el cielo estrellado frente a la luna",
      isHero: false,
      align: "md:items-start md:justify-start md:pt-28",
      title: "Presencia diseñada a otra escala",
      body: "Creamos sitios web scroll-driven, tiendas online, portafolios y lanzamientos donde cada pantalla cuenta una historia con claridad comercial.",
    },
    {
      id: "escena-3",
      desktopImg: "/media/desktop/keyframe-03.webp",
      mobileImg: "/media/mobile/keyframe-03.webp",
      alt: "Burbuja óptica prismática flotando sobre el cielo azul estrellado",
      isHero: false,
      align: "md:items-center md:justify-end",
      title: "Cada detalle responde a tu marca",
      body: "Unimos estética editorial, movimiento fluido en monitor y celular, y arquitectura pensada para convertir visitas en clientes.",
    },
    {
      id: "escena-4",
      desktopImg: "/media/desktop/keyframe-04.webp",
      mobileImg: "/media/mobile/keyframe-04.webp",
      alt: "Computador retro-futurista blanco y oro sobre pedestal de piedra travertino",
      isHero: false,
      align: "md:items-center md:justify-start",
      title: "Tu próximo proyecto empieza aquí",
      body: "Cuéntanos qué estás construyendo y diseñamos una experiencia digital a la altura de tu visión.",
      primaryCta: { href: "/cotizar", label: "Cotizar proyecto" },
      secondaryCta: { href: "/servicios", label: "Explorar servicios" },
    },
  ];

  return (
    <div className="bg-[#071426] text-[#F8F9FA]">
      {scenes.map((scene) => (
        <section
          key={scene.id}
          className="relative flex min-h-[100lvh] w-full overflow-hidden bg-[#071426]"
        >
          <picture className="absolute inset-0 h-full w-full">
            <source media="(min-width: 768px)" srcSet={scene.desktopImg} />
            <img
              src={scene.mobileImg}
              alt={scene.alt}
              loading={scene.isHero ? "eager" : "lazy"}
              decoding={scene.isHero ? "sync" : "async"}
              className="h-full w-full object-cover"
            />
          </picture>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#071426]/75 via-[#071426]/20 to-[#071426]/35 md:bg-gradient-to-r md:from-[#071426]/65 md:via-[#071426]/15 md:to-[#071426]/45"
          />
          <div
            className={`relative z-10 mx-auto flex w-full max-w-7xl items-start px-6 pt-24 pb-12 sm:px-8 md:py-24 lg:px-12 ${scene.align}`}
          >
            <div className="max-w-md lg:max-w-lg">
              {scene.isHero ? (
                <h1 className="font-serif text-[2.5rem] leading-[1.04] tracking-tight text-[#F8F9FA] sm:text-5xl lg:text-6xl">
                  {scene.title}
                </h1>
              ) : (
                <h2 className="font-serif text-4xl leading-[1.06] tracking-tight text-[#F8F9FA] sm:text-5xl lg:text-6xl">
                  {scene.title}
                </h2>
              )}
              <p className="mt-4 text-sm leading-relaxed text-[#C2CBD6] sm:text-base lg:text-lg">
                {scene.body}
              </p>
              {(scene.primaryCta || scene.secondaryCta) && (
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  {scene.primaryCta && (
                    <Link
                      href={scene.primaryCta.href}
                      className="inline-flex items-center gap-2 rounded-full bg-[#D4A438] px-6 py-3 text-sm font-semibold text-[#071426] transition-transform duration-200 hover:-translate-y-0.5 sm:text-base"
                    >
                      <span>{scene.primaryCta.label}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                  {scene.secondaryCta && (
                    <Link
                      href={scene.secondaryCta.href}
                      className="text-sm font-medium text-[#F8F9FA] underline decoration-[#C2CBD6]/50 underline-offset-4 transition-colors hover:text-[#D4A438] hover:decoration-[#D4A438]"
                    >
                      {scene.secondaryCta.label}
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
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
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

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
      duration: 1.1,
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
        const playhead = { frame: 0 };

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
            renderFrame(playhead.frame);
          }
        };

        syncCanvasSize(true);

        const loadFrame = (index: number, priority: boolean) => {
          if (cancelled || frames[index]) return;
          const img = new Image();
          img.decoding = priority ? "sync" : "async";
          img.onload = () => {
            if (cancelled) return;
            if (!lastValidImage && index === 0) {
              lastValidImage = img;
              drawCover(img);
            } else if (Math.round(playhead.frame) === index) {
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

        const syncOutroVideo = (progress: number) => {
          const outroVid = outroVideoRef.current;
          if (!outroVid) return;

          const atRestEnd = progress >= OUTRO_ACTIVATION_PROGRESS;
          if (atRestEnd) {
            if (outroVid.paused) {
              outroVid.play().catch(() => {});
            }
            // Only reveal once video has decoded frame data so there is zero black flash
            if (outroVid.readyState >= 2) {
              outroVid.style.transition = "opacity 220ms ease-out";
              outroVid.style.opacity = "1";
            }
          } else {
            // Hide immediately when scrolling back up so live canvas scrubbing takes over without lag
            outroVid.style.transition = "none";
            outroVid.style.opacity = "0";
            if (!outroVid.paused) {
              outroVid.pause();
            }
          }
        };

        const updateVisualState = (progress: number) => {
          scrollProgressRef.current = progress;

          // Crossfade hero boomerang loop cleanly into canvas as scrolling starts
          const heroVid = heroVideoRef.current;
          if (heroVid) {
            const heroOpacity = Math.max(0, Math.min(1, 1 - progress / 0.065));
            heroVid.style.opacity = heroOpacity.toFixed(3);
            if (heroOpacity <= 0.01 && !heroVid.paused) {
              heroVid.pause();
            } else if (heroOpacity > 0.05 && heroVid.paused) {
              heroVid.play().catch(() => {});
            }
          }

          // Boomerang outro loop activates smoothly at Scene 4 rest (~98%-100%)
          syncOutroVideo(progress);

          // Scroll hint fades cleanly on initial movement
          if (scrollHintRef.current) {
            const hintOpacity = Math.max(0, Math.min(1, 1 - progress / 0.07));
            scrollHintRef.current.style.opacity = hintOpacity.toFixed(3);
          }

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleY(${Math.max(
              0.04,
              Math.min(1, progress)
            ).toFixed(4)})`;
          }

          // Synchronized 4 editorial scenes
          const s1 = computeSceneEnvelope(progress, 0, 0, 0.14, 0.22);
          const s2 = computeSceneEnvelope(progress, 0.26, 0.31, 0.42, 0.48);
          const s3 = computeSceneEnvelope(progress, 0.52, 0.57, 0.68, 0.74);
          const s4 = computeSceneEnvelope(progress, 0.78, 0.85, 1, 1);

          applySceneStyle(scene1Ref.current, s1.opacity, s1.translateY);
          applySceneStyle(scene2Ref.current, s2.opacity, s2.translateY);
          applySceneStyle(scene3Ref.current, s3.opacity, s3.translateY);
          applySceneStyle(scene4Ref.current, s4.opacity, s4.translateY);
        };

        // Initial resting state at progress = 0
        updateVisualState(0);

        const tween = gsap.to(playhead, {
          frame: TOTAL_FRAMES - 1,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (self) => {
              renderFrame(playhead.frame);
              updateVisualState(self.progress);
            },
          },
          onUpdate: () => {
            renderFrame(playhead.frame);
          },
        });

        const onResize = () => syncCanvasSize(false);
        const onOrientationChange = () => {
          window.setTimeout(() => syncCanvasSize(true), 180);
        };
        const onVisibilityChange = () => {
          if (document.visibilityState === "visible") {
            syncCanvasSize(false);
            renderFrame(playhead.frame);
            const heroVid = heroVideoRef.current;
            if (heroVid && Number(heroVid.style.opacity || "1") > 0.05) {
              heroVid.play().catch(() => {});
            }
            syncOutroVideo(scrollProgressRef.current);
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
      className="relative h-[400lvh] w-full bg-[#071426]"
    >
      <div
        ref={stageRef}
        style={{ touchAction: "pan-y" }}
        className="sticky top-0 h-[100lvh] w-full overflow-hidden bg-[#071426]"
      >
        {/* 0ms LCP instant poster behind canvas — zero blocking preloader */}
        <img
          src="/media/desktop/poster.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="sync"
          className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover md:block"
        />
        <img
          src="/media/mobile/poster-mobile.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="sync"
          className="pointer-events-none absolute inset-0 block h-full w-full object-cover md:hidden"
        />

        {/* Single continuous Image Sequence canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block h-full w-full"
        />

        {/* Boomerang Hero Micro-Loop (Scene 1 resting state) */}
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
            className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-150"
          />
        )}

        {/* Boomerang Outro Micro-Loop (Scene 4 resting state) */}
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
              if (scrollProgressRef.current >= OUTRO_ACTIVATION_PROGRESS) {
                video.style.transition = "opacity 220ms ease-out";
                video.style.opacity = "1";
                video.play().catch(() => {});
              } else {
                video.style.transition = "none";
                video.style.opacity = "0";
                if (!video.paused) {
                  video.pause();
                }
              }
            }}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Subtle editorial scrims preserving full brightness of photographic subjects */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071426]/65 via-transparent to-[#071426]/45 md:bg-gradient-to-b md:from-[#071426]/35 md:via-transparent md:to-[#071426]/35"
        />

        {/* Scene 1 (0%-22%) — El Portal */}
        <div
          ref={scene1Ref}
          className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col justify-start px-6 pt-20 sm:px-8 md:justify-center md:pt-0 lg:px-12"
        >
          <div className="max-w-sm rounded-2xl md:max-w-[385px] lg:max-w-[420px]">
            <h1 className="font-serif text-[2.35rem] leading-[1.03] tracking-tight text-[#F8F9FA] drop-shadow-[0_2px_18px_rgba(7,20,38,0.65)] sm:text-5xl lg:text-[4.15rem]">
              Mundos digitales que se recorren
            </h1>
            <p className="mt-3.5 text-sm leading-relaxed text-[#F8F9FA]/90 drop-shadow-[0_1px_12px_rgba(7,20,38,0.85)] sm:mt-4 sm:text-base lg:text-[1.05rem]">
              Dirección de arte cinematográfica e ingeniería web para marcas,
              negocios y proyectos que no quieren parecerse a nadie.
            </p>
            <div className="mt-5 sm:mt-7">
              <Link
                href="/cotizar"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4A438] px-6 py-3 text-sm font-semibold text-[#071426] shadow-[0_8px_28px_rgba(7,20,38,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105 sm:px-7 sm:py-3.5 sm:text-base"
              >
                <span>Cotizar proyecto</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Scene 2 (26%-48%) — La Órbita (Desktop upper-left clean sky, Mobile top 40%) */}
        <div
          ref={scene2Ref}
          style={{ opacity: 0, pointerEvents: "none" }}
          aria-hidden="true"
          className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col items-start justify-start px-6 pt-22 sm:px-8 md:pt-28 lg:px-12"
        >
          <div className="max-w-sm md:max-w-[460px] lg:max-w-[500px]">
            <h2 className="font-serif text-[2.25rem] leading-[1.04] tracking-tight text-[#F8F9FA] drop-shadow-[0_2px_18px_rgba(7,20,38,0.65)] sm:text-5xl lg:text-[3.85rem]">
              Presencia diseñada a otra escala
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#F8F9FA]/90 drop-shadow-[0_1px_12px_rgba(7,20,38,0.85)] sm:mt-4 sm:text-base lg:text-[1.05rem]">
              Creamos sitios web scroll-driven, tiendas online, portafolios y
              lanzamientos donde cada pantalla cuenta una historia con claridad
              comercial.
            </p>
          </div>
        </div>

        {/* Scene 3 (52%-74%) — El Prisma (Desktop clean right half, Mobile top 40-45%) */}
        <div
          ref={scene3Ref}
          style={{ opacity: 0, pointerEvents: "none" }}
          aria-hidden="true"
          className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col items-start justify-start px-6 pt-22 sm:px-8 md:items-end md:justify-center md:pt-0 lg:px-12"
        >
          <div className="max-w-sm md:max-w-[430px] lg:max-w-[470px]">
            <h2 className="font-serif text-[2.25rem] leading-[1.04] tracking-tight text-[#F8F9FA] drop-shadow-[0_2px_18px_rgba(7,20,38,0.65)] sm:text-5xl lg:text-[3.85rem]">
              Cada detalle responde a tu marca
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#F8F9FA]/90 drop-shadow-[0_1px_12px_rgba(7,20,38,0.85)] sm:mt-4 sm:text-base lg:text-[1.05rem]">
              Unimos estética editorial, movimiento fluido en monitor y celular,
              y arquitectura pensada para convertir visitas en clientes.
            </p>
          </div>
        </div>

        {/* Scene 4 (78%-100%) — El Computador y Cierre (Desktop clean left half, Mobile top 45%) */}
        <div
          ref={scene4Ref}
          style={{ opacity: 0, pointerEvents: "none" }}
          aria-hidden="true"
          className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col items-start justify-start px-6 pt-20 sm:px-8 md:justify-center md:pt-0 lg:px-12"
        >
          <div className="max-w-sm md:max-w-[440px] lg:max-w-[480px]">
            <h2 className="font-serif text-[2.25rem] leading-[1.04] tracking-tight text-[#F8F9FA] drop-shadow-[0_2px_18px_rgba(7,20,38,0.65)] sm:text-5xl lg:text-[3.85rem]">
              Tu próximo proyecto empieza aquí
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#F8F9FA]/90 drop-shadow-[0_1px_12px_rgba(7,20,38,0.85)] sm:mt-4 sm:text-base lg:text-[1.05rem]">
              Cuéntanos qué estás construyendo y diseñamos una experiencia
              digital a la altura de tu visión.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 sm:mt-7">
              <Link
                href="/cotizar"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4A438] px-6 py-3 text-sm font-semibold text-[#071426] shadow-[0_8px_28px_rgba(7,20,38,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105 sm:px-7 sm:py-3.5 sm:text-base"
              >
                <span>Cotizar proyecto</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/servicios"
                className="text-sm font-medium text-[#F8F9FA] underline decoration-[#C2CBD6]/55 underline-offset-4 transition-colors hover:text-[#D4A438] hover:decoration-[#D4A438]"
              >
                Explorar servicios
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle vertical scroll indicator centered at bottom edge (Scene 1) */}
        <div
          ref={scrollHintRef}
          className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex flex-col items-center gap-2.5 sm:bottom-8"
        >
          <span
            aria-hidden="true"
            className="block h-9 w-px overflow-hidden bg-[#C2CBD6]/25"
          >
            <span className="animate-scroll-line block h-full w-full bg-[#D4A438]" />
          </span>
          <span className="text-[11px] font-medium tracking-[0.22em] text-[#F8F9FA]/85 uppercase drop-shadow-[0_1px_8px_rgba(7,20,38,0.9)]">
            Desliza para explorar
          </span>
        </div>

        {/* Minimal vertical progress rail (desktop only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed right-6 top-1/2 z-20 hidden h-28 w-px -translate-y-1/2 overflow-hidden bg-[#C2CBD6]/20 md:block"
        >
          <div
            ref={progressBarRef}
            style={{ transform: "scaleY(0.04)", transformOrigin: "top" }}
            className="h-full w-full bg-[#D4A438]"
          />
        </div>
      </div>
    </div>
  );
}
