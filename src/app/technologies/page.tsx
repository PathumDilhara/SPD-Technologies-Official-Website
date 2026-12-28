import type { Metadata } from "next";
import {
  BrainCircuit,
  Code2,
  Container,
  Database,
  Server,
  Smartphone,
} from "lucide-react";
import { TECH_GROUPS } from "@/lib/site";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "Core technologies used by SPD Technologies: Flutter and Dart, React, Next.js and TypeScript, Python and FastAPI, Java and Spring Boot, PostgreSQL and MySQL, Machine Learning and Deep Learning, Docker and Linux.",
};

function GroupIcon({ category }: { category: string }) {
  switch (category) {
    case "Mobile Engineering":
      return <Smartphone className="h-5 w-5" aria-hidden="true" />;
    case "Frontend & Web Platforms":
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
    case "Backend & API Systems":
      return <Server className="h-5 w-5" aria-hidden="true" />;
    case "Relational Databases":
      return <Database className="h-5 w-5" aria-hidden="true" />;
    case "Artificial Intelligence & ML":
      return <BrainCircuit className="h-5 w-5" aria-hidden="true" />;
    default:
      return <Container className="h-5 w-5" aria-hidden="true" />;
  }
}

export default function TechnologiesPage() {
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
            Technology Stack
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#061638] sm:text-5xl">
            Proven tools selected for{" "}
            <span className="text-gradient-brand">reliability and clarity.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#061638]/75 sm:text-lg">
            We choose mature, well-supported technologies across mobile, web, backend, data, AI and infrastructure so your software remains fast, secure and straightforward to maintain.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {TECH_GROUPS.map((group) => (
            <div
              key={group.category}
              className="overflow-hidden rounded-3xl border border-[#E3ECF8] bg-white shadow-[0_8px_28px_-18px_rgba(6,22,56,0.12)]"
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${group.accent}`} />
              <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F8FF] text-[#0756C9] ring-1 ring-[#E3ECF8]">
                    <GroupIcon category={group.category} />
                  </div>
                  <h2 className="mt-4 text-2xl font-bold text-[#061638]">
                    {group.category}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#061638]/70">
                    {group.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="rounded-2xl border border-[#E3ECF8] bg-[#F4F8FF]/55 p-6 transition-colors hover:border-[#0756C9]/30 hover:bg-[#F4F8FF]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-[#061638]">
                          {tech.name}
                        </h3>
                        <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#0756C9] ring-1 ring-[#E3ECF8]">
                          {tech.role}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#061638]/75">
                        {tech.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <p className="text-center text-xs text-[#061638]/55">
            Technology names listed reflect tools and frameworks we work with and do not imply official partnerships, endorsements or certifications.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Need help choosing the right stack for your project?"
        description="Tell us about your requirements and constraints—we will recommend a pragmatic architecture that fits your goals."
      />
    </>
  );
}
