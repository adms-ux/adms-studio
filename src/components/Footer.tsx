"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";

const FOOTER_LINKS = [
  { href: "/servicios", label: "Servicios" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/proceso", label: "Proceso" },
  { href: "/cotizar", label: "Cotizar" },
];

export function Footer() {
  const pathname = usePathname();

  // Homepage renders its own integrated monumental horizon footer inside Act 4.
  if (pathname === "/") {
    return null;
  }

  return (
    <footer className="border-t border-[#C2CBD6]/15 bg-[#071426] text-[#F8F9FA]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link href="/" aria-label="ADMS Studio — Inicio">
              <img
                src="/brand/logo-adms-studio.png"
                alt="ADMS Studio"
                width={156}
                height={26}
                loading="lazy"
                className="h-6 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#C2CBD6]">
              Diseñamos páginas web fuera de lo común para negocios, tiendas
              online, eventos y proyectos personales.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2CBD6]/70">
              Navegación
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#C2CBD6] transition-colors hover:text-[#F8F9FA]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2CBD6]/70">
              Contacto y legal
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href="mailto:bryanmendezmota0@gmail.com"
                className="inline-flex items-center gap-2 text-[#F8F9FA] transition-colors hover:text-[#D4A438]"
              >
                <Mail className="h-4 w-4 text-[#D4A438]" aria-hidden="true" />
                <span>bryanmendezmota0@gmail.com</span>
              </a>
              <div>
                <Link
                  href="/aviso-de-privacidad"
                  className="text-[#C2CBD6] underline decoration-[#C2CBD6]/35 underline-offset-4 transition-colors hover:text-[#F8F9FA] hover:decoration-[#D4A438]"
                >
                  Aviso de Privacidad
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#C2CBD6]/12 pt-8 text-xs text-[#C2CBD6]/80 sm:flex-row sm:items-center">
          <p>ADMS Studio. Todos los derechos reservados.</p>
          <p>Diseño y desarrollo web a medida.</p>
        </div>
      </div>
    </footer>
  );
}
