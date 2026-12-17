import Image from "next/image";
import Link from "next/link";
import { NAV } from "@/lib/nav";
import { Tag } from "./ui";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-panel">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Image src="/brand/paymex-btc-logotipo-white.png" alt="PAYMEX BTC" width={220} height={31} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Digital Infrastructure Development, EPC, Energy Intelligence &amp; Operations.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Tag kind="FACT" />
            <Tag kind="HYPOTHESIS" />
            <Tag kind="SIMULATION" />
            <Tag kind="RISK" />
            <Tag kind="DEMO" />
          </div>
          <p className="mt-2 text-xs text-muted">Every unverified figure carries one of these labels.</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-muted hover:text-fg">
              <span className="mr-2 font-mono text-[11px] text-volt">{n.n}</span>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs leading-relaxed text-muted sm:px-8">
          Strategic and investor proposal. PAY MEX does not claim to own or operate any data center, land, permit, power
          contract, customer, fund or connected MW today. Nothing on this site is an offer of securities, investment
          advice, or a claim of authorization to manage funds. Fund vehicles are structuring concepts subject to legal,
          tax and regulatory review in each jurisdiction. All models use synthetic data.
        </p>
      </div>
    </footer>
  );
}
