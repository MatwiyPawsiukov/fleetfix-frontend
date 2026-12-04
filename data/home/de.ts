import type { HomeContent } from "./uk";

// German texts of the public site. Must follow the shape of uk.ts.

export const de: HomeContent = {
  meta: {
    title: "FleetFix — Software für Kfz-Werkstätten",
    description:
      "Anfragen, Kalender, Kostenvoranschläge, Rechnungen nach deutschen Vorgaben und TÜV-Erinnerungen — die ganze Werkstattarbeit in einer Software.",
    pages: {
      features: {
        title: "Funktionen",
        description:
          "Kalender nach Bühnen, Kostenvoranschläge, Mechaniker-Ansicht, GoBD-konforme Rechnungen, Reifen- und Teilelager, Berichte für den Inhaber.",
      },
      howItWorks: {
        title: "So funktioniert's",
        description:
          "Der Weg eines Auftrags vom Kundenanruf bis zur bezahlten Rechnung — und die Nachrichten, die der Kunde per SMS und E-Mail erhält.",
      },
      pricing: {
        title: "Preise",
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
    { href: "/how-it-works", label: "So funktioniert's" },
    { href: "/pricing", label: "Preise" },
    { href: "/faq", label: "FAQ" },
  ],

  footer: {
    tagline: "Werkstattsoftware für Kfz-Betriebe in Deutschland. Gemacht für Werkstätten, nicht für Buchhalter.",
    rights: "© 2026 FleetFix. Alle Rechte vorbehalten.",
    columns: [
      {
        title: "Produkt",
        links: [
          { label: "Funktionen", href: "/features" },
          { label: "So funktioniert's", href: "/how-it-works" },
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
        title: "Rechtliches",
        links: [{ label: "Impressum" }, { label: "Datenschutz" }, { label: "AVV" }, { label: "AGB" }],
      },
    ],
  },

  hero: {
    badgeNew: "Neu",
    badge: "GoBD-konforme Rechnungen",
    titleStart: "Die ganze Werkstattarbeit —",
    titleAccent: "in einer Software",
    text: "Anfragen, Kalender nach Bühnen, Kostenvoranschläge, Mechaniker-Ansicht und Rechnungen nach deutschen Vorgaben. Ohne Papier, Excel und Programme aus den 2000ern. Ihre Kunden müssen nichts installieren — sie bekommen nur SMS und E-Mails.",
    ctaPrimary: "30 Tage kostenlos starten",
    ctaSecondary: "So funktioniert's",
    highlights: ["30 Tage kostenlos", "Ohne Kreditkarte", "Server in Deutschland"],
  },

  trust: {
    aria: "Garantien",
    items: [
      { icon: "shield", label: "DSGVO + AVV-Vertrag" },
      { icon: "receipt", label: "GoBD-konforme Rechnungen" },
      { icon: "globe", label: "Server in Deutschland" },
      { icon: "lock", label: "2FA für den Inhaber" },
    ],
  },

  problems: {
    eyebrow: "Warum FleetFix",
    title: "Kleine Werkstätten verlieren Geld im Chaos",
    text: "Verlorene Anfragen, fehlerhafte Rechnungen und Kunden, die den TÜV vergessen. FleetFix schließt diese Lücken.",
    items: [
      {
        before: "Anfragen im Notizblock, in WhatsApp und auf Zetteln",
        after: "Alle Anfragen in einer Liste — mit Quelle",
      },
      {
        before: "Der Mechaniker weiß nicht, was als Nächstes ansteht",
        after: "Eigene Aufgabenliste auf dem Tablet mit großen Buttons",
      },
      {
        before: "Rechnungen von Hand in Word — mit Fehlern",
        after: "Rechnung mit einem Klick, GoBD-konform",
      },
      {
        before: "Kunden vergessen TÜV und Reifenwechsel",
        after: "Automatische SMS-Erinnerungen, die Termine bringen",
      },
    ],
  },

  workflow: {
    eyebrow: "So funktioniert's",
    title: "Vom Kundenanruf bis zur bezahlten Rechnung",
    text: "Jeder Auftrag durchläuft einen klaren Weg. Die Reparatur beginnt erst nach der dokumentierten Freigabe durch den Kunden.",
    steps: [
      { label: "Anfrage", hint: "Telefon, Website, WhatsApp, E-Mail" },
      { label: "Termin", hint: "Uhrzeit + Bühne + Mechaniker" },
      { label: "Annahme", hint: "Kilometerstand, Tank, Fotos, Unterschrift" },
      { label: "Kostenvoranschlag", hint: "Kundenfreigabe dokumentiert", accent: true },
      { label: "In Arbeit", hint: "Zeiterfassung des Mechanikers" },
      { label: "Fertig", hint: "SMS „Ihr Auto ist fertig“" },
      { label: "Rechnung", hint: "Lückenlose Nummer, PDF" },
      { label: "Abgeschlossen", hint: "Zahlung erfasst" },
    ],
    rules: [
      {
        title: "15-%-Regel",
        text: "Die Summe ist während der Reparatur um mehr als 15 % gestiegen? Die Software stoppt den Auftrag und fordert eine neue Freigabe an.",
      },
      {
        title: "Keine Doppelbuchungen",
        text: "Zwei Autos zur selben Zeit auf derselben Bühne sind unmöglich — selbst wenn zwei Personen gleichzeitig klicken.",
      },
      {
        title: "Live-Updates",
        text: "Der Mechaniker tippt auf „Fertig“ — die Annahme sieht es innerhalb einer Sekunde auf dem Bildschirm, ohne neu zu laden.",
      },
    ],
  },

  features: {
    eyebrow: "Funktionen",
    title: "Alles, was eine Werkstatt täglich braucht",
    text: "Vom ersten Anruf bis zum Export für den Steuerberater — ohne zusätzliche Programme und Tabellen.",
    items: [
      {
        icon: "calendar",
        title: "Kalender nach Bühnen",
        text: "Tages- und Wochenansicht, eine Spalte pro Hebebühne oder Mechaniker. Termin verschieben — die Kollegen sehen es sofort.",
      },
      {
        icon: "clipboard",
        title: "Auftrag und Kostenvoranschlag",
        text: "Arbeiten, Teile und Kleinmaterial. Die Freigabe wird dokumentiert: wie, wer und wann. Ab 15 % Mehrkosten — neue Freigabe.",
      },
      {
        icon: "wrench",
        title: "Mechaniker-Ansicht",
        text: "Nur die eigenen Aufgaben für heute: „Start“, „Pause“, „Fertig“, „Neues Problem gefunden“. Die Zeit läuft automatisch mit.",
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
        text: "Regal, Fach, Platz. Finden Sie „die Reifen von Herrn Müller“ in zwei Sekunden. Profil unter 3 mm — Hinweis im Kostenvoranschlag.",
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
        title: "Berichte für den Inhaber",
        text: "Umsatz, Durchschnittsrechnung, Produktivität der Mechaniker, Auslastung der Bühnen und woher die Kunden kommen.",
        plan: "Pro",
      },
    ],
  },

  roles: {
    eyebrow: "Für wen",
    title: "Jeder sieht nur, was er braucht",
    text: "Rollen werden auf dem Server geprüft: Mechaniker sehen keine Rechnungen und Berichte, der Inhaber sieht alles.",
    items: [
      {
        id: "owner",
        title: "Inhaber",
        subtitle: "Werkstattleitung",
        icon: "chart",
        points: [
          "Preise, Stundensätze und Teileaufschlag",
          "Mitarbeiter und ihre Rollen",
          "Berichte: Umsatz, Stunden, Bühnen",
          "Export für den Steuerberater",
        ],
      },
      {
        id: "reception",
        title: "Serviceannahme",
        subtitle: "Mitarbeiter an der Annahme",
        icon: "inbox",
        points: [
          "Anfragen und Kundensuche nach Kennzeichen",
          "Kalender und Terminvergabe",
          "Kostenvoranschläge und Freigaben",
          "Rechnungen und Zahlungserfassung",
        ],
      },
      {
        id: "mechanic",
        title: "Mechaniker",
        subtitle: "Mitarbeiter in der Werkstatt",
        icon: "wrench",
        points: [
          "Eigene Aufgaben für heute",
          "Checkliste aus dem Kostenvoranschlag",
          "Fotos und Notizen zum Auftrag",
          "Arbeitszeit starten / stoppen",
        ],
      },
    ],
  },

  messages: {
    eyebrow: "Für Ihre Kunden",
    title: "Ihre Kunden installieren nichts",
    text: "Sie rufen an, schreiben per WhatsApp oder kommen vorbei — wie gewohnt. Danach erhalten sie nur kurze SMS und E-Mails — und kommen wieder zu Ihnen.",
    points: [
      { icon: "calendar", text: "Terminbestätigung und Erinnerung 24 Stunden vorher" },
      { icon: "receipt", text: "Rechnung als PDF mit Ihrem Logo per E-Mail" },
      { icon: "bell", text: "TÜV, Service und Saisonreifen — nur mit Einwilligung (DSGVO)" },
      { icon: "clock", text: "Nachrichten nur während der Geschäftszeiten, 9–19 Uhr" },
    ],
    phoneAria: "Beispiel-SMS, die Kunden der Werkstatt erhalten",
    sms: [
      { time: "09:12", text: "Ihr Termin am Do, 14.11. um 10:00 Uhr ist bestätigt. Autohaus Weber" },
      { time: "13:47", text: "Ihr Auto M-ÜL 47 ist fertig. Die Rechnung wurde per E-Mail gesendet." },
      { time: "10:00", text: "Ihr TÜV ist bald fällig (Dezember). Termin vereinbaren? Antworten Sie mit „JA“." },
    ],
    reply: "JA 👍",
  },

  explore: {
    eyebrow: "Mehr erfahren",
    title: "So arbeitet FleetFix in Ihrer Werkstatt",
    more: "Mehr erfahren",
    cards: [
      {
        href: "/features",
        icon: "clipboard",
        title: "Funktionen",
        text: "Kalender, Kostenvoranschläge, Mechaniker-Ansicht, GoBD-Rechnungen und Lager — was FleetFix kann und für wen.",
      },
      {
        href: "/how-it-works",
        icon: "wrench",
        title: "So funktioniert's",
        text: "Der Weg eines Auftrags vom Anruf bis zur Zahlung und die Nachrichten, die der Kunde erhält.",
      },
      {
        href: "/pricing",
        icon: "receipt",
        title: "Preise",
        text: "Start, Pro und Ultimate: fester Monatspreis, ohne Provision und versteckte Kosten.",
      },
    ],
  },

  pricing: {
    eyebrow: "Preise",
    title: "Einfaches Abo ohne Provision",
    text: "Das Geld Ihrer Kunden geht direkt auf Ihr Konto. Sie zahlen nur einen festen monatlichen Betrag.",
    popular: "Am beliebtesten",
    perMonth: "/Monat",
    tryPlan: "{plan} kostenlos testen",
    note: "30 Tage kostenlos, ohne Kreditkarte · SMS-Paket im Tarif enthalten · Preise zzgl. MwSt",
    plans: [
      {
        name: "Start",
        price: 39,
        staff: "bis zu 3 Mitarbeiter",
        description: "Für kleine Werkstätten, die Ordnung schaffen wollen.",
        features: [
          "Anfragen und Kunden",
          "Kalender nach Bühnen",
          "Aufträge und Kostenvoranschläge",
          "GoBD-konforme Rechnungen",
          "Mechaniker-Ansicht",
        ],
        featured: false,
      },
      {
        name: "Pro",
        price: 40,
        staff: "bis zu 15 Mitarbeiter",
        description: "Für Werkstätten, die an Stammkunden verdienen wollen.",
        features: [
          "Alles aus Start",
          "Teile- und Reifenlager",
          "Erinnerungen: TÜV, Service, Reifen",
          "Berichte für den Inhaber",
          "Export für den Steuerberater",
        ],
        featured: true,
      },
      {
        name: "Ultimate",
        price: 80,
        staff: "Unbegrenzte Anzahl an Mitarbeitern",
        description: "Für große Autohäuser und Werkstattketten.",
        features: [
          "Alles aus Pro",
          "Kalender nach Bühnen",
          "Aufträge und Kostenvoranschläge",
          "GoBD-konforme Rechnungen",
          "Mechaniker-Ansicht",
        ],
        featured: false,
      },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Häufige Fragen",
    items: [
      {
        q: "Müssen meine Kunden etwas installieren?",
        a: "Nein. FleetFix ist eine Arbeitssoftware nur für Ihre Werkstattmitarbeiter. Kunden erhalten lediglich SMS oder E-Mails: Terminbestätigung, „Auto ist fertig“ und die Rechnung als PDF.",
      },
      {
        q: "Erfüllen die Rechnungen die deutschen Anforderungen?",
        a: "Die Rechnungen enthalten alle Pflichtangaben, die Nummern sind fortlaufend und lückenlos, Korrekturen erfolgen ausschließlich per Stornorechnung (GoBD). Die Kleinunternehmerregelung (§ 19 UStG) wird unterstützt.",
      },
      {
        q: "Was passiert mit unseren Daten, wenn wir nicht mehr zahlen?",
        a: "Nach 14 Tagen wechselt die Software in den Nur-Lese-Modus: Alles bleibt sichtbar und exportierbar. Ihre Daten werden wegen Nichtzahlung niemals gelöscht — Sie brauchen sie für das Finanzamt.",
      },
      {
        q: "Wo werden die Daten gespeichert?",
        a: "Server und Datenbanken stehen in Deutschland. Die Daten jeder Werkstatt sind vollständig getrennt, und mit FleetFix wird ein AVV gemäß DSGVO abgeschlossen.",
      },
      {
        q: "Was kosten SMS?",
        a: "Jeder Tarif enthält ein monatliches SMS-Paket. Darüber hinaus wird jede Nachricht einzeln abgerechnet.",
      },
    ],
  },

  contact: {
    eyebrow: "Kontakt",
    title: "Sprechen Sie uns an",
    text: "Fragen zu Tarifen, einer Demo oder dem Umstieg von einer anderen Software? Schreiben oder rufen Sie uns an — wir antworten innerhalb eines Werktags.",
    items: [
      { icon: "message", label: "E-Mail", value: "hello@fleetfix.de", href: "mailto:hello@fleetfix.de" },
      { icon: "phone", label: "Telefon", value: "+49 30 1234 5678", href: "tel:+493012345678" },
      { icon: "pin", label: "Adresse", value: "Musterstraße 12, 10115 Berlin" },
      { icon: "clock", label: "Support", value: "Mo–Fr, 9–18 Uhr" },
    ],
  },

  cta: {
    title: "Bringen Sie noch diese Woche Ordnung in Ihre Werkstatt",
    text: "Registrierung in 2 Minuten. 30 Tage voller Zugriff — ohne Kreditkarte und ohne Verpflichtung.",
    register: "Werkstatt registrieren",
    demo: "Demo anfragen",
  },

  preview: {
    aria: "Beispiel des FleetFix-Kalenders: heutige Termine nach Bühnen",
    bays: ["Bühne 1", "Bühne 2", "Bühne 3", "Reifenservice"],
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
      estimate: "Kostenvoranschlag",
      inProgress: "In Arbeit",
      waitingParts: "Wartet auf Teile",
      done: "Fertig",
    },
    issueTitle: "Neues Problem gefunden",
    issueText: "S-MU 2021 · Bremsscheiben verschlissen. Zusätzlicher Kostenvoranschlag nötig.",
    smsTitle: "SMS gesendet",
    smsText: "„Ihr Auto M-ÜL 47 ist fertig. Wir freuen uns auf Sie!“",
  },
};
