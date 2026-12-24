import dns from "node:dns/promises";
import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

export const runtime = "nodejs";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "10minutemail.com",
  "10minutemail.net",
  "20minutemail.com",
  "burnermail.io",
  "discard.email",
  "dispostable.com",
  "emailondeck.com",
  "fakeinbox.com",
  "getairmail.com",
  "getnada.com",
  "grr.la",
  "guerrillamail.biz",
  "guerrillamail.com",
  "guerrillamail.de",
  "guerrillamail.info",
  "guerrillamail.net",
  "guerrillamail.org",
  "guerrillamailblock.com",
  "harakirimail.com",
  "inboxbear.com",
  "jetable.org",
  "mailcatch.com",
  "maildrop.cc",
  "mailinator.com",
  "mailnesia.com",
  "mintemail.com",
  "mohmal.com",
  "mytemp.email",
  "nada.email",
  "pokemail.net",
  "sharklasers.com",
  "spam4.me",
  "spamgourmet.com",
  "temp-mail.io",
  "temp-mail.org",
  "tempmail.com",
  "tempmail.net",
  "tempmailo.com",
  "throwawaymail.com",
  "trashmail.com",
  "trashmail.de",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
]);

const cotizarSchema = z.object({
  modalidad: z.enum(["rapida", "ampliado"]),
  nombre: z
    .string()
    .trim()
    .min(2, "Ingresa tu nombre o el nombre de tu negocio.")
    .max(120, "El nombre no debe exceder 120 caracteres."),
  email: z
    .string()
    .trim()
    .email("Ingresa un correo electrónico válido.")
    .max(160, "El correo electrónico es demasiado largo."),
  tipoProyecto: z
    .string()
    .trim()
    .min(2, "Selecciona el tipo de proyecto.")
    .max(100),
  mensaje: z
    .string()
    .trim()
    .min(15, "Cuéntanos un poco más sobre tu proyecto (mínimo 15 caracteres).")
    .max(3000, "La descripción no debe exceder 3000 caracteres."),
  objetivo: z.string().trim().max(240).optional().default(""),
  fechaDeseada: z.string().trim().max(120).optional().default(""),
  referencias: z.string().trim().max(1200).optional().default(""),
  alcance: z.string().trim().max(140).optional().default(""),
  aceptaPrivacidad: z.literal(true, {
    message: "Debes aceptar el Aviso de Privacidad para enviar tu solicitud.",
  }),
  website: z.string().optional().default(""),
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();

  if (rateLimitStore.size > 2000) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const current = rateLimitStore.get(ip);
  if (!current || current.resetAt <= now) {
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (current.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

async function hasValidMxRecord(domain: string): Promise<boolean> {
  try {
    const mxPromise = dns.resolveMx(domain);
    const timeoutPromise = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error("MX_TIMEOUT")), 4000);
    });
    const records = await Promise.race([mxPromise, timeoutPromise]);
    return Array.isArray(records) && records.length > 0;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(ip);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        error:
          "Has alcanzado el límite temporal de solicitudes. Intenta nuevamente en unos minutos.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSec),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El formato de la solicitud no es válido." },
      { status: 400 }
    );
  }

  const parsed = cotizarSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message ||
      "Revisa los campos obligatorios e intenta nuevamente.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const data = parsed.data;

  // Honeypot triggered by bot
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      { error: "No fue posible procesar la solicitud." },
      { status: 400 }
    );
  }

  const emailDomain = data.email.split("@")[1]?.toLowerCase() ?? "";
  if (!emailDomain || DISPOSABLE_EMAIL_DOMAINS.has(emailDomain)) {
    return NextResponse.json(
      {
        error:
          "Por favor utiliza un correo electrónico personal o corporativo válido (no desechable).",
      },
      { status: 400 }
    );
  }

  const mxValid = await hasValidMxRecord(emailDomain);
  if (!mxValid) {
    return NextResponse.json(
      {
        error:
          "El dominio del correo electrónico no parece recibir mensajes. Verifica que esté escrito correctamente.",
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.error("[api/cotizar] RESEND_API_KEY is not configured.");
    return NextResponse.json(
      {
        error:
          "El servicio de envío de correos aún no está configurado en el servidor. Puedes escribir directamente a bryanmendezmota0@gmail.com.",
      },
      { status: 503 }
    );
  }

  const contactToEmail =
    process.env.CONTACT_TO_EMAIL || "bryanmendezmota0@gmail.com";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "ADMS Studio <onboarding@resend.dev>";

  const modalidadLabel =
    data.modalidad === "ampliado" ? "Brief ampliado" : "Cotización rápida";

  const rows: Array<[string, string]> = [
    ["Modalidad", modalidadLabel],
    ["Nombre o negocio", data.nombre],
    ["Correo electrónico", data.email],
    ["Tipo de proyecto", data.tipoProyecto],
    ["Descripción", data.mensaje],
  ];

  if (data.modalidad === "ampliado") {
    if (data.objetivo) rows.push(["Objetivo principal", data.objetivo]);
    if (data.fechaDeseada) rows.push(["Fecha deseada", data.fechaDeseada]);
    if (data.alcance) rows.push(["Alcance estimado", data.alcance]);
    if (data.referencias) rows.push(["Referencias visuales", data.referencias]);
  }

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#0E1520;vertical-align:top;width:190px;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#374151;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join("");

  const emailHtml = `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:24px;background-color:#F8F9FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
      <div style="background:#071426;padding:24px 28px;color:#F8F9FA;">
        <p style="margin:0;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#D4A438;">ADMS Studio</p>
        <h1 style="margin:8px 0 0;font-size:22px;font-weight:600;">Nueva solicitud de cotización</h1>
      </div>
      <div style="padding:20px 14px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
          <tbody>${htmlRows}</tbody>
        </table>
      </div>
      <div style="padding:16px 28px;background:#F8F9FA;font-size:12px;color:#4B5563;">
        Consentimiento de Aviso de Privacidad aceptado explícitamente por el remitente.
      </div>
    </div>
  </body>
</html>`;

  const plainText = rows.map(([k, v]) => `${k}: ${v}`).join("\n\n");

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [contactToEmail],
      replyTo: data.email,
      subject: `[ADMS Studio] ${modalidadLabel} — ${data.tipoProyecto} (${data.nombre})`,
      html: emailHtml,
      text: plainText,
    });

    if (error) {
      console.error("[api/cotizar] Resend delivery failed:", error.name);
      return NextResponse.json(
        {
          error:
            "No fue posible enviar tu solicitud en este momento. Intenta más tarde o escribe a bryanmendezmota0@gmail.com.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ok: true, message: "Solicitud enviada correctamente." },
      { status: 200 }
    );
  } catch {
    console.error("[api/cotizar] Unexpected error sending email.");
    return NextResponse.json(
      {
        error:
          "Ocurrió un error interno al enviar tu solicitud. Intenta nuevamente más tarde.",
      },
      { status: 500 }
    );
  }
}
