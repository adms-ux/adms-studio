"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Mail } from "lucide-react";
import { EditorialButton } from "@/components/EditorialButton";

const CLOSING_LINKS = [
  { href: "/servicios", label: "Servicios" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/proceso", label: "Proceso" },
  { href: "/cotizar", label: "Cotizar" },
  { href: "/aviso-de-privacidad", label: "Aviso de Privacidad" },
];

export function QuickQuoteSection() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [aceptaPrivacidad, setAceptaPrivacidad] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (!aceptaPrivacidad) {
      setStatus("error");
      setErrorMessage(
        "Debes aceptar el Aviso de Privacidad antes de enviar tu solicitud."
      );
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/cotizar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          modalidad: "rapida",
          nombre: nombre.trim(),
          email: email.trim(),
          tipoProyecto: "Consulta desde portada",
          mensaje: mensaje.trim(),
          objetivo: "",
          fechaDeseada: "",
          referencias: "",
          alcance: "",
          aceptaPrivacidad,
          website,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(
          payload.error ||
            "No pudimos enviar tu solicitud en este momento. Intenta nuevamente."
        );
        return;
      }

      setStatus("success");
      setNombre("");
      setEmail("");
      setMensaje("");
      setAceptaPrivacidad(false);
      setWebsite("");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Ocurrió un problema de conexión. Verifica tu red e intenta nuevamente."
      );
    }
  }

  return (
    <div className="relative overflow-hidden bg-[#071426] text-[#F8F9FA]">
      {/* Subtle starry sky & geometric constellations layer */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <g stroke="#C2CBD6" strokeOpacity="0.14" strokeWidth="0.75" fill="none">
          <path d="M120 140 L310 210 L460 115 L690 220" />
          <path d="M920 120 L1110 215 L1295 155 L1360 320" />
          <path d="M180 620 L380 540 L540 670 L780 600" />
          <path d="M980 590 L1160 510 L1320 630" />
          <circle cx="310" cy="210" r="2.2" fill="#D4A438" fillOpacity="0.7" />
          <circle cx="1110" cy="215" r="2.2" fill="#D4A438" fillOpacity="0.7" />
          <circle cx="540" cy="670" r="2" fill="#F8F9FA" fillOpacity="0.65" />
          <circle cx="1160" cy="510" r="2" fill="#F8F9FA" fillOpacity="0.65" />
        </g>
        <g fill="#F8F9FA">
          <circle cx="90" cy="95" r="1.2" opacity="0.65" />
          <circle cx="240" cy="65" r="1" opacity="0.45" />
          <circle cx="460" cy="115" r="1.5" opacity="0.8" />
          <circle cx="690" cy="220" r="1.1" opacity="0.5" />
          <circle cx="820" cy="80" r="1.4" opacity="0.7" />
          <circle cx="1295" cy="155" r="1.5" opacity="0.75" />
          <circle cx="1380" cy="90" r="1" opacity="0.5" />
          <circle cx="150" cy="390" r="1.3" opacity="0.55" />
          <circle cx="1270" cy="410" r="1.3" opacity="0.6" />
          <circle cx="380" cy="540" r="1.5" opacity="0.7" />
          <circle cx="780" cy="600" r="1.2" opacity="0.55" />
          <circle cx="1320" cy="630" r="1.4" opacity="0.75" />
          <circle cx="620" cy="810" r="1.1" opacity="0.45" />
          <circle cx="1040" cy="790" r="1.3" opacity="0.55" />
        </g>
      </svg>

      {/* Integrated Quick Quote Form */}
      <section
        id="formulario-rapido"
        className="relative z-10 mx-auto max-w-4xl scroll-mt-24 px-6 pt-20 pb-24 sm:px-10 sm:pt-28 sm:pb-32"
      >
        <div className="border-l-2 border-[#D4A438]/80 pl-5 sm:pl-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D4A438]">
            Empieza tu proyecto
          </p>
          <h2 className="mt-3 font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] text-[#F8F9FA] uppercase sm:text-5xl">
            HAGAMOS REALIDAD TU PROYECTO
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
            Cuéntanos en menos de un minuto qué tienes en mente y te enviamos
            una propuesta clara directo a tu correo.
          </p>
        </div>

        <div className="mt-10 sm:mt-12">
          {status === "success" ? (
            <div
              role="status"
              className="rounded-[2px] border border-[#F8F9FA]/25 bg-[#071426]/65 p-8 backdrop-blur-md sm:p-10"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#D4A438]/60 bg-[#D4A438]/10 text-[#D4A438]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl leading-[1.02] font-bold tracking-[-0.03em] text-[#F8F9FA] sm:text-3xl">
                Solicitud recibida
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#C2CBD6] sm:text-base">
                Gracias por escribirnos. Revisaremos tu idea y te responderemos
                directo a tu correo con los siguientes pasos.
              </p>
              <div className="mt-7">
                <EditorialButton
                  type="button"
                  onClick={() => setStatus("idle")}
                >
                  Enviar otra consulta
                </EditorialButton>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 rounded-[2px] border border-[#F8F9FA]/20 bg-[#071426]/55 p-6 backdrop-blur-md sm:p-10"
            >
              {/* Hidden honeypot against automated bots */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
              >
                <label htmlFor="quick-website">Sitio web</label>
                <input
                  id="quick-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quick-nombre"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#C2CBD6]"
                  >
                    Nombre o negocio <span className="text-[#D4A438]">*</span>
                  </label>
                  <input
                    id="quick-nombre"
                    name="nombre"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    autoComplete="name"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Tu nombre o el de tu marca"
                    className="mt-2.5 block w-full rounded-[2px] border border-[#F8F9FA]/25 bg-[#071426]/55 px-4 py-3.5 text-sm text-[#F8F9FA] backdrop-blur-md placeholder:text-[#C2CBD6]/50 focus:border-[#D4A438] focus:bg-[#071426]/80 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quick-email"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#C2CBD6]"
                  >
                    Correo electrónico <span className="text-[#D4A438]">*</span>
                  </label>
                  <input
                    id="quick-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@tuempresa.com"
                    className="mt-2.5 block w-full rounded-[2px] border border-[#F8F9FA]/25 bg-[#071426]/55 px-4 py-3.5 text-sm text-[#F8F9FA] backdrop-blur-md placeholder:text-[#C2CBD6]/50 focus:border-[#D4A438] focus:bg-[#071426]/80 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quick-mensaje"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#C2CBD6]"
                >
                  ¿Qué proyecto tienes en mente?{" "}
                  <span className="text-[#D4A438]">*</span>
                </label>
                <textarea
                  id="quick-mensaje"
                  name="mensaje"
                  required
                  rows={4}
                  minLength={15}
                  maxLength={3000}
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="Cuéntanos brevemente si buscas página para tu negocio, tienda online, evento, portafolio o rediseño."
                  className="mt-2.5 block w-full rounded-[2px] border border-[#F8F9FA]/25 bg-[#071426]/55 px-4 py-3.5 text-sm leading-relaxed text-[#F8F9FA] backdrop-blur-md placeholder:text-[#C2CBD6]/50 focus:border-[#D4A438] focus:bg-[#071426]/80 focus:outline-none"
                />
              </div>

              {/* Mandatory Simplified Privacy Notice & strictly unchecked checkbox */}
              <div className="rounded-[2px] border border-[#F8F9FA]/15 bg-[#071426]/45 p-4 sm:p-5">
                <p className="text-xs leading-relaxed text-[#C2CBD6]/90">
                  ADMS Studio (responsable: Bryan Méndez Mota) utilizará los
                  datos proporcionados en este formulario únicamente para
                  atender tu solicitud de cotización y dar seguimiento a tu
                  proyecto. Puedes consultar el Aviso de Privacidad Integral en{" "}
                  <Link
                    href="/aviso-de-privacidad"
                    className="font-medium text-[#F8F9FA] underline decoration-[#D4A438]/80 underline-offset-2 hover:text-[#D4A438]"
                  >
                    /aviso-de-privacidad
                  </Link>
                  .
                </p>

                <label className="mt-3.5 flex cursor-pointer items-start gap-3">
                  <input
                    id="quick-aceptaPrivacidad"
                    name="aceptaPrivacidad"
                    type="checkbox"
                    required
                    checked={aceptaPrivacidad}
                    onChange={(e) => setAceptaPrivacidad(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded-[2px] border-[#F8F9FA]/40 bg-[#071426] accent-[#D4A438] focus:ring-1 focus:ring-[#D4A438]"
                  />
                  <span className="text-xs leading-relaxed text-[#F8F9FA]/95">
                    He leído y acepto el Aviso de Privacidad para el tratamiento
                    de mis datos de contacto.
                  </span>
                </label>
              </div>

              {status === "error" && errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-[2px] border border-red-400/40 bg-red-950/60 p-4 text-sm text-red-100"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
                    aria-hidden="true"
                  />
                  <p>{errorMessage}</p>
                </div>
              )}

              <div className="flex flex-col items-start justify-between gap-5 pt-2 sm:flex-row sm:items-center">
                <EditorialButton
                  type="submit"
                  loading={status === "submitting"}
                >
                  {status === "submitting"
                    ? "Enviando solicitud"
                    : "Enviar solicitud"}
                </EditorialButton>

                <p className="text-xs text-[#C2CBD6]">
                  ¿Prefieres llenar el cuestionario detallado?{" "}
                  <Link
                    href="/cotizar"
                    className="font-medium text-[#F8F9FA] underline decoration-[#D4A438]/80 underline-offset-4 transition-colors hover:text-[#D4A438]"
                  >
                    Ir a /cotizar
                  </Link>
                </p>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Monumental Horizon Closing */}
      <footer className="relative z-10 border-t border-[#F8F9FA]/12 px-6 pt-16 pb-12 sm:px-10 sm:pt-24 sm:pb-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <nav
              aria-label="Enlaces de cierre"
              className="flex flex-wrap gap-x-8 gap-y-3"
            >
              {CLOSING_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-[0.18em] text-[#C2CBD6] transition-colors hover:text-[#F8F9FA]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <a
              href="mailto:bryanmendezmota0@gmail.com"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#F8F9FA] transition-colors hover:text-[#D4A438]"
            >
              <Mail className="h-3.5 w-3.5 text-[#D4A438]" aria-hidden="true" />
              <span>bryanmendezmota0@gmail.com</span>
            </a>
          </div>

          <div className="mt-14 overflow-hidden border-t border-[#F8F9FA]/12 pt-8 sm:mt-20 sm:pt-10">
            <p className="select-none text-center font-display text-[clamp(1.45rem,6.7vw,2.4rem)] leading-[0.9] font-extrabold tracking-[-0.04em] whitespace-nowrap text-[#F8F9FA]/95 uppercase sm:text-[clamp(2.4rem,7.6vw,6.9rem)]">
              ADMS STUDIO
            </p>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 text-[11px] uppercase tracking-[0.16em] text-[#C2CBD6]/70 sm:flex-row sm:items-center">
            <p>ADMS Studio. Todos los derechos reservados.</p>
            <p>Diseño y desarrollo web a medida.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
