import type { Metadata } from "next";
import { InvestmentCalculator } from "@/components/investment-calculator";
import { Card, Note, PageHeader, Section } from "@/components/ui";
import { MODEL_CONSTANTS } from "@/lib/finance";

export const metadata: Metadata = { title: "Investment Model" };

const IN_MODEL = [
  "Development costs (share of CAPEX)", "Holding cost during interconnection wait", "CAPEX escalation per month of delay",
  "Construction CAPEX (all-in per MW)", "Power cost = IT load × hours × PUE × price", "Non-power OPEX (staffing, maintenance, insurance)",
  "Revenue by contracted kW-month with 12-month ramp", "Debt drawn pro rata in construction, annuity repayment", "Exit value on stabilized EBITDA",
];
const NOT_YET = [
  "Taxes and depreciation", "Interest during construction and financing fees", "Working capital", "Land lease vs purchase",
  "Revenue by product (colocation, power pass-through, services)", "Renewal and churn", "FX between MXN, USD and CNY", "Detailed substation and IT fit-out lines",
];

export default function InvestmentPage() {
  return (
    <>
      <PageHeader
        n="08"
        eyebrow="INVESTMENT MODEL"
        title="Move the assumptions. Watch the wait for power decide the answer."
        lede="Every starting value is synthetic. The model shows how NPV and IRR respond to MW, CAPEX, interconnection wait, energy price, occupancy, capacity price, OPEX and discount rate."
        tags={["SIMULATION"]}
      />
      <Section>
        <InvestmentCalculator />
      </Section>
      <Section kicker="MODEL SCOPE" title="What this model includes, and what it does not yet." className="pt-0">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <p className="text-sm font-medium text-ok">Included</p>
            <ul className="mt-3 space-y-1.5 text-sm text-silver">{IN_MODEL.map((x) => <li key={x}>· {x}</li>)}</ul>
          </Card>
          <Card>
            <p className="text-sm font-medium text-warn">Not yet modeled</p>
            <ul className="mt-3 space-y-1.5 text-sm text-silver">{NOT_YET.map((x) => <li key={x}>· {x}</li>)}</ul>
          </Card>
        </div>
        <div className="mt-6 space-y-3">
          <Note kind="FACT">
            Fixed structure: {MODEL_CONSTANTS.constructionMonths}-month build after the wait, {MODEL_CONSTANTS.operatingYears} operating years,
            {` ${MODEL_CONSTANTS.rampMonths}`}-month ramp to stabilized occupancy, {MODEL_CONSTANTS.debtTenorYears}-year debt tenor, monthly cash flows discounted at the annual rate.
            Source: <code className="font-mono text-xs">src/lib/finance.ts</code>, covered by unit tests.
          </Note>
          <Note kind="RISK">Results are not a recommendation to invest. A real decision requires verified power, contracted demand, engineering estimates and lender terms.</Note>
        </div>
      </Section>
    </>
  );
}
