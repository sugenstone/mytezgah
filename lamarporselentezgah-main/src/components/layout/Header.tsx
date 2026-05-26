"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Logo from "@/components/layout/Logo";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  // We use dark mode consistently everywhere now, but keep transparency logic for the hero
  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    // Initial check
    handleScroll();
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  // Header background logic
  const isSolid = !isHomePage || isScrolled || isMobileMenuOpen;

  const navLinks = [
    { name: "ANA SAYFA", href: "/" },
    { name: "KOLEKSİYON", href: "/urunler" },
    { name: "JOURNAL", href: "/blog" },
    { name: "KURUMSAL", href: "/kurumsal" },
    { name: "İLETİŞİM", href: "/iletisim" },
  ];

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isSolid 
            ? "bg-stone-950/80 backdrop-blur-xl py-4 border-b border-white/5" 
            : "bg-transparent py-6"
        )}
      >
        <div className="container mx-auto px-6 xl:px-12 flex items-center justify-between">
          <Link href="/" className="z-50 relative transition-opacity duration-300 hover:opacity-80">
            <Logo variant="light" size="sm" />
          </Link>
          
          <nav className="hidden md:flex items-center gap-12">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              
              return (
                <Link 
                  key={item.name}
                  href={item.href} 
                  className={cn(
                    "text-[10px] font-black tracking-[0.25em] transition-all duration-300 relative group py-2 uppercase",
                    isActive ? "text-sky-500" : "text-stone-300 hover:text-white"
                  )}
                >
                  {item.name}
                  <span className={cn(
                    "absolute bottom-0 left-0 h-[2px] transition-all duration-500 group-hover:w-full",
                    isActive ? "w-full bg-sky-500" : "w-0 bg-sky-500"
                  )} />
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-8 z-50 relative">
            <div className="hidden lg:flex items-center gap-4 text-[9px] font-black tracking-[0.2em] text-stone-500">
              <span className="cursor-pointer text-sky-500 transition-colors">TR</span>
              <span className="w-[1px] h-3 bg-white/20" />
              <span className="cursor-pointer hover:text-white transition-colors">EN</span>
            </div>

            <Link 
              href="/teklif-al" 
              className="hidden md:block px-8 py-3 rounded-full text-[10px] font-black tracking-[0.25em] transition-all duration-500 border border-white/20 bg-white/10 text-white hover:bg-sky-500 hover:text-stone-950 hover:border-sky-500 uppercase"
            >
              TEKLİF AL
            </Link>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden transition-colors duration-500 text-white p-2 -mr-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={cn(
          "fixed inset-0 z-40 bg-stone-950/95 backdrop-blur-xl transition-all duration-500 md:hidden flex flex-col justify-center",
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <nav className="flex flex-col items-center gap-8 p-6">
          {navLinks.map((item, i) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name}
                href={item.href} 
                className={cn(
                  "text-lg font-black tracking-[0.25em] transition-all duration-500 uppercase",
                  isActive ? "text-sky-500" : "text-stone-300 hover:text-white",
                  isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                )}
                style={{ transitionDelay: `${isMobileMenuOpen ? i * 100 : 0}ms` }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            )
          })}
          
          <Link 
            href="/teklif-al" 
            className={cn(
              "mt-8 px-10 py-4 rounded-full text-xs font-black tracking-[0.25em] transition-all duration-500 border border-white/20 bg-white/10 text-white hover:bg-sky-500 hover:text-stone-950 hover:border-sky-500 uppercase",
              isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            )}
            style={{ transitionDelay: `${isMobileMenuOpen ? navLinks.length * 100 : 0}ms` }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            TEKLİF AL
          </Link>

          <div 
            className={cn(
              "mt-12 flex items-center gap-6 text-[11px] font-black tracking-[0.2em] text-stone-500 transition-all duration-500",
              isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            )}
            style={{ transitionDelay: `${isMobileMenuOpen ? (navLinks.length + 1) * 100 : 0}ms` }}
          >
            <span className="cursor-pointer text-sky-500 transition-colors">TR</span>
            <span className="w-[1px] h-4 bg-white/20" />
            <span className="cursor-pointer hover:text-white transition-colors">EN</span>
          </div>
        </nav>
      </div>
    </>
  );
};
