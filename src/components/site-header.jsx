"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Calendar, Scissors } from "lucide-react";

import { useClient } from "@/hooks/useClient";

export function SiteHeader() {
  const { token, logout } = useClient();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-neutral-800 bg-black/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-shrink-0 items-center gap-2 cursor-pointer"
          >
            <Scissors className="h-8 w-8 text-yellow-500" />
            <span className="text-2xl font-bold uppercase tracking-wider text-white">
              Groom<span className="text-yellow-500">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center space-x-8 md:flex"
            aria-label="Navegación principal"
          >
            <Link
              href="/servicios"
              className="text-sm font-medium uppercase tracking-widest text-white transition-colors hover:text-yellow-500"
            >
              Servicios
            </Link>

            {token && (
              <Link
                href="/mis-citas"
                className="text-sm font-medium uppercase tracking-widest text-white transition-colors hover:text-yellow-500"
              >
                Mis citas
              </Link>
            )}

            {token ? (
              <button
                onClick={logout}
                className="text-sm font-medium uppercase tracking-widest text-white transition-colors hover:text-yellow-500"
              >
                Cerrar sesión
              </button>
            ) : (
              <Link
                href="/iniciar-sesion"
                className="text-sm font-medium uppercase tracking-widest text-white transition-colors hover:text-yellow-500"
              >
                Ingresar
              </Link>
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            {token ? (
              <Link
                href="/agendar"
                className="flex items-center gap-2 rounded-sm bg-yellow-500 px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-neutral-950 transition-all hover:bg-yellow-400"
              >
                <Calendar className="h-4 w-4" />
                Agendar
              </Link>
            ) : (
              <Link
                href="/crear-cuenta"
                className="rounded-sm bg-yellow-500 px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-neutral-950 transition-all hover:bg-yellow-400"
              >
                Crear cuenta
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="p-2 text-neutral-300 hover:text-white"
              aria-label="Abrir menú"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute left-0 right-0 top-20 border-b border-neutral-800 bg-black shadow-xl md:hidden">
          <nav className="flex flex-col p-6">
            <Link
              href="/servicios"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-3 text-sm font-medium uppercase tracking-widest text-white hover:text-yellow-500"
            >
              Servicios
            </Link>

            {token && (
              <Link
                href="/mis-citas"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-3 text-sm font-medium uppercase tracking-widest text-white hover:text-yellow-500"
              >
                Mis citas
              </Link>
            )}

            {token ? (
              <>
                <Link
                  href="/agendar"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-4 rounded-sm bg-yellow-500 px-6 py-3 text-center font-semibold uppercase tracking-wide text-neutral-950"
                >
                  Agendar
                </Link>

                <button
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="mt-3 py-3 text-left text-sm font-medium uppercase tracking-widest text-white hover:text-yellow-500"
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/iniciar-sesion"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 text-sm font-medium uppercase tracking-widest text-white hover:text-yellow-500"
                >
                  Ingresar
                </Link>

                <Link
                  href="/crear-cuenta"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-4 rounded-sm bg-yellow-500 px-6 py-3 text-center font-semibold uppercase tracking-wide text-neutral-950"
                >
                  Crear cuenta
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}