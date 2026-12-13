import { useEffect, useRef, useState } from "react";
import {
  measureNewRequest,
  readPageLoad,
  type RequestSample,
} from "@/app/components/sections/Request/requestTiming";

type RequestState = "waiting" | "ready" | "sending" | "failed" | "unavailable" | "unmeasured";
const REQUEST_TIMEOUT_MS = 8000;

interface RequestSampleResult {
  state: RequestState;
  sample: RequestSample | null;
  /** Sends a new, real request to this page. */
  askAgain: () => void;
}

export function useRequestSample(): RequestSampleResult {
  const [state, setState] = useState<RequestState>("waiting");
  const [sample, setSample] = useState<RequestSample | null>(null);
  const active = useRef<AbortController | null>(null);
  const requested = useRef(false);

  useEffect(() => {
    const read = () => {
      if (requested.current) return;
      const pageLoad = readPageLoad();
      if (pageLoad) {
        setSample(pageLoad);
        setState("ready");
      } else if (document.readyState === "complete") {
        setState("unavailable");
      }
    };
    if (document.readyState === "complete") {
      const frame = requestAnimationFrame(read);
      return () => cancelAnimationFrame(frame);
    }
    window.addEventListener("load", read);
    return () => window.removeEventListener("load", read);
  }, []);

  useEffect(() => () => {
    const request = active.current;
    active.current = null;
    request?.abort();
  }, []);

  const askAgain = () => {
    if (active.current) return;
    requested.current = true;
    const request = new AbortController();
    active.current = request;
    setSample(null);
    setState("sending");
    const timeout = window.setTimeout(() => request.abort(), REQUEST_TIMEOUT_MS);
    void measureNewRequest(request.signal).then(
      (next) => {
        if (active.current !== request) return;
        setSample(next);
        setState(next ? "ready" : "unmeasured");
      },
      () => {
        if (active.current === request) setState("failed");
      },
    ).finally(() => {
      window.clearTimeout(timeout);
      if (active.current === request) active.current = null;
    });
  };

  return { state, sample, askAgain };
}
