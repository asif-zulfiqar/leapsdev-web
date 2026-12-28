"use client";

import { Check, FlaskConical } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** The "Save as regression test" chip under the failed call: a working toggle, so the next step is visible. */
export function SaveTest({ idle, done }: { idle: string; done: string }) {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setSaved((s) => !s)}
      aria-pressed={saved}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-small font-semibold transition-colors",
        saved ? "border-brand-600 bg-brand-600 text-on-signal" : "border-ink-950/20 bg-white text-foreground hover:border-brand-600",
      )}
    >
      {saved ? <Check aria-hidden className="size-4" /> : <FlaskConical aria-hidden className="size-4 text-brand-700" />}
      <span aria-live="polite">{saved ? done : idle}</span>
    </button>
  );
}
