"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", href: "/", code: "01" },
  { name: "Know Us", href: "/about", code: "02" },
  { name: "How it Works", href: "/services", code: "03" },
  { name: "Our Works", href: "/projects", code: "04" },
  { name: "Blog", href: "/blog", code: "05" },
];

function isNavItemActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-[76px] sm:h-[84px] bg-[#080808] border-b border-white/10">
        <div className="container-shell h-full flex items-center justify-between">
          <Link
            href="/"
            className="relative z-50 flex items-center gap-2.5 min-[390px]:gap-3.5 sm:gap-5 group/logo"
            onClick={() => setIsOpen(false)}
          >
            <div className="relative flex items-center shrink-0">
              <Image
                src="/images/logo_transparent.png"
                alt="Buildnest Logo"
                width={114}
                height={100}
                className="h-[38px] min-[390px]:h-[46px] sm:h-[53px] md:h-[58px] w-auto object-contain"
                priority
              />
            </div>

            <span className="h-5 sm:h-8 w-[1px] bg-white/25" />

            <div className="flex items-center font-heading-excn text-[15px] min-[390px]:text-[18px] sm:text-[22px] md:text-[25px] font-black tracking-[0.16em] min-[390px]:tracking-[0.2em] sm:tracking-[0.24em] select-none text-white">
              <span>BUILD</span>
              <span className="font-light text-[#B77A43] ml-[2.5px] sm:ml-[5px]">
                NEST<span className="text-white">.</span>
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 xl:gap-8" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = isNavItemActive(pathname, item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative text-[12px] font-medium tracking-[0.12em] whitespace-nowrap transition-colors duration-200 uppercase py-2 group ${
                    isActive
                      ? "text-[#B77A43] font-semibold"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-[#B77A43] transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:flex">
              <Link
                href="/contact"
                className="border border-[#B77A43] bg-[#B77A43] px-4 xl:px-6 py-2.5 xl:py-3 text-[11px] font-bold tracking-[0.12em] xl:tracking-[0.14em] uppercase text-white whitespace-nowrap transition-colors duration-200 hover:bg-transparent hover:text-[#B77A43]"
              >
                Book a Meeting
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden relative z-50 p-2.5 border transition-colors duration-200 flex items-center justify-center ${
                isOpen
                  ? "border-[#B77A43] bg-[#B77A43]/15 text-[#B77A43]"
                  : "border-white/25 bg-transparent text-white hover:border-white"
              }`}
              aria-label="Toggle Navigation Menu"
              aria-expanded={isOpen}
            >
              <div className="w-5 h-5 flex flex-col justify-center items-center gap-1">
                <span
                  className={`w-5 h-[1.5px] bg-current transition-transform duration-200 origin-center ${
                    isOpen ? "rotate-45 translate-y-[2.75px]" : ""
                  }`}
                />
                <span
                  className={`w-5 h-[1.5px] bg-current transition-opacity duration-200 ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`w-5 h-[1.5px] bg-current transition-transform duration-200 origin-center ${
                    isOpen ? "-rotate-45 -translate-y-[2.75px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {isOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080808] text-white px-5 sm:px-10 pt-22 pb-6 lg:hidden overflow-y-auto">
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-[10px] font-mono tracking-[0.2em] text-white/75 uppercase font-semibold">
                NAGPUR HQ // AGENCY DISPATCH
              </span>
            </div>
            <span className="text-[9px] font-mono text-[#B77A43] uppercase font-bold tracking-wider">
              REV: 2026.1
            </span>
          </div>

          <nav className="relative z-10 flex flex-col gap-2 my-auto py-2" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const isActive = isNavItemActive(pathname, item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between py-2.5 px-3 transition-colors duration-200 ${
                    isActive
                      ? "bg-white/5 border border-white/15 text-[#B77A43]"
                      : "hover:bg-white/5 text-white/85 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[#B77A43] font-bold">
                      {item.code} /
                    </span>
                    <span className="text-2xl sm:text-3xl font-extrabold tracking-tight uppercase font-heading">
                      {item.name}
                    </span>
                  </div>

                  {isActive && (
                    <span className="text-[9px] font-mono bg-[#B77A43] text-white font-bold px-2 py-0.5 uppercase tracking-wider">
                      ACTIVE
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="relative z-10 flex flex-col gap-4 mt-6 pt-5 border-t border-white/10">
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://wa.me/919424708016?text=Hello%20Buildnest%20Team,%20I%20would%20like%20to%20inquire%20about%20a%20new%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-emerald-600 hover:bg-emerald-700 border border-emerald-500/50 text-white text-xs font-bold font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                WhatsApp
              </a>
              <a
                href="tel:+919424708016"
                className="px-4 py-3 bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                Call Agency
              </a>
            </div>

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full text-center bg-[#B77A43] hover:bg-[#B77A43]/90 text-white py-3.5 px-6 text-xs font-extrabold tracking-[0.18em] uppercase transition-colors"
            >
              Book a Meeting ↗
            </Link>

            <div className="flex justify-center gap-4 py-2.5 border-b border-t border-white/10">
              <a
                href="https://www.linkedin.com/in/rohan-shahoo-880068423/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-mono text-white/75 hover:text-white transition-colors"
              >
                LinkedIn ↗
              </a>
              <span className="text-white/20 select-none">•</span>
              <a
                href="https://www.instagram.com/buildnest_nagpur/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-mono text-white/75 hover:text-white transition-colors"
              >
                Instagram ↗
              </a>
              <span className="text-white/20 select-none">•</span>
              <a
                href="https://www.facebook.com/profile.php?id=61591824793874"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-mono text-white/75 hover:text-white transition-colors"
              >
                Facebook ↗
              </a>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/60 pt-2">
              <span>SOMALWADA, NAGPUR</span>
              <span>MON - SAT 09:00 - 21:00</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
