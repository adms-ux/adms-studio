import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SubpageHero } from "@/components/SubpageHero";
import { proyectos } from "@/data/proyectos";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Portafolio en curaduría de ADMS Studio. Conoce nuestros próximos lanzamientos o inicia tu proyecto con nosotros.",
};

export default function ProyectosPage() {
  return (
    <main className="bg-[#F8F9FA] text-[#0E1520]">
      <SubpageHero
        slug="proyectos"
        eyebrow="Portafolio"
        title="Proyectos"
        subtitle="Selección curada de páginas web, tiendas online y experiencias digitales diseñadas a medida."
        imageAlt="Galería arquitectónica de tres portales blanco y oro bajo cielo azul estrellado"
      />

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        {proyectos.length === 0 ? (
          <div className="mx-auto max-w-3xl border-l-2 border-[#D4A438] bg-white p-8 shadow-[0_1px_3px_rgba(7,20,38,0.05)] sm:p-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4B5563]">
              Portafolio en curaduría
            </p>
            <h2 className="mt-4 font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] text-[#0E1520] sm:text-4xl">
              Próximamente aquí verás nuestros primeros proyectos publicados.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
              Preferimos mostrar trabajo real antes que ejemplos inventados.
              Mientras tanto, tu proyecto puede ser el siguiente.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/cotizar"
                className="inline-flex items-center justify-center gap-3 rounded-[2px] border border-[#071426] bg-[#071426] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8F9FA] transition-colors duration-200 hover:border-[#D4A438]/70 hover:bg-[#102442] sm:px-8 sm:py-4 sm:text-xs"
              >
                <span>Cotizar mi proyecto</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/servicios"
                className="text-xs font-medium uppercase tracking-[0.16em] text-[#0E1520] underline decoration-[#D4A438] underline-offset-4 transition-colors hover:text-[#4B5563]"
              >
                Ver servicios
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-10 md:grid-cols-2">
            {proyectos.map((proyecto) => (
              <article
                key={proyecto.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#0E1520]/10 bg-white shadow-[0_1px_2px_rgba(7,20,38,0.04)]"
              >
                <div className="relative aspect-[16/10] bg-[#071426]">
                  <picture className="block h-full w-full">
                    <source
                      media="(min-width: 768px)"
                      srcSet={proyecto.imagenDesktop}
                    />
                    <img
                      src={proyecto.imagenMobile}
                      alt={proyecto.imagenAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                </div>
                <div className="flex flex-1 flex-col justify-between p-8">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4B5563]">
                      {proyecto.categoria} — {proyecto.anio}
                    </p>
                    <h2 className="mt-3 font-display text-2xl leading-[1.02] font-bold tracking-[-0.025em] text-[#0E1520]">
                      {proyecto.titulo}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                      {proyecto.resumen}
                    </p>
                  </div>

                  {proyecto.enlace && (
                    <div className="mt-6 pt-2">
                      <a
                        href={proyecto.enlace}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#0E1520] underline decoration-[#D4A438] underline-offset-4 transition-colors hover:text-[#4B5563]"
                      >
                        <span>Visitar sitio</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
