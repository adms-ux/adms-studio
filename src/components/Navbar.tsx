"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { EditorialButton } from "@/components/EditorialButton";

const NAV_LINKS = [
  { href: "/servicios", label: "Servicios" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/proceso", label: "Proceso" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;
  const setMenuOpen = (open: boolean) => setOpenForPath(open ? pathname : null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || menuOpen
            ? "border-b border-[#C2CBD6]/12 bg-[#071426]/88 backdrop-blur-md"
            : "bg-gradient-to-b from-[#071426]/75 via-[#071426]/35 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 sm:px-9 lg:px-14">
          <Link
            href="/"
            aria-label="ADMS Studio — Inicio"
            className="group inline-flex items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4A438]"
          >
            <img
              src="/brand/logo-adms-studio.png"
              alt="ADMS Studio"
              width={160}
              height={27}
              loading="eager"
              decoding="sync"
              className="h-6 w-auto transition-opacity duration-200 group-hover:opacity-85 sm:h-7"
            />
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                    active
                      ? "text-[#F8F9FA]"
                      : "text-[#C2CBD6] hover:text-[#F8F9FA]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1.5 h-px bg-[#D4A438]"
                    />
                  )}
                </Link>
              );
            })}

            <EditorialButton
              href="/cotizar"
              size="sm"
              active={pathname === "/cotizar"}
            >
              Cotizar
            </EditorialButton>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#F8F9FA]/30 bg-[#071426]/65 text-[#F8F9FA] backdrop-blur-md transition-colors hover:border-[#D4A438] hover:text-[#D4A438] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#071426] px-6 pt-28 pb-10 transition-opacity duration-300 md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav
          aria-label="Navegación móvil"
          className="flex flex-col gap-6 border-t border-[#C2CBD6]/15 pt-8"
        >
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className={`font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] transition-colors ${
              pathname === "/" ? "text-[#D4A438]" : "text-[#F8F9FA]"
            }`}
          >
            Inicio
          </Link>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] transition-colors ${
                pathname === link.href ? "text-[#D4A438]" : "text-[#F8F9FA]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4">
            <EditorialButton
              href="/cotizar"
              fullWidth
              onClick={() => setMenuOpen(false)}
            >
              Cotizar proyecto
            </EditorialButton>
          </div>
        </nav>

        <div className="border-t border-[#C2CBD6]/15 pt-6 text-sm text-[#C2CBD6]">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C2CBD6]/70">
            Contacto directo
          </p>
          <a
            href="mailto:bryanmendezmota0@gmail.com"
            className="mt-2 inline-block text-[#F8F9FA] underline decoration-[#D4A438]/60 underline-offset-4"
          >
            bryanmendezmota0@gmail.com
          </a>
        </div>
      </div>
    </>
  );
}
