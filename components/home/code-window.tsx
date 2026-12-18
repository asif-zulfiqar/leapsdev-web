"use client";

import { Activity, BookOpen, Braces, Check, Copy, History, type LucideIcon } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { SmartLink } from "@/components/ui/smart-link";
import type { CodeSample } from "@/content/landing";
import { developerFirst as dev } from "@/content/landing";
import { cn } from "@/lib/utils";

/*
 * The developer code window (DESIGN-BRIEF §7.8): one illustrative request in cURL, Node.js and Python,
 * the response it returns, and the developer links. Tabs follow the WAI-ARIA tabs pattern (arrow keys,
 * Home, End); the copy button copies the visible sample.
 */

const LINK_ICONS: LucideIcon[] = [BookOpen, Braces, History, Activity];

export function CodeWindow() {
  const c = dev.code;
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const sample = c.samples[active]!;
  const source = sample.code.replace(/\r\n?/g, "\n"); // content files may be checked out with CRLF

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(id);
  }, [copied]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = c.samples.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(source);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div data-tone="dark" className="relative isolate flex flex-col overflow-hidden rounded-frame bg-ink shadow-frame ring-1 ring-ink">
      {/* Tabs, the illustrative label and copy */}
      <div className="flex items-center gap-3 border-b border-graphite px-3 py-2.5 sm:px-4">
        <div role="tablist" aria-label={c.label} className="flex gap-1">
          {c.samples.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${s.id}`}
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "h-8 rounded-control px-3 font-mono text-[0.75rem] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                i === active ? "bg-highlight text-highlight-foreground" : "text-stone hover:bg-carbon hover:text-foreground",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <span className="label-mono ml-auto hidden text-stone sm:inline">{c.illustrative}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? c.copied : c.copy}
          className="ml-auto grid size-8 place-items-center rounded-control text-stone transition-colors duration-150 hover:bg-carbon hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:ml-0"
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </button>
        <span role="status" className="sr-only">
          {copied ? c.copied : ""}
        </span>
      </div>

      {/* The request */}
      <div className="flex items-center gap-2.5 px-4 pt-4 sm:px-5">
        <span className="rounded-[0.3rem] bg-foreground px-1.5 py-0.5 font-mono text-[0.6875rem] font-semibold text-background">{c.method}</span>
        <span className="font-mono text-[0.75rem] text-foreground">{c.path}</span>
        <span className="hidden truncate text-[0.75rem] text-stone sm:inline">{c.label}</span>
        <span className="label-mono ml-auto shrink-0 text-stone sm:hidden">{c.illustrative}</span>
      </div>

      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${sample.id}`} tabIndex={0} className="min-w-0 px-2 py-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-3">
        <Code code={source} lang={sample.lang} />
      </div>

      {/* The response */}
      <div className="border-t border-graphite bg-carbon px-4 py-4 sm:px-5">
        <p className="flex items-center gap-2 font-mono text-[0.75rem]">
          <span className="text-stone">{c.response.label}</span>
          <span aria-hidden className="size-1.5 rounded-full bg-cobalt" />
          <span className="text-foreground">{c.response.status}</span>
        </p>
        <pre className="mt-2 font-mono text-[0.75rem] leading-relaxed break-words whitespace-pre-wrap sm:text-[0.8125rem]">
          <code>
            <Tokens tokens={tokenize(c.response.body, "js")} />
          </code>
        </pre>
      </div>

      {/* Developer links */}
      <nav aria-label={dev.linksLabel} className="border-t border-graphite">
        <ul className="grid grid-cols-2 sm:grid-cols-4">
          {dev.links.map((l, i) => {
            const Icon = LINK_ICONS[i] ?? BookOpen;
            return (
              <li key={l.label} className="border-graphite not-last:border-r max-sm:nth-[2]:border-r-0 max-sm:nth-[-n+2]:border-b">
                <SmartLink
                  href={l.href}
                  external={l.external}
                  className="flex h-12 items-center gap-2 px-4 text-[0.8125rem] font-medium text-stone transition-colors duration-150 hover:bg-carbon hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-5"
                >
                  <Icon aria-hidden className="size-3.5" />
                  {l.label}
                </SmartLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

/* ------------------------------------------------------------------ A small highlighter, monochrome */

type Kind = "plain" | "string" | "keyword" | "call" | "flag" | "punct";
type Token = { text: string; kind: Kind };

const KEYWORDS: Record<CodeSample["lang"], Set<string>> = {
  shell: new Set(["curl"]),
  js: new Set(["const", "await", "async", "return", "true", "false", "null"]),
  python: new Set(["import", "from", "def", "return", "True", "False", "None"]),
};

const PATTERN = /("(?:[^"\\\n]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\s-{1,2}[A-Za-z][\w-]*)|([A-Za-z_][\w]*)(?=\()|([A-Za-z_][\w]*)|([{}()[\],:;=.\\])/g;

function tokenize(code: string, lang: CodeSample["lang"]): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of code.matchAll(PATTERN)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ text: code.slice(last, i), kind: "plain" });
    const [all, str, flag, call, word] = m;
    let kind: Kind = "punct";
    if (str) kind = /^f?["'`]/.test(str) ? "string" : "plain";
    else if (flag) kind = lang === "shell" ? "flag" : "plain";
    else if (call) kind = KEYWORDS[lang].has(call) ? "keyword" : "call";
    else if (word) kind = KEYWORDS[lang].has(word) ? "keyword" : "plain";
    out.push({ text: all, kind });
    last = i + all.length;
  }
  if (last < code.length) out.push({ text: code.slice(last), kind: "plain" });
  return out;
}

const TONE: Record<Kind, string> = {
  plain: "text-stone",
  punct: "text-stone",
  string: "text-fog",
  keyword: "text-foreground font-medium",
  call: "text-foreground",
  flag: "text-foreground",
};

function Tokens({ tokens }: { tokens: Token[] }) {
  return tokens.map((t, i) => (
    <span key={i} className={TONE[t.kind]}>
      {t.text}
    </span>
  ));
}

/** The sample with line numbers. Long lines scroll inside the panel, never the page. */
function Code({ code, lang }: { code: string; lang: CodeSample["lang"] }) {
  // Split the token stream into lines, keeping each token's tone across line breaks.
  const lines: Token[][] = [[]];
  for (const t of tokenize(code, lang)) {
    t.text.split("\n").forEach((part, j) => {
      if (j > 0) lines.push([]);
      if (part) lines[lines.length - 1]!.push({ text: part, kind: t.kind });
    });
  }
  return (
    <pre className="overflow-x-auto font-mono text-[0.75rem] leading-[1.8] sm:text-[0.8125rem]">
      <code className="grid min-w-max grid-cols-[2rem_auto]">
        {lines.map((line, i) => (
          <span key={i} className="contents">
            <span aria-hidden className="pr-3 text-right text-stone/50 select-none tabular-nums">
              {i + 1}
            </span>
            <span className="pr-4">
              <Tokens tokens={line} />
              {line.length === 0 ? " " : null}
            </span>
          </span>
        ))}
      </code>
    </pre>
  );
}
