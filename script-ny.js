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
    "nav.profile": "Mein Profil",
    "nav.verify": "E-Mail bestätigen",
    "nav.admin": "Statistik",
    "nav.logout": "Abmelden",
    "nav.login": "Anmelden",
    "nav.menuOpen": "Menü öffnen",
    "nav.menuClose": "Menü schließen",

    "home.badge": "Start Q1 2027",
    "hero.eyebrow": "ZEEKR CLUB DEUTSCHLAND",
    "hero.heading": "Vertrauen",
    "hero.subhtml": "Die Wahl eines Autos ist eine der größten finanziellen Entscheidungen im Leben.<br><br>Vertrauen, Liebe zum Detail und echte Verantwortung sind die Grundlage für eine gute Eigentümererfahrung.<br><br>Durch eine Gemeinschaft verifizierter Besitzer teilen wir Erfahrungen, Wissen und Perspektiven. Gemeinsam schaffen wir bessere Voraussetzungen, um fundierte Entscheidungen zu treffen und uns während des gesamten Besitzes sicher zu fühlen.<br><br>Für uns, die besitzen.",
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

    "home.vorteile.heading": "Zeekr Club – Mehr, als du von außen siehst",
    "home.card1.title": "Eine starke Community",
    "home.card1.text": "Antworten auf die Fragen, die online sonst niemand ehrlich beantwortet – sichtbar nur für Mitglieder.",
    "home.card2.title": "Einfluss",
    "home.card2.text": "Insider-Wissen zu Garantie, Leasing, Software und mehr, das wir nicht öffentlich teilen.",
    "home.card3.title": "Club-Deals",
    "home.card3.text": "Verhandelte Vorteile, die wir nur registrierten Mitgliedern zeigen.",

    "teaser.eyebrow": "Nur für Mitglieder",
    "teaser.heading": "Im Forum passiert mehr, als du siehst",
    "teaser.text": "Verifizierte Zeekr-Besitzer tauschen sich dort über Themen aus, die wir öffentlich nicht zeigen. Registriere dich, um mitzulesen.",
    "teaser.cta": "Jetzt registrieren",

    "membership.eyebrow": "Zeekr Club Deutschland",
    "membership.title": "Mitgliedschaft",
    "membership.sub": "Alles, was du über die Mitgliedschaft wissen musst.",
    "membership.imageAlt": "Ladekabel-Detail in warmem Licht",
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
    "guide.backBtn": "← Andere Modelle anzeigen",
    "guide.searchNoResults": "Keine Fragen gefunden. Versuche einen anderen Suchbegriff.",
    "guide.forumBodyIntro": "Frage von der Zeekr-Club-Hilfeseite:",
    "guide.lockedInline": "🔒 Nur für Mitglieder &ndash; <a href=\"login.html\" class=\"text-accent hover:underline\">jetzt anmelden oder registrieren</a>, um die volle Antwort zu sehen.",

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

    "kontakt.eyebrow": "Kontakt",
    "kontakt.heading": "Schreib uns",
    "kontakt.sub": "Schreib uns eine Nachricht – dein E-Mail-Programm öffnet sich mit allem schon ausgefüllt.",
    "kontakt.nameLabel": "Name",
    "kontakt.emailLabel": "Deine E-Mail-Adresse",
    "kontakt.messageLabel": "Nachricht",
    "kontakt.submit": "Senden",

    "legal.privacy.title": "Datenschutzerklärung",
    "legal.privacy.controller.heading": "Verantwortlicher",
    "legal.privacy.controller.text": 'Zeekr Club DE, siehe <a href="impressum.html" class="underline hover:text-accent">Impressum</a>. Fragen zum Datenschutz beantworten wir gerne über unser <a href="kontakt.html" class="underline hover:text-accent">Kontaktformular</a>.',
    "legal.privacy.hosting.heading": "Hosting",
    "legal.privacy.hosting.text": "Diese Website wird bei Inleed (Schweden) auf einem eigenen virtuellen Server gehostet. Beim Aufruf der Seite verarbeitet der Hosting-Anbieter automatisch technische Server-Logs (z. B. IP-Adresse, Zeitpunkt, aufgerufene Seite), um den Betrieb sicherzustellen. Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren Betrieb (Art. 6 Abs. 1 lit. f DSGVO).",
    "legal.privacy.storage.heading": "Lokale Speicherung im Browser",
    "legal.privacy.storage.text": "Diese Seite speichert technisch notwendige Daten lokal in deinem Browser (localStorage): deine Sprachauswahl (Deutsch/Englisch) und ob du den Cookie-Hinweis bereits gesehen hast. Wenn du dich einloggst, setzen wir außerdem ein technisch notwendiges Sitzungs-Cookie (HttpOnly, nur per HTTPS übertragen), damit du angemeldet bleibst. Es werden keine Tracking- oder Analyse-Cookies eingesetzt.",
    "legal.privacy.account.heading": "Registrierung & Mitgliederbereich",
    "legal.privacy.account.text": "Wenn du ein Konto erstellst, speichern wir deinen Namen, deine E-Mail-Adresse und ein gehashtes Passwort (nie im Klartext) auf unserem Server, um dir den Login zu ermöglichen. Optional kannst du außerdem dein Zeekr-Modell, deine Postleitzahl und Antworten zur Mitgliederumfrage hinterlegen – das hilft uns, die Community und unsere Verhandlungen mit Partnern besser auszurichten. Beim Login teilen wir deinen Namen und deine E-Mail-Adresse auch mit unserem Forum (zeekrforum.de, ebenfalls von uns betrieben), damit du dich dort automatisch anmelden kannst (Single Sign-on). Zur Absicherung gegen automatisierte Angriffe protokollieren wir vorübergehend IP-Adressen bei Login- und Registrierungsversuchen. Du kannst dein Konto und alle hinterlegten Daten jederzeit selbst über deine Profilseite dauerhaft löschen.",
    "legal.privacy.quickapply.heading": "Schnellanmeldung auf der Startseite",
    "legal.privacy.quickapply.text": "Über das kurze Formular auf der Startseite (Name, E-Mail, Postleitzahl, Modell) kannst du dein Interesse unverbindlich bekunden. Diese Angaben speichern wir zu internen Statistikzwecken und leiten sie an unser selbst gehostetes Workflow-Tool (n8n) weiter, das uns per E-Mail benachrichtigt. Registrierst du dich später mit derselben E-Mail-Adresse für ein vollständiges Konto, führen wir beide Angaben zusammen, damit du nicht doppelt erfasst wirst.",
    "legal.privacy.contact.heading": "Kontaktformular",
    "legal.privacy.contact.text": "Unser Kontaktformular öffnet dein eigenes E-Mail-Programm mit einer vorausgefüllten Nachricht an uns. Die Daten werden direkt per E-Mail übermittelt und nicht auf unserem Server gespeichert.",
    "legal.privacy.links.heading": "Externe Links",
    "legal.privacy.links.text": "Diese Seite verlinkt zu Discord und Facebook-Gruppen. Für die dortige Datenverarbeitung gelten die Datenschutzbestimmungen des jeweiligen Anbieters.",
    "legal.privacy.rights.heading": "Deine Rechte",
    "legal.privacy.rights.text": "Du hast das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung deiner Daten sowie auf Datenübertragbarkeit und Widerspruch. Die Löschung deines Kontos kannst du jederzeit selbst über die Profilseite vornehmen; für weitergehende Anfragen (z. B. Löschung deines Forenkontos) nutze unser Kontaktformular.",

    "legal.impressum.title": "Impressum",
    "legal.impressum.info.heading": "Angaben gemäß § 5 DDG",
    "legal.impressum.contact.heading": "Kontakt",
    "legal.impressum.contact.text": 'Am schnellsten erreichst du uns über unser <a href="kontakt.html" class="underline hover:text-accent">Kontaktformular</a>.',
    "legal.impressum.dispute.heading": "Streitschlichtung",
    "legal.impressum.dispute.text": 'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" class="underline hover:text-accent">ec.europa.eu/consumers/odr</a>. Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
    "legal.impressum.liability.heading": "Haftung für Inhalte",
    "legal.impressum.liability.text": "Als Betreiber dieser Seite bemühen wir uns um korrekte und aktuelle Inhalte, können jedoch keine Gewähr für Richtigkeit, Vollständigkeit und Aktualität übernehmen. Für Inhalte externer Links (z. B. Discord, Facebook) sind ausschließlich deren Betreiber verantwortlich.",

    "login.eyebrow": "Mitgliederbereich",
    "login.title": "Mitgliederbereich",
    "login.text": "Hier entsteht bald ein Mitgliederbereich mit exklusiven Dokumenten und Guides. Melde dich an oder erstelle ein Konto.",
    "login.welcomePrefix": "Angemeldet als",
    "login.logout": "Abmelden",
    "login.nameLabel": "Name",
    "login.namePlaceholder": "Max Mustermann",
    "login.emailLabel": "E-Mail",
    "login.emailPlaceholder": "max@beispiel.de",
    "login.passwordLabel": "Passwort",
    "login.passwordPlaceholder": "Mind. 8 Zeichen",
    "login.loginSubmit": "Anmelden",
    "login.registerSubmit": "Konto erstellen",
    "login.switchToRegisterPrompt": "Noch kein Konto?",
    "login.switchToRegisterLink": "Jetzt registrieren",
    "login.switchToLoginPrompt": "Schon ein Konto?",
    "login.switchToLoginLink": "Jetzt anmelden",
    "login.error.invalid_input": "Bitte alle Felder korrekt ausfüllen (Passwort mind. 8 Zeichen).",
    "login.error.invalid_credentials": "E-Mail oder Passwort ist falsch.",
    "login.error.email_taken": "Diese E-Mail-Adresse ist bereits registriert.",
    "login.error.too_many_attempts": "Zu viele Versuche. Bitte warte ein paar Minuten.",
    "login.error.generic": "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    "login.error.invalid_token": "Dieser Link ist ungültig oder abgelaufen.",
    "login.ssoPending": "Melde dich an oder registriere dich, um zum Forum weitergeleitet zu werden.",
    "login.needsVerify": "Bitte bestätige zuerst deine E-Mail-Adresse (wir haben dir einen Link geschickt), dann geht es automatisch weiter zum Forum.",
    "login.verifyError": "Der Bestätigungslink ist ungültig oder abgelaufen.",
    "login.unverifiedNote": "Du hast deine E-Mail-Adresse noch nicht bestätigt.",
    "login.resendVerification": "Bestätigungsmejl erneut senden",
    "login.resendVerificationSent": "Mejl verschickt! Schau in dein Postfach.",
    "login.forgotPasswordLink": "Passwort vergessen?",
    "login.forgotTitle": "Passwort zurücksetzen",
    "login.forgotText": "Gib deine E-Mail-Adresse ein. Falls ein Konto existiert, schicken wir dir einen Link zum Zurücksetzen.",
    "login.forgotSubmit": "Link senden",
    "login.forgotSent": "Falls ein Konto mit dieser E-Mail-Adresse existiert, haben wir dir einen Link zum Zurücksetzen gesendet. Schau in dein Postfach.",
    "login.backToLogin": "Zurück zur Anmeldung",

    "reset.title": "Neues Passwort festlegen",
    "reset.intro": "Wähle ein neues Passwort für dein Konto.",
    "reset.newPasswordLabel": "Neues Passwort",
    "reset.newPasswordPlaceholder": "Mind. 8 Zeichen",
    "reset.submit": "Passwort speichern",
    "reset.success": "Passwort gespeichert! Du bist jetzt angemeldet.",
    "reset.invalidToken": "Dieser Link ist ungültig oder abgelaufen. Fordere einen neuen an.",
    "reset.requestNewLink": "Neuen Link anfordern",
    "reset.goToProfile": "Zum Profil",

    "profile.welcomeHeading": "Willkommen im Zeekr Club!",
    "profile.welcomeIntro": "Deine E-Mail-Adresse ist bestätigt. Hier findest du alles, um direkt loszulegen.",
    "profile.fbHeading": "Unsere deutschen Facebook-Gruppen",
    "profile.fbText": "Hier teilen wir Neuigkeiten, stellen Fragen und tauschen Tipps und Erfahrungen aus. In der allgemeinen Gruppe geht es um alles rund um Zeekr. Für den 7X, 7GT, 8X und 9X gibt es eigene Modellgruppen.",
    "profile.discordHeading": "Discord",
    "profile.discordText": "Wir treffen uns jeden Abend um 20 Uhr auf Discord, um miteinander zu plaudern und Erfahrungen auszutauschen. Die App lässt sich auch auf dem Smartphone einfach bedienen.",
    "profile.discordBtn": "Jetzt beitreten",
    "profile.title": "Ein Mitgliederclub kann bessere Konditionen aushandeln.",
    "profile.intro": "Die Beispiele reichen von Wünschen nach Software-Updates bis zu 5 % Rabatt auf Winterreifen. Wie wichtig sind dir diese Mitgliedervorteile? Das hilft uns, besser zu werden. (Du kannst diesen Schritt auch überspringen.)",
    "profile.modelLabel": "Welches Zeekr-Modell fährst oder interessiert dich? (optional)",
    "profile.modelPlaceholder": "z. B. Zeekr 7X",
    "profile.zipLabel": "Postleitzahl (optional)",
    "profile.zipPlaceholder": "12345",
    "profile.ratingsHeading": "Was ist dir wichtig?",
    "profile.ratingsIntro": "Zieh die Regler – 1 = unwichtig, 10 = sehr wichtig. (optional)",
    "profile.interestMeetups": "Lokale Treffen mit anderen Besitzern",
    "profile.interestTestDrives": "Probefahrten neuer Zeekr-Modelle",
    "profile.interestSoftwareBugs": "Softwarefehler an Zeekr melden",
    "profile.interestInsurance": "Gruppenrabatt – Kfz-Versicherung",
    "profile.interestCharging": "Gruppenrabatt – Laden von Elektroautos",
    "profile.interestAccessories": "Gruppenrabatt – Zubehör",
    "profile.forumHeading": "Stell dich im Forum vor",
    "profile.forumText": "Mit deinem Zeekr-Club-Konto bist du automatisch auch im Forum angemeldet (gleiche Anmeldung, gleiche E-Mail) – sag Hallo und erzähl der Community kurz etwas über dich und deinen Zeekr.",
    "profile.forumBtn": "Jetzt vorstellen",
    "profile.save": "Speichern",
    "profile.skip": "Überspringen",
    "profile.error.generic": "Etwas ist schiefgelaufen. Bitte versuche es erneut oder überspringe diesen Schritt.",
    "profile.deleteHeading": "Konto löschen",
    "profile.deleteText": "Dein Zeekr-Club-Konto wird dauerhaft gelöscht. Dein Forenkonto auf zeekrforum.de bleibt davon unberührt – melde dich über unser Kontaktformular, wenn du auch das löschen lassen möchtest.",
    "profile.deleteBtn": "Konto dauerhaft löschen",
    "profile.deleteConfirm": "Bist du sicher? Dein Konto und alle gespeicherten Daten werden unwiderruflich gelöscht.",
    "profile.deleteError": "Konto konnte nicht gelöscht werden. Bitte versuche es erneut.",

    "footer.eyebrow": "Jetzt dabei sein",
    "footer.heading": "Werde Mitglied im Zeekr Club",
    "footer.sub": "Kein Spam, keine Kreditkarte nötig – in unter einer Minute dabei.",
    "footer.emailPlaceholder": "deine@email.de",
    "footer.submit": "Beitreten",
    "footer.copyright": "© 2026 Zeekr Club. Nicht offiziell mit Zeekr verbunden.",

    "final.form.name": "Name",
    "final.form.namePlaceholder": "Max Mustermann",
    "final.form.email": "E-Mail",
    "final.form.emailPlaceholder": "max@beispiel.de",
    "final.form.zip": "Postleitzahl",
    "final.form.zipPlaceholder": "12345",
    "final.form.model": "Welches Zeekr-Modell fährst oder interessiert dich? (optional)",
    "final.form.modelPlaceholder": "z. B. Zeekr 7X",
    "final.form.submit": "Jetzt Mitglied werden",
    "wizard.back": "Zurück",
    "wizard.goToStep1": "Zu Schritt 1 springen",
    "wizard.goToStep2": "Zu Schritt 2 springen",
    "wizard.goToStep3": "Zu Schritt 3 springen",
    "wizard.goToStep4": "Zu Schritt 4 springen",
    "wizard.next": "Weiter",
    "wizard.stepPrefix": "Schritt",
    "wizard.stepOf": "von",
    "wizard.success": "Danke! Wir haben deine Anmeldung erhalten und melden uns bald per E-Mail.",
    "wizard.error": "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    "footer.impressum": "Impressum",
    "footer.datenschutz": "Datenschutz",
    "footer.kontakt": "Kontakt",
    "banner.home": "Designentwurf – Testversion, nicht live. Ersetzt nicht die aktuelle Startseite.",
    "banner.membership": "Designentwurf – Testversion, nicht live. Ersetzt nicht die aktuelle Mitgliedschaft-Seite.",
    "banner.guide": "Designentwurf – Testversion, nicht live. Ersetzt nicht die aktuelle Hilfe-Seite.",
    "banner.survey": "Designentwurf – Testversion, nicht live. Vereinfachter Entwurf, kein echter Umfrage-Wizard.",
    "banner.kontakt": "Designentwurf – Testversion, nicht live. Ersetzt nicht die aktuelle Kontakt-Seite.",
    "banner.datenschutz": "Designentwurf – Testversion, nicht live. Ersetzt nicht die aktuelle Datenschutzerklärung.",
    "banner.impressum": "Designentwurf – Testversion, nicht live. Ersetzt nicht das aktuelle Impressum.",
    "banner.login": "Designentwurf – Testversion, nicht live. Formular ist funktional (echtes Backend).",
    "banner.reset": "Designentwurf – Testversion, nicht live. Formular ist funktional (echtes Backend).",
    "banner.profile": "Designentwurf – Testversion, nicht live. Formular ist funktional (echtes Backend).",

    "cookie.text": "Diese Seite nutzt nur technisch notwendige lokale Speicherung (z. B. für deine Sprachauswahl) – keine Tracking-Cookies.",
    "cookie.more": "Mehr erfahren",
    "cookie.ok": "Alles klar",
  },
  en: {
    "nav.guide": "Guide",
    "nav.membership": "Membership",
    "nav.survey": "Survey",
    "nav.forum": "Forum",
    "nav.join": "Become a member",
    "nav.joinShort": "Join",
    "nav.profile": "My profile",
    "nav.verify": "Confirm email",
    "nav.admin": "Statistics",
    "nav.logout": "Log out",
    "nav.login": "Log in",
    "nav.menuOpen": "Open menu",
    "nav.menuClose": "Close menu",

    "home.badge": "Launching Q1 2027",
    "hero.eyebrow": "ZEEKR CLUB GERMANY",
    "hero.heading": "Trust",
    "hero.subhtml": "Choosing a car is one of life's major financial decisions.<br><br>Trust, attention to detail, and genuine accountability are the foundation of a great ownership experience.<br><br>Through a community of verified owners, we share experiences, knowledge, and perspectives. Together we create better conditions for making well-informed decisions and feeling secure throughout the entire ownership journey.<br><br>For those of us who own.",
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

    "home.vorteile.heading": "Zeekr Club – There's more than you see from outside",
    "home.card1.title": "A strong community",
    "home.card1.text": "Answers to the questions nobody else answers honestly online – visible to members only.",
    "home.card2.title": "Impact",
    "home.card2.text": "Insider knowledge on warranties, leasing, software and more, that we don't share publicly.",
    "home.card3.title": "Club deals",
    "home.card3.text": "Negotiated perks we only show to registered members.",

    "teaser.eyebrow": "Members only",
    "teaser.heading": "There's more happening in the forum than you can see",
    "teaser.text": "Verified Zeekr owners discuss things there that we don't show publicly. Register to read along.",
    "teaser.cta": "Register now",

    "membership.eyebrow": "Zeekr Club Germany",
    "membership.title": "Membership",
    "membership.sub": "Everything you need to know about membership.",
    "membership.imageAlt": "Charging cable detail in warm light",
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
    "guide.backBtn": "← Show other models",
    "guide.searchNoResults": "No questions found. Try a different search term.",
    "guide.forumBodyIntro": "Question from the Zeekr Club help page:",
    "guide.lockedInline": "🔒 Members only &ndash; <a href=\"login.html\" class=\"text-accent hover:underline\">log in or register</a> to see the full answer.",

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

    "kontakt.eyebrow": "Contact",
    "kontakt.heading": "Write to us",
    "kontakt.sub": "Send us a message – your email client will open with everything already filled in.",
    "kontakt.nameLabel": "Name",
    "kontakt.emailLabel": "Your email address",
    "kontakt.messageLabel": "Message",
    "kontakt.submit": "Send",

    "legal.privacy.title": "Privacy Policy",
    "legal.privacy.controller.heading": "Controller",
    "legal.privacy.controller.text": 'Zeekr Club DE, see <a href="impressum.html" class="underline hover:text-accent">legal notice</a>. For privacy questions, please use our <a href="kontakt.html" class="underline hover:text-accent">contact form</a>.',
    "legal.privacy.hosting.heading": "Hosting",
    "legal.privacy.hosting.text": "This website is hosted at Inleed (Sweden) on our own virtual server. When you visit the site, the hosting provider automatically processes technical server logs (e.g. IP address, time, page requested) to ensure reliable operation. The legal basis is our legitimate interest in secure operation (Art. 6(1)(f) GDPR).",
    "legal.privacy.storage.heading": "Local storage in your browser",
    "legal.privacy.storage.text": "This site stores technically necessary data locally in your browser (localStorage): your language choice (German/English) and whether you've already seen the cookie notice. When you log in, we also set a technically necessary session cookie (HttpOnly, sent only over HTTPS) to keep you signed in. No tracking or analytics cookies are used.",
    "legal.privacy.account.heading": "Registration & member area",
    "legal.privacy.account.text": "When you create an account, we store your name, email address and a hashed password (never in plain text) on our server to enable login. You can optionally also provide your Zeekr model, postal code and survey answers – this helps us tailor the community and our partner negotiations to our members. When you log in, we also share your name and email address with our forum (zeekrforum.de, also operated by us) so you're automatically signed in there (single sign-on). For protection against automated attacks, we temporarily log IP addresses on login and registration attempts. You can permanently delete your account and all stored data at any time via your profile page.",
    "legal.privacy.quickapply.heading": "Quick sign-up on the homepage",
    "legal.privacy.quickapply.text": "The short form on the homepage (name, email, postal code, model) lets you express interest without obligation. We store this data for internal statistics and forward it to our self-hosted workflow tool (n8n), which notifies us by email. If you later register a full account with the same email address, we merge both records so you're not recorded twice.",
    "legal.privacy.contact.heading": "Contact form",
    "legal.privacy.contact.text": "Our contact form opens your own email program with a pre-filled message to us. The data is sent directly by email and is not stored on our server.",
    "legal.privacy.links.heading": "External links",
    "legal.privacy.links.text": "This site links to Discord and Facebook groups. The privacy policies of the respective providers apply to any data processing there.",
    "legal.privacy.rights.heading": "Your rights",
    "legal.privacy.rights.text": "You have the right to access, rectify, erase and restrict the processing of your data, as well as data portability and objection. You can delete your account at any time yourself via your profile page; for further requests (e.g. deleting your forum account), please use our contact form.",

    "legal.impressum.title": "Legal Notice",
    "legal.impressum.info.heading": "Information pursuant to § 5 DDG",
    "legal.impressum.contact.heading": "Contact",
    "legal.impressum.contact.text": 'The fastest way to reach us is via our <a href="kontakt.html" class="underline hover:text-accent">contact form</a>.',
    "legal.impressum.dispute.heading": "Dispute resolution",
    "legal.impressum.dispute.text": 'The European Commission provides a platform for online dispute resolution (ODR): <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" class="underline hover:text-accent">ec.europa.eu/consumers/odr</a>. We are not obliged or willing to participate in dispute resolution proceedings before a consumer arbitration board.',
    "legal.impressum.liability.heading": "Liability for content",
    "legal.impressum.liability.text": "As the operator of this site, we strive to provide correct and up-to-date content, but cannot guarantee its accuracy, completeness or currentness. The operators of external links (e.g. Discord, Facebook) are solely responsible for their content.",

    "login.eyebrow": "Member area",
    "login.title": "Member area",
    "login.text": "A member area with exclusive documents and guides is coming soon. Log in or create an account.",
    "login.welcomePrefix": "Signed in as",
    "login.logout": "Log out",
    "login.nameLabel": "Name",
    "login.namePlaceholder": "Jane Doe",
    "login.emailLabel": "Email",
    "login.emailPlaceholder": "jane@example.com",
    "login.passwordLabel": "Password",
    "login.passwordPlaceholder": "At least 8 characters",
    "login.loginSubmit": "Log in",
    "login.registerSubmit": "Create account",
    "login.switchToRegisterPrompt": "No account yet?",
    "login.switchToRegisterLink": "Create one now",
    "login.switchToLoginPrompt": "Already have an account?",
    "login.switchToLoginLink": "Log in instead",
    "login.error.invalid_input": "Please fill in all fields correctly (password must be at least 8 characters).",
    "login.error.invalid_credentials": "Email or password is incorrect.",
    "login.error.email_taken": "This email address is already registered.",
    "login.error.too_many_attempts": "Too many attempts. Please wait a few minutes.",
    "login.error.generic": "Something went wrong. Please try again.",
    "login.error.invalid_token": "This link is invalid or has expired.",
    "login.ssoPending": "Log in or create an account to continue to the forum.",
    "login.needsVerify": "Please confirm your email address first (we sent you a link) — you'll then continue to the forum automatically.",
    "login.verifyError": "The confirmation link is invalid or has expired.",
    "login.unverifiedNote": "You haven't confirmed your email address yet.",
    "login.resendVerification": "Resend confirmation email",
    "login.resendVerificationSent": "Email sent! Check your inbox.",
    "login.forgotPasswordLink": "Forgot your password?",
    "login.forgotTitle": "Reset your password",
    "login.forgotText": "Enter your email address. If an account exists, we'll send you a reset link.",
    "login.forgotSubmit": "Send link",
    "login.forgotSent": "If an account with that email exists, we've sent a password reset link. Check your inbox.",
    "login.backToLogin": "Back to login",

    "reset.title": "Set a new password",
    "reset.intro": "Choose a new password for your account.",
    "reset.newPasswordLabel": "New password",
    "reset.newPasswordPlaceholder": "At least 8 characters",
    "reset.submit": "Save password",
    "reset.success": "Password saved! You're now logged in.",
    "reset.invalidToken": "This link is invalid or has expired. Request a new one.",
    "reset.requestNewLink": "Request a new link",
    "reset.goToProfile": "Go to profile",

    "profile.welcomeHeading": "Welcome to Zeekr Club!",
    "profile.welcomeIntro": "Your email address is confirmed. Here's everything you need to get started.",
    "profile.fbHeading": "Our German Facebook groups",
    "profile.fbText": "Here we share news, ask questions, and exchange tips and experiences. The general group covers everything about Zeekr, and there are dedicated model groups for the 7X, 7GT, 8X and 9X.",
    "profile.discordHeading": "Discord",
    "profile.discordText": "We meet every evening at 8 PM (German time) on Discord to chat and share experiences. The app works great on your phone too.",
    "profile.discordBtn": "Join now",
    "profile.title": "A member club can negotiate better terms.",
    "profile.intro": "Examples range from requests for software updates to a 5% discount on winter tires. How important are these member benefits to you? This helps us improve. (You can also skip this step.)",
    "profile.modelLabel": "Which Zeekr model do you drive or are you interested in? (optional)",
    "profile.modelPlaceholder": "e.g. Zeekr 7X",
    "profile.zipLabel": "Postal code (optional)",
    "profile.zipPlaceholder": "12345",
    "profile.ratingsHeading": "What is important to you?",
    "profile.ratingsIntro": "Adjust the sliders – 1 = not important, 10 = very important. (optional)",
    "profile.interestMeetups": "Local meetups with other owners",
    "profile.interestTestDrives": "Test drives of new Zeekr models",
    "profile.interestSoftwareBugs": "Report software bugs to Zeekr",
    "profile.interestInsurance": "Group discount – Car insurance",
    "profile.interestCharging": "Group discount – EV charging",
    "profile.interestAccessories": "Group discount – Accessories",
    "profile.forumHeading": "Introduce yourself in the forum",
    "profile.forumText": "Your Zeekr Club account also logs you into our forum (same login, same email) — say hi and tell the community a bit about yourself and your Zeekr.",
    "profile.forumBtn": "Introduce yourself",
    "profile.save": "Save",
    "profile.skip": "Skip",
    "profile.error.generic": "Something went wrong. Please try again or skip this step.",
    "profile.deleteHeading": "Delete account",
    "profile.deleteText": "Your Zeekr Club account will be permanently deleted. Your forum account on zeekrforum.de is not affected – use our contact form if you'd like that deleted too.",
    "profile.deleteBtn": "Permanently delete account",
    "profile.deleteConfirm": "Are you sure? Your account and all stored data will be permanently deleted.",
    "profile.deleteError": "Couldn't delete your account. Please try again.",

    "footer.eyebrow": "Join now",
    "footer.heading": "Become a member of Zeekr Club",
    "footer.sub": "No spam, no credit card needed – join in under a minute.",
    "footer.emailPlaceholder": "you@email.com",
    "footer.submit": "Join",
    "footer.copyright": "© 2026 Zeekr Club. Not officially affiliated with Zeekr.",

    "final.form.name": "Name",
    "final.form.namePlaceholder": "Jane Doe",
    "final.form.email": "Email",
    "final.form.emailPlaceholder": "jane@example.com",
    "final.form.zip": "Postal code",
    "final.form.zipPlaceholder": "12345",
    "final.form.model": "Which Zeekr model do you drive or have your eye on? (optional)",
    "final.form.modelPlaceholder": "e.g. Zeekr 7X",
    "final.form.submit": "Become a member",
    "wizard.back": "Back",
    "wizard.goToStep1": "Jump to step 1",
    "wizard.goToStep2": "Jump to step 2",
    "wizard.goToStep3": "Jump to step 3",
    "wizard.goToStep4": "Jump to step 4",
    "wizard.next": "Next",
    "wizard.stepPrefix": "Step",
    "wizard.stepOf": "of",
    "wizard.success": "Thanks! We've received your registration and will be in touch by email soon.",
    "wizard.error": "Something went wrong. Please try again.",
    "footer.impressum": "Legal notice",
    "footer.datenschutz": "Privacy",
    "footer.kontakt": "Contact",
    "banner.home": "Design draft – test version, not live. Does not replace the current homepage.",
    "banner.membership": "Design draft – test version, not live. Does not replace the current membership page.",
    "banner.guide": "Design draft – test version, not live. Does not replace the current help page.",
    "banner.survey": "Design draft – test version, not live. Simplified draft, not the real survey wizard.",
    "banner.kontakt": "Design draft – test version, not live. Does not replace the current contact page.",
    "banner.datenschutz": "Design draft – test version, not live. Does not replace the current privacy policy.",
    "banner.impressum": "Design draft – test version, not live. Does not replace the current legal notice.",
    "banner.login": "Design draft – test version, not live. The form is functional (real backend).",
    "banner.reset": "Design draft – test version, not live. The form is functional (real backend).",
    "banner.profile": "Design draft – test version, not live. The form is functional (real backend).",

    "cookie.text": "This site only uses technically necessary local storage (e.g. for your language choice) – no tracking cookies.",
    "cookie.more": "Learn more",
    "cookie.ok": "Got it",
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

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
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

// ---------- Inloggningsmedvetenhet i navet (alla ny-sidor) ----------
// Byter "Mitglied werden" mot "Mein Profil"/"E-Mail bestätigen" och visar
// Statistik-/Abmelden-länkar beroende på /api/me, precis som script.js gör
// på de riktiga sidorna – men mot de ny-prefixade nav-elementen.
(function setupNyLoginAwareness() {
  const ctaEls = [document.getElementById("ny-nav-cta"), document.getElementById("ny-nav-cta-mobile")].filter(Boolean);
  const adminLinks = document.querySelectorAll(".ny-admin-link");
  const logoutLinks = document.querySelectorAll(".ny-logout-link");
  const loginLinks = document.querySelectorAll(".ny-login-link");
  if (ctaEls.length === 0 && adminLinks.length === 0 && logoutLinks.length === 0 && loginLinks.length === 0) return;

  fetch("/api/me", { credentials: "same-origin" })
    .then((res) => res.json())
    .then((data) => {
      if (!data.loggedIn) return;

      logoutLinks.forEach((el) => {
        el.hidden = false;
      });
      loginLinks.forEach((el) => {
        el.hidden = true;
      });
      if (data.isAdmin) {
        adminLinks.forEach((el) => {
          el.hidden = false;
        });
      }

      const key = data.verified ? "nav.profile" : "nav.verify";
      const href = data.verified ? "profil.html" : "login.html";
      const dict = nyTranslations[nyGetSavedLang() || NY_DEFAULT_LANG] || nyTranslations[NY_DEFAULT_LANG];
      ctaEls.forEach((el) => {
        el.setAttribute("data-i18n", key);
        el.setAttribute("href", href);
        el.textContent = dict[key];
      });
    })
    .catch(() => {
      // Backend inte nåbar – lämna standardläget (utloggad) som det är
    });
})();

// ---------- Cookie-/lagringshänvisning (samma localStorage-nyckel som script.js) ----------
(function setupNyCookieBanner() {
  let dismissed = false;
  try {
    dismissed = localStorage.getItem("zeekr-cookie-notice") === "dismissed";
  } catch (e) {
    dismissed = false;
  }
  if (dismissed) return;

  const dict = nyTranslations[nyGetSavedLang() || NY_DEFAULT_LANG] || nyTranslations[NY_DEFAULT_LANG];

  const banner = document.createElement("div");
  banner.className =
    "fixed bottom-0 inset-x-0 z-50 bg-ink text-bg px-6 py-4 flex flex-col sm:flex-row items-center justify-center gap-4 font-body text-sm";
  banner.innerHTML =
    `<p class="text-bg/80 text-center sm:text-left">${dict["cookie.text"]}</p>` +
    '<div class="flex items-center gap-5 shrink-0">' +
    `<a href="datenschutz.html" class="underline hover:text-accent">${dict["cookie.more"]}</a>` +
    `<button type="button" class="ny-cookie-ok bg-accent text-bg px-5 py-2 uppercase tracking-wide text-xs hover:opacity-90 transition-opacity">${dict["cookie.ok"]}</button>` +
    "</div>";
  document.body.appendChild(banner);

  banner.querySelector(".ny-cookie-ok").addEventListener("click", () => {
    try {
      localStorage.setItem("zeekr-cookie-notice", "dismissed");
    } catch (e) {
      // localStorage kan vara blockerat, strunta i det då
    }
    banner.remove();
  });
})();

// ---------- Hero-stegformulär på index.html, portat från script.js (setupHeroWizard) ----------
// Samma /register-api/-anrop och stegflöde som den riktiga sidan, bara ny-prefixade element-id:n.
(function setupNyHeroWizard() {
  const wizard = document.getElementById("ny-hero-wizard");
  const success = document.getElementById("ny-hero-wizard-success");
  if (!wizard || !success) return;

  const steps = Array.from(wizard.querySelectorAll(".ny-hero-wizard-step"));
  const progressEl = document.getElementById("ny-hero-wizard-progress");
  const backBtn = document.getElementById("ny-hero-wizard-back");
  const nextBtn = document.getElementById("ny-hero-wizard-next");
  const submitBtn = document.getElementById("ny-hero-wizard-submit");
  const dots = Array.from(document.querySelectorAll(".ny-hero-wizard-dot"));
  const totalSteps = steps.length;
  let currentStep = 1;

  function dict() {
    return nyTranslations[nyGetSavedLang() || NY_DEFAULT_LANG] || nyTranslations[NY_DEFAULT_LANG];
  }

  function updateProgress() {
    const d = dict();
    progressEl.textContent = d["wizard.stepPrefix"] + " " + currentStep + " " + d["wizard.stepOf"] + " " + totalSteps;
  }

  function updateDots() {
    dots.forEach((dot) => {
      const dotStep = Number(dot.getAttribute("data-step"));
      dot.classList.toggle("is-current", dotStep === currentStep);
      dot.classList.toggle("is-completed", dotStep < currentStep);
      dot.disabled = dotStep >= currentStep;
    });
  }

  function showStep(n) {
    steps.forEach((step) => {
      step.hidden = Number(step.getAttribute("data-step")) !== n;
    });
    backBtn.hidden = n === 1;
    nextBtn.hidden = n === totalSteps;
    submitBtn.hidden = n !== totalSteps;
    updateProgress();
    updateDots();
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetStep = Number(dot.getAttribute("data-step"));
      if (targetStep < currentStep) {
        currentStep = targetStep;
        showStep(currentStep);
      }
    });
  });

  nextBtn.addEventListener("click", () => {
    const currentInput = steps[currentStep - 1].querySelector("input");
    if (currentInput && !currentInput.reportValidity()) return;
    if (currentStep < totalSteps) {
      currentStep++;
      showStep(currentStep);
    }
  });

  backBtn.addEventListener("click", () => {
    if (currentStep > 1) {
      currentStep--;
      showStep(currentStep);
    }
  });

  const errorEl = document.getElementById("ny-hero-wizard-error");

  wizard.addEventListener("submit", (event) => {
    event.preventDefault();

    const currentInput = steps[currentStep - 1].querySelector("input");
    if (currentInput && !currentInput.reportValidity()) return;

    const name = wizard.name.value.trim();
    const email = wizard.email.value.trim();
    const zip = wizard.zip.value.trim();
    const model = wizard.model.value.trim();

    if (errorEl) errorEl.hidden = true;
    submitBtn.disabled = true;

    fetch("/register-api/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, zip, model }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Registrierung fehlgeschlagen");
        try {
          if (zip) localStorage.setItem("zc_zip", zip);
        } catch (e) {
          // localStorage otillgängligt – ingen förifyllnad senare, inget krasch
        }
        wizard.hidden = true;
        success.hidden = false;
      })
      .catch((err) => {
        console.error("Registrering misslyckades:", err);
        submitBtn.disabled = false;
        if (errorEl) {
          errorEl.textContent = dict()["wizard.error"];
          errorEl.hidden = false;
        }
      });
  });

  document.querySelectorAll(".ny-lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!wizard.hidden) updateProgress();
    });
  });

  showStep(currentStep);
})();

// ---------- Mobil-hamburgermeny (dropdown under headern, bara < md) ----------
(function setupNyMobileMenu() {
  const btn = document.getElementById("ny-mobile-menu-btn");
  const panel = document.getElementById("ny-mobile-menu");
  const iconOpen = document.getElementById("ny-mobile-menu-icon-open");
  const iconClose = document.getElementById("ny-mobile-menu-icon-close");
  if (!btn || !panel) return;

  function dict() {
    return nyTranslations[nyGetSavedLang() || NY_DEFAULT_LANG] || nyTranslations[NY_DEFAULT_LANG];
  }

  function setOpen(open) {
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    const key = open ? "nav.menuClose" : "nav.menuOpen";
    btn.setAttribute("data-i18n-aria", key);
    btn.setAttribute("aria-label", dict()[key]);
    if (iconOpen) iconOpen.classList.toggle("hidden", open);
    if (iconClose) iconClose.classList.toggle("hidden", !open);
  }

  btn.addEventListener("click", () => {
    setOpen(panel.hidden);
  });

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("click", (e) => {
    if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) setOpen(false);
  });

  window.matchMedia("(min-width: 768px)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
})();
