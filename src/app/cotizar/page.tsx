import { Suspense } from "react";
import type { Metadata } from "next";
import { SubpageHero } from "@/components/SubpageHero";
import { CotizarForm } from "@/components/CotizarForm";

export const metadata: Metadata = {
  title: "Cotizar",
  description:
    "Solicita una cotización rápida o envía un brief ampliado para tu sitio web inmersivo, tienda online o proyecto digital con ADMS Studio.",
};

export default function CotizarPage() {
  return (
    <main className="bg-[#F8F9FA] text-[#0E1520]">
      <SubpageHero
        slug="cotizar"
        eyebrow="Cotización"
        title="Cotiza tu proyecto"
        subtitle="Elige la cotización rápida o el brief ampliado. Recibirás respuesta directamente en tu correo."
        imageAlt="Consola de comunicación retro-futurista blanco y oro sobre pedestal de travertino"
      />

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-[#0E1520]/10 bg-white p-10 text-sm text-[#4B5563]">
              Cargando formulario de cotización...
            </div>
          }
        >
          <CotizarForm />
        </Suspense>
      </section>
    </main>
  );
}
