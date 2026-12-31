import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import { EmailTrigger } from "@/components/EmailTrigger";
import { NAV_LINKS, SERVICES, SITE } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#061638] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#00A8FF]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex rounded-2xl bg-white px-4 py-2.5 shadow-sm"
              aria-label="SPD Technologies Home"
            >
              <Image
                src={SITE.logo}
                alt="SPD Technologies Logo"
                width={1536}
                height={1024}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 text-sm font-medium tracking-wide text-[#00A8FF]">
              {SITE.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              Software engineering company delivering secure mobile apps, modern web platforms, dependable backends and applied AI solutions.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Company
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-[#00A8FF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/#${service.id}`}
                    className="text-sm text-white/80 transition-colors hover:text-[#00A8FF]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Direct Contact
            </h3>
            <ul className="mt-5 space-y-3.5">
              <li>
                <EmailTrigger
                  className="group flex cursor-pointer items-start gap-3 text-left text-sm text-white/80 transition-colors hover:text-[#00A8FF]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00A8FF]" aria-hidden="true" />
                  <span className="break-all">{SITE.email}</span>
                </EmailTrigger>
              </li>
              <li>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-[#00A8FF]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#00A8FF]" aria-hidden="true" />
                  <span>{SITE.whatsappNumber} (WhatsApp)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/80">
                <MapPin className="h-4 w-4 shrink-0 text-[#00A8FF]" aria-hidden="true" />
                <span>{SITE.country}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row">
          <p>&copy; {year} {SITE.name}. All rights reserved.</p>
          <p>Based in {SITE.country} &middot; Building Secure &middot; Delivering Smart</p>
        </div>
      </div>
    </footer>
  );
}
