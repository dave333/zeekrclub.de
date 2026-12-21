// Besitzer-Guide (hjalp.html) – echte Daten/Logik aus script.js (HELP_MODELS, HELP_COMMON_CATEGORIES,
// setupHelpPage), portiert und restyled für das Nordic-Designentwurf. Unabhängig von script.js: eigene
// nyHelpPick()/nyHelpModelName()-Helfer statt getSavedLang()/DEFAULT_LANG, eigene Tailwind-Klassen statt
// der alten .help-*-Klassen aus style.css. Der Datensatz (~160 Fragen) ist unverändert aus script.js kopiert.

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

function nyGuideDict() {
  return nyTranslations[nyGetSavedLang() || NY_DEFAULT_LANG] || nyTranslations[NY_DEFAULT_LANG];
}

function nyHelpPick(obj) {
  const lang = (nyGetSavedLang() || NY_DEFAULT_LANG) === "en" ? "en" : "de";
  return obj[lang] || obj.de;
}

function nyHelpModelName(model) {
  const lang = (nyGetSavedLang() || NY_DEFAULT_LANG) === "en" ? "en" : "de";
  return lang === "en" && model.nameEn ? model.nameEn : model.name;
}

function helpForumUrl(model, item) {
  const category = HELP_FORUM_CATEGORY[model.id] || "general";
  const title = nyHelpPick(item.q);
  const body = nyGuideDict()["guide.forumBodyIntro"] + "\n\n> " + nyHelpPick(item.q) + "\n\n";
  const params = new URLSearchParams({ title: title, category: category, body: body });
  return "https://zeekrforum.de/new-topic?" + params.toString();
}

// En liten ikon per olåst kategori i tur och ordning; låsta kategorier får alltid ⭐.
const HELP_CATEGORY_ICONS = ["🔧", "🔋", "🔑", "💻", "🛞"];

// Egna, enkla schema-illustrationer (inga pressbilder), omfärgade till Nordic-paletten.
const HELP_DIAGRAMS = {
  tyrePressure:
    '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reifendruck-Aufkleber an der B-Saeule">' +
    '<rect x="20" y="55" width="220" height="55" rx="16" fill="none" stroke="#C87A4B" stroke-width="2"/>' +
    '<rect x="42" y="36" width="60" height="28" rx="6" fill="none" stroke="#C87A4B" stroke-width="2"/>' +
    '<circle cx="68" cy="112" r="15" fill="none" stroke="#8a8a85" stroke-width="2"/>' +
    '<circle cx="204" cy="112" r="15" fill="none" stroke="#8a8a85" stroke-width="2"/>' +
    '<line x1="128" y1="60" x2="128" y2="30" stroke="#C87A4B" stroke-width="1.5" stroke-dasharray="3,3"/>' +
    '<rect x="128" y="8" width="76" height="26" rx="4" fill="none" stroke="#C87A4B" stroke-width="1.5"/>' +
    '<text x="166" y="25" text-anchor="middle" font-size="11" fill="#C87A4B" font-family="system-ui">2.4 bar</text>' +
    '<text x="160" y="130" text-anchor="middle" font-size="11" fill="#6b6b66" font-family="system-ui">B-Säule / Fahrertür</text>' +
    "</svg>",
  v2l:
    '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="V2L-Steckdose im Kofferraum">' +
    '<rect x="30" y="18" width="260" height="90" rx="10" fill="none" stroke="#8a8a85" stroke-width="2"/>' +
    '<circle cx="230" cy="63" r="27" fill="none" stroke="#C87A4B" stroke-width="2"/>' +
    '<circle cx="221" cy="55" r="3" fill="#C87A4B"/>' +
    '<circle cx="239" cy="55" r="3" fill="#C87A4B"/>' +
    '<rect x="223" y="66" width="14" height="11" rx="2" fill="#C87A4B"/>' +
    '<text x="160" y="130" text-anchor="middle" font-size="11" fill="#6b6b66" font-family="system-ui">V2L-Steckdose im Kofferraum</text>' +
    "</svg>"
};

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
          de: "Die meisten Zeekr-Modelle bieten eine Not-Entriegelung (siehe Handbuch für die genaue Stelle) sowie eine Möglichkeit, die Zeekr-App zur Fernentriegelung zu nutzen, sofern das Fahrzeug online ist. Hilft das nicht, wende dich an die Pannenhilfe (Nummer in der Zeekr-App unter „Hilfe” oder in deinen Fahrzeugunterlagen).",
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
          de: "Je nach Ausstattung stehen Systeme wie Traktionskontrolle, Spurhalteassistent und adaptiver Tempomat zur Verfügung; manche lassen sich bei winterlichen Bedingungen individuell anpassen oder deaktivieren. Details findest du im Menü „Fahrassistenz” auf dem Touchscreen.",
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
    categories: [
      ...HELP_COMMON_CATEGORIES(),
      {
        title: { de: "Fahrwerk & Komfort", en: "Chassis & Comfort" },
        locked: true,
        items: [
          {
            q: { de: "Lässt sich das Fahrwerk des 7GT verstellen?", en: "Can the 7GT's suspension be adjusted?" },
            a: {
              de: "Je nach Ausstattungslinie verfügt der 7GT über unterschiedliche Fahrmodi, die Lenkung, Antrieb und ggf. Dämpfung anpassen. Welche Modi dein Fahrzeug anbietet, siehst du im Menü „Fahrmodus” auf dem zentralen Touchscreen.",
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
    categories: [
      ...HELP_COMMON_CATEGORIES(),
      {
        title: { de: "Parken & Stadtverkehr", en: "Parking & City Driving" },
        locked: true,
        items: [
          {
            q: { de: "Welche Einparkhilfen hat der Zeekr X?", en: "What parking aids does the Zeekr X have?" },
            a: {
              de: "Je nach Ausstattung unterstützen Kamera(s), Sensoren und teilautomatisierte Einparkfunktionen beim Rangieren. Aktiviere/prüfe die Einstellungen unter „Fahrassistenz” im Touchscreen-Menü, falls eine Funktion fehlt oder deaktiviert wirkt.",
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
              de: "In den Kontoeinstellungen der App gibt es die Option „Fahrzeug hinzufügen”. Du kannst zwischen verknüpften Fahrzeugen über ein Dropdown-Menü oben in der App wechseln.",
              en: "In the app's account settings there is an 'Add vehicle' option. You can switch between linked cars using a dropdown menu near the top of the app."
            }
          },
          {
            q: { de: "Ich habe mein App-Passwort vergessen – was tue ich?", en: "I've forgotten my app password – what do I do?" },
            a: {
              de: "Nutze „Passwort vergessen” auf dem Login-Bildschirm, um einen Reset-Link oder -Code per E-Mail zu erhalten. Sollte das nicht funktionieren, wende dich an den Zeekr-Kundenservice mit deiner registrierten E-Mail-Adresse.",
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
              de: "Über „Nutzer verwalten” in der App kannst du Personen dauerhaft einladen oder einen zeitlich befristeten Zugriff (z. B. für eine Werkstatt oder Mietsituation) einrichten, inklusive einschränkbarer Berechtigungen.",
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
              de: "Prüfe, ob der Stecker vollständig eingerastet ist, ob dein Fahrzeug den Ladevorgang über die App freigeben muss, und ob die Ladesäule selbst als „außer Betrieb” markiert ist. Ein Neustart des Ladevorgangs über App oder RFID-Karte hilft oft.",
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
  if (!pickerEl) return; // nur auf hjalp.html

  const contentEl = document.getElementById("help-content");
  const titleEl = document.getElementById("help-model-title");
  const categoriesEl = document.getElementById("help-categories");
  const backBtn = document.getElementById("help-back-btn");
  const searchEl = document.getElementById("help-search");
  const searchNoResultsEl = document.getElementById("help-search-no-results");

  let loggedIn = false;
  let currentModel = null;

  function applyStaticText() {
    const dict = nyGuideDict();
    backBtn.textContent = dict["guide.backBtn"];
    searchEl.placeholder = dict["guide.searchPlaceholder"];
    searchNoResultsEl.textContent = dict["guide.searchNoResults"];
  }

  function applySearchFilter() {
    const query = searchEl.value.trim().toLowerCase();
    let anyVisible = false;

    categoriesEl.querySelectorAll("[data-help-category]").forEach((catEl) => {
      let catHasVisible = false;
      catEl.querySelectorAll("[data-help-item]").forEach((itemEl) => {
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
    titleEl.textContent = nyHelpModelName(model);
    categoriesEl.innerHTML = "";
    searchEl.value = "";
    searchNoResultsEl.hidden = true;

    const dict = nyGuideDict();
    let globalIndex = 0;

    model.categories.forEach((cat, catIndex) => {
      const catEl = document.createElement("div");
      catEl.className = "mb-14";
      catEl.setAttribute("data-help-category", "");

      const unlockedCatIndex = model.categories.slice(0, catIndex).filter((c) => !c.locked).length;
      const icon = cat.locked ? "⭐" : (HELP_CATEGORY_ICONS[unlockedCatIndex] || "");
      const heading = document.createElement("p");
      heading.className = "font-heading uppercase tracking-wide-xl text-xs text-accent mb-4";
      heading.textContent = icon + " " + nyHelpPick(cat.title);
      catEl.appendChild(heading);

      const listEl = document.createElement("div");
      listEl.className = "border-t hairline";
      catEl.appendChild(listEl);

      cat.items.forEach((item) => {
        globalIndex += 1;
        const details = document.createElement("details");
        details.className = "group border-b hairline py-6";
        details.id = "help-item-" + model.id + "-" + globalIndex;
        details.setAttribute("data-help-item", "");

        const summary = document.createElement("summary");
        summary.className = "flex items-center justify-between font-heading uppercase tracking-wide text-sm md:text-base cursor-pointer";
        const qSpan = document.createElement("span");
        qSpan.textContent = nyHelpPick(item.q);
        const indicator = document.createElement("span");
        indicator.className = "font-heading text-accent text-xl";
        indicator.textContent = "+";
        summary.appendChild(qSpan);
        summary.appendChild(indicator);
        details.appendChild(summary);
        details.addEventListener("toggle", () => {
          indicator.textContent = details.open ? "−" : "+";
        });

        if (item.diagram && HELP_DIAGRAMS[item.diagram]) {
          const diagramEl = document.createElement("div");
          diagramEl.className = "mt-4 max-w-xs";
          diagramEl.innerHTML = HELP_DIAGRAMS[item.diagram];
          details.appendChild(diagramEl);
        }

        const aEl = document.createElement("p");
        aEl.className = "font-body text-ink/70 leading-relaxed mt-4 max-w-xl";
        aEl.textContent = nyHelpPick(item.a);

        if (cat.locked && !loggedIn) {
          aEl.className = "font-body text-ink/40 leading-relaxed mt-4 max-w-xl blur-[3px] select-none";
          details.appendChild(aEl);

          const overlay = document.createElement("div");
          overlay.className = "mt-4 border hairline bg-surface p-5 max-w-md font-body text-sm text-ink/70";
          overlay.innerHTML = dict["guide.lockedInline"];
          details.appendChild(overlay);
        } else {
          details.appendChild(aEl);

          const linksWrap = document.createElement("div");
          linksWrap.className = "flex flex-wrap gap-x-6 gap-y-2 mt-5 font-body text-sm";

          const feedbackEl = document.createElement("a");
          feedbackEl.className = "text-accent hover:underline";
          feedbackEl.href = "https://discord.gg/8UYRfZAgHB";
          feedbackEl.target = "_blank";
          feedbackEl.rel = "noopener noreferrer";
          feedbackEl.textContent = dict["guide.discordLink"];
          linksWrap.appendChild(feedbackEl);

          const forumEl = document.createElement("a");
          forumEl.className = "text-accent hover:underline";
          forumEl.href = helpForumUrl(model, item);
          forumEl.target = "_blank";
          forumEl.rel = "noopener noreferrer";
          forumEl.textContent = dict["guide.forumLink"];
          linksWrap.appendChild(forumEl);

          details.appendChild(linksWrap);
        }

        listEl.appendChild(details);
      });

      categoriesEl.appendChild(catEl);
    });

    pickerEl.hidden = true;
    contentEl.hidden = false;

    try {
      history.replaceState(null, "", "#" + model.id);
    } catch (e) {
      // ignore if history API is blocked
    }

    if (focusItemId) {
      const targetEl = document.getElementById(focusItemId);
      if (targetEl) {
        targetEl.open = true;
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    contentEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderPickerCards() {
    pickerEl.innerHTML = "";
    HELP_MODELS.forEach((model, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = i === 0
        ? "border hairline px-5 py-2 font-body text-sm uppercase tracking-wide bg-ink text-bg"
        : "border hairline px-5 py-2 font-body text-sm uppercase tracking-wide hover:border-accent hover:text-accent transition-colors";
      btn.textContent = nyHelpModelName(model);
      btn.addEventListener("click", () => renderModel(model));
      pickerEl.appendChild(btn);
    });
  }

  renderPickerCards();

  backBtn.addEventListener("click", () => {
    contentEl.hidden = true;
    pickerEl.hidden = false;
    try {
      history.replaceState(null, "", window.location.pathname);
    } catch (e) {
      // ignore
    }
    pickerEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  searchEl.addEventListener("input", applySearchFilter);

  document.querySelectorAll(".ny-lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyStaticText();
      if (!contentEl.hidden && currentModel) renderModel(currentModel);
      else renderPickerCards();
    });
  });

  applyStaticText();

  function openFromHash() {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const [modelId, itemNum] = hash.split("-");
    const model = HELP_MODELS.find((m) => m.id === modelId);
    if (!model) return;
    renderModel(model, itemNum ? "help-item-" + modelId + "-" + itemNum : null);
  }

  fetch("/api/me", { credentials: "same-origin" })
    .then((res) => res.json())
    .then((me) => {
      loggedIn = !!me.loggedIn;
      if (!contentEl.hidden && currentModel) renderModel(currentModel);
      else openFromHash();
    })
    .catch(() => {
      loggedIn = false;
      openFromHash();
    });
})();
