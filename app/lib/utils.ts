import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** Our own sizes, or `text-telemetry` would be read as a colour and dropped. */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display", "title", "project", "heading", "kicker", "telemetry"] },
      ],
    },
  },
});

/** Merge Tailwind classes without conflicts. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export const FINE_POINTER_QUERY = "(pointer: fine)";
