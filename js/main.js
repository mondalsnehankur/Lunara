/* main.js: wires everything together. */
(function (g) {
  const L = g.Lunara, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  L.state = { size: {}, pal: {}, wish: L.storage.get("lunara_wish", []), cmp: [] };
  L.cart = L.createCart(L.storage); L.coupon = L.storage.get("lunara_coupon", "");
  let tag = "All";

  L.refresh = function () { // update counters and the cart button label
    const n = L.cart.count();
    [["#cartCount", n], ["#wishCount", L.state.wish.length], ["#barCount", n]].forEach(([s, v]) => { const el = $(s); el.textContent = v; if (s !== "#barCount") el.hidden = !v; });
    $("#cartBtn").setAttribute("aria-label", L.t("cart_aria", { n }));
  };
  L.addToCart = function (id, size, pal, from) {
    const p = L.byId(id); L.cart.add(id, size || L.state.size[id] || "queen", pal ?? L.state.pal[id] ?? p.pal);
    L.refresh(); L.cartUI.render(); L.ui.fly(from); L.ui.toast(L.t("added"));
  };
  function renderGrid() { $("#featuredGrid").innerHTML = L.PRODUCTS.map(p => L.views.card(p, L.state)).join(""); }
  function renderReviews() { $("#chips").innerHTML = L.views.chips(tag); $("#reviewList").innerHTML = L.views.reviews(tag); }
  function refreshCard(id, focus) {
    const el = $(`.card[data-id="${id}"]`), tmp = document.createElement("div"); tmp.innerHTML = L.views.card(L.byId(id), L.state);
    el.replaceWith(tmp.firstElementChild); if (focus) { const f = $(`.card[data-id="${id}"] ${focus}`); f && f.focus(); }
  }
  function pickLayer(n) {
    $$(".lb").forEach(b => b.classList.toggle("on", +b.dataset.l === n)); $$(".ly").forEach(x => x.classList.toggle("on", +x.dataset.l === n));
    $("#layerText").textContent = L.t("layer" + n + "_t");
  }
  function setTheme(t) { document.documentElement.dataset.theme = t; L.storage.set("lunara_theme", t); }

  document.addEventListener("click", e => {
    const q = s => e.target.closest(s); let el;
    if ((el = q(".wish-btn"))) {
      const id = +el.dataset.id, w = L.state.wish, on = !w.includes(id); L.state.wish = on ? [...w, id] : w.filter(x => x !== id);
      L.storage.set("lunara_wish", L.state.wish); refreshCard(id, ".wish-btn"); L.refresh(); L.ui.toast(L.t(on ? "wish_saved" : "wish_removed"));
    } else if ((el = q(".add-btn"))) L.addToCart(+el.dataset.id, null, null, el);
    else if ((el = q(".sw"))) { L.state.pal[+el.dataset.id] = +el.dataset.pal; refreshCard(+el.dataset.id, `.sw[data-pal="${el.dataset.pal}"]`); }
    else if (q("#cartBtn, #barCart")) { e.preventDefault(); L.cartUI.open(); }
    else if (q(".quiz-open")) { e.preventDefault(); L.quiz.open(); }
    else if (q("#cmpGo")) L.compare.open();
    else if (q("#cmpClear")) L.compare.clear();
    else if ((el = q(".lb"))) { pickLayer(+el.dataset.l); $("#layerSvg").classList.add("ex"); $("#explode").textContent = L.t("collapse"); }
    else if (q("#explode")) { const on = $("#layerSvg").classList.toggle("ex"); $("#explode").textContent = L.t(on ? "collapse" : "explode"); }
    else if ((el = q(".chip"))) { tag = el.dataset.tag; renderReviews(); const c = $(`.chip[data-tag="${tag}"]`); c && c.focus(); }
    else if (q("#langBtn")) { L.setLang(L.lang === "en" ? "hi" : "en"); L.storage.set("lunara_lang", L.lang); }
    else if (q("#themeBtn")) { const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); setTheme(cur === "dark" ? "light" : "dark"); }
    else if (g.LUNARA_PREVIEW && (el = q("a[data-stub]"))) { e.preventDefault(); L.ui.toast(L.t("soon")); }
  });
  document.addEventListener("change", e => {
    let el;
    if ((el = e.target.closest(".size"))) { L.state.size[+el.dataset.id] = el.value; refreshCard(+el.dataset.id, ".size"); }
    else if ((el = e.target.closest("[data-cmp]"))) L.compare.toggle(el);
  });
  $("#menuBtn").addEventListener("click", e => { const o = $("#links").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); });
  $("#newsForm").addEventListener("submit", e => { e.preventDefault(); const r = e.target.getBoundingClientRect(); L.ui.confetti(r.left + r.width / 2, r.top); e.target.reset(); L.ui.toast(L.t("thanks")); });
  let navTick = false; g.addEventListener("scroll", () => { if (navTick) return; navTick = true; requestAnimationFrame(() => { navTick = false; $("#nav").classList.toggle("stuck", g.scrollY > 8); }); }, { passive: true });

  // countdown to the end of the current month, so the sale banner never goes stale
  function tick() {
    const n = new Date(), end = new Date(n.getFullYear(), n.getMonth() + 1, 0, 23, 59, 59), d = Math.max(0, end - n) / 1000;
    const v = [Math.floor(d / 86400), Math.floor(d % 86400 / 3600), Math.floor(d % 3600 / 60), Math.floor(d % 60)];
    ["tD", "tH", "tM", "tS"].forEach((id, i) => ($("#" + id).textContent = String(v[i]).padStart(2, "0")));
  }
  let timer = null; const run = () => { clearInterval(timer); if (!document.hidden) { tick(); timer = setInterval(tick, 1000); } };
  document.addEventListener("visibilitychange", run); run();

  L.onLang = L.onLang || []; L.onLang.push(() => { renderGrid(); renderReviews(); L.compare.bar(); L.cartUI.render(); L.refresh(); pickLayer($(".lb.on") ? +$(".lb.on").dataset.l : 1); $("#explode").textContent = L.t($("#layerSvg").classList.contains("ex") ? "collapse" : "explode"); });
  const th = L.storage.get("lunara_theme", null); if (th) document.documentElement.dataset.theme = th;
  L.cartUI.init(); L.quiz.init(); L.compare.init(); L.scene.init();
  const lang = L.storage.get("lunara_lang", "en"); if (lang !== "en") L.setLang(lang); else { renderGrid(); renderReviews(); }
  L.refresh(); pickLayer(1);
  const io = "IntersectionObserver" in g ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.1 }) : null;
  $$(".reveal").forEach(el => (io ? io.observe(el) : el.classList.add("in")));
})(window);
