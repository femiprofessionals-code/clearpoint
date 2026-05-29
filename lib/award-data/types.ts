export type Cabin = "economy" | "business" | "first";

export interface Deal {
  id: number;
  o: string;   // origin airport code
  d: string;   // destination airport code
  cab: Cabin;
  air: string; // airline program code (key of AIRLINES)
  pts: number; // points required
  tax: number; // cash taxes/fees in USD
  cash: number; // reference cash fare in USD
  days: number; // days out from today
}

export interface RouteQuery {
  from?: string;
  to?: string;
  cabin?: Cabin | "";
  pax?: number;
}

export interface BulkQuery {
  cabin?: Cabin | "";
}

export interface AlertFilter {
  from?: string;
  to?: string;
  cabin?: Cabin | "";
  maxPoints?: number;
}

// Every feature in the app consumes this interface and never a vendor
// directly. The mock implementation powers the prototype; a SeatsAero
// implementation slots in behind the same contract with zero feature changes.
export interface AwardDataProvider {
  searchRoute(q: RouteQuery): Promise<Deal[]>;
  searchBulk(q: BulkQuery): Promise<Deal[]>;
  getAvailability(f: AlertFilter): Promise<Deal[]>;
}
