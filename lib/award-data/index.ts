import { AwardDataProvider } from "./types";
import { MockAwardDataProvider } from "./mock-provider";
import { SeatsAeroProvider } from "./seatsaero-provider";

// Single selection point. Swap sources with one env var, no feature changes.
export function getProvider(): AwardDataProvider {
  if (process.env.AWARD_PROVIDER === "seatsaero" && process.env.SEATS_AERO_API_KEY) {
    return new SeatsAeroProvider(process.env.SEATS_AERO_API_KEY);
  }
  return new MockAwardDataProvider();
}

export * from "./types";
export { DEALS } from "./mock-provider";
