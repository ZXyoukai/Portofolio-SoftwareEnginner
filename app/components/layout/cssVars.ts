/** Read a custom property from the root. Call only in the browser, on a gesture or effect. */
export function cssVar(name: string, fallback: string): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value.length > 0 ? value : fallback;
}

/** Parse `--duration-*` (`480ms`, `0.48s`) into milliseconds. */
export function cssDuration(name: string, fallbackMs: number): number {
  const match = /^([\d.]+)(ms|s)$/.exec(cssVar(name, `${fallbackMs}ms`));
  if (!match) return fallbackMs;
  const amount = Number(match[1]);
  const unit = match[2];
  if (!Number.isFinite(amount) || unit === undefined) return fallbackMs;
  return unit === "s" ? amount * 1000 : amount;
}
