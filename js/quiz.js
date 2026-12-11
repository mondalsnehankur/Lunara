/* quiz.js: 4-question "find your mattress" dialog. */
(function (g) {
  const L = g.Lunara, $ = s => document.querySelector(s), KEYS = ["pos", "wt", "feel", "pri"];
  let step = 0, ans = {};
  function render() {
    const Q = L.dict[L.lang].quiz, b = $("#quizBody");
    if (step < Q.length) {
      b.innerHTML = `<p class="eyebrow">${L.t("q_of", { n: step + 1, m: Q.length })}</p><div class="bar" aria-hidden="true"><i style="width:${(step / Q.length) * 100}%"></i></div><h2 id="quizTitle">${Q[step].q}</h2>
        <div class="opts">${Q[step].o.map((o, i) => `<button class="opt" data-v="${i}">${o}</button>`).join("")}</div>`;
    } else {
      const p = L.recommend(ans);
      b.innerHTML = `<p class="eyebrow">${L.t("your_match")}</p><h2 id="quizTitle">${L.views.esc(p.name)}</h2>
        <svg class="rec" viewBox="0 0 400 240" aria-hidden="true" style="${L.views.style(L.PALETTES[p.pal].c)}"><use href="#mat-${p.shape}"/></svg>
        <p>${L.t("match_p", { type: p.type, price: L.money(p.price), firm: p.firm })}</p>
        <div class="cta"><button class="btn primary" data-qadd="${p.id}">${L.t("add_cart")}</button><button class="btn ghost" id="retake">${L.t("retake")}</button></div>`;
      const r = $("#quiz").getBoundingClientRect(); L.ui.confetti(r.left + r.width / 2, r.top + 80);
    }
    const f = b.querySelector("button"); f && f.focus();
  }
  L.quiz = {
    open() { step = 0; ans = {}; render(); const d = $("#quiz"); if (!d.open) d.showModal(); },
    init() {
      const d = $("#quiz"); L.ui.backdropClose(d, () => d.close());
      d.addEventListener("click", e => {
        const o = e.target.closest(".opt"), a = e.target.closest("[data-qadd]");
        if (o) { ans[KEYS[step]] = +o.dataset.v; step++; render(); }
        else if (e.target.closest("#retake")) this.open();
        else if (a) { L.addToCart(+a.dataset.qadd, null, null, a); d.close(); L.cartUI.open(); }
        else if (e.target.closest("[data-close]")) d.close();
      });
      (L.onLang = L.onLang || []).push(() => { if (d.open) render(); });
    }
  };
})(window);
