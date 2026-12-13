"use client";

import RequestPhases from "@/app/components/sections/Request/RequestPhases";
import RequestStage from "@/app/components/sections/Request/RequestStage";
import { PHASE_KEYS, formatMs, formatSize } from "@/app/components/sections/Request/requestTiming";
import { useRequestPlayback } from "@/app/components/sections/Request/useRequestPlayback";
import { useRequestSample } from "@/app/components/sections/Request/useRequestSample";
import Button from "@/app/components/ui/Button";
import { useLanguage } from "@/app/lib/i18n/LanguageProvider";
import type { RequestProps } from "@/app/types/sections";

interface RequestPanelProps extends RequestProps {
  titleId: string;
}

export default function RequestPanel({ request, titleId }: Readonly<RequestPanelProps>) {
  const { lang } = useLanguage();
  const { state, sample, askAgain } = useRequestSample();
  const { phase, stageRef, trailRef, headRef, clockRef, barsRef } = useRequestPlayback(sample);
  const answered = phase > PHASE_KEYS.indexOf("server");
  const finished = sample !== null && phase === PHASE_KEYS.length;
  const facts = sample
    ? [
        `GET ${sample.path}`,
        answered && sample.status,
        answered && sample.protocol,
        answered && sample.bytes !== null && formatSize(sample.bytes, lang),
      ].filter(Boolean)
    : [];
  const sending = state === "sending";
  const note =
    state === "failed" || state === "unavailable" || state === "unmeasured"
      ? request[state]
      : sending ? request.sending : request.measured;

  return (
    <>
      <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between md:gap-12">
        <header>
          <h2 id={titleId} className="font-display text-title text-balance">
            {request.title}
          </h2>
          <p className="mt-3 max-w-[34em] text-lg text-pretty text-fg-muted">{request.caption}</p>
          <Button
            variant="secondary"
            onClick={askAgain}
            aria-disabled={sending || undefined}
            className="mt-5 aria-disabled:cursor-wait [@media(scripting:none)]:hidden"
          >
            {request.again}
          </Button>
        </header>
        <div aria-hidden="true" className="shrink-0 border-l border-border pl-4 md:min-w-52">
          <p className="text-sm text-fg-muted">{request.total}</p>
          <p className="mt-1 font-mono text-3xl tabular-nums">
            <span ref={clockRef}>–</span>
          </p>
          <p className="mt-1 min-h-5 font-mono text-xs tabular-nums text-fg-muted">{facts.join(" · ")}</p>
        </div>
      </div>
      <noscript>
        <p className="mt-6 text-lg">{request.noScript}</p>
      </noscript>
      <div className="mx-auto mt-8 max-w-3xl md:mt-10">
        <RequestStage
          stations={request.stations}
          stageRef={stageRef}
          trailRef={trailRef}
          headRef={headRef}
          phase={phase}
        />
      </div>
      <p role="status" className="mt-6 min-h-6 text-sm text-pretty text-fg-muted [@media(scripting:none)]:hidden">
        {note}
        {state === "ready" && finished ? (
          <>
            {sample.reused ? ` ${request.reused}` : ""}
            <span className="sr-only">{` ${request.total}: ${formatMs(sample.total)}. ${facts.join(" · ")}`}</span>
          </>
        ) : null}
      </p>
      <div className="mt-5">
        <RequestPhases
          phases={request.phases}
          sample={sample}
          current={phase}
          barsRef={barsRef}
        />
      </div>
    </>
  );
}
