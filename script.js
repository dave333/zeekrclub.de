// Alla texter på sidan, på tyska och engelska.
// Nycklarna matchar data-i18n / data-i18n-html-attributen i index.html.
const translations = {
  de: {
    "menu.toggle": "Menü öffnen",
    "nav.help": "Zeekr-Hilfe",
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
    "login.ssoPending": "Melde dich an oder registriere dich, um zum Forum weitergeleitet zu werden.",
    "login.needsVerify": "Bitte bestätige zuerst deine E-Mail-Adresse (wir haben dir einen Link geschickt), dann geht es automatisch weiter zum Forum.",
    "login.verifySuccess": "E-Mail bestätigt! Du bist jetzt angemeldet.",
    "login.verifyError": "Der Bestätigungslink ist ungültig oder abgelaufen.",
    "login.unverifiedNote": "Du hast deine E-Mail-Adresse noch nicht bestätigt.",
    "login.resendVerification": "Bestätigungsmejl erneut senden",
    "login.resendVerificationSent": "Mejl verschickt! Schau in dein Postfach.",
    "login.error.invalid_token": "Dieser Link ist ungültig oder abgelaufen.",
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
    "profile.forumHeading": "🙋 Stell dich im Forum vor",
    "profile.forumText": "Mit deinem Zeekr-Club-Konto bist du automatisch auch im Forum angemeldet (gleiche Anmeldung, gleiche E-Mail) – sag Hallo und erzähl der Community kurz etwas über dich und deinen Zeekr.",
    "profile.forumBtn": "Jetzt vorstellen",
    "profile.fbHeading": "📘 Unsere deutschen Facebook-Gruppen",
    "profile.fbText": "Hier teilen wir Neuigkeiten, stellen Fragen und tauschen Tipps und Erfahrungen aus. In der allgemeinen Gruppe geht es um alles rund um Zeekr. Für den 7X, 7GT, 8X und 9X gibt es eigene Modellgruppen.",
    "profile.discordHeading": "💬 Discord",
    "profile.discordText": "Wir treffen uns jeden Abend um 20 Uhr auf Discord, um miteinander zu plaudern und Erfahrungen auszutauschen. Die App lässt sich auch auf dem Smartphone einfach bedienen.",
    "profile.discordBtn": "Jetzt beitreten",
    "profile.title": "Ein Mitgliederclub kann bessere Konditionen aushandeln.",
    "profile.intro": "Die Beispiele reichen von Wünschen nach Software-Updates bis zu 5 % Rabatt auf Winterreifen. Wie wichtig sind dir diese Mitgliedervorteile, und wo sollten wir unsere Kraft investieren? Das hilft uns, besser zu werden. (Du kannst diesen Schritt auch überspringen.)",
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
    "profile.save": "Speichern",
    "profile.skip": "Überspringen",
    "profile.error.generic": "Etwas ist schiefgelaufen. Bitte versuche es erneut oder überspringe diesen Schritt.",
    "profile.deleteHeading": "Konto löschen",
    "profile.deleteText": "Dein Zeekr-Club-Konto wird dauerhaft gelöscht. Dein Forenkonto auf zeekrforum.de bleibt davon unberührt – melde dich über unser Kontaktformular, wenn du auch das löschen lassen möchtest.",
    "profile.deleteBtn": "Konto dauerhaft löschen",
    "profile.deleteConfirm": "Bist du sicher? Dein Konto und alle gespeicherten Daten werden unwiderruflich gelöscht.",
    "profile.deleteError": "Konto konnte nicht gelöscht werden. Bitte versuche es erneut.",
    "hero.launchFlag": "Start Q1 2027",
    "hero.eyebrow": "ZEEKR CLUB DEUTSCHLAND",
    "hero.audience.owners": "Für Besitzer",
    "hero.audience.interested": "Für Interessierte",
    "hero.heading": "Zeekr-Besitz – einfacher und mit mehr Freude.",
    "hero.sub": "Schließe dich der unabhängigen Community für Zeekr-Besitzer in Deutschland an – für bessere Deals, ehrliche Erfahrungen und Menschen, die dein Auto genauso gut finden wie du.",
    "hero.microcopy": "Keine Kreditkarte nötig. In unter einer Minute dabei.",
    "trust.item1": "100 % unabhängig – nicht von Zeekr betrieben",
    "trust.item2": "Von Besitzern, für Besitzer",
    "trust.item3": "Aktive Community auf Discord & im Forum",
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
    "steps.heading": "So wirst du Mitglied",
    "steps.item1.title": "Werde Mitglied",
    "steps.item1.text": "Tritt in weniger als einer Minute unserem Discord oder Forum bei.",
    "steps.item2.title": "Stell dich kurz vor",
    "steps.item2.text": "Erzähl uns, welchen Zeekr du fährst oder dir wünschst.",
    "steps.item3.title": "Genieße die Vorteile",
    "steps.item3.text": "Zugang zu Deals, Wissen und einer Community, die dich wirklich versteht.",
    "founding.text": "🚀 Nur noch wenige Plätze: Werde einer unserer ersten 100 Gründungsmitglieder und sichere dir kostenlosen, lebenslangen Zugang.",
    "founding.bannerCta": "Mehr erfahren →",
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
    "faq.a5": 'Wir sammeln nur das Nötigste. Details findest du in unserer <a href="datenschutz.html">Datenschutzerklärung</a>.',
    "final.heading": "Bereit, dazuzugehören?",
    "final.sub": "Werde in unter einer Minute Teil der Community – unverbindlich.",
    "final.form.name": "Name",
    "final.form.namePlaceholder": "Max Mustermann",
    "final.form.email": "E-Mail",
    "final.form.emailPlaceholder": "max@beispiel.de",
    "final.form.zip": "Postleitzahl",
    "final.form.zipPlaceholder": "12345",
    "final.form.model": "Welches Zeekr-Modell fährst oder interessiert dich? (optional)",
    "final.form.modelPlaceholder": "z. B. Zeekr 7X",
    "final.form.submit": "Jetzt Mitglied werden",
    "hero.learnMore": "Mehr über die Mitgliedschaft erfahren →",
    "guide.eyebrow": "BESITZER-GUIDE",
    "guide.heading": "160 Antworten rund um deinen Zeekr",
    "guide.sub": "Service, Laden, Garantie, die App und mehr – sortiert nach Modell. Durchsuchbar, zweisprachig und wächst ständig weiter.",
    "guide.searchPlaceholder": "z. B. Reifendruck, V2L, Garantie …",
    "guide.searchBtn": "Suchen",
    "guide.factLabel": "💡 Wusstest du schon?",
    "guide.lockedLabel": "🔒 Nur für Mitglieder",
    "guide.lockedQuestion": "Kann ich externe Geräte über den 9X mit Strom versorgen (V2L)?",
    "guide.lockedAnswer": "Ja, der 9X unterstützt Vehicle-to-Load. Über den optionalen Adapter an der Ladebuchse oder eine 230-V-Steckdose im Innenraum kannst du externe Geräte, Campingausrüstung oder Werkzeug direkt aus der Fahrzeugbatterie versorgen, solange die Mindest-Akkureserve nicht unterschritten wird.",
    "guide.lockedOverlay": "Antwort nur für Mitglieder sichtbar.",
    "guide.lockedCta": "Jetzt Mitglied werden →",
    "guide.cardsLinkText": "Alle Themen ansehen →",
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
    "membership.title": "Mitgliedschaft",
    "membership.sub": "Alles, was du über die Mitgliedschaft wissen musst.",
    "founding.eyebrow": "🚀 Werde eines unserer ersten 100 Gründungsmitglieder!",
    "founding.heading": "Werde Gründungsmitglied",
    "founding.lead1": "Eine unabhängige Community für Zeekr-Enthusiasten. Egal ob du über den Kauf deines ersten Zeekr nachdenkst oder bereits einen fährst – auf Zeekrclub.de sorgen wir für die besten Deals, Vorteile und Rabatte, damit dein Zeekr-Leben so gut wie möglich wird.",
    "founding.lead2": "Das ist die Community, in der wir Erfahrungen teilen und über alles rund um die Marke diskutieren.",
    "founding.offer.heading": "🎁 Ein exklusives Angebot für unsere ersten 100 aktiven Mitglieder!",
    "founding.offer.text": "Werde Gründungsmitglied und sichere dir KOSTENLOSEN LEBENSLANGEN ZUGANG zu allen Inhalten und Premium-Funktionen.",
    "founding.steps.heading": "So wirst du Gründungsmitglied:",
    "founding.steps.item1": "Registriere dein Konto auf Zeekrclub.de.",
    "founding.steps.item2": "Stell dich der Community mit einer kurzen persönlichen Vorstellung auf Zeekrforum.de vor.",
    "founding.steps.item3": "Trage mit mindestens drei aussagekräftigen Beiträgen (neue Themen oder Antworten) zur Community bei.",
    "founding.matters.heading": "⭐ Dein Beitrag zählt!",
    "founding.matters.text1": "Eine reine Registrierung reicht nicht aus! Die ersten 100 Mitglieder, die ALLE DREI Anforderungen erfüllen, erhalten den Status Gründungsmitglied und lebenslange kostenlose Mitgliedschaft. Wir möchten diejenigen belohnen, die aktiv am Aufbau unserer Community mitwirken – mit Wissen, Erfahrungen und Ideen.",
    "founding.matters.text2": "Als Gründungsmitglied erhältst du außerdem ein exklusives Gründungsmitglied-Abzeichen auf deinem Profil – als bleibende Anerkennung dafür, dass du die Community von Anfang an mitgestaltet hast.",
    "founding.matters.highlight": "Nur 100 Plätze verfügbar – vergeben nach dem Prinzip „Wer zuerst kommt\": an Mitglieder, die alle drei Anforderungen erfüllen!",
    "founding.matters.closing": "Gemeinsam bauen wir Deutschlands engagierteste und unabhängigste Zeekr-Community auf.",
    "founding.cta": "Jetzt registrieren",
    "footer.text": "© 2026 Zeekr Club. Nicht offiziell mit Zeekr verbunden.",
    "footer.impressum": "Impressum",
    "footer.datenschutz": "Datenschutz",
    "footer.kontakt": "Kontakt",
    "footer.founding": "Gründungsmitglieder",
    "footer.membership": "Mitgliedschaft",
    "cookie.text": "Diese Seite nutzt nur technisch notwendige lokale Speicherung (z. B. für deine Sprachauswahl) – keine Tracking-Cookies.",
    "cookie.more": "Mehr erfahren",
    "cookie.ok": "Alles klar",
    "legal.back": "Zurück zur Startseite",
    "legal.impressum.title": "Impressum",
    "legal.impressum.info.heading": "Angaben gemäß § 5 DDG",
    "legal.impressum.contact.heading": "Kontakt",
    "legal.impressum.contact.text": 'Am schnellsten erreichst du uns über unser <a href="kontakt.html">Kontaktformular</a>.',
    "legal.impressum.dispute.heading": "Streitschlichtung",
    "legal.impressum.dispute.text": 'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">ec.europa.eu/consumers/odr</a>. Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
    "legal.impressum.liability.heading": "Haftung für Inhalte",
    "legal.impressum.liability.text": "Als Betreiber dieser Seite bemühen wir uns um korrekte und aktuelle Inhalte, können jedoch keine Gewähr für Richtigkeit, Vollständigkeit und Aktualität übernehmen. Für Inhalte externer Links (z. B. Discord, Facebook) sind ausschließlich deren Betreiber verantwortlich.",
    "legal.privacy.title": "Datenschutzerklärung",
    "legal.privacy.controller.heading": "Verantwortlicher",
    "legal.privacy.controller.text": 'Zeekr Club DE, siehe <a href="impressum.html">Impressum</a>. Fragen zum Datenschutz beantworten wir gerne über unser <a href="kontakt.html">Kontaktformular</a>.',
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
    "legal.contact.title": "Kontakt",
    "legal.contact.text": "Schreib uns eine Nachricht – dein E-Mail-Programm öffnet sich mit allem schon ausgefüllt.",
    "legal.contact.nameLabel": "Name",
    "legal.contact.emailLabel": "Deine E-Mail-Adresse",
    "legal.contact.messageLabel": "Nachricht",
    "legal.contact.submit": "Senden",
    "zeekrclub.placeholder": "Hier entsteht bald mehr Inhalt.",

    "survey.menuParticipate": "An der Umfrage teilnehmen",
    "survey.menuResults": "Ergebnisse ansehen",
    "survey.pageTitle": "Club-Umfrage",
    "survey.intro": "Hilf uns, den Zeekr Club weiterzuentwickeln. Die Umfrage dauert etwa 5–10 Minuten und du kannst jederzeit pausieren und später weitermachen – deine Antworten werden automatisch gespeichert. Deine Antworten sind mit deinem Konto verknüpft, fließen aber nur in anonymisierte, zusammengefasste Ergebnisse ein.",
    "survey.loginRequired": "Du musst angemeldet sein, um an der Umfrage teilzunehmen.",
    "survey.loginCta": "Jetzt anmelden oder registrieren",
    "survey.tabParticipate": "Teilnehmen",
    "survey.tabResults": "Ergebnisse",
    "survey.submit": "Umfrage abschicken",
    "survey.saveNote": "Deine Antworten werden automatisch gespeichert.",
    "survey.resumedNote": "Wir haben deine vorherigen Antworten wiederhergestellt.",
    "survey.completedNote": "Vielen Dank! Deine Antworten wurden gespeichert.",
    "survey.editAfterSubmit": "Du kannst deine Antworten hier jederzeit ändern.",
    "survey.maxPrefix": "max.",
    "survey.scaleLow": "unwichtig",
    "survey.scaleHigh": "sehr wichtig",
    "survey.optionalLabel": "optional",
    "survey.otherPlaceholder": "Etwas anderes? (optional)",
    "survey.skipModerator": "Diesen Schritt überspringen",
    "survey.moderatorIntro": "Der Zeekr Club und das Forum leben von Mitgliedern, die mithelfen. Falls du dir vorstellen kannst, dich als Moderator:in oder in einer Arbeitsgruppe zu engagieren, lass es uns wissen – komplett freiwillig und unverbindlich.",
    "survey.consentContact": "Ich bin einverstanden, dass der Club mich dazu über meine Konto-E-Mail-Adresse kontaktieren darf.",
    "survey.thanksFinal": "Vielen Dank für deine Teilnahme an der Club-Umfrage!",

    "survey.resultsTitle": "Ergebnisse der Mitgliederumfrage",
    "survey.resultsIntro": "Eine Zusammenfassung der bisherigen Antworten. Die Ergebnisse werden laufend aus echten Umfrageantworten berechnet.",
    "survey.resultsPreliminary": "Vorläufiges Ergebnis – noch nicht genug Antworten für ein vollständiges Bild.",
    "survey.resultsTotal": "Teilnehmer bisher",
    "survey.resultsModelFilter": "Nach Modell filtern",
    "survey.resultsModelAll": "Alle Modelle",
    "survey.resultsInsufficientData": "Noch nicht genug Antworten für dieses Modell.",
    "survey.resultsNoData": "Noch keine Ergebnisse – sei die oder der Erste!",
    "survey.resultsAvgSuffix": "von 5",


    "survey.sectionA": "Hintergrund",
    "survey.sectionB": "Forum & Wissensdatenbank",
    "survey.sectionC": "Mitgliedsvorteile",
    "survey.sectionD": "Community & Engagement",
    "survey.sectionE": "Mitmachen als Moderator:in",

    "survey.q.a1": "Was ist deine Beziehung zu Zeekr?",
    "survey.opt.a1.owns": "Ich besitze einen Zeekr",
    "survey.opt.a1.ordered": "Ich habe einen bestellt",
    "survey.opt.a1.considering": "Ich überlege einen Kauf",
    "survey.opt.a1.interested": "Ich interessiere mich allgemein für die Marke",
    "survey.opt.a1.other": "Andere",

    "survey.q.a2": "Für welches Modell interessierst du dich hauptsächlich?",
    "survey.opt.a2.7x": "7X",
    "survey.opt.a2.7gt": "7GT",
    "survey.opt.a2.001": "001",
    "survey.opt.a2.x": "X",
    "survey.opt.a2.other": "Ein anderes Modell",
    "survey.opt.a2.none": "Kein bestimmtes Modell",

    "survey.q.a3": "Wie lange interessierst du dich schon für Zeekr?",
    "survey.opt.a3.lt3": "Weniger als 3 Monate",
    "survey.opt.a3.3to6": "3–6 Monate",
    "survey.opt.a3.6to12": "6–12 Monate",
    "survey.opt.a3.gt1y": "Mehr als 1 Jahr",

    "survey.q.b1": "Welche Inhalte sind dir im Forum am wichtigsten?",
    "survey.opt.b1.news": "Neuigkeiten",
    "survey.opt.b1.software": "Software-Updates",
    "survey.opt.b1.troubleshooting": "Problemlösungen",
    "survey.opt.b1.experiences": "Erfahrungsberichte von Besitzern",
    "survey.opt.b1.reviews": "Testberichte",
    "survey.opt.b1.accessories": "Zubehör",
    "survey.opt.b1.charging": "Laden",
    "survey.opt.b1.service": "Service & Garantie",

    "survey.q.b2": "Wie wichtig ist dir eine gemeinsame Wissensdatenbank?",

    "survey.q.b3": "Welche Teile einer Wissensdatenbank wären für dich am nützlichsten?",
    "survey.opt.b3.guides": "Fehlerbehebungs-Anleitungen",
    "survey.opt.b3.bugs": "Bekannte Software-Fehler",
    "survey.opt.b3.changelog": "Versionsinfos / Changelog",
    "survey.opt.b3.tips": "Tipps & Tricks",
    "survey.opt.b3.service": "Service & Garantie",
    "survey.opt.b3.accessories": "Zubehör-Empfehlungen",
    "survey.opt.b3.faq": "FAQ",

    "survey.q.b4": "Wie findest du am liebsten Informationen?",
    "survey.opt.b4.search": "Forensuche",
    "survey.opt.b4.kb": "Strukturierte Wissensdatenbank",
    "survey.opt.b4.ask": "Andere Mitglieder fragen",
    "survey.opt.b4.ai": "KI-Assistent mit Community-Wissen",
    "survey.opt.b4.summaries": "Zusammenfassungen",

    "survey.q.b5": "Wie wichtig ist es dir, Softwareprobleme zu melden oder zu verfolgen?",

    "survey.q.b6": "Über welche Kanäle möchtest du am liebsten Neuigkeiten erhalten?",
    "survey.opt.b6.forum": "Forum",
    "survey.opt.b6.email": "E-Mail",
    "survey.opt.b6.facebook": "Facebook",
    "survey.opt.b6.discord": "Discord",
    "survey.opt.b6.push": "Push-Benachrichtigungen",
    "survey.opt.b6.self": "Ich suche selbst danach",

    "survey.q.b7": "Was ist für dich der wichtigste Grund, das Forum zu nutzen?",
    "survey.opt.b7.fast": "Schnelle Antworten auf Fragen",
    "survey.opt.b7.reliable": "Verlässliche technische Informationen",
    "survey.opt.b7.news": "Aktuelle Neuigkeiten",
    "survey.opt.b7.discussions": "Diskussionen mit anderen Besitzern",
    "survey.opt.b7.knowledge": "Wachsendes gemeinsames Wissen",
    "survey.opt.b7.influence": "Einfluss auf Zeekr nehmen",

    "survey.q.c1": "Welche Mitgliedsvorteile wären für dich am nützlichsten?",
    "survey.opt.c1.insurance": "Versicherung",
    "survey.opt.c1.charging": "Öffentliches Laden",
    "survey.opt.c1.homecharger": "Ladebox / Installation",
    "survey.opt.c1.accessories": "Zubehör & Ersatzteile",
    "survey.opt.c1.service": "Service",
    "survey.opt.c1.tires": "Reifen & Felgen",
    "survey.opt.c1.carcare": "Autopflege",
    "survey.opt.c1.other": "Andere",

    "survey.q.c2": "Wie interessiert bist du an gemeinsamen Rabattverhandlungen?",

    "survey.q.c3": "Mit welchen Partnern sollten wir Rabatte verhandeln?",
    "survey.opt.c3.insurance": "Versicherungen",
    "survey.opt.c3.chargingops": "Ladeanbieter",
    "survey.opt.c3.accessories": "Zubehörhändler",
    "survey.opt.c3.workshops": "Werkstätten",
    "survey.opt.c3.tires": "Reifenhändler",
    "survey.opt.c3.chargermakers": "Ladebox-Hersteller",
    "survey.opt.c3.other": "Andere",

    "survey.q.c4": "Wie wichtig ist dir die Unabhängigkeit von Zeekr und Händlern?",

    "survey.q.c5": "Was ist für dich der größte Nutzen des Clubs?",
    "survey.opt.c5.cost": "Geringere Kosten",
    "survey.opt.c5.info": "Bessere Informationen",
    "survey.opt.c5.problems": "Problemlösungen",
    "survey.opt.c5.voice": "Eine gemeinsame Stimme gegenüber Zeekr",
    "survey.opt.c5.community": "Gemeinschaft",
    "survey.opt.c5.combo": "Eine Kombination aus allem",

    "survey.q.d1": "Welche Rolle sollte der Club haben?",
    "survey.opt.d1.mutualhelp": "Besitzer helfen sich gegenseitig",
    "survey.opt.d1.kb": "Unabhängige Wissensdatenbank",
    "survey.opt.d1.representation": "Vertretung der Besitzer gegenüber Zeekr",
    "survey.opt.d1.benefits": "Vorteilsclub",
    "survey.opt.d1.social": "Soziale Gemeinschaft",
    "survey.opt.d1.news": "Nachrichtenplattform",

    "survey.q.d2": "Was bringt dich dazu, wiederzukommen?",
    "survey.opt.d2.news": "Neuigkeiten",
    "survey.opt.d2.software": "Software-Updates",
    "survey.opt.d2.help": "Technische Hilfe",
    "survey.opt.d2.guides": "Anleitungen",
    "survey.opt.d2.discussions": "Diskussionen",
    "survey.opt.d2.benefits": "Mitgliedsvorteile",
    "survey.opt.d2.followissues": "Relevante Probleme verfolgen",

    "survey.q.d3": "Wie möchtest du dich beteiligen?",
    "survey.opt.d3.read": "Mitlesen",
    "survey.opt.d3.ask": "Fragen stellen",
    "survey.opt.d3.answer": "Fragen beantworten",
    "survey.opt.d3.share": "Erfahrungen teilen",
    "survey.opt.d3.report": "Fehler melden",
    "survey.opt.d3.write": "Anleitungen schreiben",
    "survey.opt.d3.activities": "An Aktivitäten teilnehmen",
    "survey.opt.d3.help": "Dem Club auf andere Weise helfen",

    "survey.q.d4": "Welche Aktivitäten würden dich interessieren?",
    "survey.opt.d4.meetups": "Lokale Treffen",
    "survey.opt.d4.digital": "Digitale Diskussionsrunden",
    "survey.opt.d4.experts": "Experten-Austausch",
    "survey.opt.d4.initiatives": "Gemeinsame Initiativen",
    "survey.opt.d4.tests": "Gemeinsame Tests",
    "survey.opt.d4.none": "Keine",

    "survey.q.d5": "Was ist deiner Meinung nach am wichtigsten für den langfristigen Erfolg des Clubs?",
    "survey.d5Placeholder": "Deine Gedanken (optional, max. 500 Zeichen)",

    "survey.q.e1": "Könntest du dir vorstellen, dich in einer Moderations- oder Arbeitsgruppe für Zeekr Forum Germany zu engagieren?",
    "survey.opt.e1.veryinterested": "Ja, sehr interessiert",
    "survey.opt.e1.wantinfo": "Ja, ich möchte mehr erfahren",
    "survey.opt.e1.maybe": "Vielleicht, je nach Aufgabe/Zeit",
    "survey.opt.e1.othercontrib": "Nein, aber ich möchte auf andere Weise beitragen",
    "survey.opt.e1.no": "Nein, danke",

    "survey.q.e2": "In welchem Bereich könntest du dir das am ehesten vorstellen?",
    "survey.opt.e2.moderation": "Moderation",
    "survey.opt.e2.news": "Neuigkeiten",
    "survey.opt.e2.kb": "Wissensdatenbank",
    "survey.opt.e2.activities": "Aktivitäten",
    "survey.opt.e2.tech": "Technik",
    "survey.opt.e2.other": "Anderes",
  },
  en: {
    "menu.toggle": "Open menu",
    "nav.help": "Zeekr Help",
    "login.title": "Members area",
    "login.text": "A members area with exclusive documents and guides is coming soon. Log in or create an account.",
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
    "login.ssoPending": "Log in or create an account to continue to the forum.",
    "login.needsVerify": "Please confirm your email address first (we sent you a link) — you'll then continue to the forum automatically.",
    "login.verifySuccess": "Email confirmed! You're now logged in.",
    "login.verifyError": "The confirmation link is invalid or has expired.",
    "login.unverifiedNote": "You haven't confirmed your email address yet.",
    "login.resendVerification": "Resend confirmation email",
    "login.resendVerificationSent": "Email sent! Check your inbox.",
    "login.error.invalid_token": "This link is invalid or has expired.",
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
    "profile.forumHeading": "🙋 Introduce yourself in the forum",
    "profile.forumText": "Your Zeekr Club account also logs you into our forum (same login, same email) — say hi and tell the community a bit about yourself and your Zeekr.",
    "profile.forumBtn": "Introduce yourself",
    "profile.fbHeading": "📘 Our German Facebook groups",
    "profile.fbText": "Here we share news, ask questions, and exchange tips and experiences. The general group covers everything about Zeekr, and there are dedicated model groups for the 7X, 7GT, 8X and 9X.",
    "profile.discordHeading": "💬 Discord",
    "profile.discordText": "We meet every evening at 8 PM (German time) on Discord to chat and share experiences. The app works great on your phone too.",
    "profile.discordBtn": "Join now",
    "profile.title": "A member club can negotiate better terms.",
    "profile.intro": "Examples range from requests for software updates to a 5% discount on winter tires. How important are these member benefits to you, and where should we focus our efforts? This helps us improve. (You can also skip this step.)",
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
    "profile.save": "Save",
    "profile.skip": "Skip",
    "profile.error.generic": "Something went wrong. Please try again or skip this step.",
    "profile.deleteHeading": "Delete account",
    "profile.deleteText": "Your Zeekr Club account will be permanently deleted. Your forum account on zeekrforum.de is not affected – use our contact form if you'd like that deleted too.",
    "profile.deleteBtn": "Permanently delete account",
    "profile.deleteConfirm": "Are you sure? Your account and all stored data will be permanently deleted.",
    "profile.deleteError": "Couldn't delete your account. Please try again.",
    "hero.launchFlag": "Launching Q1 2027",
    "hero.eyebrow": "ZEEKR CLUB GERMANY",
    "hero.audience.owners": "For owners",
    "hero.audience.interested": "For those interested",
    "hero.heading": "Zeekr ownership – simpler and more fun.",
    "hero.sub": "Join the independent community for Zeekr owners in Germany – for better deals, honest experiences, and people who love your car as much as you do.",
    "hero.microcopy": "No credit card needed. Takes less than a minute.",
    "trust.item1": "100% independent – not run by Zeekr",
    "trust.item2": "By owners, for owners",
    "trust.item3": "Active community on Discord & our forum",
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
    "steps.heading": "How to become a member",
    "steps.item1.title": "Become a member",
    "steps.item1.text": "Join our Discord or forum in under a minute.",
    "steps.item2.title": "Introduce yourself",
    "steps.item2.text": "Tell us which Zeekr you drive or have your eye on.",
    "steps.item3.title": "Enjoy the benefits",
    "steps.item3.text": "Access deals, knowledge, and a community that truly gets it.",
    "founding.text": "🚀 Only a few spots left: become one of our first 100 Founding Members and lock in free lifetime access.",
    "founding.bannerCta": "Learn more →",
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
    "faq.a5": 'We only collect the essentials. Details are in our <a href="datenschutz.html">privacy policy</a>.',
    "final.heading": "Ready to join?",
    "final.sub": "Become part of the community in under a minute – no strings attached.",
    "final.form.name": "Name",
    "final.form.namePlaceholder": "Jane Doe",
    "final.form.email": "Email",
    "final.form.emailPlaceholder": "jane@example.com",
    "final.form.zip": "Postal code",
    "final.form.zipPlaceholder": "12345",
    "final.form.model": "Which Zeekr model do you drive or have your eye on? (optional)",
    "final.form.modelPlaceholder": "e.g. Zeekr 7X",
    "final.form.submit": "Become a member",
    "hero.learnMore": "Learn more about membership →",
    "guide.eyebrow": "OWNER'S GUIDE",
    "guide.heading": "160 answers about your Zeekr",
    "guide.sub": "Service, charging, warranty, the app and more – organised by model. Searchable, bilingual and growing all the time.",
    "guide.searchPlaceholder": "e.g. tyre pressure, V2L, warranty …",
    "guide.searchBtn": "Search",
    "guide.factLabel": "💡 Did you know?",
    "guide.lockedLabel": "🔒 Members only",
    "guide.lockedQuestion": "Can I power external devices from the 9X (V2L)?",
    "guide.lockedAnswer": "Yes, the 9X supports Vehicle-to-Load. Using the optional adapter at the charging port or a 230V socket inside the cabin, you can power external devices, camping gear or tools directly from the car's battery, as long as the minimum battery reserve isn't exceeded.",
    "guide.lockedOverlay": "Answer visible to members only.",
    "guide.lockedCta": "Become a member →",
    "guide.cardsLinkText": "See all topics →",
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
    "membership.title": "Membership",
    "membership.sub": "Everything you need to know about membership.",
    "founding.eyebrow": "🚀 Become one of our first 100 Founding Members!",
    "founding.heading": "Become a Founding Member",
    "founding.lead1": "An independent community for Zeekr enthusiasts. Whether you're considering buying your first Zeekr or already driving one – on Zeekrclub.de we create the best deals, perks, and discounts to make your Zeekr life as good as it can be.",
    "founding.lead2": "This is the community where we share experiences and discuss everything about the brand.",
    "founding.offer.heading": "🎁 An exclusive offer for our first 100 active members!",
    "founding.offer.text": "Become one of our Founding Members and enjoy FREE LIFETIME ACCESS to all content and premium features.",
    "founding.steps.heading": "How to become a Founding Member:",
    "founding.steps.item1": "Register your account at Zeekrclub.de.",
    "founding.steps.item2": "Introduce yourself to the community with a short personal introduction on Zeekrforum.de.",
    "founding.steps.item3": "Contribute to the community by creating or replying to at least three meaningful posts.",
    "founding.matters.heading": "⭐ Your contribution matters!",
    "founding.matters.text1": "Simply registering is not enough! The first 100 members who successfully complete ALL THREE requirements will earn Founding Member status and receive free lifetime membership. We want to reward those who actively help build our community by sharing knowledge, experiences, and ideas.",
    "founding.matters.text2": "As a Founding Member, you'll also receive an exclusive Founding Member badge on your profile, recognizing you as one of the people who helped build the community from the very beginning – forever!",
    "founding.matters.highlight": "Only 100 spots available – awarded on a first-come, first-served basis to members who complete all three requirements!",
    "founding.matters.closing": "Together, we're building Germany's most engaged and independent Zeekr community.",
    "founding.cta": "Register now",
    "footer.text": "© 2026 Zeekr Club. Not officially affiliated with Zeekr.",
    "footer.impressum": "Legal notice",
    "footer.datenschutz": "Privacy policy",
    "footer.kontakt": "Contact",
    "footer.founding": "Founding Members",
    "footer.membership": "Membership",
    "cookie.text": "This site only uses technically necessary local storage (e.g. for your language choice) – no tracking cookies.",
    "cookie.more": "Learn more",
    "cookie.ok": "Got it",
    "legal.back": "Back to homepage",
    "legal.impressum.title": "Legal notice",
    "legal.impressum.info.heading": "Information pursuant to § 5 DDG",
    "legal.impressum.contact.heading": "Contact",
    "legal.impressum.contact.text": 'The fastest way to reach us is via our <a href="kontakt.html">contact form</a>.',
    "legal.impressum.dispute.heading": "Dispute resolution",
    "legal.impressum.dispute.text": 'The European Commission provides a platform for online dispute resolution (ODR): <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">ec.europa.eu/consumers/odr</a>. We are not obliged or willing to participate in dispute resolution proceedings before a consumer arbitration board.',
    "legal.impressum.liability.heading": "Liability for content",
    "legal.impressum.liability.text": "As the operator of this site we strive to keep content accurate and up to date, but cannot guarantee its correctness, completeness, or timeliness. The operators of external links (e.g. Discord, Facebook) are solely responsible for their own content.",
    "legal.privacy.title": "Privacy policy",
    "legal.privacy.controller.heading": "Data controller",
    "legal.privacy.controller.text": 'Zeekr Club DE, see <a href="impressum.html">legal notice</a>. For privacy questions, please reach out via our <a href="kontakt.html">contact form</a>.',
    "legal.privacy.hosting.heading": "Hosting",
    "legal.privacy.hosting.text": "This website is hosted by Inleed (Sweden) on our own virtual server. When you visit the site, the hosting provider automatically processes technical server logs (e.g. IP address, timestamp, page requested) to keep the service running. The legal basis is our legitimate interest in secure operation (Art. 6(1)(f) GDPR).",
    "legal.privacy.storage.heading": "Local storage in your browser",
    "legal.privacy.storage.text": "This site stores technically necessary data locally in your browser (localStorage): your language choice (German/English) and whether you've already seen the cookie notice. When you log in, we also set a technically necessary session cookie (HttpOnly, sent only over HTTPS) to keep you signed in. No tracking or analytics cookies are used.",
    "legal.privacy.account.heading": "Registration & member area",
    "legal.privacy.account.text": "When you create an account, we store your name, email address and a hashed password (never in plain text) on our server to enable login. You can optionally also provide your Zeekr model, postal code and survey answers – this helps us tailor the community and our partner negotiations to our members. When you log in, we also share your name and email address with our forum (zeekrforum.de, also operated by us) so you're automatically signed in there (single sign-on). For protection against automated attacks, we temporarily log IP addresses on login and registration attempts. You can permanently delete your account and all stored data at any time via your profile page.",
    "legal.privacy.quickapply.heading": "Quick sign-up on the homepage",
    "legal.privacy.quickapply.text": "The short form on the homepage (name, email, postal code, model) lets you express interest without obligation. We store this data for internal statistics and forward it to our self-hosted workflow tool (n8n), which notifies us by email. If you later register a full account with the same email address, we merge both records so you're not recorded twice.",
    "legal.privacy.contact.heading": "Contact form",
    "legal.privacy.contact.text": "Our contact form opens your own email app with a pre-filled message to us. The data is sent directly via email and is not stored on our server.",
    "legal.privacy.links.heading": "External links",
    "legal.privacy.links.text": "This site links to Discord and Facebook groups. Their own privacy policies apply to any data processing there.",
    "legal.privacy.rights.heading": "Your rights",
    "legal.privacy.rights.text": "You have the right to access, rectify, erase, and restrict the processing of your data, as well as to data portability and objection. You can delete your account at any time yourself via your profile page; for further requests (e.g. deleting your forum account), please use our contact form.",
    "legal.contact.title": "Contact",
    "legal.contact.text": "Send us a message – your email app will open with everything already filled in.",
    "legal.contact.nameLabel": "Name",
    "legal.contact.emailLabel": "Your email address",
    "legal.contact.messageLabel": "Message",
    "legal.contact.submit": "Send",
    "zeekrclub.placeholder": "More content is coming soon.",

    "survey.menuParticipate": "Take the survey",
    "survey.menuResults": "View results",
    "survey.pageTitle": "Club survey",
    "survey.intro": "Help us shape the future of the Zeekr Club. The survey takes about 5–10 minutes and you can pause and continue anytime – your answers are saved automatically. Your answers are linked to your account, but only feed into anonymized, aggregated results.",
    "survey.loginRequired": "You need to be logged in to take the survey.",
    "survey.loginCta": "Log in or create an account",
    "survey.tabParticipate": "Take part",
    "survey.tabResults": "Results",
    "survey.submit": "Submit survey",
    "survey.saveNote": "Your answers are saved automatically.",
    "survey.resumedNote": "We've restored your previous answers.",
    "survey.completedNote": "Thank you! Your answers have been saved.",
    "survey.editAfterSubmit": "You can change your answers here anytime.",
    "survey.maxPrefix": "max.",
    "survey.scaleLow": "not important",
    "survey.scaleHigh": "very important",
    "survey.optionalLabel": "optional",
    "survey.otherPlaceholder": "Anything else? (optional)",
    "survey.skipModerator": "Skip this step",
    "survey.moderatorIntro": "The Zeekr Club and forum run on members who pitch in. If you could see yourself helping as a moderator or in a working group, let us know – completely optional and non-binding.",
    "survey.consentContact": "I agree that the club may contact me about this via my account email address.",
    "survey.thanksFinal": "Thank you for taking part in the club survey!",

    "survey.resultsTitle": "Member survey results",
    "survey.resultsIntro": "A summary of the responses so far. Results are calculated continuously from real survey answers.",
    "survey.resultsPreliminary": "Preliminary results – not enough responses yet for a complete picture.",
    "survey.resultsTotal": "Respondents so far",
    "survey.resultsModelFilter": "Filter by model",
    "survey.resultsModelAll": "All models",
    "survey.resultsInsufficientData": "Not enough responses yet for this model.",
    "survey.resultsNoData": "No results yet – be the first!",
    "survey.resultsAvgSuffix": "of 5",


    "survey.sectionA": "Background",
    "survey.sectionB": "Forum & knowledge base",
    "survey.sectionC": "Membership benefits",
    "survey.sectionD": "Community & engagement",
    "survey.sectionE": "Get involved as a moderator",

    "survey.q.a1": "What is your relationship to Zeekr?",
    "survey.opt.a1.owns": "I own a Zeekr",
    "survey.opt.a1.ordered": "I've ordered one",
    "survey.opt.a1.considering": "I'm considering a purchase",
    "survey.opt.a1.interested": "I'm generally interested in the brand",
    "survey.opt.a1.other": "Other",

    "survey.q.a2": "Which model are you mainly interested in?",
    "survey.opt.a2.7x": "7X",
    "survey.opt.a2.7gt": "7GT",
    "survey.opt.a2.001": "001",
    "survey.opt.a2.x": "X",
    "survey.opt.a2.other": "Another model",
    "survey.opt.a2.none": "No particular model",

    "survey.q.a3": "How long have you been interested in Zeekr?",
    "survey.opt.a3.lt3": "Less than 3 months",
    "survey.opt.a3.3to6": "3–6 months",
    "survey.opt.a3.6to12": "6–12 months",
    "survey.opt.a3.gt1y": "More than 1 year",

    "survey.q.b1": "Which content matters most to you in the forum?",
    "survey.opt.b1.news": "News",
    "survey.opt.b1.software": "Software updates",
    "survey.opt.b1.troubleshooting": "Troubleshooting",
    "survey.opt.b1.experiences": "Owner experiences",
    "survey.opt.b1.reviews": "Reviews/tests",
    "survey.opt.b1.accessories": "Accessories",
    "survey.opt.b1.charging": "Charging",
    "survey.opt.b1.service": "Service & warranty",

    "survey.q.b2": "How important is a shared knowledge base to you?",

    "survey.q.b3": "Which knowledge-base sections would be most useful to you?",
    "survey.opt.b3.guides": "Troubleshooting guides",
    "survey.opt.b3.bugs": "Known software bugs",
    "survey.opt.b3.changelog": "Version info / changelog",
    "survey.opt.b3.tips": "Tips & tricks",
    "survey.opt.b3.service": "Service & warranty",
    "survey.opt.b3.accessories": "Accessory recommendations",
    "survey.opt.b3.faq": "FAQ",

    "survey.q.b4": "How do you prefer to find information?",
    "survey.opt.b4.search": "Forum search",
    "survey.opt.b4.kb": "Structured knowledge base",
    "survey.opt.b4.ask": "Asking other members",
    "survey.opt.b4.ai": "AI assistant with community knowledge",
    "survey.opt.b4.summaries": "Summaries",

    "survey.q.b5": "How important is it to you to report or follow software issues?",

    "survey.q.b6": "Which channels would you prefer for news?",
    "survey.opt.b6.forum": "Forum",
    "survey.opt.b6.email": "Email",
    "survey.opt.b6.facebook": "Facebook",
    "survey.opt.b6.discord": "Discord",
    "survey.opt.b6.push": "Push notifications",
    "survey.opt.b6.self": "I search for it myself",

    "survey.q.b7": "What's the main reason for you to use the forum?",
    "survey.opt.b7.fast": "Quick answers to questions",
    "survey.opt.b7.reliable": "Reliable technical information",
    "survey.opt.b7.news": "Up-to-date news",
    "survey.opt.b7.discussions": "Discussions with other owners",
    "survey.opt.b7.knowledge": "Growing shared knowledge",
    "survey.opt.b7.influence": "Influencing Zeekr",

    "survey.q.c1": "Which membership benefits would be most useful to you?",
    "survey.opt.c1.insurance": "Insurance",
    "survey.opt.c1.charging": "Public charging",
    "survey.opt.c1.homecharger": "Home charger / installation",
    "survey.opt.c1.accessories": "Accessories & spare parts",
    "survey.opt.c1.service": "Service",
    "survey.opt.c1.tires": "Tires & wheels",
    "survey.opt.c1.carcare": "Car care",
    "survey.opt.c1.other": "Other",

    "survey.q.c2": "How interested are you in collective discount negotiations?",

    "survey.q.c3": "Which partners should we negotiate discounts with?",
    "survey.opt.c3.insurance": "Insurance companies",
    "survey.opt.c3.chargingops": "Charging providers",
    "survey.opt.c3.accessories": "Accessory retailers",
    "survey.opt.c3.workshops": "Workshops",
    "survey.opt.c3.tires": "Tire retailers",
    "survey.opt.c3.chargermakers": "Home-charger manufacturers",
    "survey.opt.c3.other": "Other",

    "survey.q.c4": "How important is independence from Zeekr and dealers to you?",

    "survey.q.c5": "What's the biggest benefit of the club for you?",
    "survey.opt.c5.cost": "Lower costs",
    "survey.opt.c5.info": "Better information",
    "survey.opt.c5.problems": "Problem solving",
    "survey.opt.c5.voice": "A collective voice towards Zeekr",
    "survey.opt.c5.community": "Community",
    "survey.opt.c5.combo": "A combination of everything",

    "survey.q.d1": "What role should the club have?",
    "survey.opt.d1.mutualhelp": "Owners helping each other",
    "survey.opt.d1.kb": "Independent knowledge base",
    "survey.opt.d1.representation": "Owner representation towards Zeekr",
    "survey.opt.d1.benefits": "Benefits club",
    "survey.opt.d1.social": "Social community",
    "survey.opt.d1.news": "News platform",

    "survey.q.d2": "What makes you come back?",
    "survey.opt.d2.news": "News",
    "survey.opt.d2.software": "Software updates",
    "survey.opt.d2.help": "Technical help",
    "survey.opt.d2.guides": "Guides",
    "survey.opt.d2.discussions": "Discussions",
    "survey.opt.d2.benefits": "Membership benefits",
    "survey.opt.d2.followissues": "Following relevant issues",

    "survey.q.d3": "How would you like to participate?",
    "survey.opt.d3.read": "Reading along",
    "survey.opt.d3.ask": "Asking questions",
    "survey.opt.d3.answer": "Answering questions",
    "survey.opt.d3.share": "Sharing experiences",
    "survey.opt.d3.report": "Reporting bugs",
    "survey.opt.d3.write": "Writing guides",
    "survey.opt.d3.activities": "Joining activities",
    "survey.opt.d3.help": "Helping the club in other ways",

    "survey.q.d4": "Which activities would interest you?",
    "survey.opt.d4.meetups": "Local meetups",
    "survey.opt.d4.digital": "Digital discussion rounds",
    "survey.opt.d4.experts": "Expert exchanges",
    "survey.opt.d4.initiatives": "Joint initiatives",
    "survey.opt.d4.tests": "Group tests",
    "survey.opt.d4.none": "None",

    "survey.q.d5": "What do you think is most important for the club's long-term success?",
    "survey.d5Placeholder": "Your thoughts (optional, max. 500 characters)",

    "survey.q.e1": "Could you imagine getting involved in a moderator or working group for Zeekr Forum Germany?",
    "survey.opt.e1.veryinterested": "Yes, very interested",
    "survey.opt.e1.wantinfo": "Yes, I'd like to know more",
    "survey.opt.e1.maybe": "Maybe, depending on task/time",
    "survey.opt.e1.othercontrib": "No, but I'd like to contribute another way",
    "survey.opt.e1.no": "No thanks",

    "survey.q.e2": "Which area could you see yourself helping with?",
    "survey.opt.e2.moderation": "Moderation",
    "survey.opt.e2.news": "News",
    "survey.opt.e2.kb": "Knowledge base",
    "survey.opt.e2.activities": "Activities",
    "survey.opt.e2.tech": "Technical",
    "survey.opt.e2.other": "Other",
  },
};

const DEFAULT_LANG = "de";

// Läser bort / sparar vilket språk besökaren valde senast
function getSavedLang() {
  try {
    return localStorage.getItem("zeekr-lang");
  } catch (e) {
    return null;
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem("zeekr-lang", lang);
  } catch (e) {
    // localStorage kan vara blockerat, strunta i det då
  }
}

// Byter allt textinnehåll på sidan till valt språk
function applyLanguage(lang) {
  const dict = translations[lang] || translations[DEFAULT_LANG];

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key]) el.setAttribute("alt", dict[key]);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  // Bildspelets bilder finns i en tysk och en engelsk version
  document.querySelectorAll("[data-src-de]").forEach((img) => {
    const src = lang === "en" ? img.getAttribute("data-src-en") : img.getAttribute("data-src-de");
    if (src) img.src = src;
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  saveLang(lang);
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.getAttribute("data-lang"));
  });
});

applyLanguage(getSavedLang() || DEFAULT_LANG);

// ---------- Cookie-/lagringshänvisning ----------
// Sidan använder inga tracking-cookies, bara nödvändig localStorage (språk, denna banner).
(function setupCookieBanner() {
  let dismissed = false;
  try {
    dismissed = localStorage.getItem("zeekr-cookie-notice") === "dismissed";
  } catch (e) {
    dismissed = false;
  }
  if (dismissed) return;

  const banner = document.createElement("div");
  banner.className = "cookie-banner";
  banner.innerHTML =
    '<p data-i18n="cookie.text"></p>' +
    '<div class="cookie-banner-actions">' +
    '<a href="datenschutz.html" data-i18n="cookie.more"></a>' +
    '<button type="button" class="btn btn-primary" data-i18n="cookie.ok"></button>' +
    "</div>";
  document.body.appendChild(banner);
  applyLanguage(getSavedLang() || DEFAULT_LANG);

  banner.querySelector(".btn-primary").addEventListener("click", () => {
    try {
      localStorage.setItem("zeekr-cookie-notice", "dismissed");
    } catch (e) {
      // localStorage kan vara blockerat, strunta i det då
    }
    banner.remove();
  });
})();

// ---------- Infomeny (hamburgerknapp uppe till höger) ----------
(function setupInfoMenu() {
  const toggle = document.querySelector(".info-menu-toggle");
  const dropdown = document.querySelector(".info-menu-dropdown");
  if (!toggle || !dropdown) return;

  function closeMenu() {
    dropdown.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  function openMenu() {
    dropdown.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
  }

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    if (dropdown.hidden) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (!dropdown.hidden && !dropdown.contains(event.target) && event.target !== toggle) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
})();

// ---------- Admin-länk i menyn (statistik.html, visas bara för isAdmin-konton) ----------
(function setupAdminNavLink() {
  const links = document.querySelectorAll(".admin-only-link");
  if (!links.length) return;

  fetch("/api/me", { credentials: "same-origin" })
    .then((res) => res.json())
    .then((data) => {
      if (data.isAdmin) links.forEach((link) => { link.hidden = false; });
    })
    .catch(() => {
      // Backend inte nåbar – länken förblir dold
    });
})();

// ---------- Kontaktformulär (öppnar besökarens e-postprogram) ----------
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    const subject = encodeURIComponent("Nachricht von " + name + " (Zeekr Club Website)");
    const body = encodeURIComponent(message + "\n\n– " + name + " (" + email + ")");

    window.location.href = "mailto:nygdavid@gmail.com?subject=" + subject + "&body=" + body;
  });
}

// ---------- Inloggningsstatus i headern (alla sidor) ----------
const headerLoginLinks = document.querySelectorAll(".login-link");

if (headerLoginLinks.length > 0) {
  fetch("/api/me", { credentials: "same-origin" })
    .then((res) => res.json())
    .then((data) => {
      if (data.loggedIn) {
        headerLoginLinks.forEach((link) => {
          link.textContent = data.name;
          link.removeAttribute("data-i18n");
        });
      }
    })
    .catch(() => {
      // Backend inte nåbar – lämna standardlänken som den är
    });
}

// ---------- Inloggningsstatus + formulär (login.html) ----------
const loginLoggedIn = document.getElementById("login-logged-in");
const loginLoggedOut = document.getElementById("login-logged-out");

if (loginLoggedIn && loginLoggedOut) {
  const params = new URLSearchParams(window.location.search);
  const ssoPending = params.get("sso") === "pending";
  const needsVerify = params.get("needsVerify") === "1";
  const verifyResult = params.get("verify");

  function showStatusNote(key) {
    const note = document.getElementById("login-status-note");
    if (!note) return;
    const d = translations[getSavedLang() || DEFAULT_LANG] || translations[DEFAULT_LANG];
    note.textContent = d[key];
    note.hidden = false;
  }

  fetch("/api/me", { credentials: "same-origin" })
    .then((res) => res.json())
    .then((data) => {
      if (data.loggedIn) {
        if (ssoPending && data.verified) {
          // Redan inloggad och verifierad, sidan nåddes via en väntande SSO-förfrågan från forumet
          window.location.href = "/auth/sso/continue";
          return;
        }

        if (data.verified) {
          // Verifierade medlemmar har sin profilsida som mitgliederbereich
          window.location.href = "/profil.html";
          return;
        }

        document.getElementById("login-username").textContent = data.name;
        loginLoggedIn.hidden = false;
        loginLoggedOut.hidden = true;

        const unverifiedNote = document.getElementById("login-unverified-note");
        if (unverifiedNote) {
          unverifiedNote.hidden = false;
          if (ssoPending) showStatusNote("login.needsVerify");
          const resendBtn = document.getElementById("login-resend-btn");
          resendBtn.addEventListener("click", () => {
            resendBtn.disabled = true;
            fetch("/auth/resend-verification", { method: "POST", credentials: "same-origin" })
              .then(() => {
                const d = translations[getSavedLang() || DEFAULT_LANG] || translations[DEFAULT_LANG];
                resendBtn.textContent = d["login.resendVerificationSent"];
              })
              .catch(() => {
                resendBtn.disabled = false;
              });
          });
        }
      } else if (needsVerify) {
        showStatusNote("login.needsVerify");
      } else if (ssoPending) {
        showStatusNote("login.ssoPending");
      } else if (verifyResult === "error") {
        showStatusNote("login.verifyError");
      }
    })
    .catch(() => {
      // Backend inte nåbar – visa standardläget (utloggad)
    });
}

// ---------- Login- / registreringsformulär (login.html) ----------
(function setupLoginForm() {
  const form = document.getElementById("login-form");
  if (!form) return;

  const nameField = document.getElementById("login-name-field");
  const nameInput = document.getElementById("auth-name");
  const errorEl = document.getElementById("login-error");
  const submitBtn = document.getElementById("login-submit");
  const switchBtn = document.getElementById("login-switch-btn");
  const switchText = document.getElementById("login-switch-text");
  const forgotRow = document.getElementById("login-forgot-row");
  const forgotBtn = document.getElementById("login-forgot-btn");
  const loggedOutBlock = document.getElementById("login-logged-out");
  const forgotBlock = document.getElementById("login-forgot");
  const backToLoginBtn = document.getElementById("login-back-to-login-btn");
  const forgotForm = document.getElementById("forgot-form");
  const forgotErrorEl = document.getElementById("forgot-error");
  const forgotSentEl = document.getElementById("forgot-sent");
  const forgotSubmitBtn = document.getElementById("forgot-submit");

  let mode = "login"; // "login" eller "register"

  function dict() {
    return translations[getSavedLang() || DEFAULT_LANG] || translations[DEFAULT_LANG];
  }

  function updateMode() {
    const d = dict();
    nameField.hidden = mode === "login";
    nameInput.required = mode === "register";
    submitBtn.textContent = mode === "login" ? d["login.loginSubmit"] : d["login.registerSubmit"];
    switchText.textContent = mode === "login" ? d["login.switchToRegisterPrompt"] : d["login.switchToLoginPrompt"];
    switchBtn.textContent = mode === "login" ? d["login.switchToRegisterLink"] : d["login.switchToLoginLink"];
    if (forgotRow) forgotRow.hidden = mode !== "login";
    errorEl.hidden = true;
  }

  switchBtn.addEventListener("click", () => {
    mode = mode === "login" ? "register" : "login";
    updateMode();
  });

  if (forgotBtn && forgotBlock && loggedOutBlock) {
    forgotBtn.addEventListener("click", () => {
      loggedOutBlock.hidden = true;
      forgotBlock.hidden = false;
      forgotErrorEl.hidden = true;
      forgotSentEl.hidden = true;
      forgotForm.hidden = false;
      forgotForm.reset();
    });

    backToLoginBtn.addEventListener("click", () => {
      forgotBlock.hidden = true;
      loggedOutBlock.hidden = false;
    });

    forgotForm.addEventListener("submit", (event) => {
      event.preventDefault();
      forgotErrorEl.hidden = true;
      const email = forgotForm.email.value.trim();

      forgotSubmitBtn.disabled = true;
      fetch("/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email }),
      })
        .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
        .then(({ ok, data }) => {
          forgotSubmitBtn.disabled = false;
          if (ok && data.ok) {
            forgotSentEl.hidden = false;
            forgotForm.hidden = true;
            return;
          }
          const d = dict();
          forgotErrorEl.textContent = d["login.error." + data.error] || d["login.error.generic"];
          forgotErrorEl.hidden = false;
        })
        .catch(() => {
          forgotSubmitBtn.disabled = false;
          forgotErrorEl.textContent = dict()["login.error.generic"];
          forgotErrorEl.hidden = false;
        });
    });
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", updateMode);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorEl.hidden = true;

    const email = form.email.value.trim();
    const password = form.password.value;
    const payload = { email, password };
    if (mode === "register") {
      payload.name = nameInput.value.trim();
      payload.lang = getSavedLang() || DEFAULT_LANG;
    }

    const endpoint = mode === "login" ? "/auth/login" : "/auth/register";

    submitBtn.disabled = true;
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (ok && data.ok) {
          const params = new URLSearchParams(window.location.search);
          if (params.get("sso") === "pending") {
            window.location.href = "/auth/sso/continue";
          } else {
            window.location.reload();
          }
          return;
        }
        const d = dict();
        errorEl.textContent = d["login.error." + data.error] || d["login.error.generic"];
        errorEl.hidden = false;
        submitBtn.disabled = false;
      })
      .catch(() => {
        errorEl.textContent = dict()["login.error.generic"];
        errorEl.hidden = false;
        submitBtn.disabled = false;
      });
  });

  updateMode();
})();

// ---------- Nytt lösenord efter "glömt lösenord" (reset-password.html) ----------
(function setupResetPasswordForm() {
  const form = document.getElementById("reset-form");
  if (!form) return;

  const formBlock = document.getElementById("reset-form-block");
  const invalidBlock = document.getElementById("reset-invalid");
  const successBlock = document.getElementById("reset-success");
  const errorEl = document.getElementById("reset-error");
  const submitBtn = document.getElementById("reset-submit");

  function dict() {
    return translations[getSavedLang() || DEFAULT_LANG] || translations[DEFAULT_LANG];
  }

  const token = new URLSearchParams(window.location.search).get("token") || "";
  if (!token) {
    formBlock.hidden = true;
    invalidBlock.hidden = false;
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorEl.hidden = true;

    const password = form.password.value;
    submitBtn.disabled = true;

    fetch("/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ token, password }),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (ok && data.ok) {
          formBlock.hidden = true;
          successBlock.hidden = false;
          return;
        }
        if (data.error === "invalid_token") {
          formBlock.hidden = true;
          invalidBlock.hidden = false;
          return;
        }
        const d = dict();
        errorEl.textContent = d["login.error." + data.error] || d["login.error.generic"];
        errorEl.hidden = false;
        submitBtn.disabled = false;
      })
      .catch(() => {
        errorEl.textContent = dict()["login.error.generic"];
        errorEl.hidden = false;
        submitBtn.disabled = false;
      });
  });
})();

// ---------- Profilformulär efter verifiering (profil.html) ----------
const PROFILE_FB_GROUPS = [
  { de: "Allgemeines rund um Zeekr", en: "General Zeekr discussion", url: "https://www.facebook.com/groups/778950734434652" },
  { de: "7X", en: "7X", url: "https://www.facebook.com/groups/1615547162369140" },
  { de: "7GT", en: "7GT", url: "https://www.facebook.com/groups/957828922391801" },
  { de: "8X", en: "8X", url: "https://www.facebook.com/groups/2590379004747284/" },
  { de: "9X", en: "9X", url: "https://www.facebook.com/groups/1588143916173102" },
];

(function setupProfileForm() {
  const form = document.getElementById("profile-form");
  if (!form) return;

  const errorEl = document.getElementById("profile-error");
  const submitBtn = document.getElementById("profile-submit");
  const skipLink = document.getElementById("profile-skip");
  const forumLink = document.getElementById("profile-forum-link");
  const fbGroupsEl = document.getElementById("profile-fb-groups");
  const sliders = Array.from(form.querySelectorAll(".rating-slider"));

  const params = new URLSearchParams(window.location.search);
  const nextUrl = params.get("next") === "sso" ? "/auth/sso/continue" : "index.html";
  skipLink.href = nextUrl;

  try {
    const savedZip = localStorage.getItem("zc_zip");
    if (savedZip && !form.zip.value) form.zip.value = savedZip;
  } catch (e) {
    // localStorage otillgängligt – fältet förblir tomt, inget krasch
  }

  function prefillFromServer() {
    fetch("/api/profile", { credentials: "same-origin" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.ok) return;
        if (data.zeekrModel && !form.zeekrModel.value) form.zeekrModel.value = data.zeekrModel;
        if (data.zip) form.zip.value = data.zip;
        sliders.forEach((slider) => {
          const category = slider.dataset.category;
          const saved = data.ratings && data.ratings[category];
          if (saved === undefined) return;
          slider.value = saved;
          touched.add(category);
          const valueEl = form.querySelector(`.rating-value[data-value-for="${category}"]`);
          valueEl.textContent = saved;
          valueEl.classList.remove("is-unset");
          updateFill(slider);
        });
      })
      .catch(() => {
        // Ingen tidigare profil att förifylla från – inget krasch
      });
  }

  function currentLang() {
    return getSavedLang() || DEFAULT_LANG;
  }

  function dict() {
    return translations[currentLang()] || translations[DEFAULT_LANG];
  }

  function renderFbGroups() {
    const lang = currentLang();
    fbGroupsEl.innerHTML = "";
    PROFILE_FB_GROUPS.forEach((g) => {
      const a = document.createElement("a");
      a.href = g.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.innerHTML = `${lang === "en" ? g.en : g.de}<span>&rarr;</span>`;
      fbGroupsEl.appendChild(a);
    });
  }

  function refreshForumLink() {
    fetch(`/api/intro-url?lang=${currentLang()}`, { credentials: "same-origin" })
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) forumLink.href = data.url;
      })
      .catch(() => {
        // Länken behåller sitt fallback-href (#) om backend inte svarar
      });
  }

  renderFbGroups();
  refreshForumLink();
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderFbGroups();
      refreshForumLink();
    });
  });

  // Reglagen visar "–" tills användaren faktiskt rör dem, så att ett
  // osparat betyg inte ser ut som en avsiktlig 5:a.
  function updateFill(slider) {
    const min = Number(slider.min) || 0;
    const max = Number(slider.max) || 100;
    const pct = ((Number(slider.value) - min) / (max - min)) * 100;
    slider.style.setProperty("--fill", `${pct}%`);
  }

  const touched = new Set();
  sliders.forEach((slider) => {
    const category = slider.dataset.category;
    const valueEl = form.querySelector(`.rating-value[data-value-for="${category}"]`);
    updateFill(slider);
    slider.addEventListener("input", () => {
      touched.add(category);
      valueEl.textContent = slider.value;
      valueEl.classList.remove("is-unset");
      updateFill(slider);
      scheduleAutosave();
    });
  });

  prefillFromServer();

  function collectPayload() {
    const ratings = {};
    sliders.forEach((slider) => {
      const category = slider.dataset.category;
      if (touched.has(category)) ratings[category] = Number(slider.value);
    });

    return {
      zeekrModel: form.zeekrModel.value.trim(),
      zip: form.zip.value.trim(),
      ratings,
    };
  }

  // Sparar automatiskt i bakgrunden medan användaren skriver/drar i reglagen,
  // så att svaren inte går förlorade om sidan stängs innan "Speichern" klickas.
  let autosaveTimer = null;
  function scheduleAutosave() {
    clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(() => {
      fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(collectPayload()),
      }).catch(() => {
        // Tyst bakgrundssparning – fel visas inte, "Speichern" ger ett sista försök
      });
    }, 800);
  }

  form.zeekrModel.addEventListener("input", scheduleAutosave);
  form.zip.addEventListener("input", scheduleAutosave);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorEl.hidden = true;
    clearTimeout(autosaveTimer);

    submitBtn.disabled = true;
    fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(collectPayload()),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (ok && data.ok) {
          window.location.href = nextUrl;
          return;
        }
        errorEl.textContent = dict()["profile.error.generic"];
        errorEl.hidden = false;
        submitBtn.disabled = false;
      })
      .catch(() => {
        errorEl.textContent = dict()["profile.error.generic"];
        errorEl.hidden = false;
        submitBtn.disabled = false;
      });
  });

  const deleteBtn = document.getElementById("profile-delete-btn");
  const deleteErrorEl = document.getElementById("profile-delete-error");
  if (deleteBtn) {
    deleteBtn.addEventListener("click", () => {
      if (!window.confirm(dict()["profile.deleteConfirm"])) return;

      deleteBtn.disabled = true;
      deleteErrorEl.hidden = true;
      fetch("/api/account/delete", { method: "POST", credentials: "same-origin" })
        .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
        .then(({ ok, data }) => {
          if (ok && data.ok) {
            window.location.href = "index.html";
            return;
          }
          deleteErrorEl.textContent = dict()["profile.deleteError"];
          deleteErrorEl.hidden = false;
          deleteBtn.disabled = false;
        })
        .catch(() => {
          deleteErrorEl.textContent = dict()["profile.deleteError"];
          deleteErrorEl.hidden = false;
          deleteBtn.disabled = false;
        });
    });
  }
})();

// ---------- Statistiksida (statistik.html, endast Admin-Konten) ----------
(function setupStatsPage() {
  const statusEl = document.getElementById("stats-status");
  if (!statusEl) return;

  const summaryEl = document.getElementById("stats-summary");
  const contentEl = document.getElementById("stats-content");
  const membersCountEl = document.getElementById("stats-members-count");
  const applicationsCountEl = document.getElementById("stats-applications-count");
  const membersBody = document.getElementById("stats-members-body");
  const applicationsBody = document.getElementById("stats-applications-body");

  function formatDate(iso) {
    if (!iso) return "–";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "–";
    return d.toLocaleDateString("de-DE", { year: "numeric", month: "2-digit", day: "2-digit" });
  }

  function renderRow(cells) {
    const tr = document.createElement("tr");
    cells.forEach((text) => {
      const td = document.createElement("td");
      td.textContent = text;
      tr.appendChild(td);
    });
    return tr;
  }

  fetch("/api/admin/stats", { credentials: "same-origin" })
    .then((res) => {
      if (res.status === 401) {
        window.location.href = "login.html";
        return null;
      }
      if (res.status === 403) {
        statusEl.textContent = "Kein Zugriff – dieses Konto ist kein Admin-Konto.";
        return null;
      }
      if (!res.ok) throw new Error("stats_failed");
      return res.json();
    })
    .then((data) => {
      if (!data || !data.ok) return;

      statusEl.hidden = true;
      summaryEl.hidden = false;
      contentEl.hidden = false;

      membersCountEl.textContent = data.members.length;
      applicationsCountEl.textContent = data.applications.length;

      data.members.forEach((u) => {
        membersBody.appendChild(
          renderRow([u.name, u.email, u.verified ? "Ja" : "Nein", u.zeekrModel || "–", u.zip || "–", formatDate(u.createdAt)])
        );
      });

      data.applications.forEach((a) => {
        applicationsBody.appendChild(
          renderRow([a.name, a.email, a.zip || "–", a.model || "–", formatDate(a.createdAt)])
        );
      });
    })
    .catch(() => {
      statusEl.textContent = "Fehler beim Laden der Statistik.";
    });
})();

// ---------- Hero-stegformulär på startsidan ----------
(function setupHeroWizard() {
  const intro = document.getElementById("hero-intro");
  const wizard = document.getElementById("hero-wizard");
  const success = document.getElementById("hero-success");
  if (!wizard || !success) return;

  const steps = Array.from(wizard.querySelectorAll(".hero-wizard-step"));
  const progressEl = document.getElementById("hero-wizard-progress");
  const backBtn = document.getElementById("hero-wizard-back");
  const nextBtn = document.getElementById("hero-wizard-next");
  const submitBtn = document.getElementById("hero-wizard-submit");
  const dots = Array.from(document.querySelectorAll(".hero-wizard-dot"));
  const totalSteps = steps.length;
  let currentStep = 1;

  function updateProgress() {
    const dict = translations[getSavedLang() || DEFAULT_LANG] || translations[DEFAULT_LANG];
    progressEl.textContent =
      dict["wizard.stepPrefix"] + " " + currentStep + " " + dict["wizard.stepOf"] + " " + totalSteps;
  }

  function updateDots() {
    dots.forEach((dot) => {
      const dotStep = Number(dot.getAttribute("data-step"));
      dot.classList.toggle("current", dotStep === currentStep);
      dot.classList.toggle("completed", dotStep < currentStep);
      dot.disabled = dotStep >= currentStep;
    });
  }

  function showStep(n) {
    steps.forEach((step) => {
      step.hidden = Number(step.getAttribute("data-step")) !== n;
    });
    // Rubrik/text syns bara tillsammans med steg 1, för att hålla senare steg fokuserade
    if (intro) intro.hidden = n !== 1;
    backBtn.hidden = n === 1;
    nextBtn.hidden = n === totalSteps;
    submitBtn.hidden = n !== totalSteps;
    updateProgress();
    updateDots();
  }

  // Prickar: klick på ett redan ifyllt steg hoppar tillbaka dit direkt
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

  const errorEl = document.getElementById("hero-wizard-error");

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
          // localStorage otillgängligt (privat läge e.d.) – ingen förifyllnad senare, inget krasch
        }
        wizard.hidden = true;
        if (intro) intro.hidden = true;
        success.hidden = false;
      })
      .catch((err) => {
        console.error("Registrering misslyckades:", err);
        submitBtn.disabled = false;
        if (errorEl) {
          const dict = translations[getSavedLang() || DEFAULT_LANG] || translations[DEFAULT_LANG];
          errorEl.textContent = dict["wizard.error"];
          errorEl.hidden = false;
        }
      });
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!wizard.hidden) updateProgress();
    });
  });

  showStep(currentStep);
})();

// ---------- Club-Umfrage (umfrage.html) ----------
// Måste spegla SURVEY_QUESTIONS i server.js (id/typ/max/options) – servern
// validerar oavsett, men listorna ska stämma så inget tyst faller bort.
const SURVEY_SECTIONS = [
  {
    id: "A",
    titleKey: "survey.sectionA",
    questions: [
      { id: "a1", type: "single", options: ["owns", "ordered", "considering", "interested", "other"] },
      { id: "a2", type: "single", options: ["7x", "7gt", "001", "x", "other", "none"] },
      { id: "a3", type: "single", options: ["lt3", "3to6", "6to12", "gt1y"] },
    ],
  },
  {
    id: "B",
    titleKey: "survey.sectionB",
    questions: [
      { id: "b1", type: "multi", max: 3, options: ["news", "software", "troubleshooting", "experiences", "reviews", "accessories", "charging", "service"] },
      { id: "b2", type: "scale" },
      { id: "b3", type: "multi", max: 3, options: ["guides", "bugs", "changelog", "tips", "service", "accessories", "faq"] },
      { id: "b4", type: "multi", max: 2, options: ["search", "kb", "ask", "ai", "summaries"] },
      { id: "b5", type: "scale" },
      { id: "b6", type: "multi", max: 2, options: ["forum", "email", "facebook", "discord", "push", "self"] },
      { id: "b7", type: "single", options: ["fast", "reliable", "news", "discussions", "knowledge", "influence"] },
    ],
  },
  {
    id: "C",
    titleKey: "survey.sectionC",
    questions: [
      { id: "c1", type: "multi", max: 3, options: ["insurance", "charging", "homecharger", "accessories", "service", "tires", "carcare", "other"] },
      { id: "c2", type: "scale" },
      { id: "c3", type: "multi", max: 3, options: ["insurance", "chargingops", "accessories", "workshops", "tires", "chargermakers", "other"] },
      { id: "c4", type: "scale" },
      { id: "c5", type: "single", options: ["cost", "info", "problems", "voice", "community", "combo"] },
    ],
  },
  {
    id: "D",
    titleKey: "survey.sectionD",
    questions: [
      { id: "d1", type: "multi", max: 2, options: ["mutualhelp", "kb", "representation", "benefits", "social", "news"], freeTextId: "d1_other", freeTextMax: 200 },
      { id: "d2", type: "multi", max: 3, options: ["news", "software", "help", "guides", "discussions", "benefits", "followissues"] },
      { id: "d3", type: "multi", options: ["read", "ask", "answer", "share", "report", "write", "activities", "help"] },
      { id: "d4", type: "multi", options: ["meetups", "digital", "experts", "initiatives", "tests", "none"] },
      { id: "d5", type: "text", textMax: 500 },
    ],
  },
  {
    id: "E",
    titleKey: "survey.sectionE",
    questions: [
      { id: "e1", type: "single", options: ["veryinterested", "wantinfo", "maybe", "othercontrib", "no"] },
      { id: "e2", type: "multi", options: ["moderation", "news", "kb", "activities", "tech", "other"], showIf: (a) => ["veryinterested", "wantinfo", "maybe"].includes(a.e1) },
      { id: "e3", type: "bool", showIf: (a) => ["veryinterested", "wantinfo", "maybe"].includes(a.e1) },
    ],
  },
];

(function setupSurveyPage() {
  const wizardRoot = document.getElementById("survey-wizard");
  if (!wizardRoot) return;

  const tabParticipateBtn = document.getElementById("survey-tab-participate");
  const tabResultsBtn = document.getElementById("survey-tab-results");
  const participateView = document.getElementById("survey-participate-view");
  const resultsView = document.getElementById("survey-results-view");
  const loginRequiredEl = document.getElementById("survey-login-required");
  const resumedNoteEl = document.getElementById("survey-resumed-note");
  const questionsEl = document.getElementById("survey-questions");
  const errorEl = document.getElementById("survey-error");
  const submitBtn = document.getElementById("survey-submit-btn");
  const thanksEl = document.getElementById("survey-thanks");
  const editAgainBtn = document.getElementById("survey-edit-again-btn");
  const resultsTotalEl = document.getElementById("survey-results-total");
  const resultsPreliminaryEl = document.getElementById("survey-results-preliminary");
  const modelFilterEl = document.getElementById("survey-model-filter");
  const resultsContentEl = document.getElementById("survey-results-content");

  let answers = {};
  let saveTimer = null;
  let resultsLoaded = false;
  const conditionalNodes = [];

  function dict() {
    return translations[getSavedLang() || DEFAULT_LANG] || translations[DEFAULT_LANG];
  }
  function t(key) {
    return dict()[key] || key;
  }

  function showTab(tab) {
    const isResults = tab === "results";
    tabParticipateBtn.classList.toggle("is-active", !isResults);
    tabResultsBtn.classList.toggle("is-active", isResults);
    participateView.hidden = isResults;
    resultsView.hidden = !isResults;
    if (isResults && !resultsLoaded) loadResults();
  }
  tabParticipateBtn.addEventListener("click", () => showTab("participate"));
  tabResultsBtn.addEventListener("click", () => showTab("results"));

  function updateSliderFill(slider) {
    const pct = ((Number(slider.value) - 1) / 4) * 100;
    slider.style.setProperty("--fill", pct + "%");
  }

  function updateMultiDisabled(question, optionsWrap) {
    const arr = Array.isArray(answers[question.id]) ? answers[question.id] : [];
    const atMax = question.max && arr.length >= question.max;
    optionsWrap.querySelectorAll(".survey-option").forEach((label) => {
      const input = label.querySelector("input");
      const disable = atMax && !input.checked;
      input.disabled = disable;
      label.classList.toggle("is-disabled", disable);
    });
  }

  function renderQuestion(question) {
    const wrap = document.createElement("div");
    wrap.className = "survey-question";

    if (question.type !== "bool") {
      const labelEl = document.createElement("label");
      labelEl.className = "survey-question-label";
      labelEl.textContent = t("survey.q." + question.id);
      wrap.appendChild(labelEl);
    }

    if (question.type === "multi" && question.max) {
      const note = document.createElement("span");
      note.className = "survey-max-note";
      note.textContent = t("survey.maxPrefix") + " " + question.max;
      wrap.appendChild(note);
    }

    if (question.type === "single" || question.type === "multi") {
      const optionsWrap = document.createElement("div");
      optionsWrap.className = "survey-options";
      const current = answers[question.id];
      const currentArr = Array.isArray(current) ? current : current ? [current] : [];

      question.options.forEach((optId) => {
        const checked = currentArr.includes(optId);
        const label = document.createElement("label");
        label.className = "survey-option" + (checked ? " is-checked" : "");
        const input = document.createElement("input");
        input.type = question.type === "single" ? "radio" : "checkbox";
        input.name = question.id;
        input.value = optId;
        input.checked = checked;
        const span = document.createElement("span");
        span.textContent = t("survey.opt." + question.id + "." + optId);
        label.appendChild(input);
        label.appendChild(span);

        input.addEventListener("change", () => {
          if (question.type === "single") {
            answers[question.id] = optId;
          } else {
            let arr = Array.isArray(answers[question.id]) ? answers[question.id].slice() : [];
            if (input.checked) {
              if (question.max && arr.length >= question.max) {
                input.checked = false;
                return;
              }
              arr.push(optId);
            } else {
              arr = arr.filter((v) => v !== optId);
            }
            answers[question.id] = arr;
          }
          label.classList.toggle("is-checked", input.checked);
          scheduleSave();
          if (question.type === "multi" && question.max) updateMultiDisabled(question, optionsWrap);
          if (question.id === "e1") updateConditionalVisibility();
        });
        optionsWrap.appendChild(label);
      });
      wrap.appendChild(optionsWrap);
      if (question.type === "multi" && question.max) updateMultiDisabled(question, optionsWrap);

      if (question.freeTextId) {
        const freeInput = document.createElement("input");
        freeInput.type = "text";
        freeInput.className = "survey-text-input";
        freeInput.style.marginTop = "0.75rem";
        freeInput.maxLength = question.freeTextMax || 200;
        freeInput.placeholder = t("survey.otherPlaceholder");
        freeInput.value = answers[question.freeTextId] || "";
        freeInput.addEventListener("input", () => {
          answers[question.freeTextId] = freeInput.value;
          scheduleSave();
        });
        wrap.appendChild(freeInput);
      }
    } else if (question.type === "scale") {
      const row = document.createElement("div");
      row.className = "rating-row";
      const header = document.createElement("div");
      header.className = "rating-row-header";
      const valueSpan = document.createElement("span");
      const val = answers[question.id];
      valueSpan.className = "rating-value" + (val ? "" : " is-unset");
      valueSpan.textContent = val || "–";
      header.appendChild(valueSpan);
      row.appendChild(header);

      const slider = document.createElement("input");
      slider.type = "range";
      slider.className = "rating-slider";
      slider.min = "1";
      slider.max = "5";
      slider.step = "1";
      slider.value = val || 3;
      updateSliderFill(slider);
      slider.addEventListener("input", () => {
        answers[question.id] = Number(slider.value);
        valueSpan.textContent = slider.value;
        valueSpan.classList.remove("is-unset");
        updateSliderFill(slider);
        scheduleSave();
      });
      row.appendChild(slider);

      const labels = document.createElement("div");
      labels.className = "rating-scale-labels";
      const lowSpan = document.createElement("span");
      lowSpan.textContent = "1 – " + t("survey.scaleLow");
      const highSpan = document.createElement("span");
      highSpan.textContent = "5 – " + t("survey.scaleHigh");
      labels.appendChild(lowSpan);
      labels.appendChild(highSpan);
      row.appendChild(labels);

      wrap.appendChild(row);
    } else if (question.type === "text") {
      const textarea = document.createElement("textarea");
      textarea.className = "survey-text-input";
      textarea.rows = 4;
      textarea.maxLength = question.textMax || 500;
      textarea.placeholder = t("survey.d5Placeholder");
      textarea.value = answers[question.id] || "";
      textarea.addEventListener("input", () => {
        answers[question.id] = textarea.value;
        scheduleSave();
      });
      wrap.appendChild(textarea);
    } else if (question.type === "bool") {
      const label = document.createElement("label");
      label.className = "survey-option" + (answers[question.id] ? " is-checked" : "");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = !!answers[question.id];
      const span = document.createElement("span");
      span.textContent = t("survey.consentContact");
      label.appendChild(input);
      label.appendChild(span);
      input.addEventListener("change", () => {
        answers[question.id] = input.checked;
        label.classList.toggle("is-checked", input.checked);
        scheduleSave();
      });
      wrap.appendChild(label);
    }

    return wrap;
  }

  function updateConditionalVisibility() {
    conditionalNodes.forEach(({ node, showIf }) => {
      node.hidden = !showIf(answers);
    });
  }

  function renderAll() {
    questionsEl.innerHTML = "";
    conditionalNodes.length = 0;
    SURVEY_SECTIONS.forEach((section) => {
      const heading = document.createElement("h2");
      heading.className = "profile-form-heading survey-section-heading";
      heading.textContent = t(section.titleKey);
      questionsEl.appendChild(heading);

      if (section.id === "E") {
        const intro = document.createElement("p");
        intro.className = "login-note";
        intro.textContent = t("survey.moderatorIntro");
        questionsEl.appendChild(intro);
      }

      section.questions.forEach((q) => {
        const node = renderQuestion(q);
        if (q.showIf) {
          node.hidden = !q.showIf(answers);
          conditionalNodes.push({ node, showIf: q.showIf });
        }
        questionsEl.appendChild(node);
      });
    });
    errorEl.hidden = true;
  }

  function scheduleSave() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => saveAnswers(false), 700);
  }

  function saveAnswers(markCompleted) {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    const payload = { answers };
    if (markCompleted) payload.completed = true;
    return fetch("/api/survey", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload),
    }).then((res) => res.json().then((data) => ({ ok: res.ok, data })));
  }

  submitBtn.addEventListener("click", () => {
    submitBtn.disabled = true;
    saveAnswers(true)
      .then(({ ok, data }) => {
        submitBtn.disabled = false;
        if (ok && data.ok) {
          wizardRoot.hidden = true;
          thanksEl.hidden = false;
        } else {
          errorEl.textContent = dict()["login.error.generic"];
          errorEl.hidden = false;
        }
      })
      .catch(() => {
        submitBtn.disabled = false;
        errorEl.textContent = dict()["login.error.generic"];
        errorEl.hidden = false;
      });
  });

  editAgainBtn.addEventListener("click", () => {
    thanksEl.hidden = true;
    wizardRoot.hidden = false;
    renderAll();
  });

  fetch("/api/me", { credentials: "same-origin" })
    .then((res) => res.json())
    .then((me) => {
      if (!me.loggedIn) {
        loginRequiredEl.hidden = false;
        return;
      }
      return fetch("/api/survey", { credentials: "same-origin" })
        .then((res) => res.json())
        .then((data) => {
          if (!data.ok) return;
          answers = data.answers || {};
          if (data.completed) {
            thanksEl.hidden = false;
          } else {
            wizardRoot.hidden = false;
            if (Object.keys(answers).length > 0) resumedNoteEl.hidden = false;
            renderAll();
          }
        });
    })
    .catch(() => {
      loginRequiredEl.hidden = false;
    });

  function findQuestion(questionId) {
    for (const section of SURVEY_SECTIONS) {
      const q = section.questions.find((q) => q.id === questionId);
      if (q) return q;
    }
    return null;
  }

  function renderBarChart(question, data) {
    const block = document.createElement("div");
    block.className = "survey-chart-block";
    const title = document.createElement("p");
    title.className = "survey-chart-title";
    title.textContent = t("survey.q." + question.id);
    block.appendChild(title);

    const base = data.respondedCount || 0;
    question.options.forEach((optId) => {
      const count = (data.counts && data.counts[optId]) || 0;
      const pct = base > 0 ? Math.round((count / base) * 100) : 0;
      const row = document.createElement("div");
      row.className = "survey-bar-row";

      const left = document.createElement("div");
      const label = document.createElement("p");
      label.className = "survey-bar-label";
      label.textContent = t("survey.opt." + question.id + "." + optId);
      const track = document.createElement("div");
      track.className = "survey-bar-track";
      const fill = document.createElement("div");
      fill.className = "survey-bar-fill";
      fill.style.width = pct + "%";
      track.appendChild(fill);
      left.appendChild(label);
      left.appendChild(track);

      const pctEl = document.createElement("span");
      pctEl.className = "survey-bar-pct";
      pctEl.textContent = pct + "%";

      row.appendChild(left);
      row.appendChild(pctEl);
      block.appendChild(row);
    });
    return block;
  }

  function renderScaleBlock(question, data) {
    const block = document.createElement("div");
    block.className = "survey-chart-block";
    const title = document.createElement("p");
    title.className = "survey-chart-title";
    title.textContent = t("survey.q." + question.id);
    block.appendChild(title);

    const row = document.createElement("div");
    row.className = "survey-bar-row";
    const left = document.createElement("div");
    const track = document.createElement("div");
    track.className = "survey-bar-track";
    const fill = document.createElement("div");
    fill.className = "survey-bar-fill";
    const avg = data.avg;
    fill.style.width = (avg ? ((avg - 1) / 4) * 100 : 0) + "%";
    track.appendChild(fill);
    left.appendChild(track);

    const pctEl = document.createElement("span");
    pctEl.className = "survey-bar-pct";
    pctEl.textContent = avg ? avg.toFixed(1) + " " + t("survey.resultsAvgSuffix") : "–";

    row.appendChild(left);
    row.appendChild(pctEl);
    block.appendChild(row);
    return block;
  }

  function populateModelFilter() {
    if (modelFilterEl.options.length) return;
    const a2 = findQuestion("a2");
    const allOpt = document.createElement("option");
    allOpt.value = "";
    allOpt.textContent = t("survey.resultsModelAll");
    modelFilterEl.appendChild(allOpt);
    a2.options.forEach((optId) => {
      const opt = document.createElement("option");
      opt.value = optId;
      opt.textContent = t("survey.opt.a2." + optId);
      modelFilterEl.appendChild(opt);
    });
  }

  function loadResults() {
    populateModelFilter();
    const model = modelFilterEl.value;
    const qs = model ? "?model=" + encodeURIComponent(model) : "";
    resultsContentEl.innerHTML = "";
    fetch("/api/survey/results" + qs)
      .then((res) => res.json())
      .then((data) => {
        resultsLoaded = true;
        resultsTotalEl.textContent = t("survey.resultsTotal") + ": " + data.total;
        resultsPreliminaryEl.hidden = !data.preliminary;

        if (data.insufficientData) {
          const p = document.createElement("p");
          p.className = "login-note";
          p.textContent = t("survey.resultsInsufficientData");
          resultsContentEl.appendChild(p);
          return;
        }
        if (!data.total) {
          const p = document.createElement("p");
          p.className = "login-note";
          p.textContent = t("survey.resultsNoData");
          resultsContentEl.appendChild(p);
          return;
        }
        Object.keys(data.questions || {}).forEach((qid) => {
          const question = findQuestion(qid);
          if (!question) return;
          const qdata = data.questions[qid];
          if (question.type === "scale") {
            resultsContentEl.appendChild(renderScaleBlock(question, qdata));
          } else {
            resultsContentEl.appendChild(renderBarChart(question, qdata));
          }
        });
      })
      .catch(() => {
        const p = document.createElement("p");
        p.className = "login-error";
        p.textContent = dict()["login.error.generic"];
        resultsContentEl.appendChild(p);
      });
  }

  modelFilterEl.addEventListener("change", loadResults);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!wizardRoot.hidden) renderAll();
      if (!resultsView.hidden) {
        modelFilterEl.innerHTML = "";
        loadResults();
      }
    });
  });

  showTab(window.location.hash === "#ergebnisse" ? "results" : "participate");
})();

// Gör så att klick på nav-länkar scrollar mjukt till rätt sektion
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const targetEl = document.querySelector(targetId);

    if (targetEl) {
      event.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  });
});


// ---------- Zeekr-Hilfe (hjalp.html) ----------
// Eget innehåll (inte kopierat från någon tredje part), ordnat per modell, på tyska och engelska.
// Modellkategorin längst ner per modell är låst tills man loggar in ("mesta innehållet fritt,
// en del kräver medlemskap" – uppmuntrar registrering utan att dölja för mycket).

const HELP_STATIC = {
  heroTitle: { de: "Zeekr-Hilfe", en: "Zeekr Help Centre" },
  heroIntro: {
    de: "Antworten auf die häufigsten Fragen rund um Service, Laden, Garantie und Bedienung – sortiert nach Modell. Wähle unten dein Modell aus.",
    en: "Answers to the most common questions about service, charging, warranty and features – organised by model. Choose your model below."
  },
  backBtn: { de: "← Andere Modelle anzeigen", en: "← Show other models" },
  lockedOverlay: {
    de: '🔒 Für Mitglieder &ndash; <a href="login.html">jetzt anmelden oder registrieren</a>, um die volle Antwort zu sehen.',
    en: '🔒 Members only &ndash; <a href="login.html">log in or register</a> to see the full answer.'
  },
  feedbackLink: {
    de: "Hat dir das nicht geholfen? Frag die Community auf Discord →",
    en: "Didn't this help? Ask the community on Discord →"
  },
  searchPlaceholder: {
    de: "Frage durchsuchen …",
    en: "Search questions …"
  },
  searchNoResults: {
    de: "Keine Fragen gefunden. Versuche einen anderen Suchbegriff.",
    en: "No questions found. Try a different search term."
  },
  forumLink: {
    de: "💬 Frage im Forum stellen →",
    en: "💬 Ask in the forum →"
  },
  forumBodyIntro: {
    de: "Frage von der Zeekr-Club-Hilfeseite:",
    en: "Question from the Zeekr Club help page:"
  }
};

// Welche Forum-Kategorie (Slug auf zeekrforum.de) ein "Frage im Forum stellen"-Link für
// die jeweiliger Modell-/Themenseite öffnen soll.
const HELP_FORUM_CATEGORY = {
  "001": "zeekr-001",
  "7x": "zeekr-7x",
  "7gt": "zeekr-7gt",
  x: "zeekr-x",
  "9x": "zeekr-9x",
  app: "general",
  "laden-unterwegs": "general",
  "kauf-leasing": "general"
};

function helpForumUrl(model, item) {
  const category = HELP_FORUM_CATEGORY[model.id] || "general";
  const title = helpPick(item.q);
  const body = helpPick(HELP_STATIC.forumBodyIntro) + "\n\n> " + helpPick(item.q) + "\n\n";
  const params = new URLSearchParams({ title: title, category: category, body: body });
  return "https://zeekrforum.de/new-topic?" + params.toString();
}

// En liten ikon per olåst kategori i tur och ordning; låsta kategorier får alltid ⭐.
const HELP_CATEGORY_ICONS = ["🔧", "🔋", "🔑", "💻", "🛞"];

// Egna, enkla schema-illustrationer (inga pressbilder) för enstaka frågor där en bild
// verkligen säger mer än text. Håll listan kort - bara de mest "visuella" frågorna.
const HELP_DIAGRAMS = {
  tyrePressure:
    '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reifendruck-Aufkleber an der B-Saeule">' +
    '<rect x="20" y="55" width="220" height="55" rx="16" fill="none" stroke="#d4af37" stroke-width="2"/>' +
    '<rect x="42" y="36" width="60" height="28" rx="6" fill="none" stroke="#d4af37" stroke-width="2"/>' +
    '<circle cx="68" cy="112" r="15" fill="none" stroke="#b3b3b3" stroke-width="2"/>' +
    '<circle cx="204" cy="112" r="15" fill="none" stroke="#b3b3b3" stroke-width="2"/>' +
    '<line x1="128" y1="60" x2="128" y2="30" stroke="#d4af37" stroke-width="1.5" stroke-dasharray="3,3"/>' +
    '<rect x="128" y="8" width="76" height="26" rx="4" fill="none" stroke="#d4af37" stroke-width="1.5"/>' +
    '<text x="166" y="25" text-anchor="middle" font-size="11" fill="#d4af37" font-family="system-ui">2.4 bar</text>' +
    '<text x="160" y="130" text-anchor="middle" font-size="11" fill="#b3b3b3" font-family="system-ui">B-Saeule / Fahrertuer</text>' +
    "</svg>",
  v2l:
    '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="V2L-Steckdose im Kofferraum">' +
    '<rect x="30" y="18" width="260" height="90" rx="10" fill="none" stroke="#b3b3b3" stroke-width="2"/>' +
    '<circle cx="230" cy="63" r="27" fill="none" stroke="#d4af37" stroke-width="2"/>' +
    '<circle cx="221" cy="55" r="3" fill="#d4af37"/>' +
    '<circle cx="239" cy="55" r="3" fill="#d4af37"/>' +
    '<rect x="223" y="66" width="14" height="11" rx="2" fill="#d4af37"/>' +
    '<text x="160" y="130" text-anchor="middle" font-size="11" fill="#b3b3b3" font-family="system-ui">V2L-Steckdose im Kofferraum</text>' +
    "</svg>"
};

function helpPick(obj) {
  const lang = (getSavedLang() || DEFAULT_LANG) === "en" ? "en" : "de";
  return obj[lang] || obj.de;
}

function helpModelName(model) {
  const lang = (getSavedLang() || DEFAULT_LANG) === "en" ? "en" : "de";
  return lang === "en" && model.nameEn ? model.nameEn : model.name;
}

const HELP_COMMON_CATEGORIES = () => [
  {
    title: { de: "Service & Garantie", en: "Service & Warranty" },
    items: [
      {
        q: { de: "Wie oft muss mein Zeekr zum Service?", en: "How often does my Zeekr need servicing?" },
        a: {
          de: "Die Serviceintervalle richten sich nach der Herstellervorgabe in deinem Serviceheft bzw. der Zeekr-App (meist zeit- oder kilometerbasiert, je nachdem was zuerst eintritt). Dein Vertragshändler kann dir den nächsten fälligen Termin anhand deiner Fahrgestellnummer nennen.",
          en: "Service intervals follow the manufacturer's schedule in your service book or the Zeekr app (usually time- or mileage-based, whichever comes first). Your dealer can tell you the next due date from your vehicle identification number."
        }
      },
      {
        q: { de: "Wie lange gilt die Fahrzeug- und Batteriegarantie?", en: "How long is the vehicle and battery warranty?" },
        a: {
          de: "Die genauen Garantiezeiträume (Fahrzeug, Antrieb, Batterie) stehen in deinen Kaufunterlagen bzw. der Garantieurkunde, da sie sich je nach Modelljahr und Markt unterscheiden können. Im Zweifel gibt dir dein Händler oder der Zeekr-Kundenservice verbindlich Auskunft.",
          en: "The exact warranty periods (vehicle, drivetrain, battery) are in your purchase documents or warranty certificate, since they can vary by model year and market. If in doubt, your dealer or Zeekr customer service can confirm the details."
        }
      },
      {
        q: { de: "Wo finde ich eine autorisierte Zeekr-Werkstatt in meiner Nähe?", en: "Where do I find an authorised Zeekr workshop near me?" },
        a: {
          de: "Die Zeekr-App und die Zeekr-Website haben einen Händler-/Werkstattfinder, der autorisierte Standorte in deiner Nähe anzeigt. Bei Unfallschäden oder Garantiefällen lohnt es sich, vorab kurz anzurufen und die Fahrgestellnummer bereitzuhalten.",
          en: "The Zeekr app and website have a dealer/workshop finder that shows authorised locations near you. For accident damage or warranty claims, it helps to call ahead and have your vehicle identification number ready."
        }
      }
    ]
  },
  {
    title: { de: "Laden & Reichweite", en: "Charging & Range" },
    items: [
      {
        q: { de: "Wie wirkt sich Kälte auf die Reichweite aus?", en: "How does cold weather affect range?" },
        a: {
          de: "Wie bei allen Elektrofahrzeugen sinkt die Reichweite bei niedrigen Temperaturen, unter anderem durch Heizung und einen kälteren Akku. Vorklimatisieren bei Steckerbetrieb und eine moderate Fahrweise helfen, den Effekt zu reduzieren.",
          en: "As with all EVs, range drops in cold weather, partly due to cabin heating and a colder battery. Pre-conditioning while plugged in and driving moderately both help reduce the effect."
        }
      },
      {
        q: { de: "Wie lade ich zuhause oder unterwegs?", en: "How do I charge at home or on the road?" },
        a: {
          de: "Zuhause lädst du am einfachsten über eine Wallbox (AC), unterwegs an öffentlichen Schnellladern (DC) über die im Fahrzeug bzw. in der Zeekr-App hinterlegten Ladekarten/Zahlungsmethoden. Die Zeekr-App zeigt dir kompatible Ladepunkte und den aktuellen Ladezustand an.",
          en: "At home, the easiest way is a wall box (AC); on the road, public fast chargers (DC) work with the charging cards or payment methods linked in your car or the Zeekr app. The app shows compatible charge points and your current state of charge."
        }
      },
      {
        q: { de: "Wie pflege ich die Batterie für eine lange Lebensdauer?", en: "How do I look after the battery for long-term health?" },
        a: {
          de: "Allgemein gilt: tägliches Laden auf 100% vermeiden (außer vor langen Fahrten), das Fahrzeug nicht dauerhaft extremer Hitze oder Kälte aussetzen und gelegentliches DC-Schnellladen ist unproblematisch. Details und Empfehlungen deines Modells findest du im Handbuch bzw. in der App.",
          en: "General good practice: avoid charging to 100% every day (except before long trips), avoid leaving the car in extreme heat or cold for long periods, and occasional DC fast charging is fine. Check your manual or the app for model-specific recommendations."
        }
      },
      {
        q: { de: "Wie plane ich eine längere Fahrt mit Ladestopps?", en: "How do I plan a longer trip with charging stops?" },
        a: {
          de: "Die integrierte Navigation kann Routen inklusive passender Ladestopps vorschlagen; alternativ helfen Apps von Ladenetzbetreibern mit Live-Verfügbarkeit. Prüfe vor Abfahrt in der Zeekr-App den Ladezustand und ob Ziel-Lader kompatibel sind.",
          en: "The built-in navigation can suggest routes with suitable charging stops; charging-network apps with live availability are a useful alternative. Before setting off, check your state of charge in the Zeekr app and confirm the chargers along your route are compatible."
        }
      }
    ]
  },
  {
    title: { de: "Schlüssel & Zugang", en: "Keys & Access" },
    items: [
      {
        q: { de: "Wie richte ich den digitalen Schlüssel auf dem Smartphone ein?", en: "How do I set up the digital key on my phone?" },
        a: {
          de: "Der digitale Schlüssel wird über die Zeekr-App eingerichtet und kann je nach Modell auch in Apple Wallet hinterlegt werden. Folge dem Einrichtungsassistenten in der App; dein physischer Schlüssel/deine Karte bleibt als Backup nutzbar.",
          en: "The digital key is set up through the Zeekr app and, depending on the model, can also be added to Apple Wallet. Follow the setup wizard in the app; your physical key or card still works as a backup."
        }
      },
      {
        q: { de: "Was tue ich, wenn die 12V-Batterie leer ist oder sich das Auto nicht entriegeln lässt?", en: "What do I do if the 12V battery is flat or the car won't unlock?" },
        a: {
          de: "Die meisten Zeekr-Modelle bieten eine Not-Entriegelung (siehe Handbuch für die genaue Stelle) sowie eine Möglichkeit, die Zeekr-App zur Fernentriegelung zu nutzen, sofern das Fahrzeug online ist. Hilft das nicht, wende dich an die Pannenhilfe (Nummer in der Zeekr-App unter „Hilfe“ oder in deinen Fahrzeugunterlagen).",
          en: "Most Zeekr models have an emergency unlock mechanism (check your manual for the exact location) and the Zeekr app can unlock remotely if the car is online. If that doesn't help, contact roadside assistance (the number is in the Zeekr app under 'Help' or in your vehicle documents)."
        }
      },
      {
        q: { de: "Wie füge ich ein Familienmitglied als weiteren Nutzer hinzu?", en: "How do I add a family member as an additional user?" },
        a: {
          de: "In der Zeekr-App kannst du weitere Personen einladen, die dann ein eigenes Profil mit eigenem digitalem Schlüssel erhalten. Je nach Modell lassen sich Berechtigungen (z. B. Höchstgeschwindigkeit, Zugriff auf Fahrzeugdaten) für eingeladene Nutzer einschränken.",
          en: "In the Zeekr app you can invite other people, who then get their own profile with their own digital key. Depending on the model, you can restrict permissions for invited users (e.g. top speed, access to vehicle data)."
        }
      }
    ]
  },
  {
    title: { de: "Technik & Bedienung", en: "Infotainment & Software" },
    items: [
      {
        q: { de: "Der Touchscreen reagiert nicht mehr – was tun?", en: "The touchscreen has frozen – what should I do?" },
        a: {
          de: "Ein Neustart des Infotainmentsystems (meist durch längeres Drücken bestimmter Tasten/Bildschirmbereiche für ca. 10 Sekunden, siehe Handbuch für die genaue Methode deines Modells) löst die meisten Aussetzer. Tritt das Problem wiederholt auf, melde es deinem Händler, damit ein Software-Update oder eine Diagnose geprüft werden kann.",
          en: "Restarting the infotainment system (usually by holding certain buttons or screen areas for about 10 seconds – check your manual for the exact method) fixes most freezes. If it keeps happening, report it to your dealer so a software update or diagnostic check can be arranged."
        }
      },
      {
        q: { de: "Wie funktionieren Software-Updates (OTA)?", en: "How do software (OTA) updates work?" },
        a: {
          de: "Updates werden in der Regel over-the-air eingespielt und im Fahrzeugmenü bzw. in der App angekündigt. Nach einem Update kann es vorkommen, dass sich Einstellungen (z. B. Fahrmodus) zurücksetzen – ein kurzer Check nach dem Update lohnt sich.",
          en: "Updates are usually delivered over-the-air and announced in the car's menu or the app. After an update, some settings (e.g. drive mode) may reset, so it's worth a quick check afterwards."
        }
      },
      {
        q: { de: "Wie aktualisiere ich das Kartenmaterial der Navigation?", en: "How do I update the navigation maps?" },
        a: {
          de: "Kartenupdates werden meist zusammen mit den regulären Software-Updates über WLAN eingespielt. Prüfe im Navigationsmenü oder in den Systemeinstellungen, ob eine neuere Kartenversion verfügbar ist.",
          en: "Map updates are usually delivered together with regular software updates over Wi-Fi. Check the navigation menu or system settings to see if a newer map version is available."
        }
      },
      {
        q: { de: "Wie setze ich das Infotainmentsystem auf Werkseinstellungen zurück?", en: "How do I reset the infotainment system to factory settings?" },
        a: {
          de: "Ein Zurücksetzen findest du in der Regel unter Systemeinstellungen → Allgemein → Zurücksetzen. Dabei werden persönliche Einstellungen, gekoppelte Geräte und gespeicherte Orte gelöscht – sichere wichtige Daten vorher, falls möglich, und führe den Reset nur durch, wenn ein Neustart das Problem nicht gelöst hat.",
          en: "A factory reset is usually found under System Settings → General → Reset. This clears personal settings, paired devices and saved locations, so back up anything important first if you can, and only reset if a simple restart hasn't fixed the issue."
        }
      }
    ]
  },
  {
    title: { de: "Reifen & Fahrassistenz", en: "Tyres & Driving Assistance" },
    items: [
      {
        q: { de: "Was ist bei Reifen und Winterreifen zu beachten?", en: "What should I know about tyres and winter tyres?" },
        diagram: "tyrePressure",
        a: {
          de: "Der empfohlene Reifendruck steht auf einem Aufkleber an der B-Säule (Fahrertür) sowie im Handbuch. Bei Winterreifen auf eine für das Fahrzeuggewicht geeignete Tragfähigkeit achten und die Reifendrucksensoren nach dem Wechsel neu kalibrieren/einlernen lassen.",
          en: "The recommended tyre pressure is on a sticker on the B-pillar (driver's door) and in the manual. For winter tyres, make sure the load rating suits the car's weight, and have the tyre pressure sensors recalibrated after the swap."
        }
      },
      {
        q: { de: "Welche Fahrassistenzsysteme unterstützen mich bei Glätte oder Schnee?", en: "Which driver assistance systems help in snow or icy conditions?" },
        a: {
          de: "Je nach Ausstattung stehen Systeme wie Traktionskontrolle, Spurhalteassistent und adaptiver Tempomat zur Verfügung; manche lassen sich bei winterlichen Bedingungen individuell anpassen oder deaktivieren. Details findest du im Menü „Fahrassistenz“ auf dem Touchscreen.",
          en: "Depending on equipment, systems like traction control, lane-keeping assist and adaptive cruise control are available; some can be adjusted or turned off individually in winter conditions. Details are in the 'Driver Assistance' menu on the touchscreen."
        }
      },
      {
        q: { de: "Welche Fahrmodi gibt es und wie wechsle ich zwischen ihnen?", en: "What drive modes are available and how do I switch between them?" },
        a: {
          de: "Je nach Modell und Ausstattung stehen Modi wie Komfort, Sport oder Eco zur Verfügung, die Gaspedal-Ansprechverhalten, Lenkung und ggf. Fahrwerk anpassen. Du wechselst sie meist über eine Schnellzugriffsleiste oder ein Menü auf dem zentralen Touchscreen.",
          en: "Depending on model and trim, modes like Comfort, Sport or Eco are available, adjusting throttle response, steering weight and, where fitted, suspension. You usually switch between them via a quick-access bar or menu on the central touchscreen."
        }
      }
    ]
  }
];

const HELP_MODELS = [
  {
    id: "001",
    name: "Zeekr 001",
    img: "assets/zeekr-help/001.jpg",
    categories: [
      ...HELP_COMMON_CATEGORIES(),
      {
        title: { de: "Kofferraum & Zuladung", en: "Boot & Cargo" },
        locked: true,
        items: [
          {
            q: { de: "Wie viel passt in den Zeekr 001?", en: "How much luggage fits in the Zeekr 001?" },
            a: {
              de: "Der 001 ist als Shooting Brake ausgelegt und bietet dank der flachen Ladekante und der umklappbaren Rücksitze viel Stauraum für ein Fahrzeug dieser Klasse. Die genaue Literangabe und maximale Zuladung findest du in deinen Fahrzeugpapieren bzw. im Zeekr-Konfigurator für deine Ausstattungsvariante.",
              en: "The 001 is a shooting brake with a flat load floor and folding rear seats, giving generous cargo space for its class. The exact litre capacity and maximum payload are in your vehicle documents or the Zeekr configurator for your specific trim."
            }
          },
          {
            q: { de: "Wird beim Zeekr 001 ein Anhängerbetrieb unterstützt?", en: "Can the Zeekr 001 tow a trailer?" },
            a: {
              de: "Ob und mit welcher zulässigen Anhängelast dein 001 ausgestattet ist, hängt von Motorisierung und optionaler Anhängekupplung ab. Verbindlich sind die Angaben in deinem Fahrzeugschein (Feld O.1/O.2) – frag bei deinem Händler nach, falls eine Kupplung nachgerüstet werden soll.",
              en: "Whether your 001 can tow, and the permitted towing weight, depends on the powertrain and whether an optional tow bar is fitted. The binding figures are in your vehicle registration document – ask your dealer if you want to retrofit a tow bar."
            }
          },
          {
            q: { de: "Welche Farb- und Felgenoptionen gibt es für den Zeekr 001?", en: "What colour and wheel options are available for the Zeekr 001?" },
            a: {
              de: "Die verfügbaren Außenfarben, Innenraum-Varianten und Felgengrößen unterscheiden sich je nach Modelljahr und Markt. Die aktuelle Auswahl siehst du im Zeekr-Konfigurator; deine eigene Ausstattung steht in deinen Kaufunterlagen.",
              en: "Available exterior colours, interior trims and wheel sizes vary by model year and market. Check the Zeekr configurator for the current lineup; your own car's exact spec is in your purchase documents."
            }
          }
        ]
      }
    ]
  },
  {
    id: "7x",
    name: "Zeekr 7X",
    img: "assets/zeekr-help/7x.jpg",
    categories: [
      ...HELP_COMMON_CATEGORIES(),
      {
        title: { de: "Anhängelast & Dachlast", en: "Towing & Roof Load" },
        locked: true,
        items: [
          {
            q: { de: "Darf ich mit dem 7X einen Anhänger ziehen?", en: "Can I tow a trailer with the 7X?" },
            a: {
              de: "Die zulässige Anhängelast hängt von Motorisierung und Ausstattung ab. Die verbindlichen Werte stehen in deinem Fahrzeugschein (Feld O.1/O.2) – frag im Zweifel vor dem ersten Anhängerbetrieb bei deinem Händler nach, ob eine Anhängekupplung nachgerüstet oder freigeschaltet werden muss.",
              en: "The permitted towing weight depends on the powertrain and trim. The binding figures are in your vehicle registration document – if in doubt, ask your dealer before towing for the first time whether a tow bar needs to be retrofitted or enabled."
            }
          },
          {
            q: { de: "Wie funktioniert der Dachlastträger-Anschluss beim 7X?", en: "How does the roof rail/rack mounting work on the 7X?" },
            a: {
              de: "Je nach Ausstattung verfügt der 7X über Dachreling bzw. Befestigungspunkte für kompatible Dachträgersysteme. Die maximale Dachlast steht im Handbuch – überschreite sie nicht, auch nicht in Kombination mit Dachbox und Ladung.",
              en: "Depending on trim, the 7X has roof rails or mounting points for compatible roof rack systems. The maximum roof load is in the manual – don't exceed it, including the combined weight of a roof box and its contents."
            }
          },
          {
            q: { de: "Lässt sich am 7X ein Fahrradträger montieren?", en: "Can a bike rack be mounted on the 7X?" },
            a: {
              de: "Ein Fahrradträger lässt sich in der Regel über die Anhängekupplung (Heckträger) oder kompatible Dachträgersysteme montieren. Achte auf die zulässige Stütz- bzw. Dachlast und auf freie Sicht auf das Kennzeichen/die Beleuchtung je nach Trägertyp.",
              en: "A bike rack usually mounts via the tow bar (rear-mounted carrier) or compatible roof rack systems. Mind the permitted nose weight or roof load, and make sure the number plate and lights stay visible depending on the carrier type."
            }
          }
        ]
      }
    ]
  },
  {
    id: "7gt",
    name: "Zeekr 7GT",
    img: "assets/zeekr-help/7gt.jpg",
    categories: [
      ...HELP_COMMON_CATEGORIES(),
      {
        title: { de: "Fahrwerk & Komfort", en: "Chassis & Comfort" },
        locked: true,
        items: [
          {
            q: { de: "Lässt sich das Fahrwerk des 7GT verstellen?", en: "Can the 7GT's suspension be adjusted?" },
            a: {
              de: "Je nach Ausstattungslinie verfügt der 7GT über unterschiedliche Fahrmodi, die Lenkung, Antrieb und ggf. Dämpfung anpassen. Welche Modi dein Fahrzeug anbietet, siehst du im Menü „Fahrmodus“ auf dem zentralen Touchscreen.",
              en: "Depending on trim, the 7GT offers different drive modes that adjust steering, powertrain response and, where fitted, damping. You can see which modes your car has in the 'Drive Mode' menu on the central touchscreen."
            }
          },
          {
            q: { de: "Welche Sportsitz- oder Performance-Optionen bietet der 7GT?", en: "What sport-seat or performance options does the 7GT offer?" },
            a: {
              de: "Je nach Ausstattungslinie kann der 7GT mit sportlicheren Sitzen, speziellen Felgen und angepassten Fahrprogrammen ausgestattet sein. Die genaue Ausstattung deines Fahrzeugs findest du im Zeekr-Konfigurator oder in deinen Kaufunterlagen.",
              en: "Depending on trim, the 7GT can come with sportier seats, specific wheel designs and tuned drive programs. Check the Zeekr configurator or your purchase documents for your car's exact specification."
            }
          },
          {
            q: { de: "Bietet der 7GT einen Sport- oder Launch-Modus mit stärkerer Beschleunigung?", en: "Does the 7GT offer a sport or launch mode with stronger acceleration?" },
            a: {
              de: "Je nach Antriebsvariante und Ausstattung kann der 7GT einen Sport- bzw. Performance-Modus bieten, der Ansprechverhalten und Kraftverteilung anpasst. Ob und wie ein Launch-Modus aktiviert wird, steht im Handbuch deiner Ausstattungslinie.",
              en: "Depending on the powertrain variant and trim, the 7GT may offer a sport or performance mode that sharpens throttle response and power delivery. Whether a launch mode is available and how to activate it is covered in the manual for your specific trim."
            }
          }
        ]
      }
    ]
  },
  {
    id: "x",
    name: "Zeekr X",
    img: "assets/zeekr-help/x.jpg",
    categories: [
      ...HELP_COMMON_CATEGORIES(),
      {
        title: { de: "Parken & Stadtverkehr", en: "Parking & City Driving" },
        locked: true,
        items: [
          {
            q: { de: "Welche Einparkhilfen hat der Zeekr X?", en: "What parking aids does the Zeekr X have?" },
            a: {
              de: "Je nach Ausstattung unterstützen Kamera(s), Sensoren und teilautomatisierte Einparkfunktionen beim Rangieren. Aktiviere/prüfe die Einstellungen unter „Fahrassistenz“ im Touchscreen-Menü, falls eine Funktion fehlt oder deaktiviert wirkt.",
              en: "Depending on equipment, cameras, sensors and semi-automated parking features assist with manoeuvring. Check the settings under 'Driver Assistance' in the touchscreen menu if a feature seems missing or switched off."
            }
          },
          {
            q: { de: "Eignet sich der Zeekr X gut für kurze Strecken und Laden an Normalladern?", en: "Is the Zeekr X well suited to short trips and charging on regular (AC) chargers?" },
            a: {
              de: "Als kompaktes Modell ist der X besonders für den Stadt- und Pendelverkehr ausgelegt und lässt sich gut über Nacht an einer Wallbox oder einem öffentlichen AC-Lader auf 100% laden. Für Details zu Ladezeiten und -leistung schau in die Zeekr-App oder dein Handbuch.",
              en: "As a compact model, the X is well suited to city and commuter driving, and charges comfortably overnight on a wall box or public AC charger. Check the Zeekr app or your manual for charging time and power details."
            }
          },
          {
            q: { de: "Wie aktiviere ich den Haustier-Modus (Pet Mode) im Zeekr X?", en: "How do I activate Pet Mode in the Zeekr X?" },
            a: {
              de: "Sofern dein X über einen Haustier-Modus verfügt, hält er bei abgestelltem Fahrzeug die Klimaanlage aktiv und zeigt außen einen Hinweis an, dass sich ein Tier im Auto befindet. Aktivieren kannst du ihn im Klima- bzw. Komfortmenü auf dem Touchscreen.",
              en: "If your X has Pet Mode, it keeps the climate control running while parked and shows an outside notice that a pet is in the car. You can turn it on in the climate or comfort menu on the touchscreen."
            }
          }
        ]
      }
    ]
  },
  {
    id: "9x",
    name: "Zeekr 9X",
    img: "assets/zeekr-help/9x.jpg",
    categories: [
      ...HELP_COMMON_CATEGORIES(),
      {
        title: { de: "V2L, Camping & dritte Sitzreihe", en: "V2L, Camping & Third Row" },
        locked: true,
        items: [
          {
            q: { de: "Kann ich externe Geräte über den 9X mit Strom versorgen (V2L)?", en: "Can I power external devices from the 9X (V2L)?" },
            diagram: "v2l",
            a: {
              de: "Sofern dein 9X über eine V2L-Funktion (Vehicle-to-Load) verfügt, findest du die Steckdose(n) im Innen- oder Kofferraum sowie die Aktivierung im Fahrzeugmenü. Beachte die maximale Dauerleistung aus dem Handbuch, bevor du größere Verbraucher anschließt.",
              en: "If your 9X has Vehicle-to-Load (V2L), the outlet(s) are in the cabin or boot, and you activate it in the car's menu. Check the maximum continuous output in the manual before plugging in larger devices."
            }
          },
          {
            q: { de: "Wie funktioniert die dritte Sitzreihe im 9X?", en: "How does the third row of seats work in the 9X?" },
            a: {
              de: "Die dritte Sitzreihe lässt sich je nach Ausstattung manuell oder elektrisch umklappen, meist über Bedienelemente im Kofferraum oder über das Touchscreen-Menü. Für die genaue Bedienung und maximale Zuladung bei aufgeklappter Reihe schau ins Handbuch.",
              en: "Depending on trim, the third row folds manually or electrically, usually via controls in the boot or the touchscreen menu. Check the manual for exact operation and maximum payload when the third row is in use."
            }
          },
          {
            q: { de: "Welche Anhängelast schafft der große 9X?", en: "What towing weight can the full-size 9X handle?" },
            a: {
              de: "Als größtes Modell im Zeekr-Line-up hat der 9X in vielen Ausstattungen eine vergleichsweise hohe zulässige Anhängelast, die aber je nach Motorisierung variiert. Die verbindlichen Werte stehen in deinem Fahrzeugschein (Feld O.1/O.2).",
              en: "As the largest model in the Zeekr line-up, the 9X has a comparatively high permitted towing weight in many trims, though it varies by powertrain. The binding figures are in your vehicle registration document."
            }
          }
        ]
      }
    ]
  },
  {
    id: "app",
    name: "Zeekr-App & digitale Dienste",
    nameEn: "Zeekr App & Digital Services",
    img: "assets/zeekr-help/app.jpg",
    categories: [
      {
        title: { de: "Konto & Einrichtung", en: "Account & Setup" },
        items: [
          {
            q: { de: "Wie richte ich die Zeekr-App erstmalig ein?", en: "How do I set up the Zeekr app for the first time?" },
            a: {
              de: "Lade die Zeekr-App im App Store bzw. Play Store herunter, erstelle ein Konto mit deiner E-Mail-Adresse und folge dem Einrichtungsassistenten, um dein Fahrzeug über die Fahrgestellnummer oder einen QR-Code im Auto zu verknüpfen.",
              en: "Download the Zeekr app from the App Store or Play Store, create an account with your email address, and follow the setup wizard to link your car using its vehicle identification number or a QR code in the car."
            }
          },
          {
            q: { de: "Wie verknüpfe ich mehrere Fahrzeuge mit einem Konto?", en: "How do I link more than one car to one account?" },
            a: {
              de: "In den Kontoeinstellungen der App gibt es die Option „Fahrzeug hinzufügen“. Du kannst zwischen verknüpften Fahrzeugen über ein Dropdown-Menü oben in der App wechseln.",
              en: "In the app's account settings there is an 'Add vehicle' option. You can switch between linked cars using a dropdown menu near the top of the app."
            }
          },
          {
            q: { de: "Ich habe mein App-Passwort vergessen – was tue ich?", en: "I've forgotten my app password – what do I do?" },
            a: {
              de: "Nutze „Passwort vergessen“ auf dem Login-Bildschirm, um einen Reset-Link oder -Code per E-Mail zu erhalten. Sollte das nicht funktionieren, wende dich an den Zeekr-Kundenservice mit deiner registrierten E-Mail-Adresse.",
              en: "Use 'Forgot password' on the login screen to get a reset link or code by email. If that doesn't work, contact Zeekr customer service with your registered email address."
            }
          }
        ]
      },
      {
        title: { de: "Fernfunktionen", en: "Remote Functions" },
        items: [
          {
            q: { de: "Welche Fernfunktionen bietet die App?", en: "What remote functions does the app offer?" },
            a: {
              de: "Je nach Modell und Abo gehören dazu Ver-/Entriegeln, Vorklimatisierung, Standortanzeige, Ladezustand und -steuerung sowie Fahrzeugstatus (Fenster, Lichter). Der genaue Funktionsumfang steht im entsprechenden Menü der App.",
              en: "Depending on model and subscription, these include lock/unlock, pre-conditioning, location, charge status and control, and vehicle status (windows, lights). The exact feature set is shown in the app's relevant menu."
            }
          },
          {
            q: { de: "Warum zeigt die App meinen Standort oder Ladezustand nicht aktuell an?", en: "Why doesn't the app show my current location or charge status?" },
            a: {
              de: "Das deutet meist auf eine schwache Mobilfunkverbindung des Fahrzeugs oder eine veraltete Zwischenspeicherung in der App hin. Ziehe in der App zum Aktualisieren nach unten, oder starte die App neu; bleibt das Problem bestehen, prüfe den Online-Status deines Fahrzeugs im Menü.",
              en: "This usually points to a weak mobile connection in the car or a stale cached value in the app. Pull down to refresh in the app, or restart it; if the problem persists, check your car's online status in the menu."
            }
          },
          {
            q: { de: "Wie behebe ich Verbindungsprobleme zwischen App und Fahrzeug?", en: "How do I fix connection problems between the app and my car?" },
            a: {
              de: "Prüfe zunächst, ob dein Fahrzeug eine aktive Mobilfunk-/WLAN-Verbindung hat, und ob die App-Berechtigungen (Standort, Benachrichtigungen) auf deinem Smartphone aktiviert sind. Ein Ab- und wieder Anmelden in der App löst die meisten Verbindungsprobleme.",
              en: "First check whether your car has an active mobile or Wi-Fi connection, and that the app's permissions (location, notifications) are enabled on your phone. Logging out and back into the app resolves most connection issues."
            }
          }
        ]
      },
      {
        title: { de: "Datenschutz & Kontosicherheit", en: "Privacy & Account Security" },
        items: [
          {
            q: { de: "Welche Daten sammelt die Zeekr-App und wie kann ich das einsehen?", en: "What data does the Zeekr app collect and how can I review it?" },
            a: {
              de: "Die Datenschutzerklärung in der App bzw. auf der Zeekr-Website listet auf, welche Fahrzeug- und Nutzungsdaten verarbeitet werden. Als EU-Nutzer hast du zudem ein Auskunftsrecht nach DSGVO, das du über den Kundenservice geltend machen kannst.",
              en: "The privacy policy in the app or on the Zeekr website lists which vehicle and usage data is processed. As an EU user you also have a right of access under GDPR, which you can exercise through customer service."
            }
          },
          {
            q: { de: "Wie aktiviere ich die Zwei-Faktor-Authentifizierung?", en: "How do I enable two-factor authentication?" },
            a: {
              de: "Sofern verfügbar, findest du die Option unter Kontoeinstellungen → Sicherheit. Aktivierte Zwei-Faktor-Authentifizierung erschwert es Dritten erheblich, auf dein Konto und damit auf Fahrzeugfunktionen zuzugreifen.",
              en: "Where available, you'll find this option under Account Settings → Security. Enabling two-factor authentication makes it much harder for others to access your account and, through it, your car's functions."
            }
          },
          {
            q: { de: "Wie lösche ich mein Zeekr-Konto?", en: "How do I delete my Zeekr account?" },
            a: {
              de: "Eine Löschanfrage stellst du über die Kontoeinstellungen in der App oder direkt beim Zeekr-Kundenservice. Entferne vorher alle Fahrzeugverknüpfungen und digitalen Schlüssel, damit der Zugriff sauber übertragen oder entfernt wird.",
              en: "You can request deletion via the app's account settings or directly through Zeekr customer service. Remove all vehicle links and digital keys first, so access is cleanly transferred or removed."
            }
          }
        ]
      },
      {
        title: { de: "Erweiterte App-Funktionen", en: "Advanced App Features" },
        locked: true,
        items: [
          {
            q: { de: "Wie teile ich Zugriff mit einem Zweitnutzer dauerhaft oder temporär?", en: "How do I share access with a second user, permanently or temporarily?" },
            a: {
              de: "Über „Nutzer verwalten“ in der App kannst du Personen dauerhaft einladen oder einen zeitlich befristeten Zugriff (z. B. für eine Werkstatt oder Mietsituation) einrichten, inklusive einschränkbarer Berechtigungen.",
              en: "Via 'Manage users' in the app you can invite people permanently or set up time-limited access (for example for a workshop or a rental situation), including restrictable permissions."
            }
          },
          {
            q: { de: "Gibt es eine Zeekr-App für die Apple Watch oder andere Smartwatches?", en: "Is there a Zeekr app for Apple Watch or other smartwatches?" },
            a: {
              de: "Je nach Region und App-Version kann eine Begleit-App für Smartwatches verfügbar sein, die grundlegende Funktionen wie Status und Ver-/Entriegeln anzeigt. Prüfe den App Store auf deiner Watch-Plattform für Verfügbarkeit.",
              en: "Depending on region and app version, a companion app for smartwatches may be available, showing basic functions like status and lock/unlock. Check your watch platform's app store for availability."
            }
          }
        ]
      }
    ]
  },
  {
    id: "laden-unterwegs",
    name: "Laden unterwegs",
    nameEn: "Charging on the Road",
    img: "assets/zeekr-help/laden-unterwegs.jpg",
    categories: [
      {
        title: { de: "Ladekarten & Netzwerke", en: "Charging Cards & Networks" },
        items: [
          {
            q: { de: "Welche Ladekarte brauche ich für öffentliche Ladesäulen?", en: "What charging card do I need for public chargers?" },
            a: {
              de: "Viele Ladenetzbetreiber bieten eigene Karten oder Apps an; manche Zeekr-Modelle kommen zusätzlich mit einer Partner-Ladekarte, die mehrere Netzwerke abdeckt. Welche Karte(n) zu deinem Fahrzeug gehören, steht in deinen Kaufunterlagen.",
              en: "Many charging network operators offer their own cards or apps; some Zeekr models additionally come with a partner charging card covering several networks. Check your purchase documents for which card(s) belong to your car."
            }
          },
          {
            q: { de: "Wie bezahle ich an einer Schnellladesäule ohne eigene Ladekarte?", en: "How do I pay at a fast charger without my own charging card?" },
            a: {
              de: "Die meisten öffentlichen Schnelllader akzeptieren mittlerweile Kreditkarte, Debitkarte oder einen QR-Code-Zahlvorgang direkt am Terminal, auch ohne Vertrag oder App.",
              en: "Most public fast chargers now accept credit card, debit card or a QR-code payment flow directly at the terminal, even without a contract or app."
            }
          },
          {
            q: { de: "Funktioniert Plug & Charge mit meinem Zeekr?", en: "Does Plug & Charge work with my Zeekr?" },
            a: {
              de: "Plug & Charge (automatische Authentifizierung beim Anstecken, ohne Karte oder App) ist nicht an jeder Ladesäule und nicht bei jedem Zeekr-Modell verfügbar. Prüfe die Unterstützung in deiner Zeekr-App bzw. beim jeweiligen Ladenetzbetreiber.",
              en: "Plug & Charge (automatic authentication when you plug in, no card or app needed) isn't available at every charger or on every Zeekr model. Check support in your Zeekr app or with the specific charging network operator."
            }
          }
        ]
      },
      {
        title: { de: "Laden im Ausland", en: "Charging Abroad" },
        items: [
          {
            q: { de: "Kann ich mit meinem Zeekr im europäischen Ausland laden?", en: "Can I charge my Zeekr elsewhere in Europe?" },
            a: {
              de: "Ja, die meisten europäischen Schnelllader nutzen den gleichen CCS-Standard wie in Deutschland. Nützlich ist eine Ladekarte/App mit europaweiter Netzabdeckung, damit du nicht in jedem Land eine neue App installieren musst.",
              en: "Yes, most European fast chargers use the same CCS standard as in Germany. A charging card or app with Europe-wide network coverage is useful, so you don't need to install a new app in every country."
            }
          },
          {
            q: { de: "Was muss ich bei unterschiedlichen Steckertypen im Ausland beachten?", en: "What should I know about different connector types abroad?" },
            a: {
              de: "Für DC-Schnellladen ist CCS in ganz Europa weit verbreitet; für AC-Laden an Wallboxen/Normalladern kann sich der Steckertyp je nach Land unterscheiden (z. B. Typ 2 ist europäischer Standard). Ein Adapter-Set für den Urlaub kann sinnvoll sein.",
              en: "For DC fast charging, CCS is widely used across Europe; for AC charging at wall boxes or regular chargers, the connector can differ by country (Type 2 is the European standard). An adapter set can be useful for travel."
            }
          },
          {
            q: { de: "Gibt es Roaming-Gebühren beim Laden im Ausland?", en: "Are there roaming fees when charging abroad?" },
            a: {
              de: "Manche Ladekarten/Apps berechnen einen Aufschlag für Ladevorgänge außerhalb des Heimatnetzes, ähnlich wie Handy-Roaming. Prüfe die Preisliste deines Anbieters vor einer Auslandsfahrt, um Überraschungen zu vermeiden.",
              en: "Some charging cards or apps add a surcharge for sessions outside your home network, similar to mobile phone roaming. Check your provider's price list before a trip abroad to avoid surprises."
            }
          }
        ]
      },
      {
        title: { de: "Probleme beim Laden", en: "Charging Problems" },
        items: [
          {
            q: { de: "Die Ladesäule startet den Ladevorgang nicht – was tue ich?", en: "The charger won't start charging – what should I do?" },
            a: {
              de: "Prüfe, ob der Stecker vollständig eingerastet ist, ob dein Fahrzeug den Ladevorgang über die App freigeben muss, und ob die Ladesäule selbst als „außer Betrieb“ markiert ist. Ein Neustart des Ladevorgangs über App oder RFID-Karte hilft oft.",
              en: "Check that the connector is fully clicked in, whether your car needs the session authorised via the app, and whether the charger itself is marked out of service. Restarting the session via the app or RFID card often helps."
            }
          },
          {
            q: { de: "Der Ladestecker lässt sich nach dem Laden nicht entfernen – was tue ich?", en: "The charging cable won't release after charging – what should I do?" },
            a: {
              de: "Entriegle das Ladekabel zuerst über die Zeekr-App oder den Fahrzeugschlüssel, bevor du am Stecker ziehst. Hilft das nicht, kann ein kurzer Neustart des Infotainmentsystems die Entriegelung auslösen; als letzte Option hilft die Pannenhilfe weiter.",
              en: "Unlock the charging cable first via the Zeekr app or your car key before pulling on the connector. If that doesn't help, a quick infotainment restart can trigger the release; as a last resort, roadside assistance can help."
            }
          }
        ]
      },
      {
        title: { de: "Kosten & Abrechnung", en: "Costs & Billing" },
        locked: true,
        items: [
          {
            q: { de: "Wie finde ich die günstigsten Lademöglichkeiten in meiner Umgebung?", en: "How do I find the cheapest charging options near me?" },
            a: {
              de: "Apps wie die der großen Ladenetzbetreiber oder unabhängige Lade-Apps zeigen Preise pro kWh in Echtzeit an und lassen sich nach Preis sortieren. Laden zuhause über eine Wallbox ist in der Regel trotzdem die günstigste Option.",
              en: "Apps from major charging networks, or independent charging apps, show per-kWh prices in real time and can be sorted by price. Charging at home via a wall box is usually still the cheapest option overall."
            }
          },
          {
            q: { de: "Kann ich Ladekosten als Firmenwagen-Nutzer absetzen oder abrechnen?", en: "Can I claim or expense charging costs as a company-car user?" },
            a: {
              de: "Das hängt von deiner Firmenregelung und den steuerlichen Vorgaben ab; viele Unternehmen nutzen dafür separate Abrechnungs-Apps oder Pauschalen für Laden zuhause. Kläre die genauen Regeln mit deiner Lohnbuchhaltung oder deinem Arbeitgeber.",
              en: "This depends on your employer's policy and tax rules; many companies use separate billing apps or flat-rate reimbursement for home charging. Check the exact rules with your payroll department or employer."
            }
          }
        ]
      }
    ]
  },
  {
    id: "kauf-leasing",
    name: "Kauf, Leasing & Versicherung",
    nameEn: "Purchase, Leasing & Insurance",
    img: "assets/zeekr-help/kauf-leasing.jpg",
    categories: [
      {
        title: { de: "Kaufprozess", en: "Purchase Process" },
        items: [
          {
            q: { de: "Wie läuft der Bestellprozess für einen neuen Zeekr ab?", en: "How does the order process for a new Zeekr work?" },
            a: {
              de: "Die Konfiguration erfolgt meist online im Zeekr-Konfigurator oder gemeinsam mit einem Händler, gefolgt von einer Anzahlung/Reservierung, Finanzierungs-/Leasingauswahl und einem Liefertermin, sobald das Fahrzeug produziert und ausgeliefert wird.",
              en: "Configuration usually happens online in the Zeekr configurator or together with a dealer, followed by a deposit/reservation, choosing financing or leasing, and a delivery date once the car is built and shipped."
            }
          },
          {
            q: { de: "Was ist der Unterschied zwischen Lagerfahrzeug und Konfiguration?", en: "What's the difference between a stock car and a custom configuration?" },
            a: {
              de: "Ein Lagerfahrzeug ist bereits produziert oder in Produktion mit einer festen Ausstattung und meist kürzerer Lieferzeit; eine eigene Konfiguration erlaubt individuelle Farb-/Ausstattungswahl, dauert aber in der Regel länger.",
              en: "A stock car is already built or in production with a fixed specification and usually a shorter delivery time; a custom configuration lets you choose your own colour and options, but generally takes longer."
            }
          },
          {
            q: { de: "Wie lange sind aktuell die Lieferzeiten?", en: "What are current delivery times?" },
            a: {
              de: "Lieferzeiten schwanken je nach Modell, Ausstattung und Nachfrage und werden am zuverlässigsten direkt von deinem Händler anhand des aktuellen Bestellstatus genannt.",
              en: "Delivery times vary by model, specification and demand, and your dealer can give you the most reliable estimate based on the current order status."
            }
          }
        ]
      },
      {
        title: { de: "Leasing & Finanzierung", en: "Leasing & Financing" },
        items: [
          {
            q: { de: "Welche Leasing- und Finanzierungsoptionen bietet Zeekr an?", en: "What leasing and financing options does Zeekr offer?" },
            a: {
              de: "Je nach Markt gehören dazu klassisches Privat- oder Gewerbeleasing, Ratenfinanzierung mit Schlussrate sowie gelegentliche Partnerangebote mit Banken. Die aktuellen Konditionen erhältst du bei deinem Händler oder im Zeekr-Konfigurator.",
              en: "Depending on the market, these include classic private or business leasing, instalment financing with a final balloon payment, and occasional partner offers with banks. Current terms are available from your dealer or the Zeekr configurator."
            }
          },
          {
            q: { de: "Was passiert am Ende der Leasinglaufzeit?", en: "What happens at the end of the lease term?" },
            a: {
              de: "Üblicherweise kannst du das Fahrzeug zurückgeben, zum vereinbarten Restwert kaufen, oder in ein neues Leasing umsteigen. Die genauen Optionen und etwaige Mehrkilometer-/Schadenskosten stehen in deinem Leasingvertrag.",
              en: "You can typically return the car, buy it for the agreed residual value, or move into a new lease. The exact options and any excess-mileage or damage charges are set out in your lease contract."
            }
          },
          {
            q: { de: "Kann ich mein Leasingfahrzeug vorzeitig zurückgeben oder wechseln?", en: "Can I return or swap my lease car early?" },
            a: {
              de: "Das hängt vom Leasinggeber und den Vertragsbedingungen ab und ist oft mit zusätzlichen Kosten verbunden. Wende dich direkt an deine Leasinggesellschaft, um die Möglichkeiten für deinen Vertrag zu klären.",
              en: "This depends on the leasing company and contract terms, and often comes with additional costs. Contact your leasing company directly to clarify the options for your specific contract."
            }
          }
        ]
      },
      {
        title: { de: "Versicherung", en: "Insurance" },
        items: [
          {
            q: { de: "Worauf sollte ich bei der Kfz-Versicherung für ein Elektrofahrzeug achten?", en: "What should I look out for in car insurance for an EV?" },
            a: {
              de: "Wichtig sind eine ausreichende Deckung für den Akku (z. B. bei Beschädigung oder Brand) sowie ob Wallbox/Ladezubehör mitversichert sind. Vergleiche mehrere Anbieter, da sich die Einstufung für Elektrofahrzeuge je nach Versicherer unterscheiden kann.",
              en: "Key points are adequate cover for the battery (e.g. damage or fire) and whether your wall box or charging accessories are included. Compare several providers, since EV risk classification can differ between insurers."
            }
          },
          {
            q: { de: "Gibt es spezielle Versicherungspakete für Zeekr-Modelle?", en: "Are there special insurance packages for Zeekr models?" },
            a: {
              de: "Einige Versicherer und Händler bieten Partnerpakete speziell für Zeekr-Fahrzeuge an, teils mit Rabatten oder zugeschnittenen Leistungen. Frag bei deinem Händler nach, ob es für deinen Markt ein solches Angebot gibt.",
              en: "Some insurers and dealers offer partner packages specifically for Zeekr vehicles, sometimes with discounts or tailored cover. Ask your dealer whether such an offer exists in your market."
            }
          }
        ]
      },
      {
        title: { de: "Wiederverkauf & Wertentwicklung", en: "Resale & Value" },
        locked: true,
        items: [
          {
            q: { de: "Wie entwickelt sich der Wiederverkaufswert von Zeekr-Modellen?", en: "How does the resale value of Zeekr models develop?" },
            a: {
              de: "Wie bei allen noch relativ neuen Marken ist die Datenlage zur Wertentwicklung begrenzt; Batteriezustand, Laufleistung, Modellpflege und Marktverfügbarkeit beeinflussen den Wiederverkaufswert spürbar. Aktuelle Gebrauchtwagen-Portale geben eine grobe Orientierung.",
              en: "As with any relatively new brand, resale data is still limited; battery health, mileage, model updates and market availability all noticeably affect resale value. Current used-car listing sites give a rough sense of the market."
            }
          },
          {
            q: { de: "Worauf sollte ich beim Verkauf meines gebrauchten Zeekr achten?", en: "What should I watch for when selling my used Zeekr?" },
            a: {
              de: "Ein aktueller Batteriegesundheits-Check (State of Health), vollständige Servicehistorie und ein gepflegtes digitales Schlüsselmanagement (alte Nutzer entfernen!) erleichtern den Verkauf und schaffen Vertrauen bei Käufern.",
              en: "An up-to-date battery health (State of Health) check, a complete service history, and tidy digital key management (remove old users!) make a sale easier and build trust with buyers."
            }
          }
        ]
      }
    ]
  }
];

(function setupHelpPage() {
  const pickerEl = document.getElementById("help-model-picker");
  if (!pickerEl) return; // bara kör på hjalp.html

  const contentEl = document.getElementById("help-content");
  const titleEl = document.getElementById("help-model-title");
  const categoriesEl = document.getElementById("help-categories");
  const backBtn = document.getElementById("help-back-btn");
  const heroTitleEl = document.getElementById("help-hero-title");
  const heroIntroEl = document.getElementById("help-hero-intro");
  const searchEl = document.getElementById("help-search");
  const searchNoResultsEl = document.getElementById("help-search-no-results");

  let loggedIn = false;
  let currentModel = null;

  function applyHelpStaticText() {
    heroTitleEl.textContent = helpPick(HELP_STATIC.heroTitle);
    heroIntroEl.textContent = helpPick(HELP_STATIC.heroIntro);
    backBtn.textContent = helpPick(HELP_STATIC.backBtn);
    searchEl.placeholder = helpPick(HELP_STATIC.searchPlaceholder);
    searchNoResultsEl.textContent = helpPick(HELP_STATIC.searchNoResults);
  }

  // Filtrerar frågorna i den öppna modellen efter söktext, utan att rendera om allt
  function applySearchFilter() {
    const query = searchEl.value.trim().toLowerCase();
    let anyVisible = false;

    categoriesEl.querySelectorAll(".help-category").forEach((catEl) => {
      let catHasVisible = false;
      catEl.querySelectorAll(".help-item").forEach((itemEl) => {
        const matches = !query || itemEl.textContent.toLowerCase().includes(query);
        itemEl.hidden = !matches;
        if (matches) catHasVisible = true;
      });
      catEl.hidden = !catHasVisible;
      if (catHasVisible) anyVisible = true;
    });

    searchNoResultsEl.hidden = anyVisible;
  }

  function renderModel(model, focusItemId) {
    currentModel = model;
    titleEl.textContent = helpModelName(model);
    categoriesEl.innerHTML = "";
    searchEl.value = "";
    searchNoResultsEl.hidden = true;

    let globalIndex = 0;

    model.categories.forEach((cat, catIndex) => {
      const catEl = document.createElement("div");
      catEl.className = "help-category";

      const unlockedCatIndex = model.categories.slice(0, catIndex).filter((c) => !c.locked).length;
      const icon = cat.locked ? "⭐" : (HELP_CATEGORY_ICONS[unlockedCatIndex] || "");
      const heading = document.createElement("h3");
      heading.textContent = icon + " " + helpPick(cat.title);
      catEl.appendChild(heading);

      cat.items.forEach((item) => {
        globalIndex += 1;
        const itemEl = document.createElement("div");
        itemEl.className = "help-item";
        itemEl.id = "help-item-" + model.id + "-" + globalIndex;

        const iconEl = document.createElement("div");
        iconEl.className = "help-item-icon";
        iconEl.textContent = icon;
        itemEl.appendChild(iconEl);

        const bodyEl = document.createElement("div");
        bodyEl.className = "help-item-body";
        itemEl.appendChild(bodyEl);

        const qEl = document.createElement("p");
        qEl.className = "help-question";
        qEl.textContent = helpPick(item.q);
        bodyEl.appendChild(qEl);

        if (item.diagram && HELP_DIAGRAMS[item.diagram]) {
          const diagramEl = document.createElement("div");
          diagramEl.className = "help-item-diagram";
          diagramEl.innerHTML = HELP_DIAGRAMS[item.diagram];
          bodyEl.appendChild(diagramEl);
        }

        const aEl = document.createElement("p");
        aEl.className = "help-answer";
        aEl.textContent = helpPick(item.a);

        if (cat.locked && !loggedIn) {
          const lockWrap = document.createElement("div");
          lockWrap.className = "help-locked";
          lockWrap.appendChild(aEl);

          const overlay = document.createElement("div");
          overlay.className = "help-locked-overlay";
          overlay.innerHTML = helpPick(HELP_STATIC.lockedOverlay);
          lockWrap.appendChild(overlay);

          bodyEl.appendChild(lockWrap);
        } else {
          bodyEl.appendChild(aEl);

          const linksWrap = document.createElement("div");
          linksWrap.className = "help-item-links";

          const feedbackEl = document.createElement("a");
          feedbackEl.className = "help-feedback-link";
          feedbackEl.href = "https://discord.gg/8UYRfZAgHB";
          feedbackEl.target = "_blank";
          feedbackEl.rel = "noopener noreferrer";
          feedbackEl.textContent = helpPick(HELP_STATIC.feedbackLink);
          linksWrap.appendChild(feedbackEl);

          const forumEl = document.createElement("a");
          forumEl.className = "help-forum-link";
          forumEl.href = helpForumUrl(model, item);
          forumEl.target = "_blank";
          forumEl.rel = "noopener noreferrer";
          forumEl.textContent = helpPick(HELP_STATIC.forumLink);
          linksWrap.appendChild(forumEl);

          bodyEl.appendChild(linksWrap);
        }

        catEl.appendChild(itemEl);
      });

      categoriesEl.appendChild(catEl);
    });

    pickerEl.hidden = true;
    contentEl.hidden = false;

    try {
      history.replaceState(null, "", "#" + model.id);
    } catch (e) {
      // ignorera om history-API skulle vara blockerat
    }

    if (focusItemId) {
      const targetEl = document.getElementById(focusItemId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        targetEl.classList.add("help-item-highlight");
        setTimeout(() => targetEl.classList.remove("help-item-highlight"), 2500);
        return;
      }
    }
    contentEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderPickerCards() {
    pickerEl.innerHTML = "";
    HELP_MODELS.forEach((model) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "help-model-card";
      const label = helpModelName(model);
      card.innerHTML = `<img src="${model.img}" alt="${label}"><span>${label}</span>`;
      card.addEventListener("click", () => renderModel(model));
      pickerEl.appendChild(card);
    });
  }

  renderPickerCards();

  backBtn.addEventListener("click", () => {
    contentEl.hidden = true;
    pickerEl.hidden = false;
    try {
      history.replaceState(null, "", window.location.pathname);
    } catch (e) {
      // ignorera om history-API skulle vara blockerat
    }
    pickerEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  searchEl.addEventListener("input", applySearchFilter);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyHelpStaticText();
      if (!contentEl.hidden && currentModel) renderModel(currentModel);
      else renderPickerCards();
    });
  });

  applyHelpStaticText();

  // Djuplänk: #7x öppnar den modellen, #7x-12 öppnar modellen och scrollar till fråga 12
  function openFromHash() {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const [modelId, itemNum] = hash.split("-");
    const model = HELP_MODELS.find((m) => m.id === modelId);
    if (!model) return;
    renderModel(model, itemNum ? "help-item-" + modelId + "-" + itemNum : null);
  }

  // Sök från startsidans "Ägarguiden"-sökfält (?q=...): öppnar första modellen som har en matchande fråga/svar
  function openFromQuery() {
    const q = new URLSearchParams(window.location.search).get("q");
    const query = (q || "").trim();
    if (!query) return false;
    const lower = query.toLowerCase();
    const match = HELP_MODELS.find((model) =>
      model.categories.some((cat) =>
        cat.items.some(
          (item) => helpPick(item.q).toLowerCase().includes(lower) || helpPick(item.a).toLowerCase().includes(lower)
        )
      )
    );
    if (!match) return false;
    renderModel(match);
    searchEl.value = query;
    applySearchFilter();
    return true;
  }

  fetch("/api/me", { credentials: "same-origin" })
    .then((res) => res.json())
    .then((me) => {
      loggedIn = !!me.loggedIn;
      if (!contentEl.hidden && currentModel) renderModel(currentModel);
      else if (!openFromQuery()) openFromHash();
    })
    .catch(() => {
      loggedIn = false;
      if (!openFromQuery()) openFromHash();
    });
})();

// ---------- Ägarguiden: marknadsföringssektion på startsidan ----------
// Visar 8 miniatyrkort som länkar in i Zeekr-hjälpen samt ett roterande "visste du att"-faktum.
const OWNER_GUIDE_FACTS = [
  {
    de: "Der empfohlene Reifendruck steht nicht nur im Handbuch, sondern auch auf einem Aufkleber an der B-Säule der Fahrertür.",
    en: "The recommended tyre pressure isn't only in the manual – it's also on a sticker on the driver's door B-pillar."
  },
  {
    de: "Der Zeekr 9X unterstützt Vehicle-to-Load (V2L) – damit lassen sich externe Geräte direkt aus der Fahrzeugbatterie versorgen.",
    en: "The Zeekr 9X supports Vehicle-to-Load (V2L), letting you power external devices straight from the car's battery."
  },
  {
    de: "Über 160 Fragen und Antworten warten in der Zeekr-Hilfe – sortiert nach Modell und durchsuchbar.",
    en: "Over 160 questions and answers are waiting in the Zeekr Help Centre – organised by model and searchable."
  },
  {
    de: "Du kannst direkt aus einer Antwort heraus eine Frage im Forum stellen oder die Community auf Discord fragen.",
    en: "You can ask a question in the forum or the Discord community directly from any answer."
  }
];

(function setupOwnerGuide() {
  const gridEl = document.getElementById("owner-guide-grid");
  if (!gridEl) return; // bara kör på startsidan

  const factTextEl = document.getElementById("owner-guide-fact-text");
  const searchForm = document.getElementById("owner-guide-search-form");
  const searchInput = document.getElementById("owner-guide-search");

  function renderGrid() {
    gridEl.innerHTML = "";
    HELP_MODELS.forEach((model) => {
      const card = document.createElement("a");
      card.className = "owner-guide-card";
      card.href = "hjalp.html#" + model.id;
      const label = helpModelName(model);
      card.innerHTML = `<img src="${model.img}" alt="${label}" loading="lazy"><span>${label}</span>`;
      gridEl.appendChild(card);
    });
  }

  function renderFact() {
    const fact = OWNER_GUIDE_FACTS[Math.floor(Math.random() * OWNER_GUIDE_FACTS.length)];
    factTextEl.textContent = helpPick(fact);
  }

  renderGrid();
  renderFact();

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = searchInput.value.trim();
    window.location.href = q ? "hjalp.html?q=" + encodeURIComponent(q) : "hjalp.html";
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", renderGrid);
  });
})();
