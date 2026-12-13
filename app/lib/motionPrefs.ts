/** Single media query for "motion is allowed". */
export const MOTION_OK_QUERY =
  "(scripting: enabled) and (prefers-reduced-motion: no-preference)";

/** Read at click time. False when matchMedia is unavailable. */
export function motionOkNow(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(MOTION_OK_QUERY).matches;
}

/** True only when the Network Information API reports save-data. */
export function saveDataNow(): boolean {
  if (typeof navigator === "undefined") return false;
  const connection: unknown = Reflect.get(navigator, "connection");
  if (typeof connection !== "object" || connection === null) return false;
  return Reflect.get(connection, "saveData") === true;
}
