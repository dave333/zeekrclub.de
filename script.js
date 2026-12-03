// Alla texter på sidan, på tyska och engelska.
// Nycklarna matchar data-i18n / data-i18n-html-attributen i index.html.
const translations = {
  de: {
    "menu.toggle": "Menü öffnen",
    "login.title": "Mitgliederbereich",
    "login.text": "Hier entsteht bald ein Mitgliederbereich mit exklusiven Dokumenten und Guides. Melde dich an oder erstelle kostenlos ein Konto.",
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
    "steps.item1.title": "Werde kostenloses Mitglied",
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
    "faq.a2": "Die Basismitgliedschaft ist kostenlos. Gründungsmitglieder sichern sich zusätzlich lebenslangen Zugang zu allen zukünftigen Funktionen.",
    "faq.q3": "Ich besitze noch keinen Zeekr – kann ich trotzdem beitreten?",
    "faq.a3": "Ja! Alle, die sich für die Marke interessieren, sind herzlich willkommen.",
    "faq.q4": "Wo findet die Community statt?",
    "faq.a4": "Hauptsächlich auf Discord und in unserem Forum unter zeekrforum.de – beides kostenlos zugänglich.",
    "faq.q5": "Was passiert mit meinen Daten, wenn ich beitrete?",
    "faq.a5": 'Wir sammeln nur das Nötigste. Details findest du in unserer <a href="datenschutz.html">Datenschutzerklärung</a>.',
    "final.heading": "Bereit, dazuzugehören?",
    "final.sub": "Werde in unter einer Minute Teil der Community – kostenlos und unverbindlich.",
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
    "legal.privacy.storage.text": "Diese Seite speichert ausschließlich technisch notwendige Daten lokal in deinem Browser (localStorage): deine Sprachauswahl (Deutsch/Englisch) und ob du den Cookie-Hinweis bereits gesehen hast. Diese Daten verlassen deinen Browser nicht und werden nicht an uns übermittelt. Es werden keine Tracking- oder Analyse-Cookies eingesetzt.",
    "legal.privacy.contact.heading": "Kontaktformular",
    "legal.privacy.contact.text": "Unser Kontaktformular öffnet dein eigenes E-Mail-Programm mit einer vorausgefüllten Nachricht an uns. Die Daten werden direkt per E-Mail übermittelt und nicht auf unserem Server gespeichert.",
    "legal.privacy.links.heading": "Externe Links",
    "legal.privacy.links.text": "Diese Seite verlinkt zu Discord und Facebook-Gruppen. Für die dortige Datenverarbeitung gelten die Datenschutzbestimmungen des jeweiligen Anbieters.",
    "legal.privacy.rights.heading": "Deine Rechte",
    "legal.privacy.rights.text": "Du hast das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung deiner Daten sowie auf Datenübertragbarkeit und Widerspruch. Wende dich hierzu über unser Kontaktformular an uns.",
    "legal.contact.title": "Kontakt",
    "legal.contact.text": "Schreib uns eine Nachricht – dein E-Mail-Programm öffnet sich mit allem schon ausgefüllt.",
    "legal.contact.nameLabel": "Name",
    "legal.contact.emailLabel": "Deine E-Mail-Adresse",
    "legal.contact.messageLabel": "Nachricht",
    "legal.contact.submit": "Senden",
    "zeekrclub.placeholder": "Hier entsteht bald mehr Inhalt.",
  },
  en: {
    "menu.toggle": "Open menu",
    "login.title": "Members area",
    "login.text": "A members area with exclusive documents and guides is coming soon. Log in or create a free account.",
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
    "steps.item1.title": "Become a free member",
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
    "faq.a2": "Basic membership is free. Founding Members additionally lock in lifetime access to everything we build next.",
    "faq.q3": "I don't own a Zeekr yet – can I still join?",
    "faq.a3": "Absolutely! Anyone interested in the brand is welcome.",
    "faq.q4": "Where does the community happen?",
    "faq.a4": "Mainly on Discord and our forum at zeekrforum.de – both free to join.",
    "faq.q5": "What happens to my data if I join?",
    "faq.a5": 'We only collect the essentials. Details are in our <a href="datenschutz.html">privacy policy</a>.',
    "final.heading": "Ready to join?",
    "final.sub": "Become part of the community in under a minute – free, no strings attached.",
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
    "legal.privacy.storage.text": "This site only stores technically necessary data locally in your browser (localStorage): your language choice (German/English) and whether you've already seen the cookie notice. This data never leaves your browser and is not sent to us. No tracking or analytics cookies are used.",
    "legal.privacy.contact.heading": "Contact form",
    "legal.privacy.contact.text": "Our contact form opens your own email app with a pre-filled message to us. The data is sent directly via email and is not stored on our server.",
    "legal.privacy.links.heading": "External links",
    "legal.privacy.links.text": "This site links to Discord and Facebook groups. Their own privacy policies apply to any data processing there.",
    "legal.privacy.rights.heading": "Your rights",
    "legal.privacy.rights.text": "You have the right to access, rectify, erase, and restrict the processing of your data, as well as to data portability and objection. Please contact us via our contact form.",
    "legal.contact.title": "Contact",
    "legal.contact.text": "Send us a message – your email app will open with everything already filled in.",
    "legal.contact.nameLabel": "Name",
    "legal.contact.emailLabel": "Your email address",
    "legal.contact.messageLabel": "Message",
    "legal.contact.submit": "Send",
    "zeekrclub.placeholder": "More content is coming soon.",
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
    forgotRow.hidden = mode !== "login";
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
