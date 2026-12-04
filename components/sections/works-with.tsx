"use client";

import { IconBrandInstagram } from "@tabler/icons-react";
import { MessageSquareText, Phone } from "lucide-react";
import { createRef, forwardRef, useMemo, useRef, type ComponentType } from "react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo-mark";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { home } from "@/content/home";
import type { ChannelIcon } from "@/content/types";
import type { IconKey } from "@/lib/icons";
import { cn } from "@/lib/utils";

const w = home.worksWith;

/** Channel glyphs. WhatsApp and Instagram are the real marks (monochrome); tools stay as text names. */
const channelIcons: Record<ChannelIcon, ComponentType<{ className?: string }>> = {
  phone: (p) => <Phone strokeWidth={1.75} {...p} />,
  whatsapp: WhatsAppIcon,
  chat: (p) => <MessageSquareText strokeWidth={1.75} {...p} />,
  instagram: (p) => <IconBrandInstagram stroke={1.75} {...p} />,
};

/** Channels → LeapsDev agent → tools, with Magic UI animated beams flowing between them. */
export function WorksWith() {
  const titleId = `${w.id}-title`;
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const channelRefs = useMemo(() => w.channels.map(() => createRef<HTMLSpanElement>()), []);
  const toolRefs = useMemo(() => w.tools.map(() => createRef<HTMLSpanElement>()), []);

  return (
    <section id={w.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:50%_100%]" />
      <Container className="pb-section">
        <SectionHeading id={titleId} eyebrow={w.eyebrow} title={w.title} lede={w.lede} align="center" />

        <MagicCard className="mx-auto mt-12 max-w-5xl rounded-frame sm:mt-16" gradientSize={360}>
          <div
            ref={containerRef}
            className="relative grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 px-3 py-8 sm:gap-16 sm:px-10 sm:py-14 lg:gap-28 lg:px-16"
          >
            <Column label={w.channelsLabel} side="left">
              {w.channels.map((c, i) => (
                <Node key={c.name} ref={channelRefs[i]} side="left" name={c.name} glyph={channelIcons[c.icon]} />
              ))}
            </Column>

            <div className="relative z-10 flex flex-col items-center gap-3 px-1">
              <div
                ref={centerRef}
                className="relative grid size-20 place-items-center rounded-full border border-brand-600/60 bg-ink-800 text-brand-300 shadow-[0_0_70px_-8px_color-mix(in_oklab,var(--color-brand-600)_75%,transparent)] sm:size-28"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full border border-brand-300/40 motion-safe:animate-ping motion-safe:[animation-duration:2.8s]"
                />
                <LogoMark className="size-9 sm:size-12" />
              </div>
              <p className="rounded-full bg-background px-2.5 py-0.5 text-mock font-semibold text-foreground sm:text-small">{w.center}</p>
            </div>

            <Column label={w.toolsLabel} side="right">
              {w.tools.map((t, i) => (
                <Node key={t.name} ref={toolRefs[i]} side="right" name={t.name} kind={t.kind} icon={t.icon} />
              ))}
            </Column>

            {channelRefs.map((ref, i) => (
              <AnimatedBeam
                key={`in-${i}`}
                containerRef={containerRef}
                fromRef={ref}
                toRef={centerRef}
                pathOpacity={0.12}
                duration={3.6}
                delay={i * 0.45}
              />
            ))}
            {toolRefs.map((ref, i) => (
              <AnimatedBeam
                key={`out-${i}`}
                containerRef={containerRef}
                fromRef={centerRef}
                toRef={ref}
                pathOpacity={0.12}
                duration={3.6}
                delay={1.6 + i * 0.45}
              />
            ))}
          </div>
        </MagicCard>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------------- */

function Column({ label, side, children }: { label: string; side: "left" | "right"; children: React.ReactNode }) {
  return (
    <div className={cn("relative z-10 flex flex-col gap-4", side === "left" ? "sm:items-end" : "sm:items-start")}>
      <p className="hidden font-mono text-[11px] font-medium tracking-wide text-muted-foreground uppercase sm:block">
        {label}
      </p>
      <ul aria-label={label} className="flex flex-col gap-5 sm:gap-6">
        {children}
      </ul>
    </div>
  );
}

type NodeProps = {
  side: "left" | "right";
  name: string;
  kind?: string;
  glyph?: ComponentType<{ className?: string }>;
  icon?: IconKey;
};

const Node = forwardRef<HTMLSpanElement, NodeProps>(function Node({ side, name, kind, glyph: Glyph, icon }, ref) {
  return (
    <li
      className={cn(
        "flex flex-col items-center gap-2 text-center sm:gap-3.5",
        side === "left" ? "sm:flex-row-reverse sm:text-right" : "sm:flex-row sm:text-left",
      )}
    >
      <span
        ref={ref}
        className="grid size-11 shrink-0 place-items-center rounded-full border border-white/12 bg-ink-800 text-foreground shadow-[inset_0_1px_0_color-mix(in_oklab,var(--color-white)_8%,transparent)] sm:size-12"
      >
        {Glyph ? <Glyph className="size-5" /> : icon ? <Icon name={icon} className="size-5 text-brand-300" /> : null}
      </span>
      <span className="flex flex-col">
        <span className="text-[11px] leading-tight font-medium text-foreground sm:text-small">{name}</span>
        {kind ? (
          <span className="hidden font-mono text-[11px] tracking-wide text-muted-foreground uppercase sm:block">{kind}</span>
        ) : null}
      </span>
    </li>
  );
});
