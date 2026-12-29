import { CloudOff, MapPin, UserRound } from "lucide-react";
import type { CSSProperties } from "react";
import type { OnPremPage } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

type Chapter = OnPremPage["chapters"][number];

/* Technical drawings for the numbered chapters: thin orange lines on paper, one per chapter, each a
   different kind (a path that stops, a rack, a line diagram, three sketches, a table). Labels come
   from content in order (see content/product-pages/on-prem.ts). */

const box = "fill-white stroke-brand-600";

/** 01: the call path stays inside; the way out stops at the line. */
function Perimeter({ l }: { l: string[] }) {
  return (
    <svg viewBox="0 0 480 420" aria-hidden className="h-auto w-full">
      <rect x={14} y={70} width={452} height={336} rx={18} fill="none" className="stroke-brand-600" strokeWidth={1.5} strokeDasharray="8 7" />
      <rect x={40} y={100} width={160} height={50} rx={10} className={box} strokeWidth={1.25} />
      <text x={120} y={131} textAnchor="middle" className="fill-ink-950 font-sans text-[17px] font-semibold">{l[0]}</text>
      <path d="M120 150 V190 M120 290 V330" className="stroke-brand-600" strokeWidth={1.5} />
      <rect x={40} y={190} width={260} height={100} rx={12} className={box} strokeWidth={1.25} />
      {[214, 232, 250].map((y) => (
        <g key={y}>
          <path d={`M62 ${y} H200`} className="stroke-brand-600/40" strokeWidth={6} strokeLinecap="round" />
          <circle cx={216} cy={y} r={3} className="fill-brand-600 motion-safe:animate-op-blink" style={{ animationDelay: `${y * 7}ms` }} />
        </g>
      ))}
      <text x={62} y={278} className="fill-ink-950 font-sans text-[17px] font-semibold">{l[1]}</text>
      <path d="M40 342 a80 12 0 0 0 160 0 v38 a80 12 0 0 1 -160 0 z" className={box} strokeWidth={1.25} />
      <ellipse cx={120} cy={342} rx={80} ry={12} className={box} strokeWidth={1.25} />
      <text x={120} y={374} textAnchor="middle" className="fill-ink-950 font-sans text-[16px] font-semibold">{l[2]}</text>
      <circle cx={120} cy={152} r={5} style={{ "--dy": "176px" } as CSSProperties} className="fill-brand-600 motion-safe:animate-op-packet" />
      {/* out of the building: stops at the line */}
      <rect x={270} y={6} width={196} height={46} rx={10} fill="none" className="stroke-ink-500/60" strokeWidth={1.25} strokeDasharray="4 4" />
      <text x={368} y={35} textAnchor="middle" className="fill-ink-500 font-sans text-[16px]">{l[3]}</text>
      <path d="M300 240 H372 V82" fill="none" className="stroke-brand-600" strokeWidth={1.5} strokeDasharray="3 5" />
      <path d="M362 60 l20 20 m0 -20 l-20 20" className="stroke-danger" strokeWidth={2.5} strokeLinecap="round" />
      <text x={392} y={104} className="fill-danger font-mono text-[14px] uppercase">{l[4]}</text>
    </svg>
  );
}

/** 02: a rack of GPU servers, one unit per model. */
function Rack({ l }: { l: string[] }) {
  const units = l.slice(0, 6);
  return (
    <div className="flex flex-col items-center gap-5">
      <svg viewBox="0 0 400 440" aria-hidden className="h-auto w-full max-w-[26rem]">
        <rect x={20} y={8} width={360} height={424} rx={14} className="fill-white stroke-brand-600" strokeWidth={1.5} />
        <path d="M44 8 V432 M356 8 V432" className="stroke-brand-600/30" strokeWidth={1} />
        {units.map((name, i) => {
          const y = 28 + i * 66;
          const gpu = i < 4;
          return (
            <g key={`${name}-${i}`}>
              <rect x={56} y={y} width={288} height={56} rx={8} className={cn("stroke-brand-600", gpu ? "fill-brand-50" : "fill-paper")} strokeWidth={1.25} />
              <circle cx={74} cy={y + 28} r={4} style={{ animationDelay: `${i * 260}ms` }} className="fill-brand-600 motion-safe:animate-op-blink" />
              <text x={90} y={y + 34} className="fill-ink-950 font-sans text-[16px] font-semibold">{name}</text>
              {gpu ? (
                <g>
                  <rect x={262} y={y + 12} width={70} height={32} rx={4} className="fill-white stroke-brand-600" strokeWidth={1} />
                  {[0, 1, 2, 3, 4, 5, 6].map((k) => (
                    <path key={k} d={`M${270 + k * 8} ${y + 18} V${y + 38}`} className="stroke-brand-600/60" strokeWidth={1.5} />
                  ))}
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
      <p className="inline-flex items-center gap-2 rounded-full border border-brand-600/40 bg-brand-50 px-3.5 py-1.5 text-[13px] font-semibold text-brand-700">
        <CloudOff aria-hidden className="size-4" />
        {l[6]}
      </p>
    </div>
  );
}

/** 03: PBX → dialer → agent → CRM on one line, with what passes between them. Vertical on phones. */
function ContactCenter({ l }: { l: string[] }) {
  const nodes = l.slice(0, 4);
  const notes = l.slice(4, 8);
  return (
    <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-4 sm:gap-3">
      <span aria-hidden className="absolute top-0 bottom-0 left-[1.4rem] w-px bg-brand-600/50 sm:top-[1.4rem] sm:right-[12%] sm:bottom-auto sm:left-[12%] sm:h-px sm:w-auto">
        <span className="absolute size-2.5 -translate-1/2 rounded-full bg-brand-600 motion-safe:animate-svc-run-y sm:top-1/2 sm:motion-safe:animate-svc-run-x" />
      </span>
      {nodes.map((n, i) => (
        <li key={n} className="relative flex items-center gap-4 sm:flex-col sm:text-center">
          <span
            className={cn(
              "relative grid size-11 shrink-0 place-items-center rounded-full border font-mono text-[12px]",
              i === 2 ? "border-brand-600 bg-brand-600 text-on-signal" : "border-brand-600 bg-paper text-brand-700",
            )}
          >
            {i + 1}
          </span>
          <span>
            <span className="block font-display text-[1.125rem] font-bold text-foreground">{n}</span>
            <span className="mt-0.5 block font-mono text-[12px] text-muted-foreground">{notes[i]}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** A tiny stack of three plates, for the topology sketches. */
function MiniPlates({ x, y }: { x: number; y: number }) {
  return (
    <>
      {[2, 1, 0].map((k) => {
        const cy = y + k * 14;
        return <path key={k} d={`M${x} ${cy - 14} L${x + 28} ${cy} L${x} ${cy + 14} L${x - 28} ${cy} Z`} className="fill-white stroke-brand-600" strokeWidth={1.25} />;
      })}
    </>
  );
}

/** 04: three small topology sketches, where it runs and who operates it. */
function Topologies({ l }: { l: string[] }) {
  const sketches = [
    <svg key="a" viewBox="0 0 200 120" aria-hidden className="h-24 w-auto">
      <path d="M40 110 V40 L100 14 L160 40 V110 Z" fill="none" className="stroke-brand-600" strokeWidth={1.5} strokeDasharray="5 4" />
      <MiniPlates x={100} y={62} />
    </svg>,
    <svg key="b" viewBox="0 0 200 120" aria-hidden className="h-24 w-auto">
      <path d="M52 100 a26 26 0 0 1 4 -51 a36 36 0 0 1 68 -10 a30 30 0 0 1 24 61 Z" fill="none" className="stroke-brand-600" strokeWidth={1.5} strokeDasharray="5 4" />
      <MiniPlates x={100} y={62} />
    </svg>,
    <svg key="c" viewBox="0 0 200 120" aria-hidden className="h-24 w-auto">
      <MiniPlates x={84} y={62} />
      <circle cx={150} cy={50} r={13} className="fill-brand-600" />
      <path d="M128 98 a22 22 0 0 1 44 0" className="fill-brand-600" />
      <path d="M118 66 L132 58" className="stroke-brand-600" strokeWidth={1.5} strokeDasharray="3 3" />
    </svg>,
  ];
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <li key={l[i * 3]} className="flex flex-col rounded-2xl border border-border bg-white p-5">
          <div className="grid h-28 place-items-center rounded-xl bg-paper">{sketches[i]}</div>
          <p className="mt-4 font-display text-[1.25rem] font-bold text-foreground">{l[i * 3]}</p>
          <dl className="mt-3 flex flex-col gap-2 text-[14px]">
            <div className="flex items-start gap-2">
              <dt className="mt-0.5 text-brand-700">
                <MapPin aria-hidden className="size-4" />
                <span className="sr-only">{l[9]}</span>
              </dt>
              <dd className="text-foreground">{l[i * 3 + 1]}</dd>
            </div>
            <div className="flex items-start gap-2">
              <dt className="mt-0.5 text-brand-700">
                <UserRound aria-hidden className="size-4" />
                <span className="sr-only">{l[10]}</span>
              </dt>
              <dd className="text-muted-foreground">{l[i * 3 + 2]}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}

/** 05: what stays inside, per team. */
function Regulated({ l, rows }: { l: string[]; rows: NonNullable<Chapter["rows"]> }) {
  return (
    <table className="w-full text-left">
      <thead>
        <tr className="border-b border-ink-950 font-mono text-[12px] text-muted-foreground uppercase">
          <th scope="col" className="pb-3 font-medium">{l[0]}</th>
          <th scope="col" className="pb-3 font-medium">{l[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.name} className="border-b border-border align-top">
            <th scope="row" className="py-5 pr-6 font-display text-[1.25rem] font-bold whitespace-nowrap text-foreground">{r.name}</th>
            <td className="py-5 text-body text-muted-foreground">{r.detail}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ChapterDrawing({ chapter: c }: { chapter: Chapter }) {
  switch (c.drawing) {
    case "perimeter":
      return <Perimeter l={c.labels} />;
    case "rack":
      return <Rack l={c.labels} />;
    case "contact-center":
      return <ContactCenter l={c.labels} />;
    case "topologies":
      return <Topologies l={c.labels} />;
    case "regulated":
      return <Regulated l={c.labels} rows={c.rows ?? []} />;
  }
}
