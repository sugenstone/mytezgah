"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site-content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] border-b border-[var(--line)] bg-[var(--surface)] backdrop-blur-xl">
        <div className="shell flex h-full items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="shrink-0 flex items-center" onClick={() => setOpen(false)}>
            <img src="/mytezgahlogo.svg" alt="MyTezgah" className="w-[180px] md:w-[240px] h-auto object-contain" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex flex-1 items-center justify-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-sm px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors duration-300 ${
                    active
                      ? "text-[var(--accent)]"
                      : "text-[var(--muted)] hover:text-[var(--accent-deep)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link href="/iletisim" className="btn-secondary py-2.5 px-6 text-xs">
              İletişim
            </Link>
            <Link href="/teklif" className="btn-primary py-2.5 px-7 border-0 text-xs whitespace-nowrap">
              Keşif Talebi
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-sm text-[var(--accent-deep)] transition-colors hover:bg-black/5"
            aria-label="Menüyü aç/kapat"
          >
            {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-x-0 top-[var(--nav-h)] z-40 border-b border-[var(--line)] bg-white lg:hidden"
          >
            <div className="shell py-6 flex flex-col gap-2">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-sm px-4 py-3.5 text-sm uppercase tracking-widest font-semibold transition-colors ${
                      active
                        ? "text-[var(--accent)] bg-[var(--line)]"
                        : "text-[var(--accent-deep)] hover:bg-[var(--line)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--line)] pt-5">
                <Link
                  href="/iletisim"
                  onClick={() => setOpen(false)}
                  className="btn-secondary py-3 text-xs text-center"
                >
                  İletişim
                </Link>
                <Link
                  href="/teklif"
                  onClick={() => setOpen(false)}
                  className="btn-primary py-3 text-xs text-center border-0"
                >
                  Teklif Al
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}