// Texter på test1.html, på tyska och engelska.
// Nycklarna matchar data-i18n / data-i18n-aria-attributen i test1.html.
const test1Translations = {
  de: {
    "banner.text": "🧪 Testseite – nicht live. Layout-Kopie der Startseite von theinsidersnet.com, angepasst für Zeekr Club. Text ist direkt anklickbar und bearbeitbar (wird lokal in deinem Browser gespeichert).",
    "nav.membership": "Mitgliedschaft",
    "nav.founding": "Gründungsmitglieder",
    "nav.contact": "Kontakt",
    "nav.login": "Anmelden",
    "slide1.heading": "Gemeinsam sind wir stärker.",
    "slide1.sub": "Lade Freunde und andere Zeekr-Fans ein, Teil unserer unabhängigen Community zu werden.",
    "slide1.cta1": "Freunde einladen",
    "slide2.heading": "Deine Stimme zählt.",
    "slide2.sub": "Werde Teil der Community und gib der Zeekr-Besitzer-Perspektive in Deutschland mehr Gewicht.",
    "slide2.cta1": "Jetzt beitreten",
    "slide2.cta2": "Mehr erfahren",
    "slide3.heading": "Teile deine Erfahrung.",
    "slide3.sub": "Komm näher an die Modelle, die du liebst, und unterstütze sie auf eine neue, unterhaltsame Art.",
    "slide3.cta1": "Jetzt beitreten",
    "slide3.cta2": "Mehr erfahren",
    "slide4.heading": "Gestalte mit uns die Zukunft.",
    "slide4.sub": "Teile deine Meinung und hilf mit, Zeekr-Besitz in Deutschland jeden Tag ein bisschen besser zu machen.",
    "slide4.cta1": "Jetzt beitreten",
    "slide4.cta2": "Mehr erfahren",
    "slide5.heading": "Wir bringen Besitzer zusammen.",
    "slide5.sub": "Treffen, Erfahrungsaustausch und gemeinsame Aktionen – organisiert von und für die Community.",
    "slide5.cta1": "Jetzt beitreten",
    "slide5.cta2": "Mehr erfahren",
    "slide6.heading": "Teile deine Bewertung.",
    "slide6.sub": "Hilf anderen Besitzern und Interessierten dabei, bessere Entscheidungen zu treffen.",
    "slide6.cta1": "Jetzt beitreten",
    "slide6.cta2": "Mehr erfahren",
    "slide7.heading": "Erlebe mehr mit deinem Zeekr.",
    "slide7.sub": "Exklusive Aktionen, Testfahrten und Community-Events – kostenlos als Mitglied.",
    "slide7.cta1": "Jetzt beitreten",
    "slide7.cta2": "Mehr erfahren",
    "arrow.prev": "Vorherige Folie",
    "arrow.next": "Nächste Folie",
    "dot1": "Folie 1",
    "dot2": "Folie 2",
    "dot3": "Folie 3",
    "dot4": "Folie 4",
    "dot5": "Folie 5",
    "dot6": "Folie 6",
    "dot7": "Folie 7",
    "scrollhint": "Nach unten scrollen",
    "below.text": "Ab hier geht die Seite wie gewohnt weiter (Vorteile, Schritte, FAQ …) – dieser Test betrifft nur den Slider-Bereich oben.",
    "footer.text": "© 2026 Zeekr Club. Nicht offiziell mit Zeekr verbunden.",
    "footer.impressum": "Impressum",
    "footer.datenschutz": "Datenschutz",
    "footer.kontakt": "Kontakt"
  },
  en: {
    "banner.text": "🧪 Test page – not live. Homepage layout copied from theinsidersnet.com, adapted for Zeekr Club. Text is clickable and editable directly on the page (saved locally in your browser).",
    "nav.membership": "Membership",
    "nav.founding": "Founding Members",
    "nav.contact": "Contact",
    "nav.login": "Log in",
    "slide1.heading": "Together we're stronger.",
    "slide1.sub": "Invite friends and other Zeekr fans to join our independent community.",
    "slide1.cta1": "Invite friends",
    "slide2.heading": "Your voice counts.",
    "slide2.sub": "Join the community and give the Zeekr owner perspective in Germany more weight.",
    "slide2.cta1": "Join now",
    "slide2.cta2": "Learn more",
    "slide3.heading": "Share your experience.",
    "slide3.sub": "Get closer to the models you love and support them in a new, fun way.",
    "slide3.cta1": "Join now",
    "slide3.cta2": "Learn more",
    "slide4.heading": "Help shape the future.",
    "slide4.sub": "Share your opinion and help make Zeekr ownership in Germany a little better every day.",
    "slide4.cta1": "Join now",
    "slide4.cta2": "Learn more",
    "slide5.heading": "We bring owners together.",
    "slide5.sub": "Meetups, shared experiences and joint activities – organized by and for the community.",
    "slide5.cta1": "Join now",
    "slide5.cta2": "Learn more",
    "slide6.heading": "Share your review.",
    "slide6.sub": "Help other owners and people interested in Zeekr make better decisions.",
    "slide6.cta1": "Join now",
    "slide6.cta2": "Learn more",
    "slide7.heading": "Get more out of your Zeekr.",
    "slide7.sub": "Exclusive offers, test drives and community events – free as a member.",
    "slide7.cta1": "Join now",
    "slide7.cta2": "Learn more",
    "arrow.prev": "Previous slide",
    "arrow.next": "Next slide",
    "dot1": "Slide 1",
    "dot2": "Slide 2",
    "dot3": "Slide 3",
    "dot4": "Slide 4",
    "dot5": "Slide 5",
    "dot6": "Slide 6",
    "dot7": "Slide 7",
    "scrollhint": "Scroll down",
    "below.text": "From here the page continues as usual (benefits, steps, FAQ …) – this test only covers the slider area above.",
    "footer.text": "© 2026 Zeekr Club. Not officially affiliated with Zeekr.",
    "footer.impressum": "Legal notice",
    "footer.datenschutz": "Privacy",
    "footer.kontakt": "Contact"
  }
};

const TEST1_DEFAULT_LANG = "de";
const TEST1_EDIT_PREFIX = "test1-edit:";

function test1GetSavedLang() {
  try {
    return localStorage.getItem("zeekr-lang");
  } catch (e) {
    return null;
  }
}

function test1SaveLang(lang) {
  try {
    localStorage.setItem("zeekr-lang", lang);
  } catch (e) {
    // localStorage kan vara blockerat, strunta i det då
  }
}

// Egna redigeringar sparas per språk, så att de inte skrivs över när man byter DE/EN
function test1GetEdit(lang, key) {
  try {
    return localStorage.getItem(TEST1_EDIT_PREFIX + lang + ":" + key);
  } catch (e) {
    return null;
  }
}

function test1SaveEdit(lang, key, value) {
  try {
    localStorage.setItem(TEST1_EDIT_PREFIX + lang + ":" + key, value);
  } catch (e) {
    // localStorage kan vara blockerat, strunta i det då
  }
}

function test1ApplyLanguage(lang) {
  const dict = test1Translations[lang] || test1Translations[TEST1_DEFAULT_LANG];

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const saved = test1GetEdit(lang, key);
    if (saved !== null) {
      el.textContent = saved;
    } else if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  test1SaveLang(lang);
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    test1ApplyLanguage(btn.getAttribute("data-lang"));
  });
});

let test1CurrentLang = test1GetSavedLang() || TEST1_DEFAULT_LANG;
test1ApplyLanguage(test1CurrentLang);

// Gör rubriker, brödtext och knapptext redigerbara direkt på sidan.
// Ändringar sparas live i webbläsaren (localStorage) per språk - inget skickas till en server.
(function setupEditableText() {
  document.querySelectorAll(".is-editable").forEach((el) => {
    el.setAttribute("contenteditable", "true");
    el.setAttribute("spellcheck", "false");

    // Knapparna är <a>-element - under redigering ska klick inte navigera iväg
    if (el.tagName === "A") {
      el.addEventListener("click", (e) => e.preventDefault());
    }

    el.addEventListener("input", () => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const lang = document.querySelector(".lang-btn.active")?.getAttribute("data-lang") || test1CurrentLang;
      test1SaveEdit(lang, key, el.textContent);
    });
  });
})();

// Enkel bild-slider för test1.html (startsidans hero).
// Roterar automatiskt, kan styras med pilar/punkter, pausar vid hover/fokus.
(function () {
  const hero = document.getElementById("insider-hero");
  if (!hero) return;

  const slides = Array.from(hero.querySelectorAll(".insider-slide"));
  const dots = Array.from(hero.querySelectorAll(".insider-dot"));
  const prevBtn = hero.querySelector(".insider-arrow-prev");
  const nextBtn = hero.querySelector(".insider-arrow-next");

  let current = 0;
  let timer = null;
  const INTERVAL_MS = 6000;

  function goTo(index) {
    const next = (index + slides.length) % slides.length;
    slides[current].classList.remove("is-active");
    dots[current].classList.remove("is-active");
    current = next;
    slides[current].classList.add("is-active");
    dots[current].classList.add("is-active");
  }

  function next() {
    goTo(current + 1);
  }

  function prev() {
    goTo(current - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    timer = setInterval(next, INTERVAL_MS);
  }

  function stopAutoplay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  nextBtn.addEventListener("click", () => {
    next();
    restartAutoplay();
  });

  prevBtn.addEventListener("click", () => {
    prev();
    restartAutoplay();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goTo(Number(dot.dataset.goto));
      restartAutoplay();
    });
  });

  // Pausa autoplay medan man redigerar text eller bara hovrar över slidern
  hero.addEventListener("mouseenter", stopAutoplay);
  hero.addEventListener("mouseleave", startAutoplay);
  hero.addEventListener("focusin", stopAutoplay);
  hero.addEventListener("focusout", startAutoplay);

  startAutoplay();
})();
