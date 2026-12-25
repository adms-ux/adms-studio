# AGENTS.md — Reglas Técnicas Obligatorias (ADMS Studio v2)

## Comandos de verificación obligatorios antes de cada commit
- Ejecutar siempre: `npm run lint && npx tsc --noEmit && npm run build`
- No hacer push si existen errores de TypeScript, lint o build.
- Revisar siempre los archivos existentes en `src/` antes de crear helpers o componentes nuevos para evitar duplicados.
- Prohibido usar emojis en interfaz, metadatos, textos o comentarios. Usar iconos de `lucide-react` solo donde aporten claridad funcional.

## Peso e inercia de scroll calibrada (Nivel Estudio)
1. Asignar entre `h-[220lvh]` y `h-[280lvh]` por escena en portada para un ritmo cinematográfico holgado y legible.
2. Usar `scrub: 1.4` en GSAP ScrollTrigger.
3. Configurar Lenis con `touchMultiplier: 0.8` en móvil para controlar la sensibilidad táctil sin secuestrar el desplazamiento nativo.
4. Aplicar interpolación suave `lerp` (`currentFrame += (targetFrame - currentFrame) * 0.1` dentro de `gsap.ticker`) sobre el `<canvas>` para que un deslizamiento rápido de pulgar jamás salte escenas.

## Blindaje crítico para Chrome Android e iOS
1. PROHIBIDO usar `pin: true` de GSAP ScrollTrigger o `clip-path` animado en contenedores de pantalla completa en móvil.
2. Usar SIEMPRE `position: sticky; top: 0` nativo de CSS con altura `h-[100lvh]` dentro de la pista padre donde GSAP ScrollTrigger solo lee el progreso (`scrub: 1.4`, sin `pin: true`).
3. Ejecutar siempre `ScrollTrigger.config({ ignoreMobileResize: true })`.
4. En imágenes de fondo, posters y cabeceras críticas usar `loading="eager"` y `decoding="sync"`.
5. PROHIBIDO secuestrar el scroll vertical en móvil: usar `touch-action: pan-y`.
6. Conmutar siempre recursos `16:9` (`public/media/desktop/`) y `9:16` (`public/media/mobile/`) con `gsap.matchMedia()`. Jamás recortar `16:9` para móvil ni estirar `9:16` para monitor.

## Blindaje Image Sequence en un solo `<canvas>` (Anti-parpadeo y Anti-recorte)
1. Usar UN SOLO `<canvas>` continuo para toda la secuencia concatenada (`frame-0001.webp` ... `frame-NNNN.webp`), leyendo el total exacto desde `src/data/scrollConfig.ts`. Prohibido desmontar o alternar múltiples `<canvas>` entre escenas.
2. Precarga progresiva: cargar los primeros 12 fotogramas de inmediato y el resto en segundo plano con `new Image()`.
3. Regla last-valid-frame lock: usar `Math.round(currentFrame)` y PROHIBIDO llamar `ctx.clearRect()` o pintar vacío si `!img.complete || img.naturalWidth === 0`. Mantener visible el último fotograma válido hasta que el nuevo esté decodificado y dibujarlo en un solo `ctx.drawImage()`.
4. Encuadre `object-cover` matemático exacto: usar `dpr = Math.min(window.devicePixelRatio || 1, 1.5)`, actualizar `canvas.width`/`canvas.height` solo ante cambios reales de tamaño (ignorando micro-cambios de la barra de direcciones móvil), calcular `const scale = Math.max(cw / iw, ch / ih)` centrado (`dx = (cw - iw * scale) / 2`, `dy = (ch - ih * scale) / 2`), y redibujar inmediatamente el último fotograma válido tras cada resize.
5. Conmutación instantánea sin fade (`transition-none`) hacia `hero-loop.mp4` y `outro-loop.mp4`, compartiendo exactamente el mismo contenedor `inset-0 w-full h-full` y `object-cover object-center` para eliminar cualquier doble exposición.

## Calibración de `useQualityTier` (Anti-pantalla muerta)
- PROHIBIDO mandar a `fallback` por `navigator.deviceMemory <= 4` o `navigator.hardwareConcurrency <= 4`.
- `high`: desktop y móviles potentes (`dpr` hasta `1.5`, `<canvas>` completo, shaders/efectos avanzados, Boomerang loops y Lenis).
- `medium`: dispositivos con recursos modestos (`hardwareConcurrency <= 4` o `deviceMemory <= 4`): fijar `dpr = 1` y degradar únicamente shaders WebGL pesados si no hay GPU (cayendo limpiamente a Transición Portal), manteniendo 100% activos `<canvas>` Image Sequence, Marco Arquitectónico, Portal, Tipografía Viva, GSAP ScrollTrigger (`scrub`) y loops Boomerang.
- `fallback`: EXCLUSIVAMENTE para `prefers-reduced-motion: reduce`, `navigator.connection?.saveData === true` o conexiones `2g`/`slow-2g`.

## Botones y UI de Estudio
- PROHIBIDO usar botones planos o píldora (`rounded-full`) genéricos.
- Usar botones editoriales arquitectónicos con estructura `[ TEXTO | -> ]` y caja separada para la flecha.
- Prohibido usar emojis en interfaz, metadatos, textos o comentarios.

## Open Graph, Imágenes y Seguridad
- `next.config.ts` debe incluir `images: { unoptimized: true }` y Security Headers estrictos.
- `public/brand/og-share.jpg` debe ser JPEG baseline `1200x630` (< 200 KB) generado con Python PIL usando `progressive=False`.
- Nunca usar prefijo `NEXT_PUBLIC_` en claves API o secretos. Prohibido `dangerouslySetInnerHTML`.
