import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Card, Note, PageHeader, Section } from "@/components/ui";
import { isContactConfigured } from "@/lib/contact";

export const metadata: Metadata = { title: "Contact & Partners" };

const PARTNERS = [
  ["Capital", "Equity and debt for project SPVs, development capital for the platform."],
  ["Anchor clients", "Cloud, colocation, AI/GPU, telecom, banks and enterprises with mission-critical loads."],
  ["Energy partners", "Utilities, generators, storage and interconnection specialists."],
  ["EPC & suppliers", "Qualified contractors and equipment vendors in México, Asia and LatAm."],
] as const;

function safeMailto(email: string | undefined): string | null {
  if (!email) return null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? `mailto:${email}` : null;
}

export default function ContactPage() {
  const configured = isContactConfigured();
  const mailto = safeMailto(process.env.NEXT_PUBLIC_CONTACT_EMAIL);

  return (
    <>
      <PageHeader
        n="12"
        eyebrow="CONTACT / PARTNERS"
        title="Partners for the first site, and the next."
        lede="We are looking for capital, anchor demand, energy partners and qualified EPC suppliers who value verified power over announced power."
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="grid gap-3">
            {PARTNERS.map(([k, v]) => (
              <Card key={k}>
                <p className="font-medium">{k}</p>
                <p className="mt-1 text-sm text-muted">{v}</p>
              </Card>
            ))}
          </div>
          <div>
            {configured ? (
              <ContactForm />
            ) : (
              <div className="space-y-4">
                <Card>
                  <p className="font-medium">Contact channel</p>
                  {mailto ? (
                    <a href={mailto} className="mt-4 inline-block rounded-sm bg-volt px-5 py-2.5 text-sm font-medium text-ink">Email the team</a>
                  ) : (
                    <p className="mt-2 text-sm text-muted">No contact channel is configured on this deployment yet.</p>
                  )}
                </Card>
                <Note kind="FACT">
                  The web form is disabled because no delivery backend is configured. This page will not simulate a successful submission. Set
                  <code className="mx-1 font-mono text-xs">CONTACT_WEBHOOK_URL</code> (server-side) to enable it, or
                  <code className="mx-1 font-mono text-xs">NEXT_PUBLIC_CONTACT_EMAIL</code> for an email link.
                </Note>
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
