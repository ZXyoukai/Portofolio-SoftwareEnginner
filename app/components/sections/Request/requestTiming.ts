/**
 * Real timings of one request, from the browser's own clocks. The first sample is
 * the page load; the next ones are new requests to the same address.
 */
export const PHASE_KEYS = ["dns", "connection", "server", "download", "page"] as const;
export type PhaseKey = (typeof PHASE_KEYS)[number];

export interface RequestPhase {
  key: PhaseKey;
  /** Both in ms since the request left. */
  start: number;
  end: number;
}

export interface RequestSample {
  phases: readonly RequestPhase[];
  total: number;
  path: string;
  /** Null when the browser does not expose it. */
  status: number | null;
  protocol: string | null;
  bytes: number | null;
  /** The browser already had a connection open, so there was nothing to set up. */
  reused: boolean;
}

function readSample(
  entry: PerformanceResourceTiming,
  pageReady: number,
  path: string,
): RequestSample | null {
  if (entry.responseStart <= 0 || entry.responseEnd <= 0) return null;
  const from = entry.startTime;
  const clocks: readonly [PhaseKey, number, number][] = [
    ["dns", entry.domainLookupStart, entry.domainLookupEnd],
    ["connection", entry.connectStart, entry.connectEnd],
    ["server", entry.requestStart, entry.responseStart],
    ["download", entry.responseStart, entry.responseEnd],
    ["page", entry.responseEnd, pageReady],
  ];
  let previous = 0;
  const phases = clocks.map(([key, start, end]) => {
    const phaseStart = Math.max(previous, start - from);
    const phaseEnd = Math.max(phaseStart, end - from);
    previous = phaseEnd;
    return { key, start: phaseStart, end: phaseEnd };
  });
  const status: unknown = Reflect.get(entry, "responseStatus");
  return {
    phases,
    total: previous,
    path,
    status: typeof status === "number" && status > 0 ? status : null,
    protocol: entry.nextHopProtocol || null,
    bytes: entry.transferSize > 0 ? entry.transferSize : null,
    reused: entry.connectEnd === entry.connectStart,
  };
}

/** Null while the page is still arriving, or when there is nothing to read. */
export function readPageLoad(): RequestSample | null {
  const entry = performance.getEntriesByType("navigation")[0];
  if (
    typeof PerformanceNavigationTiming === "undefined" ||
    !(entry instanceof PerformanceNavigationTiming) ||
    entry.domInteractive <= 0
  ) return null;
  const path = new URL(entry.name).pathname;
  if (path !== window.location.pathname) return null;
  return readSample(entry, entry.domInteractive, path);
}

const ENTRY_TRIES = 20;
const ENTRY_WAIT_MS = 50;

async function entryFor(
  url: string,
  since: number,
  signal: AbortSignal,
): Promise<PerformanceResourceTiming | null> {
  if (typeof PerformanceResourceTiming === "undefined") return null;
  for (let attempt = 0; attempt < ENTRY_TRIES; attempt += 1) {
    signal.throwIfAborted();
    const entry = performance.getEntriesByName(url, "resource").at(-1);
    if (entry instanceof PerformanceResourceTiming && entry.startTime >= since) return entry;
    await new Promise((resolve) => setTimeout(resolve, ENTRY_WAIT_MS));
  }
  return null;
}

/** Asks for this page again, past the cache. Throws when the request fails. */
export async function measureNewRequest(signal: AbortSignal): Promise<RequestSample | null> {
  const { origin, pathname, search } = window.location;
  const url = `${origin}${pathname}${search}`;
  const since = performance.now();
  const response = await fetch(url, { cache: "no-store", signal });
  if (!response.ok) throw new Error(String(response.status));
  const html = await response.text();
  const parseStart = performance.now();
  new DOMParser().parseFromString(html, "text/html");
  const parseMs = performance.now() - parseStart;
  const entry = await entryFor(url, since, signal);
  if (!entry) return null;
  const sample = readSample(entry, entry.responseEnd + parseMs, pathname);
  return sample && { ...sample, status: response.status };
}

export function formatSize(bytes: number, locale: string): string {
  if (bytes < 1000) return `${bytes} B`;
  return `${(bytes / 1000).toLocaleString(locale, { maximumFractionDigits: 1 })} kB`;
}

/** Whole milliseconds. Real but shorter than one reads as "<1 ms", never as zero. */
export function formatMs(ms: number): string {
  if (ms > 0 && ms < 1) return "<1 ms";
  return `${Math.round(ms)} ms`;
}
