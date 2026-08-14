// Curated dark/moody phone & music imagery from Unsplash.
// All URLs use Unsplash's image CDN with sizing params — no API key required.
const u = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const mockups = {
  // Hero floating stack
  heroA: u("photo-1511671782779-c97d3d27a1d4"), // dark concert / phone vibe
  heroB: u("photo-1493225457124-a3eb161ffa5f"), // music mood
  heroC: u("photo-1506157786151-b8491531f063"), // dark portrait

  // Section 3 — What is FantaC
  stream: u("photo-1470225620780-dba8ba36b745"),    // headphones / streaming vibe
  camps:  u("photo-1501386761578-eac5c94b800a"),    // crowd / community
  support: u("photo-1516280440614-37939bbacd81"),   // hands raised, fans

  // Section 4 — Built for the new music era
  socialFeed: u("photo-1487180144351-b8472da7d491"), // social / phone
  campsAlt:   u("photo-1459749411175-04bf5292ceea"), // concert
  camperboard: u("photo-1518972559570-7cc1309f3229"), // leaderboard / abstract
  supportEarn: u("photo-1571330735066-03aaa9429d89"), // gold / reward vibe

  // Section 5 — For Artists
  artistDashboard: u("photo-1551798507-629020c81463", 1200), // dashboard / dark UI
  artistPortrait: u("photo-1493225457124-a3eb161ffa5f", 800),

  // Section 7 — Final CTA trio
  finalA: u("photo-1516280440614-37939bbacd81"),
  finalB: u("photo-1470225620780-dba8ba36b745"),
  finalC: u("photo-1501386761578-eac5c94b800a"),
};
