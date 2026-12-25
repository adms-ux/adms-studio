import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Aviso de Privacidad",
  description:
    "Aviso de Privacidad Integral de ADMS Studio para la protección de datos personales y ejercicio de derechos ARCO en México.",
};

const DOMICILIO_RESPONSABLE =
  process.env.PRIVACY_ADDRESS || "Tlaxcala, México";

const FECHA_ACTUALIZACION = "Diciembre de 2026";

export default function AvisoDePrivacidadPage() {
  return (
    <main className="bg-[#F8F9FA] text-[#0E1520]">
      <section className="bg-[#071426] pt-32 pb-16 text-[#F8F9FA] sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A438]">
            Cumplimiento y protección de datos
          </p>
          <h1 className="mt-3 font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] sm:text-4xl lg:text-[3rem]">
            Aviso de Privacidad Integral
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
            Información sobre cómo ADMS Studio recaba, utiliza y protege los
            datos personales proporcionados a través de este sitio web.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-6 py-16 sm:px-8 lg:py-20">
        <div className="space-y-10 rounded-2xl border border-[#0E1520]/10 bg-white p-8 shadow-[0_1px_2px_rgba(7,20,38,0.04)] sm:p-12">
          <section>
            <h2 className="font-display text-xl leading-[1.05] font-bold tracking-[-0.02em] text-[#0E1520] sm:text-2xl">
              1. Identidad y domicilio del responsable
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Bryan Méndez Mota, operando comercialmente bajo el nombre{" "}
              <strong className="font-semibold text-[#0E1520]">
                ADMS Studio
              </strong>
              , con domicilio en{" "}
              <span className="font-medium text-[#0E1520]">
                {DOMICILIO_RESPONSABLE}
              </span>
              , es responsable del uso y protección de los datos personales que
              usted proporcione a través de este sitio web.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl leading-[1.05] font-bold tracking-[-0.02em] text-[#0E1520] sm:text-2xl">
              2. Datos personales que recabamos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              A través del formulario de cotización disponible en este sitio web
              podemos recabar los siguientes datos personales de identificación
              y contacto:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              <li>Nombre completo o nombre comercial del negocio.</li>
              <li>Correo electrónico.</li>
              <li>
                Información proporcionada voluntariamente sobre el tipo de
                proyecto, objetivos, referencias o alcance de su solicitud.
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              No recabamos datos personales sensibles a través de este sitio
              web.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl leading-[1.05] font-bold tracking-[-0.02em] text-[#0E1520] sm:text-2xl">
              3. Finalidades del tratamiento
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Los datos personales que recabamos serán utilizados exclusivamente
              para las siguientes finalidades primarias, necesarias para atender
              su solicitud:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              <li>
                Recibir, analizar y responder solicitudes de cotización y
                propuestas de servicios de diseño y desarrollo web.
              </li>
              <li>
                Establecer comunicación directa vía correo electrónico respecto
                al alcance, viabilidad y seguimiento de su proyecto.
              </li>
              <li>
                Dar cumplimiento a las obligaciones derivadas de una eventual
                relación comercial o de prestación de servicios.
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              No utilizamos sus datos personales para finalidades secundarias de
              envío masivo de publicidad sin su consentimiento previo.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl leading-[1.05] font-bold tracking-[-0.02em] text-[#0E1520] sm:text-2xl">
              4. Transferencia de datos personales
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Sus datos personales no serán vendidos, cedidos ni transferidos a
              terceros ajenos a la atención de su solicitud, salvo en los casos
              estrictamente necesarios para la operación técnica del envío de
              correo electrónico o cuando exista un requerimiento legal fundado
              y motivado de autoridad competente.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl leading-[1.05] font-bold tracking-[-0.02em] text-[#0E1520] sm:text-2xl">
              5. Medios y procedimiento para ejercer derechos ARCO y revocar el
              consentimiento
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Usted tiene derecho a conocer qué datos personales tenemos de
              usted, para qué los utilizamos y las condiciones de uso que les
              damos (Acceso); solicitar la corrección de su información personal
              si está desactualizada, inexacta o incompleta (Rectificación);
              pedir que la eliminemos de nuestros registros cuando considere que
              no está siendo utilizada adecuadamente (Cancelación); así como
              oponerse al uso de sus datos personales para fines específicos
              (Oposición), o revocar el consentimiento otorgado.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Para ejercer cualquiera de los derechos ARCO o revocar su
              consentimiento, deberá enviar una solicitud al correo electrónico{" "}
              <a
                href="mailto:bryanmendezmota0@gmail.com?subject=Solicitud%20de%20Derechos%20ARCO"
                className="font-semibold text-[#0E1520] underline decoration-[#D4A438] underline-offset-4"
              >
                bryanmendezmota0@gmail.com
              </a>{" "}
              con el asunto{" "}
              <strong className="font-semibold text-[#0E1520]">
                Solicitud de Derechos ARCO
              </strong>
              , indicando:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              <li>
                Nombre completo del titular y correo electrónico para recibir la
                respuesta.
              </li>
              <li>
                Descripción clara y precisa de los datos personales respecto de
                los que busca ejercer alguno de sus derechos.
              </li>
              <li>
                En caso de rectificación, indicar las modificaciones a realizar.
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Su solicitud será atendida y respondida a través del correo
              electrónico señalado dentro de los plazos previstos por la
              normativa mexicana vigente en materia de protección de datos
              personales.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl leading-[1.05] font-bold tracking-[-0.02em] text-[#0E1520] sm:text-2xl">
              6. Uso de cookies y tecnologías de rastreo
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              En su configuración actual, este sitio web no utiliza cookies
              publicitarias ni píxeles de rastreo de terceros con fines de
              perfilamiento comercial. Únicamente podrán emplearse elementos
              técnicos estrictamente necesarios para el correcto funcionamiento
              y seguridad del sitio. En caso de incorporar herramientas de
              analítica o publicidad en el futuro, se actualizará este Aviso de
              Privacidad y se habilitará el mecanismo de consentimiento
              correspondiente.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl leading-[1.05] font-bold tracking-[-0.02em] text-[#0E1520] sm:text-2xl">
              7. Cambios al Aviso de Privacidad
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              El presente Aviso de Privacidad puede sufrir modificaciones o
              actualizaciones derivadas de nuevos requerimientos legales o de
              nuestras propias necesidades operativas. Cualquier cambio estará
              disponible para su consulta en esta misma dirección web (
              <span className="font-medium text-[#0E1520]">
                /aviso-de-privacidad
              </span>
              ).
            </p>
          </section>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-[#0E1520]/10 pt-8 text-xs text-[#4B5563] sm:flex-row sm:items-center">
            <p>
              <strong className="font-semibold text-[#0E1520]">
                Última actualización:
              </strong>{" "}
              {FECHA_ACTUALIZACION}
            </p>
            <Link
              href="/cotizar"
              className="inline-flex items-center gap-2 font-semibold text-[#0E1520] underline decoration-[#D4A438] underline-offset-4 hover:text-[#4B5563]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Volver al formulario de cotización</span>
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
