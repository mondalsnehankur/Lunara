/* ui.js: small shared helpers (toast, confetti, fly-to-cart, dialogs). */
(function (g) {
  const L = g.Lunara, $ = s => document.querySelector(s);
  const reduce = () => g.matchMedia("(prefers-reduced-motion: reduce)").matches;
  L.ui = {
    toast(msg) {
      const t = $("#toast"); t.textContent = msg; t.classList.add("show");
      clearTimeout(L.ui._tid); L.ui._tid = setTimeout(() => t.classList.remove("show"), 2400);
    },
    confetti(x, y) {
      if (reduce()) return;
      const cols = ["#c9a574", "#7f94bd", "#8aa583", "#b9776d", "#f2c874"];
      for (let i = 0; i < 36; i++) {
        const d = document.createElement("i"); d.className = "cf"; d.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % 5]}`; document.body.appendChild(d);
        const a = Math.random() * Math.PI * 2, v = 80 + Math.random() * 160;
        d.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v + 160}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }],
          { duration: 1100 + Math.random() * 600, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => d.remove();
      }
    },
    fly(from) {
      const to = $("#cartBtn"); if (reduce() || !from || !to) return;
      const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), d = document.createElement("i");
      d.className = "fly"; d.style.cssText = `left:${a.left + a.width / 2}px;top:${a.top + a.height / 2}px`; document.body.appendChild(d);
      d.animate([{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(.2)`, opacity: 0.4 }], { duration: 700, easing: "ease-in" }).onfinish = () => d.remove();
    },
    // close a <dialog> when the dark backdrop is clicked
    backdropClose(dlg, close) {
      dlg.addEventListener("click", e => {
        const r = dlg.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
      });
    }
  };
})(window);
