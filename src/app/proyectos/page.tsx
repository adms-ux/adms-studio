import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { SubpageHero } from "@/components/SubpageHero";
import { PROYECTOS_DATA } from "@/data/proyectos";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Laboratorio de formatos interactivos y próximos casos publicados por ADMS Studio.",
};

export default function ProyectosPage() {
  const publicados = PROYECTOS_DATA.filter((p) => p.estado === "publicado");
  const laboratorio = PROYECTOS_DATA.filter((p) => p.estado === "laboratorio");

  return (
    <main className="bg-[#F8F9FA] text-[#0E1520]">
      <SubpageHero
        slug="proyectos"
        eyebrow="Portafolio"
        title="Laboratorio y proyectos"
        subtitle="Espacio reservado para nuestras próximas publicaciones y demostradores de formato interactivo."
        imageAlt="Galería arquitectónica de tres portales blanco y oro bajo cielo azul estrellado"
      />

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        {publicados.length > 0 && (
          <div className="mb-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5563]">
              Casos publicados
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#0E1520] sm:text-4xl">
              Proyectos recientes
            </h2>
          </div>
        )}

        <div className="flex flex-col justify-between gap-6 border-b border-[#0E1520]/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5563]">
              Formatos en Laboratorio
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-[#0E1520] sm:text-4xl lg:text-[2.75rem]">
              Arquitecturas probadas listas para tu marca
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              En lugar de mostrar clientes ficticios, documentamos aquí los
              sistemas interactivos y demostradores técnicos que desarrollamos
              en ADMS Studio mientras incorporamos nuestros próximos
              lanzamientos públicos.
            </p>
          </div>
          <Link
            href="/cotizar"
            className="inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-[2px] border border-[#071426] bg-[#071426] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8F9FA] transition-colors duration-200 hover:border-[#D4A438]/70 hover:bg-[#102442] sm:text-xs lg:self-end"
          >
            <span>Proponer un proyecto</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-14 space-y-12">
          {laboratorio.map((item, idx) => (
            <article
              key={item.id}
              className="grid overflow-hidden rounded-2xl border border-[#0E1520]/10 bg-white shadow-[0_1px_2px_rgba(7,20,38,0.04)] lg:grid-cols-12"
            >
              <div
                className={`relative min-h-[260px] bg-[#071426] sm:min-h-[320px] lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <picture className="block h-full w-full">
                  <source
                    media="(min-width: 768px)"
                    srcSet={item.imagenDesktop}
                  />
                  <img
                    src={item.imagenMobile}
                    alt={item.imagenAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </picture>
              </div>

              <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#4B5563]">
                    <Layers
                      className="h-3.5 w-3.5 text-[#D4A438]"
                      aria-hidden="true"
                    />
                    <span>{item.categoria}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-[#0E1520] sm:text-[2.1rem]">
                    {item.titulo}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    {item.descripcion}
                  </p>

                  <div className="mt-6 border-t border-[#0E1520]/8 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
                      Bases técnicas
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-[#0E1520]/90">
                      {item.enfoqueTecnico.map((punto) => (
                        <li key={punto} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A438]"
                          />
                          <span>{punto}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-2">
                  <Link
                    href={`/cotizar?tipo=${encodeURIComponent(item.tipoSugerido)}`}
                    className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#0E1520] underline decoration-[#D4A438] decoration-1 underline-offset-4 transition-colors hover:text-[#4B5563]"
                  >
                    <span>Construir un proyecto con este formato</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
