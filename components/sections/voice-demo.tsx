"use client";

import { RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { CallMockupView } from "@/components/mockups/call-mockup";
import { Caption, Orb } from "@/components/mockups/voice-orb";
import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import { useScriptPlayer } from "@/hooks/use-script-player";
import { cn } from "@/lib/utils";

const demo = home.voiceDemo;

/** Pick a call: one scripted player drives both the voice orb and the live call card. */
export function VoiceDemo() {
  const [active, setActive] = useState(0);
  const scenario = demo.scenarios[active];
  const { ref, state, restart, reduced } = useScriptPlayer<HTMLDivElement>(scenario?.script ?? demo.scenarios[0]!.script, {
    loop: false,
  });
  if (!scenario) return null;

  const titleId = `${demo.id}-title`;
  const speaking = state.phase === "live" ? state.speaking : null;

  return (
    <section id={demo.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-hidden bg-surface-band">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:30%_55%]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={demo.eyebrow} title={demo.title} lede={demo.lede} align="center" />

        <ScenarioChips active={active} onChange={setActive} />

        <div
          ref={ref}
          className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.3fr)] lg:items-stretch lg:gap-6"
        >
          <MagicCard className="glass-surface rounded-frame" gradientSize={300}>
            <div className="flex h-full flex-col items-center px-5 pt-6 pb-5 text-center sm:px-8">
              <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{scenario.script.contact.context}</p>
              <div
                aria-hidden
                className="grid min-h-[11rem] w-full flex-1 place-items-center [--orb:5.5rem] sm:min-h-[16rem] sm:[--orb:8.5rem]"
              >
                <Orb speaking={speaking} />
              </div>
              <div aria-hidden className="w-full">
                <Caption script={scenario.script} state={state} />
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => (reduced ? undefined : restart())}
                className="mt-2 rounded-full border-white/15 bg-white/5"
              >
                <RotateCcw className="size-3.5" />
                {demo.replayLabel}
              </Button>
            </div>
          </MagicCard>

          <div className="relative mb-8 rounded-frame lg:mb-0">
            <CallMockupView script={scenario.script} caption={scenario.caption} state={state} className="h-full" />
            <BorderBeam size={180} duration={10} borderWidth={1.5} />
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Radio group of scenario chips: arrow keys move and select, one tab stop. */
function ScenarioChips({ active, onChange }: { active: number; onChange: (i: number) => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = demo.scenarios.length;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let next: number | undefined;
    if (step) next = (active + step + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    if (next === undefined) return;
    e.preventDefault();
    onChange(next);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={demo.scenariosLabel}
      onKeyDown={onKeyDown}
      className="-mx-5 mt-10 flex snap-x gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-auto sm:mt-12 sm:max-w-3xl sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
    >
      {demo.scenarios.map((s, i) => {
        const on = i === active;
        return (
          <button
            key={s.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(i)}
            className={cn(
              "shrink-0 snap-start rounded-full border px-4 py-2 text-small font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow] duration-200",
              on
                ? "border-brand-300/60 bg-brand-600/20 text-foreground shadow-[0_0_28px_-8px_var(--color-brand-600)]"
                : "border-white/12 bg-white/5 text-muted-foreground hover:border-white/20 hover:text-foreground",
            )}
          >
            {s.label}
          </button>
        );
      })}
    </div>
  );
}
