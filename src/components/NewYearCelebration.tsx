"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles, X, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import {
  getMsUntilNewYear2027Expiry,
  isNewYear2027Active,
} from "@/lib/newYear2027";

const OVERLAY_SEEN_KEY = "spd_ny2027_overlay_seen";
const BANNER_DISMISSED_KEY = "spd_ny2027_banner_dismissed";

const FLOATING_PARTICLES = [
  { left: "8%", top: "18%", size: 4, delay: "0s", duration: "7s", tone: "gold" },
  { left: "16%", top: "74%", size: 3, delay: "1.2s", duration: "8.5s", tone: "blue" },
  { left: "26%", top: "28%", size: 5, delay: "0.6s", duration: "6.8s", tone: "blue" },
  { left: "38%", top: "82%", size: 4, delay: "2.1s", duration: "9s", tone: "gold" },
  { left: "52%", top: "14%", size: 3, delay: "1.5s", duration: "7.5s", tone: "silver" },
  { left: "66%", top: "78%", size: 4, delay: "0.4s", duration: "8s", tone: "blue" },
  { left: "78%", top: "24%", size: 5, delay: "1.8s", duration: "7.2s", tone: "gold" },
  { left: "88%", top: "68%", size: 3, delay: "0.9s", duration: "8.2s", tone: "silver" },
  { left: "93%", top: "36%", size: 4, delay: "2.5s", duration: "6.5s", tone: "blue" },
  { left: "44%", top: "12%", size: 3, delay: "0.2s", duration: "9.2s", tone: "gold" },
] as const;

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

interface FireworkRocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

const FIREWORK_COLORS = ["#00A8FF", "#0756C9", "#FFD87A", "#E6F2FF", "#FFFFFF"];

function FireworksCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let animId = 0;
    let spawnTimer = 0;
    let width = 0;
    let height = 0;
    const rockets: FireworkRocket[] = [];
    const particles: FireworkParticle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnBurst = (x: number, y: number, color: string) => {
      const count = width < 640 ? 28 : 42;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.1 + Math.random() * 2.8;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.012,
          size: 1.5 + Math.random() * 1.8,
          color: Math.random() > 0.3 ? color : "#FFFFFF",
        });
      }
    };

    const launchRocket = () => {
      const color =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const x = width * (0.14 + Math.random() * 0.72);
      const targetY = height * (0.14 + Math.random() * 0.32);
      rockets.push({
        x,
        y: height + 10,
        vy: -(5.4 + Math.random() * 2.2),
        targetY,
        color,
      });
    };

    const tick = () => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      spawnTimer += 1;
      if (spawnTimer > (width < 640 ? 58 : 44) && rockets.length < 3) {
        spawnTimer = 0;
        launchRocket();
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.y += r.vy;
        r.vy *= 0.992;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          spawnBurst(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animId = window.requestAnimationFrame(tick);
    };

    resize();
    launchRocket();
    animId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

interface NewYearCelebrationProps {
  // Optional injectable clock for automated expiration testing
  nowMs?: number;
}

export function NewYearCelebration({ nowMs }: NewYearCelebrationProps) {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const dismissOverlay = useCallback(() => {
    setOverlayOpen(false);
    try {
      window.sessionStorage.setItem(OVERLAY_SEEN_KEY, "1");
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  }, []);

  const dismissBanner = useCallback(() => {
    setBannerVisible(false);
    try {
      window.sessionStorage.setItem(BANNER_DISMISSED_KEY, "1");
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  }, []);

  const reopenOverlay = useCallback(() => {
    if (!isNewYear2027Active(nowMs)) {
      setActive(false);
      setOverlayOpen(false);
      setBannerVisible(false);
      return;
    }
    setOverlayOpen(true);
  }, [nowMs]);

  useEffect(() => {
    setMounted(true);

    const eligible = isNewYear2027Active(nowMs);
    if (!eligible) {
      setActive(false);
      setOverlayOpen(false);
      setBannerVisible(false);
      return;
    }

    setActive(true);

    let overlaySeen = false;
    let bannerDismissed = false;
    try {
      overlaySeen = window.sessionStorage.getItem(OVERLAY_SEEN_KEY) === "1";
      bannerDismissed = window.sessionStorage.getItem(BANNER_DISMISSED_KEY) === "1";
    } catch {
      // Default to showing celebration if sessionStorage is unavailable
    }

    setBannerVisible(!bannerDismissed);
    if (!overlaySeen) {
      setOverlayOpen(true);
    }

    const msLeft = getMsUntilNewYear2027Expiry(nowMs);
    if (msLeft <= 0) {
      setActive(false);
      setOverlayOpen(false);
      setBannerVisible(false);
      return;
    }

    const expireTimer = window.setTimeout(() => {
      setActive(false);
      setOverlayOpen(false);
      setBannerVisible(false);
    }, msLeft);

    return () => {
      window.clearTimeout(expireTimer);
    };
  }, [nowMs]);

  useEffect(() => {
    if (!overlayOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismissOverlay();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [overlayOpen, dismissOverlay]);

  // Render nothing on server or when expired to prevent hydration mismatches
  if (!mounted || !active) {
    return null;
  }

  return (
    <>
      {bannerVisible && (
        <div
          role="region"
          aria-label="New Year 2027 Announcement"
          className="relative overflow-hidden border-b border-[#00A8FF]/25 bg-[#061638] text-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(7,86,201,0.45),transparent_42%),radial-gradient(circle_at_85%_50%,rgba(0,168,255,0.28),transparent_40%)]"
          />
          <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00A8FF]/20 text-[#FFD87A]">
                <Sparkles className="h-3.5 w-3.5 ny-sparkle" aria-hidden="true" />
              </span>
              <p className="truncate text-xs font-medium text-white/95 sm:text-sm">
                <span className="font-bold tracking-wide text-[#00A8FF]">
                  HAPPY NEW YEAR 2027
                </span>
                <span className="mx-2 hidden text-white/35 sm:inline">|</span>
                <span className="hidden text-white/80 sm:inline">
                  New Year. New Possibilities. Smarter Innovations.
                </span>
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={reopenOverlay}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#00A8FF]/40 bg-[#00A8FF]/15 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#00A8FF]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8FF]"
              >
                View Greeting
              </button>
              <button
                type="button"
                onClick={dismissBanner}
                aria-label="Dismiss New Year banner"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8FF]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {overlayOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center overflow-y-auto bg-[#061638]/92 p-4 backdrop-blur-md sm:p-6"
          onClick={dismissOverlay}
        >
          <FireworksCanvas active={overlayOpen} />

          {/* Subtle floating golden, silver and blue particles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {FLOATING_PARTICLES.map((p, index) => (
              <span
                key={index}
                className={`ny-particle absolute rounded-full ${
                  p.tone === "gold"
                    ? "bg-[#FFD87A] shadow-[0_0_12px_rgba(255,216,122,0.8)]"
                    : p.tone === "blue"
                      ? "bg-[#00A8FF] shadow-[0_0_12px_rgba(0,168,255,0.85)]"
                      : "bg-[#E6F2FF] shadow-[0_0_10px_rgba(230,242,255,0.75)]"
                }`}
                style={{
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                }}
              />
            ))}
          </div>

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ny2027-heading"
            className="ny-fade-up relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#00A8FF]/30 bg-gradient-to-b from-[#0a2352]/95 via-[#061638]/98 to-[#05112c]/98 px-6 py-10 text-center text-white shadow-[0_32px_90px_-20px_rgba(0,0,0,0.75),0_0_60px_-20px_rgba(0,168,255,0.45)] sm:px-12 sm:py-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Subtle animated digital circuit grid pattern */}
            <div
              aria-hidden="true"
              className="ny-circuit-pulse pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-45"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#0756C9]/45 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#00A8FF]/30 blur-3xl"
            />

            <button
              ref={closeButtonRef}
              type="button"
              onClick={dismissOverlay}
              aria-label="Close New Year 2027 greeting"
              className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-[#00A8FF]/50 hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8FF]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative flex flex-col items-center">
              <div className="inline-flex rounded-2xl bg-white px-4 py-2 shadow-[0_10px_30px_-10px_rgba(0,168,255,0.45)]">
                <Image
                  src={SITE.logo}
                  alt="SPD Technologies Logo"
                  width={1536}
                  height={1024}
                  priority
                  className="h-10 w-auto object-contain sm:h-12"
                />
              </div>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#FFD87A]/35 bg-[#FFD87A]/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFD87A]">
                <Sparkles className="h-3.5 w-3.5 ny-sparkle" aria-hidden="true" />
                <span>Official Season&apos;s Greeting</span>
              </div>

              <h2
                id="ny2027-heading"
                className="mt-5 text-sm font-bold uppercase tracking-[0.28em] text-[#00A8FF] sm:text-base"
              >
                Happy New Year
              </h2>

              <p
                aria-label="2027"
                className="ny-shimmer-2027 mt-1 font-sans text-6xl font-extrabold leading-none tracking-tight sm:text-7xl md:text-8xl"
              >
                2027
              </p>

              <p className="mt-5 text-base font-semibold tracking-wide text-white sm:text-lg">
                &ldquo;New Year. New Possibilities. Smarter Innovations.&rdquo;
              </p>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/78 sm:text-[15px]">
                As we welcome 2027, SPD Technologies wishes you a year filled with
                innovation, success, new opportunities, and remarkable
                achievements.
              </p>

              <div className="mt-7 h-px w-24 bg-gradient-to-r from-transparent via-[#00A8FF]/70 to-transparent" />

              <p className="mt-4 text-xs font-medium tracking-wider text-white/65">
                &mdash; Team {SITE.name} &middot; {SITE.country}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={dismissOverlay}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0756C9] to-[#00A8FF] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(0,168,255,0.65)] transition-all hover:brightness-110 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061638] sm:w-auto"
                >
                  Explore Website
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
