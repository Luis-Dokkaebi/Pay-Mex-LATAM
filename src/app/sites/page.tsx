import type { Metadata } from "next";
import { SiteComparator } from "@/components/site-comparator";
import { Note, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Site Intelligence" };

export default function SitesPage() {
  return (
    <>
      <PageHeader
        n="07"
        eyebrow="SITE INTELLIGENCE"
        title="An engine that can say NO-GO to an attractive market."
        lede="Fourteen criteria in six groups, two hard gates, and a delay-adjusted NPV from the same model used on the Investment page. The best possible outcome is “advance to diligence”, never “go”."
        tags={["SIMULATION", "HYPOTHESIS"]}
      />
      <Section>
        <div className="mb-6">
          <Note kind="SIMULATION">
            Candidate markets for analysis only: México (Querétaro, Monterrey, Estado de México, alternative corridors), Brasil (São Paulo),
            Chile (Santiago), Colombia (Bogotá) and Perú (Lima). Every score, wait, price and MW figure is synthetic. No market is declared a winner
            without current, comparable data.
          </Note>
        </div>
        <SiteComparator />
      </Section>
    </>
  );
}
