// Expiration is January 4, 2027 at 00:00:00 Asia/Colombo (UTC+05:30)
// Eligible through January 3, 2027 at 23:59:59.999 Asia/Colombo
export const NEW_YEAR_2027_EXPIRES_AT_ISO = "2027-01-04T00:00:00+05:30";
export const NEW_YEAR_2027_EXPIRES_AT_MS = Date.parse(NEW_YEAR_2027_EXPIRES_AT_ISO);

// Safe upper bound for setTimeout in browsers (32-bit signed int max)
const MAX_TIMEOUT_MS = 2_147_483_647;

export function getSafeCurrentTimeMs(nowMs?: number): number | null {
  try {
    const value = nowMs === undefined ? Date.now() : nowMs;
    if (typeof value !== "number" || !Number.isFinite(value)) {
      return null;
    }
    return value;
  } catch {
    return null;
  }
}

// Fail safe: return false if cutoff or current time cannot be reliably determined
export function isNewYear2027Active(nowMs?: number): boolean {
  if (!Number.isFinite(NEW_YEAR_2027_EXPIRES_AT_MS)) {
    return false;
  }
  const current = getSafeCurrentTimeMs(nowMs);
  if (current === null) {
    return false;
  }
  return current < NEW_YEAR_2027_EXPIRES_AT_MS;
}

export function getMsUntilNewYear2027Expiry(nowMs?: number): number {
  if (!Number.isFinite(NEW_YEAR_2027_EXPIRES_AT_MS)) {
    return 0;
  }
  const current = getSafeCurrentTimeMs(nowMs);
  if (current === null) {
    return 0;
  }
  const remaining = NEW_YEAR_2027_EXPIRES_AT_MS - current;
  return remaining > 0 ? Math.min(remaining, MAX_TIMEOUT_MS) : 0;
}

export function formatSriLankaTime(ms: number): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Colombo",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(new Date(ms));
}
