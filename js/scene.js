/* scene.js: hero bedroom. The sky shifts from night to dawn as you scroll; a button forces day or night. */
(function (g) {
  const L = g.Lunara, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  let mode = "auto", userPaused = false;
  function setSky(p) {
    const sc = $(".scene");
    sc.style.setProperty("--sk1", `rgb(${mix([8, 12, 40], [120, 170, 230], p)})`); sc.style.setProperty("--sk2", `rgb(${mix([45, 58, 120], [255, 205, 150], p)})`);
    $(".stars").style.opacity = 1 - p; $(".moon").style.opacity = 1 - p;
    const s = $(".sun"); s.style.opacity = p; s.style.transform = `translateY(${(1 - p) * 60}px)`;
    $(".birds").style.opacity = p > 0.6 ? (p - 0.6) / 0.4 : 0;
    $$(".nightfx,.lampfx").forEach(e => (e.style.opacity = 1 - p)); // moonbeam, dark room and lamp all follow the sky
  }
  function onScroll() { if (mode === "auto") { const h = document.documentElement.scrollHeight - g.innerHeight; setSky(h > 0 ? Math.min(1, (g.scrollY / h) * 1.5) : 0); } }
  L.scene = {
    labels() { $("#dayBtn").textContent = L.t(mode === "day" ? "to_night" : "to_day"); $("#sceneCtl").textContent = L.t(userPaused ? "play" : "pause"); },
    init() {
      let ticking = false;
      g.addEventListener("scroll", () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; onScroll(); }); }, { passive: true });
      $("#dayBtn").addEventListener("click", () => { mode = mode === "day" ? "night" : "day"; setSky(mode === "day" ? 1 : 0); this.labels(); });
      $("#sceneCtl").addEventListener("click", e => { userPaused = !userPaused; $("#scene").classList.toggle("paused", userPaused); e.currentTarget.setAttribute("aria-pressed", userPaused); this.labels(); });
      if ("IntersectionObserver" in g) new IntersectionObserver(es => es.forEach(x => $("#scene").classList.toggle("offscreen", !x.isIntersecting))).observe($("#scene"));
      (L.onLang = L.onLang || []).push(() => this.labels()); onScroll(); this.labels();
    }
  };
})(window);
