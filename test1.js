// Texter på test1.html, på tyska och engelska.
// Nycklarna matchar data-i18n / data-i18n-aria-attributen i test1.html.
const test1Translations = {
  de: {
    "banner.text": "🧪 Testseite – nicht live. Layout-Entwurf für eine neue Startseite mit Bild-Slider (inspiriert von theinsidersnet.com).",
    "nav.membership": "Mitgliedschaft",
    "nav.founding": "Gründungsmitglieder",
    "nav.contact": "Kontakt",
    "nav.login": "Anmelden",
    "slide1.eyebrow": "ZEEKR CLUB DEUTSCHLAND",
    "slide1.heading": "Zeekr-Besitz – einfacher und mit mehr Freude.",
    "slide1.sub": "Schließe dich der unabhängigen Community für Zeekr-Besitzer in Deutschland an – für bessere Deals, ehrliche Erfahrungen und Menschen, die dein Auto genauso gut finden wie du.",
    "slide1.cta1": "Jetzt kostenlos beitreten",
    "slide1.cta2": "Mehr erfahren",
    "slide2.eyebrow": "DISCORD & FORUM",
    "slide2.heading": "Tausche dich mit echten Besitzern aus.",
    "slide2.sub": "Ehrliche Antworten, aktive Diskussionen und Menschen, die genauso begeistert von ihrem Zeekr sind wie du – jederzeit erreichbar.",
    "slide2.cta1": "Discord beitreten",
    "slide2.cta2": "Mehr erfahren",
    "slide3.eyebrow": "MITGLIEDER-VORTEILE",
    "slide3.heading": "Spare bei Versicherung, Laden & mehr.",
    "slide3.sub": "Wir verhandeln mit Partnern, damit du als Mitglied von besseren Konditionen profitierst – von Anfang an, ganz ohne versteckte Kosten.",
    "slide3.cta1": "Vorteile entdecken",
    "slide3.cta2": "Mehr erfahren",
    "arrow.prev": "Vorherige Folie",
    "arrow.next": "Nächste Folie",
    "dot1": "Folie 1",
    "dot2": "Folie 2",
    "dot3": "Folie 3",
    "scrollhint": "Nach unten scrollen",
    "below.text": "Ab hier geht die Seite wie gewohnt weiter (Vorteile, Schritte, FAQ …) – dieser Test betrifft nur den Slider-Bereich oben.",
    "footer.text": "© 2026 Zeekr Club. Nicht offiziell mit Zeekr verbunden.",
    "footer.impressum": "Impressum",
    "footer.datenschutz": "Datenschutz",
    "footer.kontakt": "Kontakt"
  },
  en: {
    "banner.text": "🧪 Test page – not live. Layout draft for a new homepage with an image slider (inspired by theinsidersnet.com).",
    "nav.membership": "Membership",
    "nav.founding": "Founding Members",
    "nav.contact": "Contact",
    "nav.login": "Log in",
    "slide1.eyebrow": "ZEEKR CLUB GERMANY",
    "slide1.heading": "Owning a Zeekr – made easier and more enjoyable.",
    "slide1.sub": "Join the independent community for Zeekr owners in Germany – for better deals, honest experiences, and people who love your car as much as you do.",
    "slide1.cta1": "Join for free now",
    "slide1.cta2": "Learn more",
    "slide2.eyebrow": "DISCORD & FORUM",
    "slide2.heading": "Connect with real owners.",
    "slide2.sub": "Honest answers, active discussions, and people just as enthusiastic about their Zeekr as you are – available anytime.",
    "slide2.cta1": "Join Discord",
    "slide2.cta2": "Learn more",
    "slide3.eyebrow": "MEMBER BENEFITS",
    "slide3.heading": "Save on insurance, charging & more.",
    "slide3.sub": "We negotiate with partners so that as a member you benefit from better deals – right from the start, with no hidden costs.",
    "slide3.cta1": "Discover benefits",
    "slide3.cta2": "Learn more",
    "arrow.prev": "Previous slide",
    "arrow.next": "Next slide",
    "dot1": "Slide 1",
    "dot2": "Slide 2",
    "dot3": "Slide 3",
    "scrollhint": "Scroll down",
    "below.text": "From here the page continues as usual (benefits, steps, FAQ …) – this test only covers the slider area above.",
    "footer.text": "© 2026 Zeekr Club. Not officially affiliated with Zeekr.",
    "footer.impressum": "Legal notice",
    "footer.datenschutz": "Privacy",
    "footer.kontakt": "Contact"
  }
};

const TEST1_DEFAULT_LANG = "de";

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

function test1ApplyLanguage(lang) {
  const dict = test1Translations[lang] || test1Translations[TEST1_DEFAULT_LANG];

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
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

test1ApplyLanguage(test1GetSavedLang() || TEST1_DEFAULT_LANG);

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

  hero.addEventListener("mouseenter", stopAutoplay);
  hero.addEventListener("mouseleave", startAutoplay);
  hero.addEventListener("focusin", stopAutoplay);
  hero.addEventListener("focusout", startAutoplay);

  startAutoplay();
})();
