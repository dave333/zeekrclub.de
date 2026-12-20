// Gemensam DE/EN-språkväxling för designentwurf-sidorna (start-ny, mitgliedschaft-ny, hjalp-ny).
// Fristående litet script – återanvänder INTE script.js eller dess dictionary,
// eftersom detta är en separat designprototyp som inte ska bero på den gamla sidans kod.
// Mönstret (data-i18n, localStorage-nyckel "zeekr-lang") är medvetet samma som på
// den riktiga sajten, så språkvalet känns konsekvent om besökaren växlar mellan dem.

const NY_DEFAULT_LANG = "de";

const nyTranslations = {
  de: {
    "nav.guide": "Guide",
    "nav.membership": "Mitgliedschaft",
    "nav.survey": "Umfrage",
    "nav.forum": "Forum",
    "nav.join": "Mitglied werden",
    "nav.joinShort": "Beitreten",

    "home.badge": "Start Q1 2027",
    "hero.eyebrow": "ZEEKR CLUB DEUTSCHLAND",
    "hero.heading": "Zeekr-Besitz – einfacher und mit mehr Freude.",
    "hero.subhtml": "Die Wahl des Autos ist eine der größeren Entscheidungen im Leben.<br><br>Vertrauen, Liebe zum Detail und echte Verantwortung sind die Grundlage für eine gute Eigentümererfahrung.<br><br>Durch eine Gemeinschaft verifizierter Besitzer teilen wir Erfahrungen, Wissen und Perspektiven. Gemeinsam schaffen wir bessere Voraussetzungen, um fundierte Entscheidungen zu treffen und uns während des gesamten Besitzes sicher zu fühlen.<br><br>Für uns, die besitzen.",
    "hero.cta": "Jetzt Mitglied werden",
    "hero.learnMore": "Mehr erfahren →",
    "hero.imageAlt": "Zeekr-SUV vor minimalistischer Architektur",

    "benefits.eyebrow": "Mitgliedschaft",
    "benefits.heading": "Das bringt dir die Mitgliedschaft",
    "benefits.card1.title": "Spare bei der Versicherung",
    "benefits.card1.text": "Wir verhandeln mit Partnern, damit du als Zeekr-Fahrer bessere Konditionen bekommst.",
    "benefits.card2.title": "Günstiger laden",
    "benefits.card2.text": "Profitiere von Rabatten auf öffentliches und privates Laden – entwickelt für den Alltag.",
    "benefits.card3.title": "Angebote für Reifen & Felgen",
    "benefits.card3.text": "Saisonreifen, Felgen und Zubehör zu Konditionen, die sich lohnen.",
    "benefits.card4.title": "Service & Fahrzeugpflege",
    "benefits.card4.text": "Von Aufbereitung bis Wartung: Vorteile bei ausgewählten Partnern.",
    "benefits.card5.title": "Eine starke Community",
    "benefits.card5.text": "Ehrliche Antworten von echten Besitzern – keine Verkaufsgespräche.",
    "benefits.card6.title": "Start 2027",
    "benefits.card6.text": "Wir befinden uns im Aufbau: Bis zum offiziellen Launch 2027 verhandeln wir Partnerschaften und bereiten alles vor, damit du von Anfang an profitierst.",

    "home.vorteile.heading": "Zeekr Club – Eine stärkere Stimme",
    "home.card1.title": "Eine starke Community",
    "home.card1.text": "Ehrliche Antworten von echten Besitzern auf Discord und im Forum – keine Verkaufsgespräche.",
    "home.card2.title": "Einfluss",
    "home.card2.text": "Garantien, Leasing, Software, Hardware und Zeit für dein Feedback.",
    "home.card3.title": "Club-Deals",
    "home.card3.text": "Ausgehandelte Rabatte auf Versicherung, Laden, Service sowie Reifen & Felgen.",

    "membership.eyebrow": "Zeekr Club Deutschland",
    "membership.title": "Mitgliedschaft",
    "membership.sub": "Alles, was du über die Mitgliedschaft wissen musst.",
    "membership.imageCaption": "Bildvorschlag · Interieur-Detail oder Ladevorgang, warmes Licht",
    "trust.item1": "🔒 100 % unabhängig – nicht von Zeekr betrieben",
    "trust.item2": "🤝 Von Besitzern, für Besitzer",
    "trust.item3": "💬 Aktive Community auf Discord & im Forum",

    "steps.eyebrow": "Ablauf",
    "steps.heading": "So wirst du Mitglied",
    "steps.item1.title": "Werde Mitglied",
    "steps.item1.text": "Tritt in weniger als einer Minute unserem Discord oder Forum bei.",
    "steps.item2.title": "Stell dich kurz vor",
    "steps.item2.text": "Erzähl uns, welchen Zeekr du fährst oder dir wünschst.",
    "steps.item3.title": "Genieße die Vorteile",
    "steps.item3.text": "Zugang zu Deals, Wissen und einer Community, die dich wirklich versteht.",

    "faq.eyebrow": "FAQ",
    "faq.heading": "Häufige Fragen",
    "faq.q1": "Ist Zeekr Club Deutschland offiziell von Zeekr?",
    "faq.a1": "Nein. Wir sind eine unabhängige, von Fans betriebene Community – das gibt uns die Freiheit, ehrlich zu sein.",
    "faq.q2": "Kostet die Mitgliedschaft etwas?",
    "faq.a2": "Wir arbeiten aktuell an unserem Mitgliedschaftsmodell – Details dazu veröffentlichen wir in Kürze.",
    "faq.q3": "Ich besitze noch keinen Zeekr – kann ich trotzdem beitreten?",
    "faq.a3": "Ja! Alle, die sich für die Marke interessieren, sind herzlich willkommen.",
    "faq.q4": "Wo findet die Community statt?",
    "faq.a4": "Hauptsächlich auf Discord und in unserem Forum unter zeekrforum.de.",
    "faq.q5": "Was passiert mit meinen Daten, wenn ich beitrete?",
    "faq.a5html": 'Wir sammeln nur das Nötigste. Details findest du in unserer <a href="datenschutz.html" class="underline hover:text-accent">Datenschutzerklärung</a>.',

    "guide.eyebrow": "Besitzer-Guide",
    "guide.heading": "160 Antworten rund um deinen Zeekr",
    "guide.sub": "Service, Laden, Garantie, die App und mehr – sortiert nach Modell. Durchsuchbar, zweisprachig und wächst ständig weiter.",
    "guide.searchPlaceholder": "z. B. Reifendruck, V2L, Garantie …",
    "guide.searchBtn": "Suchen",
    "guide.imageCaption": "Bildvorschlag · App-Nutzung neben dem Fahrzeug oder Cockpit-Detail",
    "guide.categoryLabel": "🔧 Service & Garantie · 9X",
    "guide.q1": "Wie oft muss mein Zeekr gewartet werden?",
    "guide.a1": "Die Wartungsintervalle richten sich nach dem Serviceplan in deinem Serviceheft oder der Zeekr-App (in der Regel alle 12 Monate oder 20.000 km, je nachdem was zuerst eintritt).",
    "guide.discordLink": "Hat das nicht geholfen? Frag die Community auf Discord →",
    "guide.forumLink": "💬 Im Forum fragen →",
    "guide.q2": "Kann ich externe Geräte über den 9X mit Strom versorgen (V2L)?",
    "guide.q3": "Wie lange ist die Fahrzeug- und Batteriegarantie?",
    "guide.lockedLabel": "🔒 Nur für Mitglieder",
    "guide.lockedQuestion": "Wie lade ich meinen 9X am schnellsten an einer Tesla-Supercharger-Station?",
    "guide.lockedAnswer": "Seit dem Software-Update unterstützt der 9X NACS-kompatible Supercharger ohne Adapter. Öffne vorher die Ladeklappe über die App, damit die Sitzungserkennung schneller greift und die Ladekurve optimal ausnutzt.",
    "guide.lockedCta": "Jetzt Mitglied werden →",

    "survey.eyebrow": "Deine Stimme zählt",
    "survey.heading": "Club-Umfrage",
    "survey.sub": "Hilf mit, den Zeekr Club mitzugestalten – in nur 2 Minuten.",
    "survey.exampleLabel": "Beispiel-Frage",
    "survey.exampleQuestion": "Was wäre dir am wichtigsten bei einer Zeekr-Club-Mitgliedschaft?",
    "survey.exampleOption1": "Günstigeres Laden",
    "survey.exampleOption2": "Bessere Versicherungskonditionen",
    "survey.exampleOption3": "Mehr Community-Events",
    "survey.loginNote": "Du musst angemeldet sein, um teilzunehmen.",
    "survey.loginCta": "Jetzt anmelden oder registrieren →",
    "survey.resultsEyebrow": "Ergebnisse",
    "survey.resultsHeading": "Was die Community sagt",
    "survey.resultsNote": "Beispielzahlen – echte Ergebnisse folgen, sobald genug Antworten vorliegen.",
    "survey.stat1Label": "Antworten bisher",
    "survey.stat2Value": "Laden",
    "survey.stat2Label": "Größter Wunsch",
    "survey.stat3Value": "4,2/5",
    "survey.stat3Label": "Ø Zufriedenheit",

    "footer.eyebrow": "Jetzt dabei sein",
    "footer.heading": "Werde Mitglied im Zeekr Club",
    "footer.sub": "Kein Spam, keine Kreditkarte nötig – in unter einer Minute dabei.",
    "footer.emailPlaceholder": "deine@email.de",
    "footer.submit": "Beitreten",
    "footer.copyright": "© 2026 Zeekr Club. Nicht offiziell mit Zeekr verbunden.",
    "banner.home": "Designentwurf – Testversion, nicht live. Ersetzt nicht die aktuelle Startseite.",
    "banner.membership": "Designentwurf – Testversion, nicht live. Ersetzt nicht die aktuelle Mitgliedschaft-Seite.",
    "banner.guide": "Designentwurf – Testversion, nicht live. Statische Beispielinhalte, keine echte Suche/Datenanbindung.",
    "banner.survey": "Designentwurf – Testversion, nicht live. Vereinfachter Entwurf, kein echter Umfrage-Wizard.",
  },
  en: {
    "nav.guide": "Guide",
    "nav.membership": "Membership",
    "nav.survey": "Survey",
    "nav.forum": "Forum",
    "nav.join": "Become a member",
    "nav.joinShort": "Join",

    "home.badge": "Launching Q1 2027",
    "hero.eyebrow": "ZEEKR CLUB GERMANY",
    "hero.heading": "Zeekr ownership – simpler and more fun.",
    "hero.subhtml": "Choosing a car is one of life's bigger decisions.<br><br>Trust, attention to detail, and genuine accountability are the foundation of a great ownership experience.<br><br>Through a community of verified owners, we share experiences, knowledge, and perspectives. Together we create better conditions for making well-informed decisions and feeling secure throughout the entire ownership journey.<br><br>For those of us who own.",
    "hero.cta": "Become a member",
    "hero.learnMore": "Learn more →",
    "hero.imageAlt": "Zeekr SUV in front of minimalist architecture",

    "benefits.eyebrow": "Membership",
    "benefits.heading": "What membership gets you",
    "benefits.card1.title": "Save on insurance",
    "benefits.card1.text": "We negotiate with partners to get Zeekr drivers better rates.",
    "benefits.card2.title": "Charge for less",
    "benefits.card2.text": "Enjoy discounts on public and home charging, built for everyday use.",
    "benefits.card3.title": "Deals on tires & wheels",
    "benefits.card3.text": "Seasonal tires, wheels and accessories at prices that make sense.",
    "benefits.card4.title": "Service & vehicle care",
    "benefits.card4.text": "From detailing to maintenance: perks with selected partners.",
    "benefits.card5.title": "A strong community",
    "benefits.card5.text": "Honest answers from real owners – no sales pitches.",
    "benefits.card6.title": "Launching 2027",
    "benefits.card6.text": "We're currently building: until our official launch in 2027, we're negotiating partnerships and laying the groundwork so you benefit from day one.",

    "home.vorteile.heading": "Zeekr Club – A stronger voice",
    "home.card1.title": "A strong community",
    "home.card1.text": "Honest answers from real owners on Discord and in the forum – no sales pitches.",
    "home.card2.title": "Impact",
    "home.card2.text": "Warranties, leasing, software, hardware & feedback time.",
    "home.card3.title": "Club deals",
    "home.card3.text": "Negotiated discounts on insurance, charging, servicing, and tires/rims.",

    "membership.eyebrow": "Zeekr Club Germany",
    "membership.title": "Membership",
    "membership.sub": "Everything you need to know about membership.",
    "membership.imageCaption": "Image suggestion · interior detail or charging moment, warm light",
    "trust.item1": "🔒 100% independent – not run by Zeekr",
    "trust.item2": "🤝 By owners, for owners",
    "trust.item3": "💬 Active community on Discord & our forum",

    "steps.eyebrow": "Process",
    "steps.heading": "How to become a member",
    "steps.item1.title": "Become a member",
    "steps.item1.text": "Join our Discord or forum in under a minute.",
    "steps.item2.title": "Introduce yourself",
    "steps.item2.text": "Tell us which Zeekr you drive or have your eye on.",
    "steps.item3.title": "Enjoy the benefits",
    "steps.item3.text": "Access deals, knowledge, and a community that truly gets it.",

    "faq.eyebrow": "FAQ",
    "faq.heading": "Frequently asked questions",
    "faq.q1": "Is Zeekr Club Germany official?",
    "faq.a1": "No. We're an independent, fan-run community – that's what lets us stay honest.",
    "faq.q2": "Does membership cost anything?",
    "faq.a2": "We're currently working out our membership model – details on that coming soon.",
    "faq.q3": "I don't own a Zeekr yet – can I still join?",
    "faq.a3": "Absolutely! Anyone interested in the brand is welcome.",
    "faq.q4": "Where does the community happen?",
    "faq.a4": "Mainly on Discord and our forum at zeekrforum.de.",
    "faq.q5": "What happens to my data if I join?",
    "faq.a5html": 'We only collect the essentials. Details are in our <a href="datenschutz.html" class="underline hover:text-accent">privacy policy</a>.',

    "guide.eyebrow": "Owner's Guide",
    "guide.heading": "160 answers about your Zeekr",
    "guide.sub": "Service, charging, warranty, the app and more – organised by model. Searchable, bilingual and growing all the time.",
    "guide.searchPlaceholder": "e.g. tire pressure, V2L, warranty …",
    "guide.searchBtn": "Search",
    "guide.imageCaption": "Image suggestion · using the app beside the car, or a cockpit detail",
    "guide.categoryLabel": "🔧 Service & Warranty · 9X",
    "guide.q1": "How often does my Zeekr need servicing?",
    "guide.a1": "Service intervals follow the manufacturer's schedule in your service book or the Zeekr app (usually every 12 months or 20,000 km, whichever comes first).",
    "guide.discordLink": "Didn't this help? Ask the community on Discord →",
    "guide.forumLink": "💬 Ask in the forum →",
    "guide.q2": "Can I power external devices from the 9X (V2L)?",
    "guide.q3": "How long is the vehicle and battery warranty?",
    "guide.lockedLabel": "🔒 Members only",
    "guide.lockedQuestion": "What's the fastest way to charge my 9X at a Tesla Supercharger?",
    "guide.lockedAnswer": "Since the latest software update, the 9X supports NACS-compatible Superchargers without an adapter. Open the charge port via the app beforehand so session detection kicks in faster and the charge curve is used optimally.",
    "guide.lockedCta": "Become a member →",

    "survey.eyebrow": "Your voice counts",
    "survey.heading": "Club survey",
    "survey.sub": "Help shape the Zeekr Club – in just 2 minutes.",
    "survey.exampleLabel": "Example question",
    "survey.exampleQuestion": "What would matter most to you in a Zeekr Club membership?",
    "survey.exampleOption1": "Cheaper charging",
    "survey.exampleOption2": "Better insurance rates",
    "survey.exampleOption3": "More community events",
    "survey.loginNote": "You need to be logged in to take part.",
    "survey.loginCta": "Log in or sign up →",
    "survey.resultsEyebrow": "Results",
    "survey.resultsHeading": "What the community says",
    "survey.resultsNote": "Example figures – real results follow once there are enough responses.",
    "survey.stat1Label": "Responses so far",
    "survey.stat2Value": "Charging",
    "survey.stat2Label": "Top request",
    "survey.stat3Value": "4.2/5",
    "survey.stat3Label": "Avg. satisfaction",

    "footer.eyebrow": "Join now",
    "footer.heading": "Become a member of Zeekr Club",
    "footer.sub": "No spam, no credit card needed – join in under a minute.",
    "footer.emailPlaceholder": "you@email.com",
    "footer.submit": "Join",
    "footer.copyright": "© 2026 Zeekr Club. Not officially affiliated with Zeekr.",
    "banner.home": "Design draft – test version, not live. Does not replace the current homepage.",
    "banner.membership": "Design draft – test version, not live. Does not replace the current membership page.",
    "banner.guide": "Design draft – test version, not live. Static sample content, no real search/data.",
    "banner.survey": "Design draft – test version, not live. Simplified draft, not the real survey wizard.",
  },
};

function nyGetSavedLang() {
  try {
    return localStorage.getItem("zeekr-lang");
  } catch (e) {
    return null;
  }
}

function nySaveLang(lang) {
  try {
    localStorage.setItem("zeekr-lang", lang);
  } catch (e) {
    // localStorage kan vara blockerat, strunta i det då
  }
}

function nyApplyLanguage(lang) {
  const dict = nyTranslations[lang] || nyTranslations[NY_DEFAULT_LANG];
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key]) el.setAttribute("alt", dict[key]);
  });

  document.querySelectorAll(".ny-lang-btn").forEach((btn) => {
    const active = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("text-accent", active);
    btn.classList.toggle("text-ink/40", !active);
  });

  nySaveLang(lang);
}

document.querySelectorAll(".ny-lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    nyApplyLanguage(btn.getAttribute("data-lang"));
  });
});

nyApplyLanguage(nyGetSavedLang() || NY_DEFAULT_LANG);
