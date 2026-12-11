/* store.js: pricing, cart, coupon and quiz logic. No DOM, so it can be unit tested. */
(function (g) {
  const L = (g.Lunara = g.Lunara || {});
  L.storage = {
    get(k, d) { try { const v = JSON.parse(g.localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { g.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  L.size = id => L.SIZES.find(s => s.id === id) || L.SIZES[2];
  const scale = (v, m) => (m === 1 ? v : Math.round((v * m) / 1000) * 1000 - 1); // Queen is exact; other sizes end in 999
  L.price = (p, size) => scale(p.price, L.size(size).mult);
  L.mrp = (p, size) => scale(p.mrp, L.size(size).mult);
  L.discountPct = p => Math.round((1 - p.price / p.mrp) * 100);
  L.money = n => "₹" + Math.round(n).toLocaleString("en-IN");
  L.byId = id => L.PRODUCTS.find(p => p.id === id);
  L.lineKey = l => `${l.id}|${l.size}|${l.pal}`;

  // cart: lines are unique per product + size + colour
  L.createCart = function (storage) {
    let lines = storage.get("lunara_cart", []);
    const save = () => storage.set("lunara_cart", lines);
    const find = k => lines.find(l => L.lineKey(l) === k);
    return {
      lines: () => lines,
      count: () => lines.reduce((n, l) => n + l.qty, 0),
      add(id, size, pal) { const k = L.lineKey({ id, size, pal }), l = find(k); l ? l.qty++ : lines.push({ id, size, pal, qty: 1 }); save(); },
      setQty(k, q) { const l = find(k); if (!l) return; if (q < 1) return this.remove(k); l.qty = q; save(); },
      remove(k) { lines = lines.filter(l => L.lineKey(l) !== k); save(); },
      totals(code) {
        const subtotal = lines.reduce((s, l) => s + L.price(L.byId(l.id), l.size) * l.qty, 0);
        const c = L.COUPONS[(code || "").toUpperCase()], discount = c ? Math.round((subtotal * c.pct) / 100) : 0;
        return { subtotal, discount, total: subtotal - discount };
      }
    };
  };

  // quiz: answers are indexes {pos, wt, feel, pri}
  L.recommend = function (a) {
    let t = [2, 3, 4][a.feel];
    if (a.wt === 2) t += 0.7; if (a.wt === 0) t -= 0.5; if (a.pos === 0) t -= 0.4; if (a.pos === 2) t += 0.4;
    return L.PRODUCTS.map(p => {
      let s = -Math.abs(p.firm - t) * 2;
      if (a.pri === 0) s += p.support; if (a.pri === 1) s += p.cool; if (a.pri === 2) s += (5 - p.price / 10000) * 1.5; if (a.pri === 3 && p.eco) s += 3;
      return { p, s };
    }).sort((x, y) => y.s - x.s)[0].p;
  };
})(typeof window !== "undefined" ? window : globalThis);
