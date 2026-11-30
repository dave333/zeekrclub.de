// Texter på test2.html, på tyska och engelska.
// Nycklarna matchar data-i18n / data-i18n-aria-attributen i test2.html.
const test2Translations = {
  de: {
    "banner.text": "🧪 Testseite – nicht live. Freier neuer Entwurf für den Hero-Bereich, im Stil von theinsidersnet.com.",
    "nav.membership": "Mitgliedschaft",
    "nav.founding": "Gründungsmitglieder",
    "nav.contact": "Kontakt",
    "nav.login": "Anmelden",
    "slide1.eyebrow": "★ Unabhängige Community",
    "slide1.heading": "Dein Zeekr. Deine Community.",
    "slide1.sub": "Der Treffpunkt für Zeekr-Fahrer in Deutschland – ehrlich, unabhängig und von Besitzern für Besitzer.",
    "slide1.cta1": "Mitglied werden",
    "slide1.cta2": "Mehr erfahren",
    "slide2.eyebrow": "★ Erfahrungen aus erster Hand",
    "slide2.heading": "Echte Antworten von echten Besitzern.",
    "slide2.sub": "Reichweite, Service, Kosten, Software-Updates – frag die Community, bevor du dich entscheidest.",
    "slide2.cta1": "Jetzt beitreten",
    "slide2.cta2": "Mehr erfahren",
    "slide3.eyebrow": "★ Gemeinsam unterwegs",
    "slide3.heading": "Mehr erleben mit deinem Zeekr.",
    "slide3.sub": "Treffen, Ausfahrten und Events in ganz Deutschland – kostenlos als Mitglied.",
    "slide3.cta1": "Jetzt beitreten",
    "slide3.cta2": "Mehr erfahren",
    "arrow.prev": "Vorherige Folie",
    "arrow.next": "Nächste Folie",
    "dot1": "Folie 1",
    "dot2": "Folie 2",
    "dot3": "Folie 3",
    "footer.text": "© 2026 Zeekr Club. Nicht offiziell mit Zeekr verbunden.",
    "footer.impressum": "Impressum",
    "footer.datenschutz": "Datenschutz",
    "footer.kontakt": "Kontakt"
  },
  en: {
    "banner.text": "🧪 Test page – not live. A free new hero design, in the style of theinsidersnet.com.",
    "nav.membership": "Membership",
    "nav.founding": "Founding Members",
    "nav.contact": "Contact",
    "nav.login": "Log in",
    "slide1.eyebrow": "★ Independent community",
    "slide1.heading": "Your Zeekr. Your community.",
    "slide1.sub": "The meeting place for Zeekr drivers in Germany – honest, independent, by owners for owners.",
    "slide1.cta1": "Become a member",
    "slide1.cta2": "Learn more",
    "slide2.eyebrow": "★ Firsthand experience",
    "slide2.heading": "Real answers from real owners.",
    "slide2.sub": "Range, service, costs, software updates – ask the community before you decide.",
    "slide2.cta1": "Join now",
    "slide2.cta2": "Learn more",
    "slide3.eyebrow": "★ Better together",
    "slide3.heading": "Get more out of your Zeekr.",
    "slide3.sub": "Meetups, drives and events all across Germany – free as a member.",
    "slide3.cta1": "Join now",
    "slide3.cta2": "Learn more",
    "arrow.prev": "Previous slide",
    "arrow.next": "Next slide",
    "dot1": "Slide 1",
    "dot2": "Slide 2",
    "dot3": "Slide 3",
    "footer.text": "© 2026 Zeekr Club. Not officially affiliated with Zeekr.",
    "footer.impressum": "Legal notice",
    "footer.datenschutz": "Privacy",
    "footer.kontakt": "Contact"
  }
};

const TEST2_DEFAULT_LANG = "de";

function test2GetSavedLang() {
  try {
    return localStorage.getItem("zeekr-lang");
  } catch (e) {
    return null;
  }
}

function test2SaveLang(lang) {
  try {
    localStorage.setItem("zeekr-lang", lang);
  } catch (e) {
    // localStorage kan vara blockerat, strunta i det då
  }
}

function test2ApplyLanguage(lang) {
  const dict = test2Translations[lang] || test2Translations[TEST2_DEFAULT_LANG];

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

  test2SaveLang(lang);
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    test2ApplyLanguage(btn.getAttribute("data-lang"));
  });
});

test2ApplyLanguage(test2GetSavedLang() || TEST2_DEFAULT_LANG);

// Bild-slider för test2.html. Byter både bakgrundsbild och den centrerade
// glas-kortets textinnehåll i takt, med pilar/punkter och autoplay.
(function () {
  const hero = document.getElementById("hero2");
  if (!hero) return;

  const slides = Array.from(hero.querySelectorAll(".hero2-slide"));
  const contents = Array.from(hero.querySelectorAll(".hero2-content"));
  const dots = Array.from(hero.querySelectorAll(".hero2-pdot"));
  const prevBtn = hero.querySelector(".hero2-arrow-prev");
  const nextBtn = hero.querySelector(".hero2-arrow-next");

  let current = 0;
  let timer = null;
  const INTERVAL_MS = 6500;

  function goTo(index) {
    const next = (index + slides.length) % slides.length;
    slides[current].classList.remove("is-active");
    contents[current].classList.remove("is-active");
    dots[current].classList.remove("is-active");
    current = next;
    slides[current].classList.add("is-active");
    contents[current].classList.add("is-active");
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

  // Första slidens innehåll ska synas direkt (CSS visar annars inget pga display:none)
  contents[0].classList.add("is-active");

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
