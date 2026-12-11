/* build.js: static first paint, stub pages, and a single-file preview bundle.
   Usage: node scripts/build.js [outFile]   (default: dist/lunara-preview.html) */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), rd = f => fs.readFileSync(path.join(root, f), "utf8");
const JS = ["data", "store", "i18n", "views", "ui", "cart-ui", "quiz", "compare", "scene", "main"].map(n => `js/${n}.js`);

// 1. run the pure modules in a sandbox to render the first paint (no JavaScript needed to see products)
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
["data", "store", "i18n", "views"].forEach(n => vm.runInContext(rd(`js/${n}.js`), ctx));
const L = ctx.Lunara, st = { size: {}, pal: {}, wish: [], cmp: [] };
let html = rd("index.html");
const fill = (tag, inner) => { html = html.replace(new RegExp(`<!--${tag}-->[\\s\\S]*?<!--/${tag}-->`), () => `<!--${tag}-->${inner}<!--/${tag}-->`); };
fill("GRID", L.PRODUCTS.map(p => L.views.card(p, st)).join("\n"));
fill("CHIPS", L.views.chips("All")); fill("REVIEWS", L.views.reviews("All"));
fs.writeFileSync(path.join(root, "index.html"), html);

// 2. stub pages so no link ends in a 404
const stubs = { "shop.html": ["Shop", "Category tabs, filters (type, size, price, rating) and sorting."], "product.html": ["Product details", "Image gallery, size selector, specifications, reviews and add to cart."], "cart.html": ["Cart", "Full cart page with quantity updates and order summary."], "wishlist.html": ["Wishlist", "Your saved mattresses, with move to cart."], "login.html": ["Login", "Customer login form."], "register.html": ["Register", "Customer registration form."], "checkout.html": ["Checkout", "Address, delivery, demo payment and order confirmation."], "about.html": ["About us", "Our story, materials and sleep research."], "contact.html": ["Contact us", "Contact form, store address and support hours."], "how-it-works.html": ["How it works", "The 100-night trial, delivery, EMI and FAQ."] };
for (const [f, [t, d]] of Object.entries(stubs)) {
  fs.writeFileSync(path.join(root, f), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${t} | Lunara Sleep</title><link rel="stylesheet" href="css/base.css"><link rel="stylesheet" href="css/components.css"><link rel="stylesheet" href="css/home.css"></head><body><header class="nav"><a class="logo" href="index.html">Lunara</a></header><main class="stub"><p class="eyebrow">Coming in the next milestone</p><h1>${t}</h1><p>${d}</p><p><a class="btn primary" href="index.html">Back to home</a></p></main></body></html>\n`);
}

// 3. single-file preview bundle
const out = process.argv[2] || path.join(root, "dist", "lunara-preview.html"); fs.mkdirSync(path.dirname(out), { recursive: true });
const css = ["base", "components", "home"].map(n => rd(`css/${n}.css`)).join("\n");
let b = html.replace(/<link rel="stylesheet" href="css\/[^"]+">\n?/g, "").replace("</head>", () => `<style>${css}</style>\n</head>`);
b = b.replace(/<script src="js\/[^"]+"><\/script>\n?/g, "").replace("</body>", () => `<script>window.LUNARA_PREVIEW=true;\n${JS.map(rd).join("\n")}</script>\n</body>`);
fs.writeFileSync(out, b); console.log("built", out, Math.round(b.length / 1024) + " KB");
