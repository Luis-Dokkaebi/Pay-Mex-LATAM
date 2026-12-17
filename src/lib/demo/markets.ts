/**
 * Candidate markets for analysis. NOT confirmed projects, land or substations.
 * Coordinates are city centers (public geography). Every score, delay, price
 * and power figure is a SYNTHETIC scenario for demonstrating the engine.
 */
import type { CandidateMarket } from "../sites";

export const CANDIDATE_MARKETS: readonly CandidateMarket[] = [
  {
    id: "mx-qro", country: "México", market: "Querétaro", lat: 20.59, lon: -100.39,
    scenarioAvailableMW: 3, verifiedPowerMW: 0, interconnectionDelayMonths: 12, capexMultiplier: 1.0,
    energyPriceUSDperMWh: 92, capacityPriceUSDperKWMonth: 250,
    scores: { power: 2.5, interconnection: 2, supply: 3, fiber: 4, latency: 4, water: 2, hazard: 4, permits: 3.5, regulation: 3, security: 3.5, labor: 4, logistics: 4, demand: 4, concentration: 3 },
    note: "Scenario: established corridor, interconnection queue is the binding constraint.",
  },
  {
    id: "mx-mty", country: "México", market: "Monterrey", lat: 25.69, lon: -100.32,
    scenarioAvailableMW: 2.5, verifiedPowerMW: 0, interconnectionDelayMonths: 15, capexMultiplier: 1.02,
    energyPriceUSDperMWh: 95, capacityPriceUSDperKWMonth: 245,
    scores: { power: 2.5, interconnection: 2, supply: 3, fiber: 3.5, latency: 3.5, water: 1.2, hazard: 3.5, permits: 3.5, regulation: 3, security: 3, labor: 4, logistics: 4.5, demand: 3.5, concentration: 3 },
    note: "Scenario: strong industrial base; water stress tests the cooling design.",
  },
  {
    id: "mx-edomex", country: "México", market: "Estado de México", lat: 19.29, lon: -99.65,
    scenarioAvailableMW: 1.5, verifiedPowerMW: 0, interconnectionDelayMonths: 9, capexMultiplier: 0.98,
    energyPriceUSDperMWh: 90, capacityPriceUSDperKWMonth: 260,
    scores: { power: 2, interconnection: 2.5, supply: 3, fiber: 4.5, latency: 4.5, water: 2.5, hazard: 3, permits: 3, regulation: 3, security: 2.5, labor: 4, logistics: 4, demand: 4.5, concentration: 3.5 },
    note: "Scenario: attractive latency and demand, but scenario power is below the 2 MW target.",
  },
  {
    id: "mx-alt", country: "México", market: "Alternative industrial corridor", lat: 21.88, lon: -102.29,
    scenarioAvailableMW: 4, verifiedPowerMW: 0, interconnectionDelayMonths: 8, capexMultiplier: 0.96,
    energyPriceUSDperMWh: 88, capacityPriceUSDperKWMonth: 225,
    scores: { power: 3, interconnection: 3, supply: 2.5, fiber: 2.5, latency: 3, water: 2.5, hazard: 4, permits: 3.5, regulation: 3, security: 3, labor: 3, logistics: 3.5, demand: 2, concentration: 2 },
    note: "Scenario placeholder for a secondary corridor; point is illustrative, not a site.",
  },
  {
    id: "br-sp", country: "Brasil", market: "São Paulo", lat: -23.55, lon: -46.63,
    scenarioAvailableMW: 3, verifiedPowerMW: 0, interconnectionDelayMonths: 14, capexMultiplier: 1.05,
    energyPriceUSDperMWh: 85, capacityPriceUSDperKWMonth: 255,
    scores: { power: 3, interconnection: 2.5, supply: 3.5, fiber: 4.5, latency: 4.5, water: 3, hazard: 4, permits: 2.5, regulation: 2, security: 2.5, labor: 4, logistics: 3.5, demand: 4.5, concentration: 2.5 },
    note: "Scenario: deepest demand pool; tax and regulatory complexity weigh on the score.",
  },
  {
    id: "cl-scl", country: "Chile", market: "Santiago", lat: -33.45, lon: -70.67,
    scenarioAvailableMW: 3, verifiedPowerMW: 0, interconnectionDelayMonths: 10, capexMultiplier: 1.08,
    energyPriceUSDperMWh: 98, capacityPriceUSDperKWMonth: 255,
    scores: { power: 3, interconnection: 3, supply: 3.5, fiber: 4, latency: 3.5, water: 2, hazard: 1.5, permits: 3.5, regulation: 3.5, security: 3.5, labor: 3.5, logistics: 3, demand: 3.5, concentration: 3 },
    note: "Scenario: institutional clarity; seismic design adds structural CAPEX.",
  },
  {
    id: "co-bog", country: "Colombia", market: "Bogotá", lat: 4.71, lon: -74.07,
    scenarioAvailableMW: 2.5, verifiedPowerMW: 0, interconnectionDelayMonths: 30, capexMultiplier: 1.0,
    energyPriceUSDperMWh: 90, capacityPriceUSDperKWMonth: 240,
    scores: { power: 3.5, interconnection: 3, supply: 3.5, fiber: 3.5, latency: 3.5, water: 4, hazard: 3, permits: 3.5, regulation: 3, security: 3, labor: 3.5, logistics: 3, demand: 3.5, concentration: 3.5 },
    note: "Scenario: good fundamentals, but a 30-month wait breaks delay-adjusted NPV.",
  },
  {
    id: "pe-lim", country: "Perú", market: "Lima", lat: -12.05, lon: -77.04,
    scenarioAvailableMW: 2, verifiedPowerMW: 0, interconnectionDelayMonths: 12, capexMultiplier: 1.04,
    energyPriceUSDperMWh: 80, capacityPriceUSDperKWMonth: 220,
    scores: { power: 3, interconnection: 2.5, supply: 3, fiber: 3, latency: 3, water: 1, hazard: 1.5, permits: 3, regulation: 3, security: 2.5, labor: 3, logistics: 3, demand: 2.5, concentration: 2.5 },
    note: "Scenario: cheaper energy offset by thinner demand and water constraints.",
  },
];
