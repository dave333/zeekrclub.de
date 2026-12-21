// Umfrage-wizard + resultat för umfrage.html (designentwurf).
// Data och översättningar är kopierade ordagrant från script.js (SURVEY_SECTIONS + translations.*.survey.*),
// men körs helt fristende från script.js/translations, via egna NY-prefixade globaler
// (nyGetSavedLang/NY_DEFAULT_LANG från script-ny.js), för att inte bero på den gamla sidans kod.

const nySurveyTranslations = {
  de: {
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
    "survey.editAgainBtn": "Antworten bearbeiten",
    "survey.genericError": "Etwas ist schiefgelaufen. Bitte versuche es erneut."
  },
  en: {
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
    "survey.editAgainBtn": "Edit answers",
    "survey.genericError": "Something went wrong. Please try again."
  }
};

const NY_SURVEY_SECTIONS = [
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

// Hjälpfunktioner för språk, oberoende av script.js/translations (samma mönster som script-ny.js).
function nySurveyDict() {
  const lang = nyGetSavedLang() || NY_DEFAULT_LANG;
  return nySurveyTranslations[lang] || nySurveyTranslations[NY_DEFAULT_LANG];
}
function nySurveyT(key) {
  return nySurveyDict()[key] || key;
}

(function setupNySurveyPage() {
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

  // ---------- Statisk text som inte går via data-i18n (separat dictionary, se toppen) ----------
  function applyStaticText() {
    tabParticipateBtn.textContent = nySurveyT("survey.tabParticipate");
    tabResultsBtn.textContent = nySurveyT("survey.tabResults");
    const loginNote = loginRequiredEl.querySelector("[data-role=note]");
    const loginCta = loginRequiredEl.querySelector("[data-role=cta]");
    if (loginNote) loginNote.textContent = nySurveyT("survey.loginRequired");
    if (loginCta) loginCta.textContent = nySurveyT("survey.loginCta") + " →";
    resumedNoteEl.textContent = nySurveyT("survey.resumedNote");
    const thanksHeading = thanksEl.querySelector("[data-role=heading]");
    const thanksNote = thanksEl.querySelector("[data-role=note]");
    const thanksHint = thanksEl.querySelector("[data-role=hint]");
    if (thanksHeading) thanksHeading.textContent = nySurveyT("survey.thanksFinal");
    if (thanksNote) thanksNote.textContent = nySurveyT("survey.completedNote");
    if (thanksHint) thanksHint.textContent = nySurveyT("survey.editAfterSubmit");
    editAgainBtn.textContent = nySurveyT("survey.editAgainBtn");
    submitBtn.textContent = nySurveyT("survey.submit");
    const saveNoteEl = wizardRoot.querySelector("[data-role=save-note]");
    if (saveNoteEl) saveNoteEl.textContent = nySurveyT("survey.saveNote");
    resultsPreliminaryEl.textContent = nySurveyT("survey.resultsPreliminary");
  }

  function showTab(tab) {
    const isResults = tab === "results";
    tabParticipateBtn.classList.toggle("text-ink", !isResults);
    tabParticipateBtn.classList.toggle("text-ink/50", isResults);
    tabParticipateBtn.classList.toggle("border-accent", !isResults);
    tabParticipateBtn.classList.toggle("border-transparent", isResults);
    tabResultsBtn.classList.toggle("text-ink", isResults);
    tabResultsBtn.classList.toggle("text-ink/50", !isResults);
    tabResultsBtn.classList.toggle("border-accent", isResults);
    tabResultsBtn.classList.toggle("border-transparent", !isResults);
    participateView.hidden = isResults;
    resultsView.hidden = !isResults;
    if (isResults && !resultsLoaded) loadResults();
  }
  tabParticipateBtn.addEventListener("click", () => showTab("participate"));
  tabResultsBtn.addEventListener("click", () => showTab("results"));

  function updateMultiDisabled(question, optionsWrap) {
    const arr = Array.isArray(answers[question.id]) ? answers[question.id] : [];
    const atMax = question.max && arr.length >= question.max;
    optionsWrap.querySelectorAll("[data-role=ny-survey-option]").forEach((label) => {
      const input = label.querySelector("input");
      const disable = atMax && !input.checked;
      input.disabled = disable;
      label.classList.toggle("opacity-40", disable);
    });
  }

  function optionLabelClasses(checked) {
    return "flex items-center gap-3 border hairline px-5 py-3.5 font-body text-sm cursor-pointer transition-colors" +
      (checked ? " border-accent bg-surface text-ink" : " text-ink/70 hover:border-accent/50");
  }

  function renderQuestion(question) {
    const wrap = document.createElement("div");
    wrap.className = "mb-12";

    if (question.type !== "bool") {
      const labelEl = document.createElement("label");
      labelEl.className = "block font-heading uppercase tracking-wide text-sm md:text-base mb-4 max-w-xl";
      labelEl.textContent = nySurveyT("survey.q." + question.id);
      wrap.appendChild(labelEl);
    }

    if (question.type === "multi" && question.max) {
      const note = document.createElement("span");
      note.className = "block font-body text-xs text-ink/40 mb-4 -mt-2";
      note.textContent = nySurveyT("survey.maxPrefix") + " " + question.max;
      wrap.appendChild(note);
    }

    if (question.type === "single" || question.type === "multi") {
      const optionsWrap = document.createElement("div");
      optionsWrap.className = "flex flex-col gap-3 max-w-xl";
      const current = answers[question.id];
      const currentArr = Array.isArray(current) ? current : current ? [current] : [];

      question.options.forEach((optId) => {
        const checked = currentArr.includes(optId);
        const label = document.createElement("label");
        label.setAttribute("data-role", "ny-survey-option");
        label.className = optionLabelClasses(checked);
        const input = document.createElement("input");
        input.type = question.type === "single" ? "radio" : "checkbox";
        input.name = question.id;
        input.value = optId;
        input.checked = checked;
        input.className = "accent-[#C87A4B]";
        const span = document.createElement("span");
        span.textContent = nySurveyT("survey.opt." + question.id + "." + optId);
        label.appendChild(input);
        label.appendChild(span);

        input.addEventListener("change", () => {
          if (question.type === "single") {
            answers[question.id] = optId;
            optionsWrap.querySelectorAll("[data-role=ny-survey-option]").forEach((l) => {
              l.className = optionLabelClasses(l.querySelector("input").checked);
            });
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
          label.className = optionLabelClasses(input.checked);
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
        freeInput.className = "mt-3 w-full max-w-xl bg-bg border hairline px-5 py-3 font-body text-sm placeholder:text-ink/40 focus:outline-none focus:border-accent";
        freeInput.maxLength = question.freeTextMax || 200;
        freeInput.placeholder = nySurveyT("survey.otherPlaceholder");
        freeInput.value = answers[question.freeTextId] || "";
        freeInput.addEventListener("input", () => {
          answers[question.freeTextId] = freeInput.value;
          scheduleSave();
        });
        wrap.appendChild(freeInput);
      }
    } else if (question.type === "scale") {
      const row = document.createElement("div");
      row.className = "max-w-xl";
      const header = document.createElement("div");
      header.className = "flex justify-end mb-2";
      const valueSpan = document.createElement("span");
      const val = answers[question.id];
      valueSpan.className = "font-heading text-accent text-lg" + (val ? "" : " text-ink/30");
      valueSpan.textContent = val || "–";
      header.appendChild(valueSpan);
      row.appendChild(header);

      const slider = document.createElement("input");
      slider.type = "range";
      slider.className = "w-full accent-[#C87A4B]";
      slider.min = "1";
      slider.max = "5";
      slider.step = "1";
      slider.value = val || 3;
      slider.addEventListener("input", () => {
        answers[question.id] = Number(slider.value);
        valueSpan.textContent = slider.value;
        valueSpan.classList.remove("text-ink/30");
        scheduleSave();
      });
      row.appendChild(slider);

      const labels = document.createElement("div");
      labels.className = "flex justify-between font-body text-xs text-ink/50 mt-2";
      const lowSpan = document.createElement("span");
      lowSpan.textContent = "1 – " + nySurveyT("survey.scaleLow");
      const highSpan = document.createElement("span");
      highSpan.textContent = "5 – " + nySurveyT("survey.scaleHigh");
      labels.appendChild(lowSpan);
      labels.appendChild(highSpan);
      row.appendChild(labels);

      wrap.appendChild(row);
    } else if (question.type === "text") {
      const textarea = document.createElement("textarea");
      textarea.className = "w-full max-w-xl bg-bg border hairline px-5 py-3.5 font-body text-sm placeholder:text-ink/40 focus:outline-none focus:border-accent";
      textarea.rows = 4;
      textarea.maxLength = question.textMax || 500;
      textarea.placeholder = nySurveyT("survey.d5Placeholder");
      textarea.value = answers[question.id] || "";
      textarea.addEventListener("input", () => {
        answers[question.id] = textarea.value;
        scheduleSave();
      });
      wrap.appendChild(textarea);
    } else if (question.type === "bool") {
      const label = document.createElement("label");
      label.setAttribute("data-role", "ny-survey-option");
      label.className = optionLabelClasses(!!answers[question.id]) + " max-w-xl";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = !!answers[question.id];
      input.className = "accent-[#C87A4B]";
      const span = document.createElement("span");
      span.textContent = nySurveyT("survey.consentContact");
      label.appendChild(input);
      label.appendChild(span);
      input.addEventListener("change", () => {
        answers[question.id] = input.checked;
        label.className = optionLabelClasses(input.checked) + " max-w-xl";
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
    NY_SURVEY_SECTIONS.forEach((section) => {
      const heading = document.createElement("h2");
      heading.className = "font-heading uppercase tracking-wide-xl text-xs text-accent mb-8 mt-14 first:mt-0";
      heading.textContent = nySurveyT(section.titleKey);
      questionsEl.appendChild(heading);

      if (section.id === "E") {
        const intro = document.createElement("p");
        intro.className = "font-body text-sm text-ink/60 mb-8 max-w-xl";
        intro.textContent = nySurveyT("survey.moderatorIntro");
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
          errorEl.textContent = nySurveyT("survey.genericError");
          errorEl.hidden = false;
        }
      })
      .catch(() => {
        submitBtn.disabled = false;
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
    for (const section of NY_SURVEY_SECTIONS) {
      const q = section.questions.find((q) => q.id === questionId);
      if (q) return q;
    }
    return null;
  }

  function renderBarChart(question, data) {
    const block = document.createElement("div");
    block.className = "mb-10 max-w-xl";
    const title = document.createElement("p");
    title.className = "font-heading uppercase tracking-wide text-sm mb-4";
    title.textContent = nySurveyT("survey.q." + question.id);
    block.appendChild(title);

    const base = data.respondedCount || 0;
    question.options.forEach((optId) => {
      const count = (data.counts && data.counts[optId]) || 0;
      const pct = base > 0 ? Math.round((count / base) * 100) : 0;
      const row = document.createElement("div");
      row.className = "flex items-center gap-4 mb-2.5";

      const left = document.createElement("div");
      left.className = "flex-1";
      const label = document.createElement("p");
      label.className = "font-body text-xs text-ink/70 mb-1";
      label.textContent = nySurveyT("survey.opt." + question.id + "." + optId);
      const track = document.createElement("div");
      track.className = "h-1.5 bg-surface";
      const fill = document.createElement("div");
      fill.className = "h-1.5 bg-accent";
      fill.style.width = pct + "%";
      track.appendChild(fill);
      left.appendChild(label);
      left.appendChild(track);

      const pctEl = document.createElement("span");
      pctEl.className = "font-heading text-xs text-ink/50 w-10 text-right";
      pctEl.textContent = pct + "%";

      row.appendChild(left);
      row.appendChild(pctEl);
      block.appendChild(row);
    });
    return block;
  }

  function renderScaleBlock(question, data) {
    const block = document.createElement("div");
    block.className = "mb-10 max-w-xl";
    const title = document.createElement("p");
    title.className = "font-heading uppercase tracking-wide text-sm mb-4";
    title.textContent = nySurveyT("survey.q." + question.id);
    block.appendChild(title);

    const row = document.createElement("div");
    row.className = "flex items-center gap-4";
    const left = document.createElement("div");
    left.className = "flex-1";
    const track = document.createElement("div");
    track.className = "h-1.5 bg-surface";
    const fill = document.createElement("div");
    fill.className = "h-1.5 bg-accent";
    const avg = data.avg;
    fill.style.width = (avg ? ((avg - 1) / 4) * 100 : 0) + "%";
    track.appendChild(fill);
    left.appendChild(track);

    const pctEl = document.createElement("span");
    pctEl.className = "font-heading text-xs text-ink/50 w-16 text-right";
    pctEl.textContent = avg ? avg.toFixed(1) + " " + nySurveyT("survey.resultsAvgSuffix") : "–";

    row.appendChild(left);
    row.appendChild(pctEl);
    block.appendChild(row);
    return block;
  }

  function populateModelFilter() {
    modelFilterEl.innerHTML = "";
    const a2 = findQuestion("a2");
    const allOpt = document.createElement("option");
    allOpt.value = "";
    allOpt.textContent = nySurveyT("survey.resultsModelAll");
    modelFilterEl.appendChild(allOpt);
    a2.options.forEach((optId) => {
      const opt = document.createElement("option");
      opt.value = optId;
      opt.textContent = nySurveyT("survey.opt.a2." + optId);
      modelFilterEl.appendChild(opt);
    });
  }

  function loadResults() {
    if (!modelFilterEl.options.length) populateModelFilter();
    const model = modelFilterEl.value;
    const qs = model ? "?model=" + encodeURIComponent(model) : "";
    resultsContentEl.innerHTML = "";
    fetch("/api/survey/results" + qs)
      .then((res) => res.json())
      .then((data) => {
        resultsLoaded = true;
        resultsTotalEl.textContent = nySurveyT("survey.resultsTotal") + ": " + data.total;
        resultsPreliminaryEl.hidden = !data.preliminary;

        if (data.insufficientData) {
          const p = document.createElement("p");
          p.className = "font-body text-sm text-ink/50";
          p.textContent = nySurveyT("survey.resultsInsufficientData");
          resultsContentEl.appendChild(p);
          return;
        }
        if (!data.total) {
          const p = document.createElement("p");
          p.className = "font-body text-sm text-ink/50";
          p.textContent = nySurveyT("survey.resultsNoData");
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
        p.className = "font-body text-sm text-ink/50";
        p.textContent = "—";
        resultsContentEl.appendChild(p);
      });
  }

  modelFilterEl.addEventListener("change", loadResults);

  // Egen lyssnare på samma språkknappar som script-ny.js redan kopplar upp
  // (flera lyssnare på samma knapp fungerar fint, se mönstret i script-ny.js).
  document.querySelectorAll(".ny-lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyStaticText();
      if (!wizardRoot.hidden) renderAll();
      if (!resultsView.hidden) {
        modelFilterEl.innerHTML = "";
        loadResults();
      }
    });
  });

  applyStaticText();
  showTab(window.location.hash === "#ergebnisse" ? "results" : "participate");
})();
