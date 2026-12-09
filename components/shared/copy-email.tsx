"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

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
    <div className="inline-flex items-center gap-3">
      <Button variant="outline" onClick={copy}>
        {state === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        Copy email
      </Button>
      <span aria-live="polite" role="status" className="text-meta text-muted">
        {state === "copied" && "Email address copied."}
        {state === "failed" && "Couldn't copy. Select the address instead."}
      </span>
    </div>
  );
}
