import { AwardDataProvider, Deal, RouteQuery, BulkQuery, AlertFilter } from "./types";

// Illustrative sample inventory. Not live availability.
export const DEALS: Deal[] = [
  { id: 1,  o: "JFK", d: "CDG", cab: "business", air: "AF_KLM", pts: 50000,  tax: 215, cash: 4200,  days: 18 },
  { id: 2,  o: "EWR", d: "NRT", cab: "business", air: "ANA",    pts: 88000,  tax: 180, cash: 7600,  days: 60 },
  { id: 3,  o: "SFO", d: "SIN", cab: "business", air: "SQ",     pts: 99000,  tax: 250, cash: 6800,  days: 110 },
  { id: 4,  o: "JFK", d: "LHR", cab: "economy",  air: "BA",     pts: 13000,  tax: 230, cash: 720,   days: 40 },
  { id: 5,  o: "LAX", d: "SYD", cab: "business", air: "QF",     pts: 108000, tax: 190, cash: 8900,  days: 200 },
  { id: 6,  o: "BOS", d: "FCO", cab: "economy",  air: "AF_KLM", pts: 22000,  tax: 120, cash: 980,   days: 25 },
  { id: 7,  o: "MIA", d: "GRU", cab: "business", air: "AV",     pts: 60000,  tax: 90,  cash: 3100,  days: 80 },
  { id: 8,  o: "IAD", d: "DXB", cab: "first",    air: "EK",     pts: 136000, tax: 480, cash: 14500, days: 150 },
  { id: 9,  o: "ORD", d: "HND", cab: "business", air: "AC",     pts: 75000,  tax: 160, cash: 5400,  days: 95 },
  { id: 10, o: "JFK", d: "DXB", cab: "business", air: "TK",     pts: 72500,  tax: 260, cash: 5200,  days: 130 },
  { id: 11, o: "SFO", d: "LHR", cab: "business", air: "VS",     pts: 60000,  tax: 700, cash: 4300,  days: 33 },
  { id: 12, o: "LAX", d: "NRT", cab: "economy",  air: "UA",     pts: 35000,  tax: 45,  cash: 1300,  days: 50 },
  { id: 13, o: "BOS", d: "CDG", cab: "business", air: "AF_KLM", pts: 53000,  tax: 230, cash: 4100,  days: 70 },
  { id: 14, o: "EWR", d: "BCN", cab: "economy",  air: "AV",     pts: 30000,  tax: 60,  cash: 1100,  days: 20 },
  { id: 15, o: "SFO", d: "MLE", cab: "business", air: "QR",     pts: 95000,  tax: 130, cash: 7200,  days: 160 },
  { id: 16, o: "IAD", d: "CPT", cab: "business", air: "QR",     pts: 100000, tax: 150, cash: 7800,  days: 140 },
  { id: 17, o: "ORD", d: "BKK", cab: "business", air: "EK",     pts: 92500,  tax: 110, cash: 6600,  days: 175 },
  { id: 18, o: "JFK", d: "SIN", cab: "first",    air: "SQ",     pts: 130000, tax: 280, cash: 13200, days: 120 },
];

export class MockAwardDataProvider implements AwardDataProvider {
  async searchRoute(q: RouteQuery): Promise<Deal[]> {
    return DEALS.filter(
      (d) =>
        (!q.from || d.o === q.from) &&
        (!q.to || d.d === q.to) &&
        (!q.cabin || d.cab === q.cabin)
    );
  }

  async searchBulk(q: BulkQuery): Promise<Deal[]> {
    return DEALS.filter((d) => !q.cabin || d.cab === q.cabin);
  }

  async getAvailability(f: AlertFilter): Promise<Deal[]> {
    return DEALS.filter(
      (d) =>
        (!f.from || d.o === f.from) &&
        (!f.to || d.d === f.to) &&
        (!f.cabin || d.cab === f.cabin) &&
        (!f.maxPoints || d.pts <= f.maxPoints)
    );
  }
}
