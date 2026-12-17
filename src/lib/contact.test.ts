import { describe, expect, test } from "vitest";
import { contactSchema, isContactConfigured } from "./contact";
import { DEMO_POWER_LADDER, DEMO_RISK_FACTORS, budgetTotals, DEMO_BUDGET, riskScore } from "./demo/project";
import { validatePowerLadder } from "./energy";

describe("contact schema", () => {
  const valid = { name: "Ana Pérez", email: "ana@example.com", interest: "Investor", message: "Interested in the demo model." };

  test("accepts a valid message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  test("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  test("rejects a filled honeypot", () => {
    expect(contactSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false);
  });
});

describe("contact configuration", () => {
  test("is off without a webhook", () => {
    expect(isContactConfigured({})).toBe(false);
  });

  test("is off for a non-https webhook", () => {
    expect(isContactConfigured({ CONTACT_WEBHOOK_URL: "http://example.com/hook" })).toBe(false);
  });

  test("is on for an https webhook", () => {
    expect(isContactConfigured({ CONTACT_WEBHOOK_URL: "https://example.com/hook" })).toBe(true);
  });
});

describe("demo project integrity", () => {
  test("demo power ladder is internally consistent and shows nothing connected", () => {
    expect(validatePowerLadder(DEMO_POWER_LADDER)).toEqual([]);
    expect(DEMO_POWER_LADDER.physicallyConnected).toBe(0);
  });

  test("risk score is bounded 0–100", () => {
    const s = riskScore(DEMO_RISK_FACTORS);
    expect(s).toBeGreaterThan(0);
    expect(s).toBeLessThanOrEqual(100);
  });

  test("paid never exceeds contracted, and contracted never exceeds committed", () => {
    DEMO_BUDGET.forEach((l) => {
      expect(l.paid).toBeLessThanOrEqual(l.contracted);
      expect(l.contracted).toBeLessThanOrEqual(l.committed);
    });
    const t = budgetTotals(DEMO_BUDGET);
    expect(t.financial).toBeLessThan(1);
  });
});
