import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES, SITE } from "@/lib/site";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SPD Technologies services: Mobile Application Development, Web Application Development, Secure Backend Development, AI Solutions, Deployment & Infrastructure, and Maintenance & Technical Support.",
};

export default function ServicesPage() {
  const illustratedServices = SERVICES.filter((s) => s.illustration);
  const supportServices = SERVICES.filter((s) => !s.illustration);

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
            Engineering Services
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#061638] sm:text-5xl">
            Complete software delivery from{" "}
            <span className="text-gradient-brand">concept to production.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#061638]/75 sm:text-lg">
            We build secure mobile applications, responsive web platforms, dependable backends, intelligent AI integrations and containerized production setups.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-xl border border-[#E3ECF8] bg-white px-3.5 py-2 text-xs font-semibold text-[#061638]/80 transition-colors hover:border-[#0756C9]/40 hover:bg-[#F4F8FF] hover:text-[#0756C9]"
              >
                {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {illustratedServices.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 grid grid-cols-1 items-center gap-10 rounded-3xl border border-[#E3ECF8] bg-[#F4F8FF]/45 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={`lg:col-span-6 ${reversed ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0756C9] text-white shadow-sm">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#061638] sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3.5 text-base leading-relaxed text-[#061638]/75">
                    {service.description}
                  </p>
                  <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#061638]/85"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0756C9]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 rounded-2xl border border-[#E3ECF8] bg-white px-4 py-3 text-xs leading-relaxed text-[#061638]/70">
                    <span className="font-semibold text-[#061638]">
                      Typical deliverables:{" "}
                    </span>
                    {service.deliverables}
                  </div>
                  <div className="mt-6">
                    <a
                      href={SITE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0756C9] transition-colors hover:text-[#061638]"
                    >
                      Discuss {service.shortTitle}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${reversed ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div className="overflow-hidden rounded-2xl border border-[#E3ECF8] bg-white p-2 shadow-[0_18px_40px_-22px_rgba(6,22,56,0.18)]">
                    <Image
                      src={service.illustration as string}
                      alt={`${service.title} illustration`}
                      width={1200}
                      height={896}
                      className="h-auto w-full rounded-xl object-cover"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F4F8FF] py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-tech-dots opacity-50"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {supportServices.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 card-elevated flex flex-col rounded-3xl p-8 sm:p-10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0756C9] text-white shadow-sm">
                  <ServiceIcon name={service.icon} />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-[#061638]">
                  {service.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#061638]/75">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2.5 flex-1">
                  {service.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#061638]/85"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0756C9]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 rounded-2xl border border-[#E3ECF8] bg-[#F4F8FF] px-4 py-3 text-xs leading-relaxed text-[#061638]/70">
                  <span className="font-semibold text-[#061638]">
                    Typical deliverables:{" "}
                  </span>
                  {service.deliverables}
                </div>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0756C9] hover:text-[#061638]"
                >
                  Discuss {service.shortTitle}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
