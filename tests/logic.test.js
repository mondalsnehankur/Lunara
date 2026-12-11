// Run: node --test tests/
const test = require("node:test"), assert = require("node:assert"), vm = require("vm"), fs = require("fs"), path = require("path");
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
["data", "store", "i18n", "views"].forEach(n => vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", n + ".js"), "utf8"), ctx));
const L = ctx.Lunara, mem = () => { let d = {}; return { get: (k, v) => (k in d ? d[k] : v), set: (k, v) => { d[k] = v; } }; };

test("size changes the price, queen is the base", () => {
  const p = L.byId(1); assert.equal(L.price(p, "queen"), 24999);
  assert.ok(L.price(p, "single") < L.price(p, "queen") && L.price(p, "king") > L.price(p, "queen"));
});
test("same product, size and colour merge into one line", () => {
  const c = L.createCart(mem()); c.add(1, "queen", 0); c.add(1, "queen", 0); c.add(1, "king", 0);
  assert.equal(c.lines().length, 2); assert.equal(c.count(), 3);
});
test("coupon SLEEP10 takes 10% off, a wrong code does nothing", () => {
  const c = L.createCart(mem()); c.add(1, "queen", 0);
  const a = c.totals("sleep10"), b = c.totals("NOPE");
  assert.equal(a.discount, Math.round(a.subtotal * 0.1)); assert.equal(a.total, a.subtotal - a.discount); assert.equal(b.discount, 0);
});
test("quantity below 1 removes the line", () => { const c = L.createCart(mem()); c.add(2, "queen", 1); const k = L.lineKey(c.lines()[0]); c.setQty(k, 0); assert.equal(c.lines().length, 0); });
test("quiz: firm + back support points to the orthopedic mattress", () => assert.equal(L.recommend({ pos: 1, wt: 2, feel: 2, pri: 0 }).shape, "ortho"));
test("quiz: soft side sleeper gets the memory foam", () => assert.equal(L.recommend({ pos: 0, wt: 0, feel: 0, pri: 0 }).shape, "memory"));
test("the sale banner claim matches the data (max discount is 29%)", () => assert.equal(Math.max(...L.PRODUCTS.map(L.discountPct)), 29));
test("every English string has a Hindi translation", () => {
  const miss = Object.keys(L.dict.en).filter(k => !(k in L.dict.hi)); assert.deepEqual(miss, []);
  assert.equal(L.dict.hi.quiz.length, L.dict.en.quiz.length);
});
test("card HTML renders for every product with a distinct shape", () => {
  const st = { size: {}, pal: {}, wish: [], cmp: [] };
  assert.equal(new Set(L.PRODUCTS.map(p => p.shape)).size, L.PRODUCTS.length);
  L.PRODUCTS.forEach(p => assert.match(L.views.card(p, st), new RegExp("#mat-" + p.shape)));
});
