import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Smartphone, Zap, Globe } from "lucide-react";
import { SubpageHero } from "@/components/SubpageHero";

export const metadata: Metadata = {
  title: "Proceso",
  description:
    "Conoce cómo trabajamos en ADMS Studio en 4 pasos claros: idea y estilo visual, diseño a medida, construcción rápida y publicación lista para clientes.",
};

const ETAPAS = [
  {
    titulo: "1. Idea y estilo visual",
    resumen:
      "Escuchamos lo que hace tu marca, qué vendes y qué imagen quieres proyectar. Definimos la personalidad visual, los mensajes clave y el recorrido de tu sitio antes de empezar a construir.",
    entregables: [
      "Propuesta clara de secciones y mensajes",
      "Paleta de color, tipografía y estilo visual propios",
      "Aprobación del concepto antes de pasar a desarrollo",
    ],
    Icon: Compass,
  },
  {
    titulo: "2. Diseño a medida para celular y computadora",
    resumen:
      "Cada pantalla se diseña pensando por separado en cómo se ve en un teléfono y en un monitor, para que tus fotografías, textos y botones respiren siempre con nitidez.",
    entregables: [
      "Encuadre cuidado para teléfono y pantalla grande",
      "Imágenes ligeras y nítidas sin cortes incómodos",
      "Navegación intuitiva en un toque desde cualquier dispositivo",
    ],
    Icon: Smartphone,
  },
  {
    titulo: "3. Construcción rápida y segura",
    resumen:
      "Programamos tu página desde cero para que abra en instantes, responda con suavidad y proteja tus formularios de contacto contra correo basura.",
    entregables: [
      "Sitio veloz sin pantallas de espera innecesarias",
      "Formularios confiables que llegan directo a tu correo",
      "Buenas prácticas de seguridad y privacidad desde el inicio",
    ],
    Icon: Zap,
  },
  {
    titulo: "4. Publicación lista para recibir clientes",
    resumen:
      "Probamos todo en dispositivos reales, preparamos cómo se ve tu enlace al compartirlo por WhatsApp y dejamos tu sitio publicado y funcionando desde el primer día.",
    entregables: [
      "Revisión completa en celular y computadora",
      "Tarjeta de presentación optimizada para WhatsApp y redes",
      "Publicación en línea lista para empezar a atraer contactos",
    ],
    Icon: Globe,
  },
];

export default function ProcesoPage() {
  return (
    <main className="bg-[#F8F9FA] text-[#0E1520]">
      <SubpageHero
        slug="proceso"
        eyebrow="Proceso"
        title="Cómo construimos tu sitio"
        subtitle="Un camino claro en cuatro etapas para llevar tu idea desde el primer boceto hasta una página lista para atraer clientes."
        imageAlt="Astrolabio óptico minimalista en cerámica blanca, oro y lente prismática"
      />

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5563]">
            Cuatro pasos claros
          </p>
          <h2 className="mt-3 font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] text-[#0E1520] sm:text-4xl">
            Sin complicaciones ni sorpresas en el camino
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Avanzamos contigo paso a paso y con aprobaciones claras en cada
            etapa, para que siempre sepas cómo va tu sitio y cuándo sale en
            línea.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-2">
          {ETAPAS.map(({ titulo, resumen, entregables, Icon }) => (
            <li
              key={titulo}
              className="flex flex-col justify-between rounded-2xl border border-[#0E1520]/10 bg-white p-8 shadow-[0_1px_2px_rgba(7,20,38,0.04)] sm:p-10"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl leading-[1.04] font-bold tracking-[-0.025em] text-[#0E1520] sm:text-[1.65rem]">
                    {titulo}
                  </h3>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] bg-[#071426] text-[#D4A438]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  {resumen}
                </p>
              </div>

              <div className="mt-7 border-t border-[#0E1520]/8 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
                  Qué incluye esta etapa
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
            <h2 className="font-display text-2xl leading-[0.98] font-bold tracking-[-0.03em] sm:text-3xl">
              ¿Listo para dar el primer paso?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
              Cuéntanos lo esencial en dos minutos o envíanos todos los detalles
              de tu proyecto. Te respondemos directo a tu correo.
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
