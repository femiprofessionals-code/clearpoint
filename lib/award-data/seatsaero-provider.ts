import { AwardDataProvider, Deal, RouteQuery, BulkQuery, AlertFilter } from "./types";

// Phase 1+ stub. Implement against the seats.aero Partner API.
// Map their availability records to the internal Deal shape:
//   origin/destination          -> o / d
//   cabin (Y/J/F)               -> cab
//   source mileage program      -> air
//   mileage cost                -> pts
//   taxes                       -> tax
//   a cash reference (separate)  -> cash
//   date - today                -> days
// Selecting this provider requires AWARD_PROVIDER=seatsaero and SEATS_AERO_API_KEY.
export class SeatsAeroProvider implements AwardDataProvider {
  constructor(private apiKey: string) {}

  async searchRoute(_q: RouteQuery): Promise<Deal[]> {
    throw new Error("SeatsAeroProvider.searchRoute not implemented yet.");
  }
  async searchBulk(_q: BulkQuery): Promise<Deal[]> {
    throw new Error("SeatsAeroProvider.searchBulk not implemented yet.");
  }
  async getAvailability(_f: AlertFilter): Promise<Deal[]> {
    throw new Error("SeatsAeroProvider.getAvailability not implemented yet.");
  }
}
