/* compare.js: pick up to 3 mattresses and compare them side by side. */
(function (g) {
  const L = g.Lunara, $ = s => document.querySelector(s);
  L.compare = {
    bar() {
      const n = L.state.cmp.length; $("#cmpBar").hidden = !n;
      $("#cmpText").textContent = L.t("selected", { n }) + (n < 2 ? " (" + L.t("pick2") + ")" : ""); $("#cmpGo").disabled = n < 2;
    },
    toggle(box) {
      const id = +box.dataset.cmp, c = L.state.cmp;
      if (box.checked && c.length >= 3) { box.checked = false; L.ui.toast(L.t("max3")); return; }
      L.state.cmp = box.checked ? [...c, id] : c.filter(x => x !== id); this.bar();
    },
    open() { $("#cmpBody").innerHTML = L.views.compare(L.state.cmp.map(L.byId)); $("#cmpDlg").showModal(); },
    clear() { L.state.cmp = []; document.querySelectorAll("[data-cmp]").forEach(c => (c.checked = false)); this.bar(); },
    init() { const d = $("#cmpDlg"); L.ui.backdropClose(d, () => d.close()); d.addEventListener("click", e => { if (e.target.closest("[data-close]")) d.close(); }); }
  };
})(window);
