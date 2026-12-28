import { Chip } from "@/components/ui/chip";
import { Icon } from "@/components/ui/icon";
import type { OnPremisesPage } from "@/content/service-pages/on-premises";

/**
 * The hero drawing: the client's network as one thick, closed line with the five layers racked inside it, in
 * call order. A signal runs down the call's path and stops at storage; what is outside the line gets nothing.
 */
export function NetworkBoundary({ n }: { n: OnPremisesPage["network"] }) {
  return (
    <figure aria-label={n.label} data-tone="dark" className="bg-transparent">
      <div className="rounded-panel border-[3px] border-linen bg-ink p-4 shadow-shot sm:p-6">
        <figcaption className="flex flex-wrap items-center justify-between gap-3 px-1 pb-4 sm:pb-5">
          <span className="font-display text-h3 text-foreground">{n.name}</span>
          <Chip variant="solid">{n.badge}</Chip>
        </figcaption>
        <div className="relative">
          {/* The call's path, behind the icon tiles */}
          <span aria-hidden className="absolute top-8 bottom-8 left-[2.1875rem] w-[3px] overflow-hidden sm:left-[2.3125rem]">
            <span className="absolute inset-y-0 left-px w-px bg-linen/30" />
            <span className="absolute left-0 h-12 w-[3px] rounded-full bg-signal motion-safe:animate-svc-run-y motion-reduce:hidden" />
          </span>
          <ol className="flex flex-col gap-2">
            {n.layers.map((l) => (
              <li key={l.name} className="flex items-center gap-4 rounded-control bg-carbon p-3.5 sm:px-4 sm:py-3.5">
                <span className="relative grid size-11 shrink-0 place-items-center rounded-control bg-graphite text-foreground">
                  <Icon name={l.icon} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="font-medium text-foreground">{l.name}</span>
                  <span className="text-small text-muted-foreground">{l.detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="mt-3 flex items-center justify-between gap-4 rounded-card bg-ink/80 px-5 py-3.5 text-small text-foreground sm:px-7">
        <span>{n.outside.name}</span>
        <span className="font-medium">{n.outside.detail}</span>
      </p>
    </figure>
  );
}
