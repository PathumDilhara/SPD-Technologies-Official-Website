import type { Metadata } from "next";
import Image from "next/image";
import {
  Compass,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Target,
  MapPin,
} from "lucide-react";
import { CORE_PRINCIPLES, SITE } from "@/lib/site";
import { SectionHeader } from "@/components/SectionHeader";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SPD Technologies, our vision, mission and engineering principles: security-conscious engineering, practical innovation, maintainability and clear communication.",
};

function PrincipleIcon({
  name,
}: {
  name: (typeof CORE_PRINCIPLES)[number]["icon"];
}) {
  switch (name) {
    case "shield":
      return <ShieldCheck className="h-6 w-6" aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="h-6 w-6" aria-hidden="true" />;
    case "layers":
      return <Layers className="h-6 w-6" aria-hidden="true" />;
    case "message-circle":
      return <MessageCircle className="h-6 w-6" aria-hidden="true" />;
  }
}

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] to-white py-16 sm:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-75"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0756C9]/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0756C9]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00A8FF]" />
                About Us
              </span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#061638] sm:text-5xl">
                Software engineering grounded in{" "}
                <span className="text-gradient-brand">clarity and reliability.</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#061638]/75 sm:text-lg">
                SPD Technologies is a software engineering company based in {SITE.country}. We focus on designing and delivering secure mobile applications, modern web platforms, structured backend systems and practical AI-powered solutions.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#061638]/70">
                Our tagline—<strong className="font-semibold text-[#061638]">{SITE.tagline}</strong>—guides every technical decision from initial planning through production deployment and ongoing maintenance.
              </p>
              <div className="mt-7 inline-flex items-center gap-2 rounded-xl border border-[#E3ECF8] bg-white px-4 py-2.5 text-sm font-medium text-[#061638] shadow-xs">
                <MapPin className="h-4 w-4 text-[#0756C9]" aria-hidden="true" />
                Operating from {SITE.country}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E3ECF8] bg-white p-2.5 shadow-[0_20px_50px_-24px_rgba(6,22,56,0.2)]">
                <Image
                  src="/images/apps-illustration.jpg"
                  alt="Cross-platform mobile and web application engineering visual"
                  width={1200}
                  height={896}
                  priority
                  className="h-auto w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E3ECF8] bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#E3ECF8] bg-[#F4F8FF]/70 p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0756C9] text-white shadow-sm">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-[#061638]">
                Our Vision
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#061638]/75">
                To be a trusted software engineering partner known for building secure, thoughtful and maintainable digital systems that solve real operational challenges.
              </p>
            </div>

            <div className="rounded-3xl border border-[#E3ECF8] bg-[#061638] p-8 text-white sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00A8FF] text-[#061638] shadow-sm">
                <Target className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-white">
                Our Mission
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/75">
                To engineer reliable mobile, web, backend and AI-enabled software using clean architecture, disciplined security practices and clear, honest communication with every client.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F4F8FF] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-dots opacity-50"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Core Principles"
            title="How we approach every project"
            description="Four engineering standards that shape our architecture, code quality and collaboration."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_PRINCIPLES.map((principle) => (
              <div
                key={principle.title}
                className="card-elevated flex flex-col gap-4 rounded-2xl p-8 sm:flex-row sm:items-start"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F4F8FF] text-[#0756C9] ring-1 ring-[#E3ECF8]">
                  <PrincipleIcon name={principle.icon} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#061638]">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#061638]/75 sm:text-[15px]">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Have a software idea or system requirement?"
        description="Reach out directly to discuss your goals and explore how SPD Technologies can help engineer a reliable solution."
      />
    </>
  );
}
