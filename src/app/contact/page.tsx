import type { Metadata } from "next";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
} from "lucide-react";
import { EmailTrigger } from "@/components/EmailTrigger";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact SPD Technologies directly via email or WhatsApp to discuss mobile applications, web platforms, backend systems, AI solutions or ongoing technical support.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] to-white py-16 sm:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-75"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0756C9]/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0756C9]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00A8FF]" />
            Contact Us
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#061638] sm:text-5xl">
            Let&apos;s discuss your{" "}
            <span className="text-gradient-brand">next project.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#061638]/75 sm:text-lg">
            Reach SPD Technologies directly via WhatsApp or email—no forms, no ticket queues. Speak straight with our engineering team about your idea or system requirements.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="card-elevated group flex flex-col rounded-3xl p-8 border-[#0756C9]/25 bg-gradient-to-b from-[#F4F8FF] to-white"
            >
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#0756C9] text-white shadow-sm">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-xl font-bold text-[#061638]">
                Business WhatsApp
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#061638]/70">
                Fastest way to start a conversation, share requirements or arrange a technical discussion.
              </p>
              <p className="mt-5 font-mono text-lg font-semibold text-[#0756C9]">
                {SITE.whatsappNumber}
              </p>
              <span className="mt-1 text-xs text-[#061638]/55">
                International: {SITE.whatsappIntl}
              </span>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0756C9]">
                Open WhatsApp Chat
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>

            <EmailTrigger
              className="card-elevated group flex cursor-pointer flex-col rounded-3xl p-8 text-left"
            >
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#061638] text-[#00A8FF] shadow-sm">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-xl font-bold text-[#061638]">
                Email Us
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#061638]/70">
                Ideal for sharing detailed project briefs, technical specifications or feature lists.
              </p>
              <p className="mt-5 break-all font-mono text-sm font-semibold text-[#0756C9]">
                {SITE.email}
              </p>
              <span className="mt-1 text-xs text-[#061638]/55">
                Direct engineering inbox
              </span>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0756C9]">
                Send an Email
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </EmailTrigger>

            <div className="flex flex-col rounded-3xl border border-[#E3ECF8] bg-[#F4F8FF]/60 p-8">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-white text-[#0756C9] shadow-xs ring-1 ring-[#E3ECF8]">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-xl font-bold text-[#061638]">
                Location
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#061638]/70">
                Engineering software for clients locally and internationally from {SITE.country}.
              </p>
              <p className="mt-5 text-lg font-bold text-[#061638]">
                {SITE.country}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-[#061638]/65">
                <Clock className="h-4 w-4 text-[#0756C9]" aria-hidden="true" />
                <span>Time zone: IST (UTC+5:30)</span>
              </div>
            </div>
          </div>

          <div className="mt-14 overflow-hidden rounded-3xl border border-[#E3ECF8] bg-[#061638] p-8 text-white sm:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#00A8FF]/30 bg-[#00A8FF]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00A8FF]">
                  Helpful When Reaching Out
                </span>
                <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
                  What to include in your first message
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                  Sharing a short overview helps us respond with practical architectural feedback and realistic next steps.
                </p>
              </div>
              <div className="lg:col-span-6">
                <ul className="space-y-3.5">
                  {[
                    "A brief summary of what you want to build or improve",
                    "Target platforms (Android, iOS, Web, Backend API or AI)",
                    "Any existing codebase, designs or technical constraints",
                    "Your preferred timeline or release milestones",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-white/85 sm:text-[15px]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#00A8FF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={SITE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00A8FF] px-6 py-3 text-sm font-semibold text-[#061638] transition-colors hover:bg-[#33b9ff]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Message on WhatsApp
                  </a>
                  <EmailTrigger
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email Brief
                  </EmailTrigger>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
