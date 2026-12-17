import Image from "next/image";
import Link from "next/link";
import { Lifecycle } from "@/components/lifecycle";
import { Card, Section, Tag } from "@/components/ui";
import { VentureEmbed } from "@/components/venture-embed";

const CONSTRAINTS = [
  ["Power actually available", "Not announced, not requested: energized and tested."],
  ["Interconnection", "Queue position, studies and a realistic timeline."],
  ["Land & permits", "Control of the site and the right to build on it."],
  ["Equipment", "Transformers, switchgear and cooling with real lead times."],
  ["Construction", "Integrated EPC execution with cost and schedule control."],
  ["Capital", "Equity and debt committed at the right gate, not before."],
  ["Contracted demand", "Anchor clients under contract; an LOI is not a contract."],
  ["Reliable operations", "SLA-grade operations measured, audited and improved."],
] as const;

const IS = [
  "An integrated platform that originates, structures, develops, builds and operates digital infrastructure assets.",
  "A developer that can work for hire (EPC) or co-own assets through project SPVs.",
  "An operator that uses a digital twin and human-approved agents to control cost, power and risk.",
];
const IS_NOT = [
  "A general contractor selling square meters.",
  "An ERP, a marketplace or a software-only company.",
  "An existing owner of data centers, land, permits, power contracts or customers. Not today.",
];

const QUESTIONS = [
  ["What PAY MEX builds", "/product"],
  ["Why power, construction and operations decide the outcome", "/energy"],
  ["How revenue is generated", "/capital#revenue"],
  ["How EPC, asset ownership and operations are separated", "/capital"],
  ["How PAY MEX can keep equity in SPVs", "/capital#spv"],
  ["What KIILONOVA contributes", "/harness"],
  ["What BITINVESTMENT contributes", "/platform#bitinvestment"],
  ["How risk is controlled", "/governance"],
  ["What must be validated before investing", "/investor-room#validate"],
  ["How the model replicates across Latin America", "/sites"],
] as const;

const DISCIPLINE = ["prove the site", "verify the power", "secure the demand", "finance the asset", "build it", "commission it", "operate it", "and only then replicate"];

export default function Home() {
  return (
    <>
      <VentureEmbed venture="21" />

      <section className="grid-bg relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-20 sm:px-8 lg:grid-cols-[1.5fr_1fr] lg:pt-28">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-muted">01 — HOME / INVESTMENT THESIS</p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Build the infrastructure behind Latin America&apos;s digital economy.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              PAY MEX develops, constructs and operates digital infrastructure by integrating power, engineering, capital
              and intelligent operations.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/platform" className="rounded-sm bg-volt px-5 py-3 text-sm font-medium text-ink transition-opacity hover:opacity-90">
                Explore the Platform
              </Link>
              <Link href="#thesis" className="rounded-sm border border-line-strong px-5 py-3 text-sm transition-colors hover:border-silver">
                View Investment Thesis
              </Link>
              <Link href="/investment" className="rounded-sm border border-line-strong px-5 py-3 text-sm transition-colors hover:border-silver">
                Explore the Project Model
              </Link>
            </div>
          </div>
          <div className="relative hidden items-center justify-center lg:flex">
            <div className="absolute h-72 w-72 rounded-full border border-line" aria-hidden />
            <div className="absolute h-96 w-96 rounded-full border border-line/60" aria-hidden />
            <Image src="/brand/paymex-isotipo-white.png" alt="PAY MEX isotype" width={190} height={256} priority />
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
          <Lifecycle />
        </div>
      </section>

      <Section id="thesis" kicker="THE THESIS" title="Capital does not build digital infrastructure by itself.">
        <p className="max-w-3xl text-lg leading-relaxed text-silver">
          Power, land, engineering, construction, supply chains, software and operations do. The opportunity is not to
          put up buildings for servers. It is to clear, in a coordinated way, the constraints that stop digital demand
          from becoming operating capacity.
        </p>
        <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {CONSTRAINTS.map(([t, d], i) => (
            <div key={t} className="bg-panel p-5">
              <p className="font-mono text-[11px] text-volt">C{i + 1}</p>
              <p className="mt-2 font-medium">{t}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-start gap-3 text-sm text-muted">
          <Tag kind="HYPOTHESIS" className="mt-0.5" />
          <p>Investment thesis to be validated with site, power and demand diligence. No market is declared a winner here.</p>
        </div>
      </Section>

      <section className="border-y border-line bg-panel">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-ok">PAY MEX IS</p>
            <ul className="mt-4 space-y-3">
              {IS.map((s) => (
                <li key={s} className="border-l-2 border-ok/60 pl-4 leading-relaxed">{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-risk">PAY MEX IS NOT</p>
            <ul className="mt-4 space-y-3">
              {IS_NOT.map((s) => (
                <li key={s} className="border-l-2 border-risk/60 pl-4 leading-relaxed text-muted">{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section kicker="FOR INVESTORS" title="PAY MEX is building the operating and development platform for digital infrastructure in Latin America.">
        <p className="max-w-3xl leading-relaxed text-muted">
          We connect capital to power-ready sites, industrial execution, intelligent operations and durable digital
          capacity. Three platforms, one lifecycle:
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["PAY MEX", "Development, construction & operations", "Originates, builds, integrates power and operates. Earns fees and, where agreed, SPV economics."],
            ["KIILONOVA", "Industrial intelligence", "Semantic digital twin, agents Gerry and Gabriel, telemetry, audit and human approval."],
            ["BITINVESTMENT", "Quantitative investment intelligence", "NPV, IRR, DSCR, scenarios, covenants and investment-committee reporting."],
          ].map(([name, sub, body]) => (
            <Link key={name} href="/platform" className="group">
              <Card className="h-full transition-colors group-hover:border-volt/60">
                <p className="text-sm font-semibold tracking-[0.18em]">{name}</p>
                <p className="mt-1 font-mono text-[11px] text-volt">{sub}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{body}</p>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      <Section kicker="FIVE-MINUTE READ" title="Ten questions an investor should be able to answer here.">
        <ol className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2">
          {QUESTIONS.map(([q, href], i) => (
            <li key={q} className="bg-ink">
              <Link href={href} className="flex items-baseline gap-4 px-5 py-4 transition-colors hover:bg-panel">
                <span className="font-mono text-xs text-volt">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm">{q}</span>
                <span aria-hidden className="ml-auto text-muted">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <p className="max-w-3xl text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
            A data center is not a building with servers. It is a coordinated system of land, power, cooling, fiber,
            capital, engineering, contracts, security and operations.
          </p>
          <p className="mt-6 text-muted">PAY MEX intends to own and coordinate that system, and to earn the right to scale one project at a time:</p>
          <ol className="mt-6 flex flex-wrap gap-2">
            {DISCIPLINE.map((d, i) => (
              <li key={d} className="rounded-sm border border-line-strong px-3 py-1.5 font-mono text-xs text-silver">
                <span className="text-volt">{i + 1}.</span> {d}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
