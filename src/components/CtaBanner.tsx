import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { EmailTrigger } from "@/components/EmailTrigger";
import { SITE } from "@/lib/site";

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export function CtaBanner({
  title = "Ready to build your next software product?",
  description = "Share your goals directly with our engineering team via WhatsApp or email to discuss scope, architecture and delivery.",
}: CtaBannerProps) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#061638] px-6 py-14 text-center shadow-[0_24px_60px_-24px_rgba(6,22,56,0.45)] sm:px-12 sm:py-18 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#0756C9]/45 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#00A8FF]/30 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00A8FF]/30 bg-[#00A8FF]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00A8FF]">
              Direct Engineering Contact
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              {description}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#00A8FF] px-6 py-3.5 text-sm font-semibold text-[#061638] shadow-lg transition-all hover:bg-[#33b9ff] hover:-translate-y-0.5 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <EmailTrigger
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 sm:w-auto"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email SPD Technologies
              </EmailTrigger>
            </div>
            <p className="mt-6 text-xs text-white/55">
              {SITE.email} &middot; WhatsApp: {SITE.whatsappNumber} &middot; {SITE.country}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
