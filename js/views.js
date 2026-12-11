/* views.js: pure HTML renderers (strings in, strings out). Also used at build time for the static first paint. */
(function (g) {
  const L = (g.Lunara = g.Lunara || {});
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const style = c => `--l1:${c[0]};--l2:${c[1]};--l3:${c[2]}`;
  L.views = {
    esc, style,
    card(p, st) {
      const size = st.size[p.id] || "queen", pi = st.pal[p.id] ?? p.pal, price = L.price(p, size), liked = st.wish.includes(p.id);
      const sw = L.PALETTES.map((x, i) => `<button class="sw${i === pi ? " on" : ""}" data-pal="${i}" data-id="${p.id}" aria-pressed="${i === pi}" aria-label="${esc(x.name)}" style="--c:${x.c[1]}"></button>`).join("");
      const sizes = L.SIZES.map(s => `<option value="${s.id}"${s.id === size ? " selected" : ""}>${s.label} (${s.dim})</option>`).join("");
      return `<article class="card" data-id="${p.id}"><div class="card-media"><span class="badge">${esc(p.badge)}</span>
<button class="wish-btn${liked ? " on" : ""}" data-id="${p.id}" aria-pressed="${liked}" aria-label="${esc(L.t("save_wish", { name: p.name }))}"><svg width="20" height="20" aria-hidden="true"><use href="#i-heart"/></svg></button>
<a class="card-link" data-stub href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true"><svg class="mat" viewBox="0 0 400 240" aria-hidden="true" style="${style(L.PALETTES[pi].c)}"><use href="#mat-${p.shape}"/></svg></a>
<div class="swatches" role="group" aria-label="${esc(L.t("cover_colour"))}">${sw}</div></div>
<div class="card-body"><p class="type">${esc(p.type)}</p><h3><a data-stub href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
<p class="rate">★ ${p.rating} <span>${L.t("reviews_n", { n: p.reviews })}</span></p>
<p class="price"><b>${L.money(price)}</b><s>${L.money(L.mrp(p, size))}</s><em>${L.t("off", { n: L.discountPct(p) })}</em></p>
<p class="night-cost">${L.t("per_night", { n: Math.round(price / 3650) })}</p>
<div class="card-tools"><label class="sr" for="size${p.id}">${L.t("size")}</label><select class="size" id="size${p.id}" data-id="${p.id}">${sizes}</select>
<label class="cmp"><input type="checkbox" data-cmp="${p.id}"${st.cmp.includes(p.id) ? " checked" : ""}> ${L.t("compare")}</label></div>
<button class="btn primary add-btn" data-id="${p.id}">${L.t("add")}</button></div></article>`;
    },
    cartLine(l) {
      const p = L.byId(l.id), k = L.lineKey(l), sz = L.size(l.size);
      return `<div class="line"><svg viewBox="0 0 400 240" aria-hidden="true" style="${style(L.PALETTES[l.pal].c)}"><use href="#mat-${p.shape}"/></svg>
<div><b>${esc(p.name)}</b><span>${sz.label} · ${esc(L.PALETTES[l.pal].name)}</span><span>${L.money(L.price(p, l.size))}</span>
<div class="qty"><button data-act="dec" data-k="${k}" aria-label="${L.t("qty_dec")}">−</button><output aria-live="polite">${l.qty}</output><button data-act="inc" data-k="${k}" aria-label="${L.t("qty_inc")}">+</button><button class="rm" data-act="rm" data-k="${k}">${L.t("remove")}</button></div></div></div>`;
    },
    chips(tag) {
      const tags = ["All", ...new Set(L.REVIEWS.flatMap(r => r.tags))];
      return tags.map(t => `<button class="chip${t === tag ? " on" : ""}" data-tag="${esc(t)}" aria-pressed="${t === tag}">${t === "All" ? L.t("tag_all") : esc(t)}</button>`).join("");
    },
    reviews(tag) {
      return L.REVIEWS.filter(r => tag === "All" || r.tags.includes(tag)).map(r => `<article class="rev"><p class="rate" aria-label="${r.r} out of 5">${"★".repeat(r.r)}${"☆".repeat(5 - r.r)}</p><p>“${esc(r.t)}”</p><p class="who"><b>${esc(r.n)}</b>, ${esc(r.city)} <span class="ver">${L.t("sample_review")}</span></p></article>`).join("");
    },
    compare(ps) {
      const m = v => `<div class="meter" role="img" aria-label="${v} / 5"><i style="width:${(v / 5) * 100}%"></i></div>`;
      const rows = [["r_price", p => L.money(p.price)], ["r_type", p => esc(p.type)], ["r_firm", p => m(p.firm)], ["r_cool", p => m(p.cool)], ["r_support", p => m(p.support)], ["r_rating", p => "★ " + p.rating], ["r_warranty", () => L.t("yrs10")]];
      return `<h2 id="cmpTitle">${L.t("cmp_title")}</h2><div class="tbl"><table><thead><tr><th></th>${ps.map(p => `<th scope="col">${esc(p.name)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${L.t(r[0])}</th>${ps.map(p => `<td>${r[1](p)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
