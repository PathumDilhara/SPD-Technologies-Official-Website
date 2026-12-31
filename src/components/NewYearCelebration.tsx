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

const FLOATING_DUST = [
  { left: "6%", top: "16%", size: 4, delay: "0s", duration: "6.5s", tone: "gold" },
  { left: "14%", top: "70%", size: 3, delay: "1.1s", duration: "8s", tone: "champagne" },
  { left: "22%", top: "24%", size: 5, delay: "0.4s", duration: "7.2s", tone: "gold" },
  { left: "31%", top: "84%", size: 4, delay: "1.9s", duration: "8.8s", tone: "blue" },
  { left: "42%", top: "10%", size: 3, delay: "1.4s", duration: "7.4s", tone: "gold" },
  { left: "54%", top: "88%", size: 4, delay: "0.7s", duration: "7.9s", tone: "champagne" },
  { left: "64%", top: "16%", size: 5, delay: "2.2s", duration: "6.8s", tone: "gold" },
  { left: "74%", top: "76%", size: 3, delay: "0.9s", duration: "8.4s", tone: "gold" },
  { left: "83%", top: "26%", size: 4, delay: "1.7s", duration: "7.1s", tone: "blue" },
  { left: "91%", top: "64%", size: 5, delay: "0.2s", duration: "6.6s", tone: "gold" },
  { left: "95%", top: "38%", size: 3, delay: "2.6s", duration: "8.2s", tone: "champagne" },
  { left: "10%", top: "48%", size: 4, delay: "2.0s", duration: "7.6s", tone: "gold" },
] as const;

const GOLDEN_STARS = [
  { left: "12%", top: "14%", size: 12, delay: "0.2s" },
  { left: "86%", top: "12%", size: 14, delay: "1.1s" },
  { left: "20%", top: "56%", size: 9, delay: "2.0s" },
  { left: "82%", top: "54%", size: 10, delay: "0.7s" },
  { left: "7%", top: "82%", size: 11, delay: "1.6s" },
  { left: "92%", top: "84%", size: 13, delay: "2.4s" },
] as const;

type BurstStyle = "gold" | "blue-gold" | "champagne";

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  sparkle: boolean;
}

interface FireworkRocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  style: BurstStyle;
  scale: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vy: number;
  vx: number;
  width: number;
  height: number;
  angle: number;
  spin: number;
  swayPhase: number;
  color: string;
  alpha: number;
}

const GOLD_PALETTE = ["#FFD700", "#F7C948", "#FFE694", "#FFF4C4", "#E5A91A"];
const CHAMPAGNE_PALETTE = ["#FFF8E7", "#FFFFFF", "#F8E3A3", "#E8F4FF"];
const CONFETTI_PALETTE = ["#FFD700", "#F2C14E", "#FFE8A3", "#FFF6D6", "#00A8FF"];

function GoldStar({
  size,
  className = "",
  style,
}: {
  size: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"
        fill="url(#nyGoldStar)"
      />
      <defs>
        <linearGradient id="nyGoldStar" x1="0" y1="0" x2="24" y2="24">
          <stop offset="0%" stopColor="#FFF7CC" />
          <stop offset="50%" stopColor="#FFD04D" />
          <stop offset="100%" stopColor="#D49A1A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FireworksAndConfettiCanvas({ active }: { active: boolean }) {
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
    let frame = 0;
    let nextLaunchFrame = 18;
    let width = 0;
    let height = 0;
    const rockets: FireworkRocket[] = [];
    const particles: FireworkParticle[] = [];
    const confetti: ConfettiPiece[] = [];

    const createConfettiPiece = (randomY = false): ConfettiPiece => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -14 - Math.random() * 60,
      vy: 0.7 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.45,
      width: 4 + Math.random() * 5,
      height: 7 + Math.random() * 6,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.08,
      swayPhase: Math.random() * Math.PI * 2,
      color:
        CONFETTI_PALETTE[
          Math.random() < 0.85
            ? Math.floor(Math.random() * 4)
            : 4
        ],
      alpha: 0.45 + Math.random() * 0.4,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 20 : 38;
      while (confetti.length < targetCount) {
        confetti.push(createConfettiPiece(true));
      }
      if (confetti.length > targetCount) {
        confetti.length = targetCount;
      }
    };

    const spawnBurst = (
      x: number,
      y: number,
      style: BurstStyle,
      scale: number
    ) => {
      const baseCount = width < 640 ? 32 : 52;
      const count = Math.round(baseCount * scale);

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
        const speed = (1.1 + Math.random() * 3.1) * scale;

        let color: string;
        if (style === "gold") {
          color = GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)];
        } else if (style === "blue-gold") {
          color =
            i % 2 === 0
              ? GOLD_PALETTE[Math.floor(Math.random() * 3)]
              : Math.random() > 0.35
                ? "#00A8FF"
                : "#3B82F6";
        } else {
          color =
            CHAMPAGNE_PALETTE[
              Math.floor(Math.random() * CHAMPAGNE_PALETTE.length)
            ];
        }

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.009 + Math.random() * 0.011,
          size: (1.5 + Math.random() * 1.9) * (0.85 + scale * 0.2),
          color,
          sparkle: Math.random() > 0.58,
        });
      }

      // Inner champagne shimmer core for gold and blue-gold bursts
      if (style !== "champagne") {
        const innerCount = Math.round(count * 0.32);
        for (let i = 0; i < innerCount; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const speed = (0.5 + Math.random() * 1.2) * scale;
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 0.95,
            decay: 0.014 + Math.random() * 0.01,
            size: 1.3 + Math.random() * 1.1,
            color: style === "gold" ? "#FFF8DC" : "#FFD700",
            sparkle: true,
          });
        }
      }
    };

    const launchRocket = (preferredX?: number, preferredStyle?: BurstStyle) => {
      const styles: BurstStyle[] = ["gold", "gold", "blue-gold", "champagne"];
      const style =
        preferredStyle ?? styles[Math.floor(Math.random() * styles.length)];
      const x = preferredX ?? width * (0.1 + Math.random() * 0.8);
      const targetY = height * (0.12 + Math.random() * 0.34);
      const scale = 0.78 + Math.random() * 0.42;

      rockets.push({
        x,
        y: height + 12,
        vy: -(5.6 + Math.random() * 2.4),
        targetY,
        style,
        scale,
      });
    };

    const tick = () => {
      frame += 1;
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
      ctx.fillRect(0, 0, width, height);

      // Gentle falling golden confetti behind fireworks glow
      ctx.globalCompositeOperation = "source-over";
      for (let i = 0; i < confetti.length; i += 1) {
        const c = confetti[i];
        c.swayPhase += 0.025;
        c.y += c.vy;
        c.x += c.vx + Math.sin(c.swayPhase) * 0.35;
        c.angle += c.spin;

        if (c.y > height + 18) {
          confetti[i] = createConfettiPiece(false);
          continue;
        }

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.angle);
        ctx.scale(1, 0.4 + Math.abs(Math.cos(c.swayPhase * 1.4)) * 0.6);
        ctx.globalAlpha = c.alpha;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
        ctx.restore();
      }

      ctx.globalCompositeOperation = "lighter";

      if (frame >= nextLaunchFrame && rockets.length < 3) {
        launchRocket();
        nextLaunchFrame = frame + (width < 640 ? 64 : 46) + Math.floor(Math.random() * 34);
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.y += r.vy;
        r.vy *= 0.992;

        ctx.globalAlpha = 0.95;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = r.style === "blue-gold" ? "#00A8FF" : "#FFE694";
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.9) {
          spawnBurst(r.x, r.y, r.style, r.scale);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.032;
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const twinkle = p.sparkle ? 0.65 + Math.random() * 0.35 : 1;
        ctx.globalAlpha = Math.max(0, p.alpha * twinkle);

        // Soft outer halo for luxury glow without expensive shadowBlur
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 1.9, 0, Math.PI * 2);
        ctx.globalAlpha = Math.max(0, p.alpha * 0.22 * twinkle);
        ctx.fillStyle = p.color;
        ctx.fill();

        ctx.globalAlpha = Math.max(0, p.alpha * twinkle);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animId = window.requestAnimationFrame(tick);
    };

    resize();
    // Staggered grand opening trio
    launchRocket(width * 0.22, "gold");
    const t1 = window.setTimeout(() => launchRocket(width * 0.78, "blue-gold"), 320);
    const t2 = window.setTimeout(() => launchRocket(width * 0.5, "champagne"), 680);

    animId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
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
          className="relative overflow-hidden border-b border-[#FFD04D]/45 bg-[#040e27] text-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_50%,rgba(255,208,77,0.28),transparent_38%),radial-gradient(circle_at_50%_50%,rgba(7,86,201,0.38),transparent_48%),radial-gradient(circle_at_88%_50%,rgba(255,215,0,0.22),transparent_38%)]"
          />
          <div
            aria-hidden="true"
            className="ny-gold-streak pointer-events-none absolute inset-y-0 left-0 w-1/3"
          />
          <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFD04D]/20 text-[#FFE28A] ring-1 ring-[#FFD04D]/40">
                <Sparkles className="h-3.5 w-3.5 ny-sparkle" aria-hidden="true" />
              </span>
              <p className="truncate text-xs font-medium text-white/95 sm:text-sm">
                <span className="ny-banner-gold font-extrabold tracking-wide">
                  HAPPY NEW YEAR 2027
                </span>
                <span className="mx-2 hidden text-[#FFD04D]/50 sm:inline">|</span>
                <span className="hidden text-[#FFF6DC]/85 sm:inline">
                  New Year. New Possibilities. Smarter Innovations.
                </span>
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={reopenOverlay}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#FFD04D]/55 bg-gradient-to-r from-[#D49A1A]/25 to-[#0756C9]/35 px-3.5 py-1 text-xs font-semibold text-[#FFF4CC] transition-all hover:border-[#FFE694] hover:from-[#D49A1A]/40 hover:to-[#00A8FF]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD04D]"
              >
                View Greeting
              </button>
              <button
                type="button"
                onClick={dismissBanner}
                aria-label="Dismiss New Year banner"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD04D]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {overlayOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center overflow-y-auto bg-[radial-gradient(ellipse_at_top,#0a2457_0%,#040e27_52%,#020714_100%)]/95 p-4 backdrop-blur-md sm:p-6"
          onClick={dismissOverlay}
        >
          <FireworksAndConfettiCanvas active={overlayOpen} />

          {/* Floating golden dust and champagne sparkles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {FLOATING_DUST.map((p, index) => (
              <span
                key={index}
                className={`ny-particle absolute rounded-full ${
                  p.tone === "gold"
                    ? "bg-[#FFD700] shadow-[0_0_14px_rgba(255,215,0,0.9)]"
                    : p.tone === "champagne"
                      ? "bg-[#FFF3C4] shadow-[0_0_12px_rgba(255,243,196,0.85)]"
                      : "bg-[#00A8FF] shadow-[0_0_12px_rgba(0,168,255,0.85)]"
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

            {GOLDEN_STARS.map((star, index) => (
              <GoldStar
                key={`star-${index}`}
                size={star.size}
                className="ny-star absolute drop-shadow-[0_0_10px_rgba(255,215,0,0.75)]"
                style={{
                  left: star.left,
                  top: star.top,
                  animationDelay: star.delay,
                }}
              />
            ))}
          </div>

          {/* Metallic gold-to-blue gradient frame */}
          <div
            className="ny-fade-up relative w-full max-w-2xl rounded-[1.85rem] bg-gradient-to-br from-[#FFD700]/75 via-[#0756C9]/55 to-[#FFE694]/70 p-[1.5px] shadow-[0_32px_95px_-18px_rgba(0,0,0,0.85),0_0_70px_-20px_rgba(255,208,77,0.38),0_0_90px_-25px_rgba(0,168,255,0.35)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="ny2027-heading"
              className="relative overflow-hidden rounded-[1.78rem] bg-[radial-gradient(ellipse_at_top,#0c2a63_0%,#061638_54%,#030b1e_100%)] px-6 py-10 text-center text-white sm:px-12 sm:py-12"
            >
              {/* Soft golden light rays behind the centerpiece */}
              <div
                aria-hidden="true"
                className="ny-rays pointer-events-none absolute -top-28 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full"
              />
              {/* Subtle animated digital circuit grid pattern */}
              <div
                aria-hidden="true"
                className="ny-circuit-pulse pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-30"
              />
              {/* Balanced gold and blue ambient glows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full bg-[#0756C9]/45 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-[#FFD04D]/22 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 left-1/2 h-60 w-[26rem] -translate-x-1/2 rounded-full bg-[#FFD700]/18 blur-3xl"
              />
              {/* Shimmering top gold hairline streak */}
              <div
                aria-hidden="true"
                className="ny-gold-streak pointer-events-none absolute left-0 right-0 top-0 h-[2px]"
              />

              {/* Subtle golden corner accents */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-5 top-5 h-5 w-5 border-l-2 border-t-2 border-[#FFD04D]/55 rounded-tl-md"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b-2 border-l-2 border-[#FFD04D]/55 rounded-bl-md"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b-2 border-r-2 border-[#FFD04D]/55 rounded-br-md"
              />

              <button
                ref={closeButtonRef}
                type="button"
                onClick={dismissOverlay}
                aria-label="Close New Year 2027 greeting"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FFD04D]/35 bg-white/5 text-[#FFF4CC] transition-colors hover:border-[#FFE694] hover:bg-[#FFD04D]/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD04D]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative flex flex-col items-center">
                <div className="inline-flex rounded-2xl bg-white px-4 py-2 ring-2 ring-[#FFD04D]/45 shadow-[0_10px_32px_-8px_rgba(255,208,77,0.45),0_8px_24px_-8px_rgba(0,168,255,0.35)]">
                  <Image
                    src={SITE.logo}
                    alt="SPD Technologies Logo"
                    width={1536}
                    height={1024}
                    priority
                    className="h-10 w-auto object-contain sm:h-12"
                  />
                </div>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#FFD04D]/55 bg-gradient-to-r from-[#D49A1A]/20 via-[#FFD700]/15 to-[#0756C9]/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFE89C] shadow-[0_0_24px_-8px_rgba(255,215,0,0.65)]">
                  <GoldStar size={11} className="ny-sparkle" />
                  <span>Official Season&apos;s Greeting</span>
                  <GoldStar size={11} className="ny-sparkle" />
                </div>

                <h2
                  id="ny2027-heading"
                  className="mt-5 text-sm font-bold uppercase tracking-[0.32em] text-[#E6F2FF] sm:text-base"
                >
                  Happy New Year
                </h2>

                <div className="relative mt-1 inline-flex items-center justify-center">
                  <GoldStar
                    size={16}
                    className="ny-star -left-6 top-3 hidden sm:block absolute drop-shadow-[0_0_12px_rgba(255,215,0,0.85)]"
                  />
                  <GoldStar
                    size={14}
                    className="ny-star -right-6 bottom-5 hidden sm:block absolute drop-shadow-[0_0_12px_rgba(255,215,0,0.85)]"
                    style={{ animationDelay: "1.1s" }}
                  />
                  <p
                    aria-label="2027"
                    className="ny-gold-2027 font-sans text-7xl font-extrabold leading-[0.95] tracking-[0.04em] sm:text-8xl md:text-[7.25rem]"
                  >
                    2027
                  </p>
                </div>

                <p className="mt-5 text-base font-semibold tracking-wide text-[#FFF4CC] sm:text-lg">
                  &ldquo;New Year. New Possibilities. Smarter Innovations.&rdquo;
                </p>

                <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-white/82 sm:text-[15px]">
                  As we welcome 2027, SPD Technologies wishes you a year filled
                  with innovation, success, new opportunities, and remarkable
                  achievements.
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#FFD04D]/80" />
                  <GoldStar size={10} />
                  <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#00A8FF]/80" />
                </div>

                <p className="mt-3.5 text-xs font-medium tracking-[0.14em] text-[#FFE89C]/85 uppercase">
                  Team {SITE.name} &middot; {SITE.country}
                </p>

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={dismissOverlay}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#FFE694]/65 bg-gradient-to-r from-[#0756C9] via-[#0b68e0] to-[#D49A1A] px-8 py-3.5 text-sm font-bold text-white shadow-[0_14px_34px_-10px_rgba(255,208,77,0.5),0_8px_24px_-10px_rgba(0,168,255,0.55)] transition-all hover:brightness-110 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD04D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061638] sm:w-auto"
                  >
                    Explore Website
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
