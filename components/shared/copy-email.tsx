"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

type State = "idle" | "copied" | "failed";

/** Copies the address and announces the result through an aria-live region. */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(t);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-1.5 py-1 text-[0.9375rem] text-muted transition-colors duration-150 hover:text-accent"
      >
        {state === "copied" ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Copy className="size-4" strokeWidth={1.75} aria-hidden="true" />
        )}
        Copy email
      </button>
      <span aria-live="polite" role="status" className="text-meta text-muted">
        {state === "copied" && "Email address copied."}
        {state === "failed" && "Couldn't copy. Select the address instead."}
      </span>
    </div>
  );
}
