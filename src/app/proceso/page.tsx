import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Film, Cpu, ShieldCheck } from "lucide-react";
import { SubpageHero } from "@/components/SubpageHero";

export const metadata: Metadata = {
  title: "Proceso",
  description:
    "Conoce las 4 etapas de trabajo de ADMS Studio: dirección de arte, producción visual dual 16:9 y 9:16, ingeniería web y lanzamiento.",
};

const ETAPAS = [
  {
    etapa: "Etapa uno",
    titulo: "Dirección de Arte y Concepto",
    resumen:
      "Traducimos la propuesta comercial de tu marca en un concepto visual propio, definiendo tono editorial, narrativa por escenas, paleta cromática y mapa de rutas.",
    entregables: [
      "Arquitectura de información y copywriting base",
      "Sistema cromático y dirección tipográfica",
      "Storyboard maestro aprobado antes de producir código",
    ],
    Icon: Compass,
  },
  {
    etapa: "Etapa dos",
    titulo: "Producción Visual Dual 16:9 y 9:16",
    resumen:
      "Producimos y encuadramos cada escena, fotografía de cabecera y micro-loop de forma independiente para monitor horizontal y teléfono vertical, garantizando composición limpia en ambas pantallas.",
    entregables: [
      "Keyframes y cabeceras dedicadas en 16:9 y 9:16",
      "Procesado de secuencias WebP y loops boomerang ligeros",
      "Validación de zonas limpias para lectura sin obstrucciones",
    ],
    Icon: Film,
  },
  {
    etapa: "Etapa tres",
    titulo: "Ingeniería Web y Rendimiento",
    resumen:
      "Construimos la plataforma en Next.js con arquitectura limpia, animaciones fluidas sin secuestrar el scroll en móvil y degradación adaptativa para dispositivos con ahorro de datos.",
    entregables: [
      "Canvas continuo anti-parpadeo y carga inicial instantánea",
      "Navegación rápida en 1 clic entre todas las rutas",
      "Formularios validados en servidor y blindados contra spam",
    ],
    Icon: Cpu,
  },
  {
    etapa: "Etapa cuatro",
    titulo: "Lanzamiento y Cumplimiento",
    resumen:
      "Verificamos el comportamiento real en teléfono y escritorio, configuramos cabeceras de seguridad, tarjeta Open Graph para WhatsApp y cumplimiento base de privacidad.",
    entregables: [
      "Pruebas reales en iOS, Chrome Android y escritorio",
      "Cabeceras de seguridad HTTP y metadatos Open Graph",
      "Aviso de privacidad integral y puesta en producción lista para escalar",
    ],
    Icon: ShieldCheck,
  },
];

export default function ProcesoPage() {
  return (
    <main className="bg-[#F8F9FA] text-[#0E1520]">
      <SubpageHero
        slug="proceso"
        eyebrow="Metodología"
        title="Cómo construimos tu sitio"
        subtitle="Un flujo claro que une dirección visual, producción dedicada para monitor y celular, e ingeniería lista para publicar."
        imageAlt="Astrolabio óptico minimalista en cerámica blanca, oro y lente prismática"
      />

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5563]">
            Cuatro etapas transparentes
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-[#0E1520] sm:text-4xl lg:text-[2.75rem]">
            Precisión creativa de principio a lanzamiento
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Cada proyecto avanza con aprobaciones claras en cada etapa, para que
            sepas exactamente qué se diseña, qué se construye y cuándo se
            publica.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-2">
          {ETAPAS.map(({ etapa, titulo, resumen, entregables, Icon }) => (
            <li
              key={titulo}
              className="flex flex-col justify-between rounded-2xl border border-[#0E1520]/10 bg-white p-8 shadow-[0_1px_2px_rgba(7,20,38,0.04)] sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5563]">
                    {etapa}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] bg-[#071426] text-[#D4A438]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-3xl leading-tight tracking-tight text-[#0E1520]">
                  {titulo}
                </h3>
                <p className="mt-3.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  {resumen}
                </p>
              </div>

              <div className="mt-7 border-t border-[#0E1520]/8 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
                  Qué recibes en esta etapa
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#0E1520]/90">
                  {entregables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A438]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-20 flex flex-col items-start justify-between gap-8 rounded-2xl bg-[#071426] p-8 text-[#F8F9FA] sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
              Empecemos a trazar tu proyecto
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
              Comparte lo esencial en dos minutos o envíanos un brief detallado.
              Respondemos directamente por correo electrónico.
            </p>
          </div>
          <Link
            href="/cotizar"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-[2px] border border-[#F8F9FA]/45 bg-[#071426]/55 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F8F9FA] backdrop-blur-md transition-colors duration-200 hover:border-[#F8F9FA] hover:bg-[#F8F9FA] hover:text-[#071426] sm:px-8 sm:py-4 sm:text-xs"
          >
            <span>Cotizar proyecto</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}
