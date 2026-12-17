import type { ReactNode } from "react";

export type Evidence = "FACT" | "HYPOTHESIS" | "SIMULATION" | "RISK" | "DEMO";

const TAG_STYLE: Readonly<Record<Evidence, string>> = {
  FACT: "border-silver/40 text-silver",
  HYPOTHESIS: "border-volt/50 text-volt",
  SIMULATION: "border-warn/50 text-warn",
  DEMO: "border-warn/50 text-warn",
  RISK: "border-risk/50 text-risk",
};

const TAG_HINT: Readonly<Record<Evidence, string>> = {
  FACT: "Verifiable statement or definition",
  HYPOTHESIS: "Design target or thesis to be validated",
  SIMULATION: "Synthetic data produced by a model",
  DEMO: "Fictional demonstration data",
  RISK: "Identified risk or constraint",
};

export function Tag({ kind, className = "" }: { kind: Evidence; className?: string }) {
  return (
    <span
      title={TAG_HINT[kind]}
      className={`inline-flex shrink-0 items-center rounded-sm border px-1.5 py-0.5 font-mono text-[10px] leading-none tracking-wider ${TAG_STYLE[kind]} ${className}`}
    >
      {kind}
    </span>
  );
}

interface PageHeaderProps {
  n: string;
  eyebrow: string;
  title: string;
  lede: ReactNode;
  tags?: Evidence[];
}

export function PageHeader({ n, eyebrow, title, lede, tags = [] }: PageHeaderProps) {
  return (
    <header className="grid-bg border-b border-line">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-16 sm:px-8 sm:pt-24">
        <p className="font-mono text-xs tracking-[0.2em] text-muted">
          {n} — {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">{title}</h1>
        <div className="mt-5 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">{lede}</div>
        {tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((t) => (
              <Tag key={t} kind={t} />
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

interface SectionProps {
  id?: string;
  title?: string;
  kicker?: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Section({ id, title, kicker, intro, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`mx-auto max-w-6xl scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 ${className}`}>
      {kicker && <p className="font-mono text-xs tracking-[0.2em] text-volt">{kicker}</p>}
      {title && <h2 className="mt-2 max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>}
      {intro && <div className="mt-3 max-w-3xl leading-relaxed text-muted">{intro}</div>}
      <div className={title || intro ? "mt-10" : ""}>{children}</div>
    </section>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-md border border-line bg-panel p-5 ${className}`}>{children}</div>;
}

interface StatProps {
  label: string;
  value: string;
  sub?: string;
  tag?: Evidence;
  tone?: "default" | "ok" | "warn" | "risk";
}

const TONE: Readonly<Record<NonNullable<StatProps["tone"]>, string>> = {
  default: "text-fg",
  ok: "text-ok",
  warn: "text-warn",
  risk: "text-risk",
};

export function Stat({ label, value, sub, tag, tone = "default" }: StatProps) {
  return (
    <div className="rounded-md border border-line bg-panel p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
        {tag && <Tag kind={tag} />}
      </div>
      <p className={`num mt-2 text-2xl font-semibold tracking-tight ${TONE[tone]}`}>{value}</p>
      {sub && <p className="mt-1 text-xs leading-snug text-muted">{sub}</p>}
    </div>
  );
}

/** Horizontal process chain; wraps on small screens. */
export function Chain({ steps, active }: { steps: readonly string[]; active?: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-y-3 font-mono text-[11px] tracking-wider sm:text-xs">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center">
          <span
            className={`rounded-sm border px-2.5 py-1.5 ${
              active === i ? "border-volt bg-volt-soft text-fg" : "border-line-strong bg-panel text-silver"
            }`}
          >
            {s}
          </span>
          {i < steps.length - 1 && <span aria-hidden className="mx-1.5 h-px w-4 bg-line-strong sm:w-6" />}
        </li>
      ))}
    </ol>
  );
}

export function Note({ children, kind = "SIMULATION" }: { children: ReactNode; kind?: Evidence }) {
  return (
    <div className="flex gap-3 rounded-md border border-line bg-panel-2 p-4 text-sm leading-relaxed text-muted">
      <Tag kind={kind} className="mt-0.5" />
      <div>{children}</div>
    </div>
  );
}

export function Bar({ value, tone = "volt" }: { value: number; tone?: "volt" | "ok" | "warn" | "risk" }) {
  const w = Math.max(0, Math.min(1, value)) * 100;
  const color = { volt: "bg-volt", ok: "bg-ok", warn: "bg-warn", risk: "bg-risk" }[tone];
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-line" role="presentation">
      <div className={`h-full ${color}`} style={{ width: `${w}%` }} />
    </div>
  );
}

export function TableWrap({ children }: { children: ReactNode }) {
  return <div className="overflow-x-auto rounded-md border border-line">{children}</div>;
}

export const th = "whitespace-nowrap border-b border-line bg-panel-2 px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wider text-muted";
export const td = "border-b border-line px-3 py-2.5 align-top text-sm";
