"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
} from "lucide-react";

type Modalidad = "rapida" | "ampliado";

const TIPOS_PROYECTO = [
  "Página Web Inmersiva",
  "Sitio para Negocio",
  "Tienda Online",
  "Portafolio Profesional",
  "Evento o Lanzamiento",
  "Rediseño Completo",
  "Otro",
] as const;

const ALCANCES_ESTIMADOS = [
  "Por definir en conjunto",
  "Página principal o presentación puntual",
  "Sitio completo con varias secciones",
  "Tienda online o experiencia a medida",
] as const;

export function CotizarForm() {
  const searchParams = useSearchParams();
  const tipoQuery = searchParams.get("tipo") ?? "";
  const tipoInicial = TIPOS_PROYECTO.includes(
    tipoQuery as (typeof TIPOS_PROYECTO)[number]
  )
    ? tipoQuery
    : TIPOS_PROYECTO[0];

  const [modalidad, setModalidad] = useState<Modalidad>("rapida");
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [tipoProyecto, setTipoProyecto] = useState<string>(tipoInicial);
  const [mensaje, setMensaje] = useState("");
  const [objetivo, setObjetivo] = useState("");
  const [fechaDeseada, setFechaDeseada] = useState("");
  const [referencias, setReferencias] = useState("");
  const [alcance, setAlcance] = useState<string>(ALCANCES_ESTIMADOS[0]);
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
          modalidad,
          nombre: nombre.trim(),
          email: email.trim(),
          tipoProyecto,
          mensaje: mensaje.trim(),
          objetivo: modalidad === "ampliado" ? objetivo.trim() : "",
          fechaDeseada: modalidad === "ampliado" ? fechaDeseada.trim() : "",
          referencias: modalidad === "ampliado" ? referencias.trim() : "",
          alcance: modalidad === "ampliado" ? alcance : "",
          aceptaPrivacidad,
          website,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(
          payload.error ||
            "No pudimos procesar tu solicitud en este momento. Intenta nuevamente."
        );
        return;
      }

      setStatus("success");
      setNombre("");
      setEmail("");
      setMensaje("");
      setObjetivo("");
      setFechaDeseada("");
      setReferencias("");
      setAceptaPrivacidad(false);
      setWebsite("");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Ocurrió un problema de conexión. Verifica tu red e intenta nuevamente."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#0E1520]/10 bg-white p-8 shadow-[0_8px_30px_rgba(7,20,38,0.06)] sm:p-12"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#071426] text-[#D4A438]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-6 font-display text-2xl leading-[0.98] font-bold tracking-[-0.03em] text-[#0E1520] sm:text-3xl">
          Solicitud recibida
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-[#4B5563]">
          Gracias por compartir tu proyecto con ADMS Studio. Revisaremos tu
          solicitud y te responderemos directamente por correo electrónico con
          los siguientes pasos.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex items-center justify-center gap-3 rounded-[2px] border border-[#071426] bg-[#071426] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8F9FA] transition-colors duration-200 hover:border-[#D4A438]/70 hover:bg-[#102442] sm:text-xs"
          >
            <span>Enviar otra consulta</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>
          <Link
            href="/"
            className="text-xs font-medium uppercase tracking-[0.16em] text-[#0E1520] underline decoration-[#D4A438] underline-offset-4"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-8">
        <div
          role="tablist"
          aria-label="Modalidad de cotización"
          className="inline-flex rounded-[2px] border border-[#0E1520]/15 bg-white p-1 shadow-[0_1px_2px_rgba(7,20,38,0.04)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={modalidad === "rapida"}
            onClick={() => setModalidad("rapida")}
            className={`rounded-[2px] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors sm:text-xs ${
              modalidad === "rapida"
                ? "bg-[#071426] text-[#F8F9FA]"
                : "text-[#4B5563] hover:text-[#0E1520]"
            }`}
          >
            Cotización rápida
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={modalidad === "ampliado"}
            onClick={() => setModalidad("ampliado")}
            className={`rounded-[2px] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors sm:text-xs ${
              modalidad === "ampliado"
                ? "bg-[#071426] text-[#F8F9FA]"
                : "text-[#4B5563] hover:text-[#0E1520]"
            }`}
          >
            Brief ampliado
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 rounded-2xl border border-[#0E1520]/10 bg-white p-6 shadow-[0_1px_3px_rgba(7,20,38,0.05)] sm:p-10"
        >
          {/* Hidden honeypot against automated bots */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
          >
            <label htmlFor="website">Sitio web</label>
            <input
              id="website"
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
                htmlFor="nombre"
                className="block text-sm font-semibold text-[#0E1520]"
              >
                Nombre o negocio <span className="text-[#D4A438]">*</span>
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                required
                minLength={2}
                maxLength={120}
                autoComplete="name"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Tu nombre o el de tu marca"
                className="mt-2 block w-full rounded-xl border border-[#0E1520]/15 bg-[#F8F9FA] px-4 py-3 text-sm text-[#0E1520] placeholder:text-[#4B5563]/65 focus:border-[#071426] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A438]/40"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-[#0E1520]"
              >
                Correo electrónico <span className="text-[#D4A438]">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={160}
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nombre@tuempresa.com"
                className="mt-2 block w-full rounded-xl border border-[#0E1520]/15 bg-[#F8F9FA] px-4 py-3 text-sm text-[#0E1520] placeholder:text-[#4B5563]/65 focus:border-[#071426] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A438]/40"
              />
            </div>
          </div>

          <div className="mt-6">
            <label
              htmlFor="tipoProyecto"
              className="block text-sm font-semibold text-[#0E1520]"
            >
              Tipo de proyecto <span className="text-[#D4A438]">*</span>
            </label>
            <select
              id="tipoProyecto"
              name="tipoProyecto"
              required
              value={tipoProyecto}
              onChange={(e) => setTipoProyecto(e.target.value)}
              className="mt-2 block w-full rounded-xl border border-[#0E1520]/15 bg-[#F8F9FA] px-4 py-3 text-sm text-[#0E1520] focus:border-[#071426] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A438]/40"
            >
              {TIPOS_PROYECTO.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {tipo}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-6">
            <label
              htmlFor="mensaje"
              className="block text-sm font-semibold text-[#0E1520]"
            >
              Explicación breve del negocio o idea{" "}
              <span className="text-[#D4A438]">*</span>
            </label>
            <textarea
              id="mensaje"
              name="mensaje"
              required
              rows={4}
              minLength={15}
              maxLength={3000}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Cuéntanos qué hace tu marca, qué necesitas construir y qué quieres lograr con tu sitio."
              className="mt-2 block w-full rounded-xl border border-[#0E1520]/15 bg-[#F8F9FA] px-4 py-3 text-sm leading-relaxed text-[#0E1520] placeholder:text-[#4B5563]/65 focus:border-[#071426] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A438]/40"
            />
          </div>

          {modalidad === "ampliado" && (
            <div className="mt-8 space-y-6 border-t border-[#0E1520]/10 pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5563]">
                Detalles opcionales del brief ampliado
              </p>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="objetivo"
                    className="block text-sm font-semibold text-[#0E1520]"
                  >
                    Objetivo principal
                  </label>
                  <input
                    id="objetivo"
                    name="objetivo"
                    type="text"
                    maxLength={240}
                    value={objetivo}
                    onChange={(e) => setObjetivo(e.target.value)}
                    placeholder="Ej. captar clientes, lanzar producto, vender online"
                    className="mt-2 block w-full rounded-xl border border-[#0E1520]/15 bg-[#F8F9FA] px-4 py-3 text-sm text-[#0E1520] placeholder:text-[#4B5563]/65 focus:border-[#071426] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A438]/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="fechaDeseada"
                    className="block text-sm font-semibold text-[#0E1520]"
                  >
                    Fecha deseada de lanzamiento
                  </label>
                  <input
                    id="fechaDeseada"
                    name="fechaDeseada"
                    type="text"
                    maxLength={120}
                    value={fechaDeseada}
                    onChange={(e) => setFechaDeseada(e.target.value)}
                    placeholder="Ej. Próximo mes, Q3, flexible"
                    className="mt-2 block w-full rounded-xl border border-[#0E1520]/15 bg-[#F8F9FA] px-4 py-3 text-sm text-[#0E1520] placeholder:text-[#4B5563]/65 focus:border-[#071426] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A438]/40"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="alcance"
                  className="block text-sm font-semibold text-[#0E1520]"
                >
                  Alcance estimado
                </label>
                <select
                  id="alcance"
                  name="alcance"
                  value={alcance}
                  onChange={(e) => setAlcance(e.target.value)}
                  className="mt-2 block w-full rounded-xl border border-[#0E1520]/15 bg-[#F8F9FA] px-4 py-3 text-sm text-[#0E1520] focus:border-[#071426] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A438]/40"
                >
                  {ALCANCES_ESTIMADOS.map((opcion) => (
                    <option key={opcion} value={opcion}>
                      {opcion}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="referencias"
                  className="block text-sm font-semibold text-[#0E1520]"
                >
                  Referencias visuales o enlaces de inspiración
                </label>
                <textarea
                  id="referencias"
                  name="referencias"
                  rows={3}
                  maxLength={1200}
                  value={referencias}
                  onChange={(e) => setReferencias(e.target.value)}
                  placeholder="Comparte sitios, marcas o referencias estéticas que te gusten (opcional)."
                  className="mt-2 block w-full rounded-xl border border-[#0E1520]/15 bg-[#F8F9FA] px-4 py-3 text-sm leading-relaxed text-[#0E1520] placeholder:text-[#4B5563]/65 focus:border-[#071426] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A438]/40"
                />
              </div>
            </div>
          )}

          {/* Mandatory Simplified Privacy Notice & strictly unchecked checkbox */}
          <div className="mt-8 rounded-xl border border-[#0E1520]/10 bg-[#F8F9FA] p-5">
            <p className="text-xs leading-relaxed text-[#4B5563]">
              ADMS Studio (responsable: Bryan Méndez Mota) utilizará los datos
              proporcionados en este formulario únicamente para atender tu
              solicitud de cotización y dar seguimiento a tu proyecto. Puedes
              consultar el Aviso de Privacidad Integral en{" "}
              <Link
                href="/aviso-de-privacidad"
                className="font-semibold text-[#0E1520] underline decoration-[#D4A438] underline-offset-2 hover:text-[#071426]"
              >
                /aviso-de-privacidad
              </Link>
              .
            </p>

            <label className="mt-4 flex cursor-pointer items-start gap-3">
              <input
                id="aceptaPrivacidad"
                name="aceptaPrivacidad"
                type="checkbox"
                required
                checked={aceptaPrivacidad}
                onChange={(e) => setAceptaPrivacidad(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#0E1520]/30 accent-[#071426] focus:ring-2 focus:ring-[#D4A438]"
              />
              <span className="text-xs font-medium leading-relaxed text-[#0E1520]">
                He leído y acepto el Aviso de Privacidad para el tratamiento de
                mis datos de contacto.
              </span>
            </label>
          </div>

          {status === "error" && errorMessage && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                aria-hidden="true"
              />
              <p>{errorMessage}</p>
            </div>
          )}

          <div className="mt-8">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex w-full items-center justify-center gap-3 rounded-[2px] border border-[#071426] bg-[#071426] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8F9FA] transition-colors duration-200 hover:border-[#D4A438]/70 hover:bg-[#102442] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto sm:text-xs"
            >
              {status === "submitting" ? (
                <>
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin"
                    aria-hidden="true"
                  />
                  <span>Enviando solicitud...</span>
                </>
              ) : (
                <>
                  <span>Enviar solicitud de cotización</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <aside className="space-y-8 lg:col-span-4">
        <div className="rounded-2xl bg-[#071426] p-8 text-[#F8F9FA]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A438]">
            Atención directa
          </p>
          <h2 className="mt-3 font-display text-2xl leading-[1.02] font-bold tracking-[-0.03em]">
            Respuesta directa en tu correo
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#C2CBD6]">
            Cada solicitud llega directamente a nuestro equipo para evaluar tu
            idea, propuesta visual y alcance real sin intermediarios.
          </p>
          <div className="mt-6 border-t border-[#C2CBD6]/15 pt-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#C2CBD6]/75">
              Correo de contacto
            </p>
            <a
              href="mailto:bryanmendezmota0@gmail.com"
              className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#F8F9FA] hover:text-[#D4A438]"
            >
              <Mail className="h-4 w-4 text-[#D4A438]" aria-hidden="true" />
              <span>bryanmendezmota0@gmail.com</span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-[#0E1520]/10 bg-white p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4B5563]">
            Qué sucede después
          </p>
          <ol className="mt-4 space-y-4 text-sm leading-relaxed text-[#4B5563]">
            <li>
              <span className="font-semibold text-[#0E1520]">
                1. Revisión inicial:
              </span>{" "}
              Analizamos tu idea, el formato que mejor encaja y tus referencias.
            </li>
            <li>
              <span className="font-semibold text-[#0E1520]">
                2. Propuesta clara:
              </span>{" "}
              Te enviamos alcance, tiempos estimados y pasos para arrancar.
            </li>
            <li>
              <span className="font-semibold text-[#0E1520]">
                3. Dirección y producción:
              </span>{" "}
              Aprobamos el concepto visual antes de escribir una sola línea de
              código.
            </li>
          </ol>
        </div>
      </aside>
    </div>
  );
}
