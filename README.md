# Lunara Sleep: Premium Mattress Store (frontend demo)

Plain HTML5, CSS3 and vanilla JavaScript. No backend, no frameworks. All data is sample data.

## Run
Open `index.html` in a browser, or serve the folder (`python3 -m http.server`).

## Build and test
```
node scripts/build.js              # static first paint, stub pages, dist/lunara-preview.html (single file)
node --test tests/logic.test.js    # pricing, cart, coupon, quiz and translation checks
```

## Structure
| Path | Purpose |
|---|---|
| `index.html` + stub pages | Home is built. Shop, Product, Cart, Wishlist, Login, Register, Checkout, About, Contact and How it works are placeholders. |
| `css/base.css` | Colour tokens (light and dark), reset, typography, utilities |
| `css/components.css` | Buttons, cards, dialogs, cart drawer, chips, bars |
| `css/home.css` | Homepage sections and the animated bedroom scene |
| `js/data.js` | Sample products, sizes, colours, reviews, coupons |
| `js/store.js` | Pricing, cart, coupon and quiz logic (no DOM, unit tested) |
| `js/i18n.js` | English and Hindi strings |
| `js/views.js` | HTML renderers, also used at build time so products show without JavaScript |
| `js/ui.js`, `cart-ui.js`, `quiz.js`, `compare.js`, `scene.js`, `main.js` | Behaviour, one file per feature |

## Known limits (honest list)
- Product images are drawn illustrations. Replace them with real photos before launch.
- Reviews, ratings, delivery times and the warranty are sample content.
- Only the homepage is built. Other pages are placeholders.
- Product names are not translated; interface text is.
- Not yet checked: Safari, Firefox, screen readers, real devices.
