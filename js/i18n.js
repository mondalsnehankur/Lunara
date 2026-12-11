/* i18n.js: English / Hindi strings. Elements use data-i18n="key"; scripts use L.t(key, vars). */
(function (g) {
  const L = (g.Lunara = g.Lunara || {});
  L.dict = {
    en: {
      nav_home: "Home", nav_shop: "Shop", nav_best: "Bestsellers", nav_about: "About", nav_contact: "Contact", nav_quiz: "Sleep Quiz", nav_wish: "Wishlist", nav_account: "Account",
      lead: "Handcrafted memory foam, orthopedic, spring and latex mattresses, engineered for deeper rest and tested for 100 nights at home.",
      cta1: "Shop mattresses", cta2: "View bestsellers", quizBand: "Not sure which one fits? Find your mattress in 30 seconds.", quizBandP: "Answer 4 quick questions about how you sleep.", quizBtn: "Start the sleep quiz", find_mine: "Find my mattress",
      h_cats: "Find your perfect feel", h_best: "Loved by sleepers", view_all: "View all products →", h_layers: "See what’s inside", h_rev: "Real sleep, real feedback", rev_note: "Sample reviews for this demo",
      sale: "Festive Sleep Sale", h_offer: "Save up to 29%, ends this month", offer_p: "Add code SLEEP10 in your cart for 10% more off.", d: "Days", h: "Hours", m: "Mins", s: "Secs",
      news_h: "Join the Lunara sleep club", news_p: "Sleep tips and early access to sales. No spam.", subscribe: "Subscribe", thanks: "Thanks for subscribing (demo)",
      add: "Add to cart", added: "Added to cart", compare: "Compare", compare_now: "Compare now", clear: "Clear", selected: "{n} selected", pick2: "pick at least 2", max3: "You can compare up to 3 mattresses",
      per_night: "About ₹{n} a night over the 10-year warranty", size: "Size", cover_colour: "Cover colour", save_wish: "Save {name} to wishlist", wish_saved: "Saved to wishlist", wish_removed: "Removed from wishlist",
      off: "{n}% off", reviews_n: "({n} reviews)", cart: "Your cart", cart_aria: "Cart, {n} items", cart_empty: "Your cart is empty. Add a mattress to get started.", close: "Close",
      subtotal: "Subtotal", discount: "Discount", total: "Total", checkout: "Checkout", coupon_ph: "Coupon code", apply: "Apply", coupon_ok: "Code {code} applied", coupon_bad: "That code is not valid.", remove: "Remove",
      qty_dec: "Decrease quantity", qty_inc: "Increase quantity", free_delivery: "Free delivery and setup. Taxes included.", sample_note: "Demo store: products, prices and reviews are sample data.", tag_all: "All", sample_review: "Sample review",
      q_of: "Question {n} of {m}", your_match: "Your match", retake: "Retake quiz", match_p: "{type} · {price} · firmness {firm}/5. Chosen for your sleeping style, weight and priorities.", add_cart: "Add to cart",
      cmp_title: "Compare mattresses", r_price: "Price", r_type: "Type", r_firm: "Firmness", r_cool: "Cooling", r_support: "Back support", r_rating: "Rating", r_warranty: "Warranty", yrs10: "10 years",
      pause: "Pause scene", play: "Play scene", to_day: "Switch to day", to_night: "Switch to night", soon: "This page is part of the next milestone", theme_aria: "Switch between light and dark theme", lang_aria: "Switch language",
      layer1: "Cooling cover", layer2: "Comfort layer", layer3: "Support core", explode: "Explode layers", collapse: "Close layers",
      layer1_t: "Quilted breathable cotton with a cooling gel top that pulls heat away so you stay comfortable.", layer2_t: "Contouring foam that relieves pressure on shoulders and hips without feeling stuck.", layer3_t: "High-density base foam that keeps your spine aligned and stops the mattress from sagging.",
      quiz: [
        { q: "How do you usually sleep?", o: ["On my side", "On my back", "On my stomach", "I move around"] },
        { q: "What is your body weight?", o: ["Under 60 kg", "60 to 90 kg", "Over 90 kg"] },
        { q: "How should it feel?", o: ["Soft", "Medium", "Firm"] },
        { q: "What matters most?", o: ["Back support", "Cooler sleep", "Lower price", "Eco-friendly"] }
      ]
    },
    hi: {
      nav_home: "होम", nav_shop: "दुकान", nav_best: "बेस्टसेलर", nav_about: "हमारे बारे में", nav_contact: "संपर्क", nav_quiz: "स्लीप क्विज़", nav_wish: "विशलिस्ट", nav_account: "खाता",
      lead: "हाथ से तैयार मेमोरी फोम, ऑर्थोपेडिक, स्प्रिंग और लेटेक्स गद्दे, गहरी नींद के लिए बने और घर पर 100 रातों तक आज़माए गए।",
      cta1: "गद्दे देखें", cta2: "बेस्टसेलर देखें", quizBand: "पक्का नहीं? 30 सेकंड में अपना गद्दा खोजें", quizBandP: "आप कैसे सोते हैं, इस बारे में 4 छोटे सवालों के जवाब दें।", quizBtn: "स्लीप क्विज़ शुरू करें", find_mine: "मेरा गद्दा खोजें",
      h_cats: "अपना परफेक्ट गद्दा चुनें", h_best: "ग्राहकों के पसंदीदा", view_all: "सभी उत्पाद देखें →", h_layers: "अंदर से देखें", h_rev: "असली नींद, असली राय", rev_note: "इस डेमो के लिए नमूना समीक्षाएँ",
      sale: "त्योहारी स्लीप सेल", h_offer: "29% तक बचाएँ, इसी महीने खत्म", offer_p: "कार्ट में कोड SLEEP10 डालें और 10% और छूट पाएँ।", d: "दिन", h: "घंटे", m: "मिनट", s: "सेकंड",
      news_h: "लुनारा स्लीप क्लब से जुड़ें", news_p: "नींद के सुझाव और सेल की पहली जानकारी। कोई स्पैम नहीं।", subscribe: "सब्सक्राइब करें", thanks: "सब्सक्राइब करने के लिए धन्यवाद (डेमो)",
      add: "कार्ट में जोड़ें", added: "कार्ट में जोड़ा गया", compare: "तुलना करें", compare_now: "अभी तुलना करें", clear: "हटाएँ", selected: "{n} चुने गए", pick2: "कम से कम 2 चुनें", max3: "आप अधिकतम 3 गद्दों की तुलना कर सकते हैं",
      per_night: "10 साल की वारंटी में लगभग ₹{n} प्रति रात", size: "साइज़", cover_colour: "कवर का रंग", save_wish: "{name} को विशलिस्ट में सहेजें", wish_saved: "विशलिस्ट में सहेजा गया", wish_removed: "विशलिस्ट से हटाया गया",
      off: "{n}% छूट", reviews_n: "({n} समीक्षाएँ)", cart: "आपका कार्ट", cart_aria: "कार्ट, {n} आइटम", cart_empty: "आपका कार्ट खाली है। शुरू करने के लिए कोई गद्दा जोड़ें।", close: "बंद करें",
      subtotal: "उप-योग", discount: "छूट", total: "कुल", checkout: "चेकआउट", coupon_ph: "कूपन कोड", apply: "लागू करें", coupon_ok: "कोड {code} लागू हुआ", coupon_bad: "यह कोड मान्य नहीं है।", remove: "हटाएँ",
      qty_dec: "मात्रा घटाएँ", qty_inc: "मात्रा बढ़ाएँ", free_delivery: "मुफ़्त डिलीवरी और सेटअप। टैक्स शामिल।", sample_note: "यह एक डेमो स्टोर है: उत्पाद, कीमतें और समीक्षाएँ नमूना डेटा हैं।", tag_all: "सभी", sample_review: "नमूना समीक्षा",
      q_of: "प्रश्न {n} / {m}", your_match: "आपके लिए सही", retake: "दोबारा क्विज़ करें", match_p: "{type} · {price} · सख़्ती {firm}/5। आपके सोने के तरीके, वज़न और प्राथमिकताओं के हिसाब से चुना गया।", add_cart: "कार्ट में जोड़ें",
      cmp_title: "गद्दों की तुलना", r_price: "कीमत", r_type: "प्रकार", r_firm: "सख़्ती", r_cool: "ठंडक", r_support: "पीठ का सहारा", r_rating: "रेटिंग", r_warranty: "वारंटी", yrs10: "10 साल",
      pause: "सीन रोकें", play: "सीन चलाएँ", to_day: "दिन करें", to_night: "रात करें", soon: "यह पेज अगले चरण में बनेगा", theme_aria: "लाइट और डार्क थीम बदलें", lang_aria: "भाषा बदलें",
      layer1: "कूलिंग कवर", layer2: "कम्फर्ट लेयर", layer3: "सपोर्ट कोर", explode: "परतें खोलें", collapse: "परतें बंद करें",
      layer1_t: "हवादार रज़ाईदार कॉटन और ऊपर कूलिंग जेल, जो गर्मी खींचकर आपको आरामदायक रखता है।", layer2_t: "शरीर के आकार में ढलने वाला फोम, जो कंधों और कूल्हों का दबाव कम करता है।", layer3_t: "ऊँची घनत्व वाला बेस फोम, जो रीढ़ को सीधा रखता है और गद्दे को धँसने से बचाता है।",
      quiz: [
        { q: "आप आमतौर पर कैसे सोते हैं?", o: ["करवट लेकर", "पीठ के बल", "पेट के बल", "बार-बार करवट बदलता/बदलती हूँ"] },
        { q: "आपका वज़न कितना है?", o: ["60 किलो से कम", "60 से 90 किलो", "90 किलो से ज़्यादा"] },
        { q: "गद्दा कैसा महसूस होना चाहिए?", o: ["नरम", "मध्यम", "सख़्त"] },
        { q: "आपके लिए सबसे ज़रूरी क्या है?", o: ["पीठ का सहारा", "ठंडी नींद", "कम कीमत", "पर्यावरण के अनुकूल"] }
      ]
    }
  };
  L.lang = "en";
  L.t = (key, vars) => {
    let s = (L.dict[L.lang] && L.dict[L.lang][key]) || L.dict.en[key] || key;
    if (typeof s === "string" && vars) for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  };
  L.setLang = l => {
    L.lang = l;
    if (typeof document === "undefined") return;
    document.documentElement.lang = l;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = L.t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-attr]").forEach(el => { const [a, k] = el.dataset.i18nAttr.split(":"); el.setAttribute(a, L.t(k)); });
    (L.onLang || []).forEach(fn => fn());
  };
})(typeof window !== "undefined" ? window : globalThis);
