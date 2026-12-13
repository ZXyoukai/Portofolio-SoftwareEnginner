"use client";

import { useEffect, useState } from "react";
import { buttonClasses } from "@/app/components/ui/Button";
import { EMAIL } from "@/app/lib/constants";

interface CopyEmailProps {
  label: string;
  copiedLabel: string;
}

const STATUS_ID = "contact-copy-status";
const COPIED_MS = 4000;

export default function CopyEmail({ label, copiedLabel }: Readonly<CopyEmailProps>) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), COPIED_MS);
    return () => window.clearTimeout(id);
  }, [copied]);

  function onCopy() {
    if (!navigator.clipboard) {
      setCopied(false);
      return;
    }
    void navigator.clipboard.writeText(EMAIL).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={onCopy}
        aria-describedby={STATUS_ID}
        className={buttonClasses("secondary", "lg", "w-full sm:w-fit")}
      >
        {label}
      </button>
      <p
        id={STATUS_ID}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={copied ? "text-sm text-signal" : "sr-only"}
      >
        {copied ? copiedLabel : ""}
      </p>
    </div>
  );
}
