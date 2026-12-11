/* cart-ui.js: slide-in cart drawer. Uses a native <dialog>, so focus is trapped and Esc works. */
(function (g) {
  const L = g.Lunara, $ = s => document.querySelector(s);
  let opener = null;
  const slow = () => (g.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 280);
  L.cartUI = {
    render() {
      const lines = L.cart.lines(), box = $("#drawerItems");
      box.innerHTML = lines.length ? lines.map(L.views.cartLine).join("") : `<p class="empty">${L.t("cart_empty")}</p>`;
      const t = L.cart.totals(L.coupon);
      $("#sumSub").textContent = L.money(t.subtotal); $("#sumTotal").textContent = L.money(t.total);
      $("#sumDiscRow").hidden = !t.discount; $("#sumDisc").textContent = "−" + L.money(t.discount);
    },
    open() {
      const d = $("#drawer"); if (d.open) return;
      opener = document.activeElement; this.render(); d.showModal(); requestAnimationFrame(() => d.classList.add("in"));
    },
    close() {
      const d = $("#drawer"); d.classList.remove("in");
      setTimeout(() => { d.close(); opener && opener.focus && opener.focus(); }, slow());
    },
    init() {
      const d = $("#drawer");
      d.addEventListener("cancel", e => { e.preventDefault(); this.close(); });
      L.ui.backdropClose(d, () => this.close());
      $("#drawerClose").addEventListener("click", () => this.close());
      $("#couponForm").addEventListener("submit", e => {
        e.preventDefault(); const v = $("#couponIn").value.trim().toUpperCase(), msg = $("#couponMsg");
        if (!v) { L.coupon = ""; } else if (L.COUPONS[v]) { L.coupon = v; msg.textContent = L.t("coupon_ok", { code: v }); } else { msg.textContent = L.t("coupon_bad"); return; }
        if (!v) msg.textContent = ""; L.storage.set("lunara_coupon", L.coupon); this.render();
      });
      d.addEventListener("click", e => {
        const b = e.target.closest("[data-act]"); if (!b) return;
        const k = b.dataset.k, l = L.cart.lines().find(x => L.lineKey(x) === k), a = b.dataset.act;
        if (a === "inc") L.cart.setQty(k, l.qty + 1); if (a === "dec") L.cart.setQty(k, l.qty - 1); if (a === "rm") L.cart.remove(k);
        L.refresh(); this.render();
      });
    }
  };
})(window);
