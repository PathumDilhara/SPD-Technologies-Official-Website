import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] to-white py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-70"
      />
      <div className="relative mx-auto max-w-xl px-4 text-center sm:px-6">
        <p className="font-mono text-6xl font-extrabold text-[#0756C9] sm:text-7xl">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#061638]">
          Page not found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#061638]/70">
          The page you are looking for may have moved or does not exist. Use the links below to continue exploring SPD Technologies.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0756C9] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0545a3] sm:w-auto"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/services/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E3ECF8] bg-white px-6 py-3 text-sm font-semibold text-[#061638] transition-colors hover:bg-[#F4F8FF] sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}
