"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { EmailTrigger } from "@/components/EmailTrigger";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-[#E3ECF8] bg-white/92 backdrop-blur-md shadow-[0_4px_24px_-16px_rgba(6,22,56,0.16)]"
          : "border-b border-[#E3ECF8]/70 bg-white/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0756C9] focus-visible:ring-offset-2 rounded-lg"
          aria-label="SPD Technologies Home"
        >
          <Image
            src={SITE.logo}
            alt="SPD Technologies Logo"
            width={1536}
            height={1024}
            priority
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[#0756C9]"
                    : "text-[#061638]/80 hover:bg-[#F4F8FF] hover:text-[#0756C9]"
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-gradient-to-r from-[#0756C9] to-[#00A8FF]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0756C9] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(7,86,201,0.7)] transition-all hover:bg-[#0545a3] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0756C9] focus-visible:ring-offset-2"
          >
            Discuss Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E3ECF8] bg-white text-[#061638] transition-colors hover:bg-[#F4F8FF] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-[#E3ECF8] bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    active
                      ? "bg-[#F4F8FF] text-[#0756C9] font-semibold"
                      : "text-[#061638]/85 hover:bg-[#F4F8FF] hover:text-[#0756C9]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E3ECF8] pt-4">
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0756C9] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#0545a3]"
            >
              Chat on WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <EmailTrigger
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-[#E3ECF8] bg-[#F4F8FF] px-4 py-3 text-sm font-semibold text-[#061638] hover:border-[#0756C9]/30"
            >
              {SITE.email}
            </EmailTrigger>
          </div>
        </div>
      )}
    </header>
  );
}
