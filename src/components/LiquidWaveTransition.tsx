"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { QualityTier } from "@/hooks/useQualityTier";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface LiquidWaveTransitionProps {
  tier: QualityTier;
  maxDpr: number;
}

const VERTEX_SHADER_SOURCE = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uProgress;
  uniform float uTime;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float starField(vec2 uv, float scale, float density, float t) {
    vec2 grid = uv * scale;
    vec2 id = floor(grid);
    vec2 gv = fract(grid) - 0.5;
    float rnd = hash(id);
    if (rnd < density) return 0.0;
    vec2 offset = vec2(hash(id + 13.7), hash(id + 29.3)) - 0.5;
    float d = length(gv - offset * 0.6);
    float twinkle = 0.65 + 0.35 * sin(t * (1.2 + rnd * 2.4) + rnd * 19.0);
    return smoothstep(0.09, 0.0, d) * twinkle;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // Continuous organic liquid undulation even while scroll is paused
    float waveA = sin(uv.x * 4.4 + uTime * 0.95) * 0.032;
    float waveB = sin(uv.x * 8.6 - uTime * 1.35 + 1.4) * 0.016;
    float ripple = (noise(vec2(uv.x * 5.2 + uTime * 0.28, uTime * 0.22)) - 0.5) * 0.038;

    // Fade wave amplitude cleanly to zero at exact 0.0 and 1.0 endpoints
    float ampMask = sin(clamp(uProgress, 0.0, 1.0) * 3.14159265);
    float crestY = mix(-0.12, 1.14, uProgress) + (waveA + waveB + ripple) * (0.35 + 0.65 * ampMask);

    // Distance relative to the rising liquid crest
    float dist = crestY - uv.y;
    float mask = smoothstep(-0.012, 0.022, dist);

    // Deep midnight sky with subtle zenith-to-horizon depth
    vec3 midnightDeep = vec3(0.027, 0.078, 0.149);
    vec3 midnightLift = vec3(0.055, 0.135, 0.245);
    vec3 skyColor = mix(midnightDeep, midnightLift, smoothstep(0.0, 1.0, uv.y) * 0.45);

    // Fine twinkling stars inside revealed midnight sky
    vec2 starUv = vec2(uv.x * aspect, uv.y);
    float stars = starField(starUv, 26.0, 0.94, uTime) * 0.85
                + starField(starUv + 4.3, 52.0, 0.965, uTime * 0.8) * 0.55;
    skyColor += vec3(0.95, 0.96, 0.99) * stars;

    // Subtle geometric constellation lines
    float diagA = abs(fract((uv.x * 0.9 + uv.y * 0.55) * 2.0) - 0.5);
    float diagB = abs(fract((uv.x * 0.7 - uv.y * 0.85) * 2.0) - 0.5);
    float geoLine = (smoothstep(0.0028, 0.0, diagA) + smoothstep(0.0028, 0.0, diagB)) * 0.045;
    skyColor += vec3(0.76, 0.80, 0.85) * geoLine;

    // Luminous iridescent / prismatic crest (white, polished gold, soft cyan)
    float rimTight = exp(-pow(dist / 0.017, 2.0)) * ampMask;
    float rimWide = exp(-pow((dist + 0.024) / 0.068, 2.0)) * ampMask;
    float phase = uv.x * 6.0 + uTime * 0.7;

    vec3 goldTint = vec3(0.831, 0.643, 0.220);
    vec3 cyanTint = vec3(0.490, 0.820, 0.960);
    vec3 pearlWhite = vec3(0.973, 0.976, 0.980);

    vec3 iridescent = mix(goldTint, cyanTint, 0.5 + 0.5 * sin(phase));
    vec3 crestGlow = pearlWhite * rimTight * 0.92 + iridescent * rimWide * 0.58;

    vec3 finalRgb = skyColor * mask + crestGlow;
    float finalAlpha = clamp(mask + rimTight * 0.85 + rimWide * 0.42, 0.0, 1.0);

    gl_FragColor = vec4(finalRgb, finalAlpha);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function LiquidWaveTransition({
  tier,
  maxDpr,
}: LiquidWaveTransitionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackCurtainRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const inViewRef = useRef(false);

  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const useShader = tier !== "fallback" && !webglUnavailable;

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      ScrollTrigger.config({ ignoreMobileResize: true });

      const trigger = ScrollTrigger.create({
        trigger: track,
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1.4,
        onUpdate: (self) => {
          targetProgressRef.current = self.progress;
          if (!useShader && fallbackCurtainRef.current) {
            const p = Math.max(0, Math.min(1, self.progress));
            fallbackCurtainRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
          }
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { dependencies: [useShader], scope: trackRef }
  );

  useEffect(() => {
    if (!useShader) return;

    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!canvas || !stage || !track) return;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        premultipliedAlpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      queueMicrotask(() => setWebglUnavailable(true));
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      queueMicrotask(() => setWebglUnavailable(true));
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      queueMicrotask(() => setWebglUnavailable(true));
      return;
    }

    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      queueMicrotask(() => setWebglUnavailable(true));
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, "aPosition");
    const uProgressLoc = gl.getUniformLocation(program, "uProgress");
    const uTimeLoc = gl.getUniformLocation(program, "uTime");
    const uResolutionLoc = gl.getUniformLocation(program, "uResolution");

    gl.useProgram(program);
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let lastW = 0;
    let lastH = 0;

    const resize = (force = false) => {
      if (!gl) return;
      const rect = stage.getBoundingClientRect();
      const cssW = Math.round(rect.width);
      const cssH = Math.round(rect.height);
      if (cssW <= 0 || cssH <= 0) return;

      const widthChanged = cssW !== lastW;
      const heightDelta = Math.abs(cssH - lastH);
      if (!force && !widthChanged && heightDelta < 96) return;

      lastW = cssW;
      lastH = cssH;

      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize(true);

    let rafId: number | null = null;
    const startTime = performance.now();

    const draw = (now: number) => {
      if (!gl || !inViewRef.current) {
        rafId = null;
        return;
      }

      // Smooth lerp toward target scroll progress so flicks remain silky
      currentProgressRef.current +=
        (targetProgressRef.current - currentProgressRef.current) * 0.1;

      const elapsedSec = (now - startTime) * 0.001;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform1f(uProgressLoc, currentProgressRef.current);
      gl.uniform1f(uTimeLoc, elapsedSec);
      gl.uniform2f(uResolutionLoc, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = window.requestAnimationFrame(draw);
    };

    const ensureLoop = () => {
      if (inViewRef.current && rafId === null) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        inViewRef.current = visible;
        if (visible) {
          ensureLoop();
        } else if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(track);

    const onResize = () => resize(false);
    const onContextLost = (event: Event) => {
      event.preventDefault();
      setWebglUnavailable(true);
    };

    window.addEventListener("resize", onResize, { passive: true });
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      if (gl) {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vert);
        gl.deleteShader(frag);
      }
    };
  }, [useShader, maxDpr]);

  return (
    <section
      ref={trackRef}
      aria-label="Transición hacia preguntas frecuentes y contacto"
      style={{ touchAction: "pan-y" }}
      className="relative h-[220lvh] w-full bg-[#071426]"
    >
      <div
        ref={stageRef}
        style={{ touchAction: "pan-y" }}
        className="sticky top-0 h-[100lvh] w-full overflow-hidden bg-[#071426]"
      >
        {/* Seamless continuity from Act 2's computer scene underneath the rising wave */}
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

        {useShader ? (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 block h-full w-full"
          />
        ) : (
          /* Clean scale degradation when WebGL is unavailable or on medium/fallback tiers */
          <div
            ref={fallbackCurtainRef}
            aria-hidden="true"
            style={{ transform: "scaleY(0)", transformOrigin: "bottom" }}
            className="pointer-events-none absolute inset-0 h-full w-full bg-[#071426] will-change-transform"
          >
            <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4A438]/85 to-transparent" />
          </div>
        )}
      </div>
    </section>
  );
}
