export interface NavItem {
  href: string;
  label: string;
  n: string;
  blurb: string;
}

export const NAV: readonly NavItem[] = [
  { href: "/", label: "Thesis", n: "01", blurb: "Why power, construction and operations decide the outcome." },
  { href: "/platform", label: "Platform", n: "02", blurb: "PAY MEX, KIILONOVA and BITINVESTMENT: one lifecycle." },
  { href: "/product", label: "Data Center", n: "03", blurb: "Modular 1 / 2 / 5 MW design scenarios." },
  { href: "/construction", label: "EPC", n: "04", blurb: "Work packages, cost control, procurement, commissioning." },
  { href: "/energy", label: "Energy", n: "05", blurb: "Power is the product. Requested is not connected." },
  { href: "/harness", label: "Grid Harness", n: "06", blurb: "Digital twin, agents, constraints and human approval." },
  { href: "/sites", label: "Sites", n: "07", blurb: "Candidate markets, comparator and NO-GO logic." },
  { href: "/investment", label: "Model", n: "08", blurb: "Interactive NPV / IRR with delay sensitivity." },
  { href: "/capital", label: "Capital", n: "09", blurb: "EPC vs co-owner, SPVs and conceptual vehicles." },
  { href: "/governance", label: "Governance", n: "10", blurb: "Risk register, controls, segregation of duties." },
  { href: "/investor-room", label: "Investor Room", n: "11", blurb: "Diligence index and what must be validated." },
  { href: "/contact", label: "Contact", n: "12", blurb: "Partners, capital and anchor clients." },
  { href: "/dashboard", label: "Demo Dashboard", n: "D", blurb: "LATAM Data Center 01, a demonstration project." },
];
