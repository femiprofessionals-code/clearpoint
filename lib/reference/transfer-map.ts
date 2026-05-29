// Which bank programs can transfer to which airline programs.
// This is the matching backbone: it turns "user has Amex" into
// "user can book ANA, Air France, Virgin, etc."
export const TRANSFER_MAP: Record<string, string[]> = {
  AMEX_MR: ["ANA", "AF_KLM", "VS", "EK", "SQ", "AC", "QR"],
  CHASE_UR: ["UA", "AF_KLM", "VS", "SQ", "AC", "QR", "BA"],
  CAPONE: ["AF_KLM", "VS", "EK", "SQ", "AC", "QR", "BA", "EY", "TK"],
  CITI_TY: ["AF_KLM", "SQ", "QR", "EY", "TK", "AV", "QF"],
  BILT: ["AA", "AF_KLM", "VS", "UA", "AC", "TK", "QF", "EK"],
  BREX: ["AF_KLM", "SQ", "AC", "QR", "EK", "AV"],
  WF: ["AF_KLM", "AV", "BA", "IB"],
};
