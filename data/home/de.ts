import type { HomeContent } from "./uk";

// German texts of the public site. Must follow the shape of uk.ts.

export const de: HomeContent = {
  meta: {
    title: "FleetFix — Software für Kfz-Werkstätten",
    description:
      "Anfragen, Kalender, Angebote, Rechnungen nach deutschem Recht und TÜV-Erinnerungen — die ganze Werkstattarbeit in einer Software.",
    pages: {
      features: {
        title: "Funktionen",
        description:
          "Kalender nach Bühnen, Angebote, Mechaniker-App, GoBD-konforme Rechnungen, Reifen- und Teilelager, Berichte für Inhaber.",
      },
      howItWorks: {
        title: "So geht's",
        description:
          "Der Weg eines Auftrags vom Kundenanruf bis zur bezahlten Rechnung — und die Nachrichten, die der Kunde per SMS und E-Mail erhält.",
      },
      pricing: {
        title: "Pläne",
        description:
          "Tarife Start, Pro und Ultimate: feste monatliche Gebühr ohne Provision. 30 Tage kostenlos, ohne Kreditkarte.",
      },
      faq: {
        title: "FAQ",
        description: "Antworten auf häufige Fragen zu FleetFix: Rechnungen, Datenspeicherung, SMS und Bezahlung.",
      },
      contact: {
        title: "Kontakt",
        description: "So erreichen Sie das FleetFix-Team: E-Mail, Telefon, Adresse und Support-Zeiten.",
      },
    },
  },

  header: {
    homeAria: "FleetFix — zur Startseite",
    mainNav: "Hauptmenü",
    mobileNav: "Mobiles Menü",
    login: "Anmelden",
    tryFree: "Kostenlos testen",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    themeAria: "Design wechseln",
    themeTitle: "Helles / dunkles Design",
    languageAria: "Sprache der Website",
  },

  navLinks: [
    { href: "/features", label: "Funktionen" },
    { href: "/how-it-works", label: "So geht's" },
    { href: "/pricing", label: "Preise" },
    { href: "/faq", label: "FAQ" },
  ],

  footer: {
    tagline: "Software für Kfz-Werkstätten in Deutschland. Für Werkstätten gemacht, nicht für Buchhalter.",
    rights: "© 2026 FleetFix. Alle Rechte vorbehalten.",
    columns: [
      {
        title: "Produkt",
        links: [
          { label: "Funktionen", href: "/features" },
          { label: "So geht's", href: "/how-it-works" },
          { label: "Für wen", href: "/features#roles" },
          { label: "Preise", href: "/pricing" },
          { label: "Kundenportal", href: "/portal" },
        ],
      },
      {
        title: "Unternehmen",
        links: [{ label: "Über uns" }, { label: "Kontakt", href: "/contact" }, { label: "FAQ", href: "/faq" }],
      },
      {
        title: "Recht",
        links: [{ label: "Impressum" }, { label: "Datenschutz" }, { label: "AVV" }, { label: "AGB" }],
      },
    ],
  },

  hero: {
    badgeNew: "Neu",
    badge: "GoBD-konforme Rechnungen",
    titleStart: "Ihre Werkstatt —",
    titleAccent: "in einer Software",
    text: "Anfragen, Kalender nach Bühnen, Angebote, Mechaniker-App und Rechnungen nach deutschem Recht. Ohne Papier, Excel und Software von 2000. Kunden installieren nichts — sie bekommen nur SMS und E-Mails.",
    ctaPrimary: "30 Tage kostenlos starten",
    ctaSecondary: "So funktioniert's",
    highlights: ["30 Tage kostenlos", "Ohne Kreditkarte", "Server in Deutschland"],
  },

  trust: {
    aria: "Garantien",
    items: [
      { icon: "shield", label: "DSGVO + AVV-Vertrag" },
      { icon: "receipt", label: "GoBD-Rechnungen" },
      { icon: "globe", label: "Server in Deutschland" },
      { icon: "lock", label: "2FA für Inhaber" },
    ],
  },

  problems: {
    eyebrow: "Warum FleetFix",
    title: "Kleine Werkstätten verlieren im Chaos viel Geld",
    text: "Verlorene Anfragen, fehlerhafte Rechnungen und Kunden, die den TÜV vergessen. FleetFix schließt diese Lücken.",
    items: [
      {
        before: "Anfragen im Heft, in WhatsApp und auf Zetteln",
        after: "Alle Anfragen in einer Liste — mit Quelle",
      },
      {
        before: "Der Mechaniker weiß nicht weiter",
        after: "Eigene Aufgabenliste auf dem Tablet mit großen, klaren Buttons",
      },
      {
        before: "Rechnungen in Word — voller Fehler",
        after: "Rechnung mit einem Klick, GoBD-konform",
      },
      {
        before: "Kunden vergessen TÜV und Reifenwechsel",
        after: "Automatische SMS-Erinnerungen, die neue Termine bringen",
      },
    ],
  },

  workflow: {
    eyebrow: "So geht's",
    title: "Vom Kundenanruf bis zur bezahlten Rechnung",
    text: "Jeder Auftrag durchläuft einen klaren Weg. Die Reparatur beginnt erst nach der dokumentierten Freigabe durch den Kunden.",
    steps: [
      { label: "Anfrage", hint: "Telefon, Website, WhatsApp, E-Mail" },
      { label: "Termin", hint: "Zeit + Bühne + Monteur" },
      { label: "Annahme", hint: "Km, Tank, Fotos, Unterschrift" },
      { label: "Angebot", hint: "Kundenfreigabe dokumentiert", accent: true },
      { label: "In Arbeit", hint: "Zeiterfassung läuft" },
      { label: "Fertig", hint: "SMS „Auto ist fertig“" },
      { label: "Rechnung", hint: "Lückenlose Nummer, PDF" },
      { label: "Erledigt", hint: "Zahlung erfasst" },
    ],
    rules: [
      {
        title: "15-%-Regel",
        text: "Mehr als 15 % über dem Angebot? Die Software stoppt den Auftrag sofort und fordert beim Kunden eine neue Freigabe an.",
      },
      {
        title: "Keine Doppelbuchungen",
        text: "Zwei Autos zur selben Zeit auf derselben Bühne sind unmöglich — selbst wenn zwei Personen gleichzeitig klicken.",
      },
      {
        title: "Live-Updates",
        text: "Der Mechaniker tippt auf „Fertig“ — die Annahme sieht es nach einer Sekunde auf dem eigenen Bildschirm, ohne Neuladen.",
      },
    ],
  },

  features: {
    eyebrow: "Funktionen",
    title: "Alles für den Werkstattalltag",
    text: "Vom ersten Anruf bis zum Steuerberater-Export — ohne Extra-Programme und Tabellen.",
    items: [
      {
        icon: "calendar",
        title: "Kalender nach Bühnen",
        text: "Tag und Woche, eine Spalte pro Bühne oder Mechaniker. Termin verschieben — Kollegen sehen es sofort.",
      },
      {
        icon: "clipboard",
        title: "Aufträge und Angebote",
        text: "Arbeiten, Teile und Kleinmaterial. Die Freigabe wird dokumentiert: wie, wer und wann. Ab 15 % Mehrkosten — neue Freigabe.",
      },
      {
        icon: "wrench",
        title: "Mechaniker-App",
        text: "Nur die eigenen Aufgaben für heute: „Start“, „Pause“, „Fertig“, „Neues Problem gefunden“. Die Arbeitszeit läuft automatisch mit.",
      },
      {
        icon: "receipt",
        title: "Rechnungen nach deutschen Vorgaben",
        text: "19 % MwSt oder Kleinunternehmer, lückenlose Nummern, Stornorechnung statt Löschen. PDF mit Ihrem Logo.",
      },
      {
        icon: "bell",
        title: "Erinnerungen, die Umsatz bringen",
        text: "TÜV 30 Tage vorher, Service nach 12 Monaten oder 15.000 km, saisonaler Reifenwechsel. Nur an Kunden mit Einwilligung.",
        plan: "Pro",
      },
      {
        icon: "tire",
        title: "Reifenlager",
        text: "Regal, Fach, Platz. „Wo sind Herrn Müllers Reifen?“ — in zwei Sekunden. Profil < 3 mm — Hinweis ins Angebot.",
        plan: "Pro",
      },
      {
        icon: "box",
        title: "Teilelager",
        text: "Reservierung nach Freigabe, Abbuchung bei Ausgabe, Bestellliste für Lieferanten und Meldung bei Mindestbestand.",
        plan: "Pro",
      },
      {
        icon: "chart",
        title: "Berichte für Inhaber",
        text: "Umsatz, Ø-Rechnung, Produktivität der Mechaniker, Auslastung der Bühnen und woher Kunden kommen.",
        plan: "Pro",
      },
    ],
  },

  roles: {
    eyebrow: "Für wen",
    title: "Jeder sieht nur, was er braucht",
    text: "Rollen prüft der Server: Mechaniker sehen keine Rechnungen und Berichte, der Inhaber alles.",
    items: [
      {
        id: "owner",
        title: "Inhaber",
        subtitle: "Werkstattchef",
        icon: "chart",
        points: [
          "Preise, Stundensätze und Teileaufschlag",
          "Mitarbeiter und ihre Rollen",
          "Berichte: Umsatz, Zeit, Bühnen",
          "Export für Steuerberater",
        ],
      },
      {
        id: "reception",
        title: "Serviceannahme",
        subtitle: "Am Kundenempfang",
        icon: "inbox",
        points: [
          "Anfragen, Suche nach Kennzeichen",
          "Kalender und Terminvergabe",
          "Angebote und dokumentierte Freigaben",
          "Rechnungen und Zahlungen",
        ],
      },
      {
        id: "mechanic",
        title: "Mechaniker",
        subtitle: "In der Werkstatt",
        icon: "wrench",
        points: [
          "Eigene Aufgaben für heute",
          "Checkliste aus dem Angebot",
          "Fotos und Notizen zum Auftrag",
          "Arbeitszeit starten / stoppen",
        ],
      },
    ],
  },

  messages: {
    eyebrow: "Für Ihre Kunden",
    title: "Ihre Kunden installieren nichts",
    text: "Sie rufen an, schreiben per WhatsApp oder kommen vorbei, wie gewohnt. Danach bekommen sie nur kurze SMS und E-Mails — und kommen wieder.",
    points: [
      { icon: "calendar", text: "Terminbestätigung und Erinnerung 24 h vorher" },
      { icon: "receipt", text: "Rechnung als PDF mit Ihrem Logo per E-Mail" },
      { icon: "bell", text: "TÜV, Service und Saisonreifen — nur mit Einwilligung (DSGVO)" },
      { icon: "clock", text: "Nachrichten nur zu Geschäftszeiten, 9–19 Uhr" },
    ],
    phoneAria: "Beispiel-SMS, die Kunden der Werkstatt erhalten",
    sms: [
      { time: "09:12", text: "Ihr Termin am Do, 14.11. um 10:00 ist bestätigt. Autohaus Weber" },
      { time: "13:47", text: "Ihr Auto M-ÜL 47 ist fertig. Rechnung per E-Mail gesendet." },
      { time: "10:00", text: "TÜV ist bald fällig (Dezember). Termin buchen? Antworten Sie „JA“." },
    ],
    reply: "JA 👍",
  },

  explore: {
    eyebrow: "Mehr erfahren",
    title: "Sehen Sie, wie FleetFix in Ihrer eigenen Werkstatt arbeitet",
    more: "Mehr erfahren",
    cards: [
      {
        href: "/features",
        icon: "clipboard",
        title: "Funktionen",
        text: "Kalender, Angebote, Mechaniker-App, Rechnungen und Lager — was FleetFix alles kann.",
      },
      {
        href: "/how-it-works",
        icon: "wrench",
        title: "So geht's",
        text: "Vom Anruf bis zur Zahlung: Ablauf eines Auftrags und SMS an Kunden.",
      },
      {
        href: "/pricing",
        icon: "receipt",
        title: "Preise",
        text: "Start, Pro und Ultimate: fester Monatspreis, ohne Provision und Extras.",
      },
    ],
  },

  pricing: {
    eyebrow: "Preise",
    title: "Einfaches Abo ohne Provision",
    text: "Das Geld Ihrer Kunden geht direkt auf Ihr Konto. Sie zahlen nur einen festen monatlichen Betrag.",
    popular: "Am beliebtesten",
    perMonth: "/Mon.",
    tryPlan: "{plan} 30 Tage kostenlos testen",
    note: "30 Tage kostenlos, ohne Kreditkarte · SMS-Paket im Tarif enthalten · Preise zzgl. MwSt",
    plans: [
      {
        name: "Start",
        price: 39,
        staff: "bis 3 Mitarbeiter",
        description: "Für kleine Werkstätten, die Ordnung schaffen wollen.",
        features: [
          "Anfragen, Kunden",
          "Kalender nach Bühnen",
          "Aufträge und Angebote",
          "GoBD-konforme Rechnungen",
          "Mechaniker-App",
        ],
        featured: false,
      },
      {
        name: "Pro",
        price: 40,
        staff: "bis 15 Mitarbeiter",
        description: "Für Werkstätten, die an Stammkunden verdienen wollen.",
        features: [
          "Alles aus Start",
          "Teile- und Reifenlager",
          "Erinnerung: TÜV, Service, Reifen",
          "Berichte für Inhaber",
          "Export für Steuerberater",
        ],
        featured: false,
      },
      {
        name: "Ultimate",
        price: 80,
        staff: "Unbegrenzt viele Mitarbeiter",
        description: "Für große Autohäuser und Werkstattketten.",
        features: [
          "Alles aus Pro",
          "Kalender nach Bühnen",
          "Aufträge und Angebote",
          "GoBD-konforme Rechnungen",
          "Mechaniker-App",
        ],
        featured: true,
      },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Häufige Fragen",
    items: [
      {
        q: "Müssen meine Kunden etwas installieren?",
        a: "Nein. FleetFix ist Software nur für Werkstattmitarbeiter. Kunden bekommen nur SMS oder E-Mails: Terminbestätigung, „Auto ist fertig“ und die Rechnung als PDF.",
      },
      {
        q: "Sind die Rechnungen nach deutschem Recht?",
        a: "Rechnungen haben alle Pflichtangaben, die Nummern sind lückenlos fortlaufend, Korrekturen nur per Stornorechnung (GoBD). Kleinunternehmer (§ 19 UStG) werden unterstützt.",
      },
      {
        q: "Was passiert mit den Daten, wenn wir nicht zahlen?",
        a: "Nach 14 Tagen wechselt die Software in den Nur-Lese-Modus: Alles bleibt sichtbar und exportierbar. Ihre Daten werden wegen Nichtzahlung niemals gelöscht — Sie brauchen sie für das Finanzamt.",
      },
      {
        q: "Wo liegen die Daten?",
        a: "Server und Datenbanken stehen in Deutschland. Die Daten jeder Werkstatt sind vollständig getrennt, und mit FleetFix wird ein AVV gemäß DSGVO abgeschlossen.",
      },
      {
        q: "Was kosten SMS?",
        a: "Jeder Tarif enthält ein monatliches SMS-Paket. Darüber hinaus zahlen Sie pro einzelne Nachricht.",
      },
    ],
  },

  contact: {
    eyebrow: "Kontakt",
    title: "Sprechen Sie uns an",
    text: "Fragen zu Tarifen, Demo oder Umstieg von anderer Software? Schreiben oder rufen Sie an — wir antworten innerhalb eines Werktags.",
    items: [
      { icon: "message", label: "E-Mail", value: "hello@fleetfix.de", href: "mailto:hello@fleetfix.de" },
      { icon: "phone", label: "Telefon", value: "+49 30 1234 5678", href: "tel:+493012345678" },
      { icon: "pin", label: "Adresse", value: "Musterstraße 12, 10115 Berlin" },
      { icon: "clock", label: "Support", value: "Mo–Fr, 9–18 Uhr" },
    ],
  },

  cta: {
    title: "Noch diese Woche Ordnung in die Werkstatt",
    text: "Registrierung in 2 Minuten. 30 Tage voller Zugriff — ohne Karte und ohne Verpflichtung.",
    register: "Werkstatt anmelden",
    demo: "Demo anfragen",
  },

  preview: {
    aria: "Beispiel des FleetFix-Kalenders: heutige Termine nach Bühnen",
    bays: ["Bühne 1", "Bühne 2", "Bühne 3", "Reifen"],
    sidebar: {
      requests: "Anfragen",
      calendar: "Kalender",
      orders: "Aufträge",
      invoices: "Rechnungen",
      tires: "Reifen",
      reports: "Berichte",
    },
    today: "Heute, Donnerstag",
    summary: "9 Termine · 4 Bühnen",
    day: "Tag",
    week: "Woche",
    jobs: {
      inspection: "Inspektion",
      brakes: "Bremsen vorne",
      suspension: "Fahrwerk prüfen",
      clutch: "Kupplung tauschen",
      diagnostics: "Diagnose",
      oil: "Öl + Filter",
      tires: "Saisonreifen",
      balancing: "Auswuchten",
    },
    statuses: {
      booked: "Gebucht",
      received: "Angenommen",
      estimate: "Angebot",
      inProgress: "In Arbeit",
      waitingParts: "Wartet auf Teile",
      done: "Fertig",
    },
    issueTitle: "Neues Problem gefunden",
    issueText: "S-MU 2021 · Scheiben abgenutzt. Extra-Angebot nötig.",
    smsTitle: "SMS gesendet",
    smsText: "„Ihr Auto M-ÜL 47 ist fertig. Bis gleich!“",
  },
};
