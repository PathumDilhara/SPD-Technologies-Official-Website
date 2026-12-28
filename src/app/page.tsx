import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  MessageSquare,
  ShieldCheck,
  Code2,
} from "lucide-react";
import {
  PROCESS_STEPS,
  SERVICES,
  SITE,
  WHY_CHOOSE_US,
} from "@/lib/site";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaBanner } from "@/components/CtaBanner";

const CORE_STACK_PREVIEW = [
  "Flutter",
  "Dart",
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "FastAPI",
  "Java",
  "Spring Boot",
  "PostgreSQL",
  "MySQL",
  "Docker",
  "Linux",
];

function WhyIcon({
  name,
}: {
  name: (typeof WHY_CHOOSE_US)[number]["icon"];
}) {
  switch (name) {
    case "shield-check":
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
    case "layers":
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case "cpu":
      return <Cpu className="h-5 w-5" aria-hidden="true" />;
    case "message-square":
      return <MessageSquare className="h-5 w-5" aria-hidden="true" />;
  }
}

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-[#F9FCFF] to-white pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-6rem] h-[28rem] w-[28rem] rounded-full bg-[#00A8FF]/14 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[-6rem] h-[24rem] w-[24rem] rounded-full bg-[#0756C9]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0756C9]/20 bg-white px-4 py-1.5 text-xs font-semibold text-[#0756C9] shadow-xs">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#00A8FF]"
                />
                <span>{SITE.tagline}</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#061638] sm:text-5xl lg:text-[3.35rem]">
                Engineering Digital Solutions That{" "}
                <span className="text-gradient-brand">Move Businesses Forward.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#061638]/72 sm:text-lg">
                {SITE.heroDescription}
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0756C9] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(7,86,201,0.75)] transition-all hover:bg-[#0545a3] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0756C9] focus-visible:ring-offset-2"
                >
                  Discuss Your Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/services/"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E3ECF8] bg-white px-6 py-3.5 text-sm font-semibold text-[#061638] shadow-xs transition-all hover:border-[#0756C9]/35 hover:bg-[#F4F8FF] hover:text-[#0756C9]"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E3ECF8] pt-7">
                <div>
                  <p className="text-sm font-bold text-[#061638]">Mobile & Web</p>
                  <p className="mt-0.5 text-xs text-[#061638]/60">
                    Flutter, React & Next.js
                  </p>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#061638]">Secure APIs</p>
                  <p className="mt-0.5 text-xs text-[#061638]/60">
                    RBAC & clean databases
                  </p>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#061638]">Applied AI</p>
                  <p className="mt-0.5 text-xs text-[#061638]/60">
                    APIs & local ML models
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-2xl">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#0756C9]/14 via-[#00A8FF]/10 to-transparent blur-xl"
                />
                <div className="relative overflow-hidden rounded-3xl border border-[#E3ECF8] bg-white p-2 shadow-[0_24px_60px_-24px_rgba(6,22,56,0.2)]">
                  <Image
                    src="/images/hero-showcase.jpg"
                    alt="Modern web dashboard and mobile application interface mockups representing SPD Technologies engineering"
                    width={1408}
                    height={768}
                    priority
                    className="h-auto w-full rounded-2xl object-cover"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E3ECF8] bg-white/95 px-5 py-3.5 shadow-sm backdrop-blur-sm sm:mx-4 sm:-mt-8 sm:relative">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4F8FF] text-[#0756C9]">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#061638]">
                        Security-Conscious Delivery
                      </p>
                      <p className="text-[11px] text-[#061638]/60">
                        Built for maintainability & reliability
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F8FF] px-3 py-1 font-mono text-[11px] font-medium text-[#0756C9]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00A8FF]" />
                    Sri Lanka
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E3ECF8] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E3ECF8] bg-[#F4F8FF] p-3">
                <Image
                  src="/images/architecture-illustration.jpg"
                  alt="Isometric software backend, security shield, containerization and database architecture illustration"
                  width={1200}
                  height={896}
                  className="h-auto w-full rounded-2xl object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeader
                align="left"
                eyebrow="About SPD Technologies"
                title="Practical software engineering focused on long-term dependability."
                description="Based in Sri Lanka, SPD Technologies partners with businesses and builders to turn operational needs into secure, well-structured software systems."
              />
              <ul className="mt-7 space-y-3.5">
                {[
                  "Cross-platform mobile apps for Android and iOS using Flutter",
                  "Responsive web platforms, dashboards and clean frontend systems",
                  "Structured REST APIs, database design and role-based access control",
                  "Applied AI integration with external APIs or locally deployed models",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#061638]/80 sm:text-[15px]">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0756C9]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0756C9] transition-colors hover:text-[#061638]"
                >
                  Learn more about our vision and principles
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F4F8FF] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-dots opacity-55"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Services"
            title="End-to-end engineering capabilities"
            description="From mobile interfaces and web dashboards to hardened APIs, AI integration and production deployment."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href={`/services/#${service.id}`}
                className="card-elevated group flex flex-col rounded-2xl p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F8FF] text-[#0756C9] ring-1 ring-[#E3ECF8] transition-colors group-hover:bg-[#0756C9] group-hover:text-white group-hover:ring-[#0756C9]">
                  <ServiceIcon name={service.icon} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#061638] group-hover:text-[#0756C9] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#061638]/70">
                  {service.summary}
                </p>
                <ul className="mt-5 space-y-1.5 border-t border-[#E3ECF8] pt-4">
                  {service.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs font-medium text-[#061638]/75"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#00A8FF]"
                      />
                      {feat}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0756C9]">
                  View details
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                align="left"
                eyebrow="Why SPD Technologies"
                title="Built with discipline, clarity and security in mind."
                description="We focus on delivering software that teams can actually rely on, understand and maintain after launch."
              />

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {WHY_CHOOSE_US.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E3ECF8] bg-[#F4F8FF]/60 p-5 transition-colors hover:border-[#0756C9]/25 hover:bg-[#F4F8FF]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0756C9] shadow-xs ring-1 ring-[#E3ECF8]">
                      <WhyIcon name={item.icon} />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#061638]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#061638]/70">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E3ECF8] bg-[#F4F8FF] p-3">
                <Image
                  src="/images/ai-illustration.jpg"
                  alt="Isometric artificial intelligence core and neural network pathways illustration"
                  width={1200}
                  height={896}
                  className="h-auto w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#061638] py-20 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-45"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            theme="dark"
            eyebrow="Development Process"
            title="A clear, structured engineering workflow"
            description="Every engagement follows predictable milestones so requirements, architecture and progress remain transparent."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors hover:border-[#00A8FF]/40 hover:bg-white/[0.07]"
              >
                <span className="font-mono text-2xl font-bold text-[#00A8FF]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#E3ECF8] bg-[#F4F8FF]/70 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0756C9] shadow-xs ring-1 ring-[#E3ECF8]">
                <Code2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#061638]">
                  Modern, proven technology stack
                </p>
                <p className="text-xs text-[#061638]/65">
                  Selected for reliability, performance and maintainability
                </p>
              </div>
            </div>
            <Link
              href="/technologies/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0756C9] hover:text-[#061638]"
            >
              Explore full stack
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {CORE_STACK_PREVIEW.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-[#E3ECF8] bg-white px-4 py-2 text-xs font-semibold text-[#061638] shadow-xs"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
