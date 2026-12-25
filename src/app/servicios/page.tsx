import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SubpageHero } from "@/components/SubpageHero";
import { SERVICIOS_FORMATOS } from "@/data/servicios";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Páginas web inmersivas, sitios para negocios, tiendas online, portafolios, páginas para eventos y rediseños completos creados a medida.",
};

export default function ServiciosPage() {
  return (
    <main className="bg-[#F8F9FA] text-[#0E1520]">
      <SubpageHero
        slug="servicios"
        eyebrow="Servicios"
        title="Servicios diseñados para destacar"
        subtitle="Páginas web hechas desde cero para negocios, tiendas online, portafolios, eventos y marcas que buscan una presencia memorable."
        imageAlt="Instrumentos de diseño industrial en cerámica blanca, cristal y oro sobre travertino"
      />

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5563]">
            Soluciones a medida
          </p>
          <h2 className="mt-3 font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] text-[#0E1520] sm:text-4xl">
            Elige el formato que mejor impulsa tu proyecto
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Sin plantillas repetidas ni complicaciones técnicas. Diseñamos cada
            sitio alrededor de lo que vendes, a quién le hablas y cómo quieres
            que te contacten.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICIOS_FORMATOS.map((servicio) => (
            <article
              key={servicio.id}
              className="flex flex-col justify-between rounded-2xl border border-[#0E1520]/10 bg-white p-8 shadow-[0_1px_2px_rgba(7,20,38,0.04)] transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(7,20,38,0.08)]"
            >
              <div>
                <h3 className="font-display text-[1.4rem] leading-[1.04] font-bold tracking-[-0.025em] text-[#0E1520]">
                  {servicio.titulo}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                  {servicio.resumen}
                </p>

                <div className="mt-6 border-t border-[#0E1520]/8 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
                    Ideal para
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0E1520]">
                    {servicio.idealPara}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#0E1520]/8 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
                    Qué obtienes
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {servicio.beneficios.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-snug text-[#0E1520]/90"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A438]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <Link
                  href={`/cotizar?tipo=${encodeURIComponent(servicio.tipoFormulario)}`}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-[2px] border border-[#071426] bg-[#071426] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8F9FA] transition-colors duration-200 hover:border-[#D4A438]/70 hover:bg-[#102442] sm:text-xs"
                >
                  <span>Cotizar este servicio</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-8 rounded-2xl bg-[#071426] p-8 text-[#F8F9FA] sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl leading-[0.98] font-bold tracking-[-0.03em] sm:text-3xl">
              ¿No sabes cuál opción encaja mejor contigo?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
              Cuéntanos brevemente qué hace tu negocio y te orientamos con una
              propuesta clara, sin rodeos ni compromisos.
            </p>
          </div>
          <Link
            href="/cotizar"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-[2px] border border-[#F8F9FA]/45 bg-[#071426]/55 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F8F9FA] backdrop-blur-md transition-colors duration-200 hover:border-[#F8F9FA] hover:bg-[#F8F9FA] hover:text-[#071426] sm:px-8 sm:py-4 sm:text-xs"
          >
            <span>Solicitar cotización</span>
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
