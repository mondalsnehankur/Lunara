/* data.js: sample catalogue. Replace with real data / photos later. */
(function (g) {
  const L = (g.Lunara = g.Lunara || {});
  L.PALETTES = [
    { name: "Ivory & Bronze", c: ["#e8dccb", "#c9a574", "#2b3558"] },
    { name: "Mist Blue", c: ["#cfd8e8", "#7f94bd", "#232d4d"] },
    { name: "Sage", c: ["#d5dfd0", "#8aa583", "#26362b"] },
    { name: "Rose", c: ["#dfd3d0", "#b9776d", "#3a2730"] }
  ];
  // price is for a Queen size; other sizes use the multiplier
  L.SIZES = [
    { id: "single", label: "Single", dim: "72 × 36 in", mult: 0.75 },
    { id: "double", label: "Double", dim: "72 × 48 in", mult: 0.88 },
    { id: "queen", label: "Queen", dim: "78 × 60 in", mult: 1 },
    { id: "king", label: "King", dim: "78 × 72 in", mult: 1.2 }
  ];
  L.PRODUCTS = [
    { id: 1, name: "Cloud Comfort Memory Foam", type: "Memory Foam", shape: "memory", price: 24999, mrp: 34999, rating: 4.8, reviews: 312, badge: "Bestseller", pal: 0, firm: 2.5, cool: 3, support: 3, eco: false },
    { id: 2, name: "SpineCare Orthopedic Pro", type: "Orthopedic", shape: "ortho", price: 29999, mrp: 39999, rating: 4.7, reviews: 208, badge: "Editor’s pick", pal: 1, firm: 4.5, cool: 3, support: 5, eco: false },
    { id: 3, name: "Aura Pocket Spring Deluxe", type: "Pocket Spring", shape: "spring", price: 21999, mrp: 29999, rating: 4.6, reviews: 154, badge: "Value", pal: 3, firm: 3.5, cool: 4, support: 3.5, eco: false },
    { id: 4, name: "Verde Natural Latex", type: "Natural Latex", shape: "latex", price: 34999, mrp: 44999, rating: 4.9, reviews: 97, badge: "New", pal: 2, firm: 3, cool: 5, support: 4, eco: true }
  ];
  L.REVIEWS = [
    { n: "Rohit M.", city: "Pune", r: 5, tags: ["Side sleeper", "Back pain"], t: "My morning back stiffness is gone within two weeks. Firm in the right places." },
    { n: "Anita S.", city: "Jaipur", r: 5, tags: ["Hot sleeper"], t: "Finally a mattress that stays cool in summer. The cover feels lovely." },
    { n: "Karan P.", city: "Delhi", r: 4, tags: ["Back pain", "Back sleeper"], t: "Great support for my lower back. Delivery and setup took only a day." },
    { n: "Meera K.", city: "Bengaluru", r: 5, tags: ["Side sleeper"], t: "Shoulder pain is much better. The memory foam hugs without feeling stuck." },
    { n: "Imran A.", city: "Lucknow", r: 4, tags: ["Hot sleeper", "Back sleeper"], t: "Breathable and bouncy. Good value for the price." },
    { n: "Neha T.", city: "Mumbai", r: 5, tags: ["Side sleeper", "Hot sleeper"], t: "Used the 100-night trial and kept it on night three. Easy decision." }
  ];
  L.COUPONS = { SLEEP10: { pct: 10 } };
})(typeof window !== "undefined" ? window : globalThis);
