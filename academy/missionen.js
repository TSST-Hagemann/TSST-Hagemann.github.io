/* ======================================================================
   MISSIONEN der Lerngalaxie Academy – nur Seiten für Lernende!
   Wird von der Academy UND von „Meine Academies“ (Lehrkraft-Übersicht) gelesen.
   Neue Seite: { icon, title, info, href, lv:["10","11","13"], tags:[...], isNew }
   lv: "10" = Klasse 9/10 · "11" = Klasse 11 · "13" = Klasse 12/13 & Abi · "all" = alle
   Welche Klasse welche Missionen sieht, steht in klassen.js.
   ====================================================================== */
window.ACA_SECTIONS = [
  { id: "gi25", title: "🇬🇧 English GI25", intro: "Deine Seiten für die GI25 – üben, wiederholen, knobeln.", items: [
    { icon: "📣", title: "Advertising and Manipulation", info: "Wie Werbung uns überzeugt – und wann sie manipuliert.", href: "/advertising-manipulation/", lv: ["13"], tags: ["GI25", "Übungsseite", "B1"] },
    { icon: "📰", title: "Cheat Sheet: Advertising & Manipulation", info: "Dein Spickzettel für den Escape Room „Stop the Spin!“ – offen lassen und nachschlagen!", href: "/cheat-sheet-advertising/", lv: ["13"], tags: ["GI25", "Cheat Sheet", "B1"], isNew: true },
    { icon: "🗞️", title: "Stop the Spin!", info: "Escape Room: Deckt die Werbetricks von Sir Reginald auf – vor Mitternacht!", href: "/escape-room-advertising/", lv: ["13"], tags: ["GI25", "Escape Room", "45 Minuten"], isNew: true },
  ]},
  { id: "escape", title: "🔐 Escape Rooms", intro: "Spielt im Team gegen die Zeit – Rätsel lösen, Codes knacken, Englisch nebenbei.", items: [
    { icon: "🥙", title: "Grand Theft Döner 3: Tomorrow Never Döners", info: "Pläne durchkreuzen mit will & going to.", href: "/grand-theft-doener-3/", lv: ["10"], tags: ["Future", "45 Minuten"] },
    { icon: "🥙", title: "Grand Theft Döner 4: Been There, Döner That", info: "Spurensuche mit Simple Past & Present Perfect.", href: "/grand-theft-doener-4/", lv: ["10"], tags: ["Past vs. Present Perfect", "45 Minuten"] },
    { icon: "🥙", title: "Grand Theft Döner 5: Back to the Döner", info: "Das große Finale – alle Zeiten gemischt.", href: "/grand-theft-doener-5/", lv: ["10"], tags: ["alle Zeiten", "45 Minuten"] },
    { icon: "🥙", title: "Grand Theft Döner 6: Smooth Operators", info: "Adjektive oder Adverbien? Nur wer’s weiß, kommt raus.", href: "/grand-theft-doener-6/", lv: ["10"], tags: ["Adjektive & Adverbien", "45 Minuten"] },
    { icon: "🐉", title: "Slay the Dragon", info: "Kurzgeschichte „The Dragon“: zusammenfassen und charakterisieren.", href: "/slay-the-dragon/", lv: ["11"], tags: ["Short Story", "60 Minuten", "mit KI-Feedback"] },
    { icon: "🐉", title: "Slay the Dragon Part 2", info: "Teil 2: die Kurzgeschichte analysieren – startet mit dem Code deiner Lehrkraft.", href: "/short-story-lab/", lv: ["11"], tags: ["Short Story", "Code nötig", "mit KI-Feedback"] },
    { icon: "🌱", title: "Doom Loop", info: "Sachtextanalyse: Wie kommt man raus aus dem Klima-Fatalismus?", href: "/doom-loop/", lv: ["13"], tags: ["Textanalyse", "60–90 Minuten", "mit KI-Feedback"] },
    { icon: "🖼", title: "What’s Yours Is Mine", info: "Kunst, Instagram und 100.000-Dollar-Selfies – Textanalyse im Kunstbetrieb.", href: "/whats-yours-is-mine/", lv: ["13"], tags: ["Textanalyse", "LK", "mit KI-Feedback"] },
    { icon: "🗞️", title: "Stop the Spin!", info: "Werbung & Manipulation: Tricks aufdecken, Presse reparieren, Wahrheit drucken.", href: "/escape-room-advertising/", lv: ["13"], tags: ["Advertising", "45 Minuten"], isNew: true },
    { icon: "👁️", title: "The Circle Protocol", info: "Die Campus-KI CIRCE überwacht alles und hat jede Tür verschlossen – schaltet sie ab!", href: "/circle-protocol/", lv: ["13"], tags: ["Dystopia", "B2", "90 Minuten"], isNew: true },
    { icon: "🤖", title: "TSST Lockdown", info: "Die KI ATLAS hat die ganze Schule abgeriegelt – schaltet sie ab!", href: "/lab-lockdown/", lv: ["13"], tags: ["KI & Robotik", "90 Minuten"], isNew: true },
    { icon: "💌", title: "The Letter Must Arrive", info: "Romeo + Juliet: Sorgt dafür, dass der Brief ankommt!", href: "/romeo-and-juliet/", lv: ["13"], tags: ["Romeo + Juliet", "LK"], isNew: true },
    { icon: "🥙", title: "Grand Theft Döner", info: "Der erste Fall – mit dem Simple Past.", href: "/grand-theft-doener-1/", lv: ["10"], tags: ["Simple Past", "45 Minuten"], isNew: true },
    { icon: "🥙", title: "Grand Theft Döner 2: Undercover", info: "Undercover mit Simple Present & Present Progressive.", href: "/grand-theft-doener-2/", lv: ["10"], tags: ["Present", "45 Minuten"], isNew: true },
    { icon: "🎄", title: "The Christmas Carol Quest", info: "Weihnachten weltweit: Bräuche, Geschichte und Lichterfeste.", href: "/christmas-carol/", lv: ["all"], tags: ["Weihnachten", "ab B1", "60 Minuten"], isNew: true },
  ]},
  { id: "grammatik", title: "📚 Grammatik", intro: "Erklärungen, Spickzettel und Übungen – in deinem Tempo, so oft du willst.", items: [
    { icon: "⚽", title: "Simple Past Quest", info: "Regelmäßig, unregelmäßig, Verneinung & Fragen.", href: "/simple-past-quest/", lv: ["10"], tags: ["Klasse 9/10", "Spickzettel"] },
    { icon: "⏳", title: "Tense Quest", info: "Alle Zeiten bis Klasse 10 – Arcade mit Detektiv-Fällen & Boss-Kampf.", href: "/tense-quest/", lv: ["10"], tags: ["alle Zeiten", "Arcade"] },
    { icon: "⚙️", title: "Engineering Grammar Lab", info: "Alle Zeiten & Strukturen mit Technik-Themen.", href: "/engineering-lab/", lv: ["13", "all"], tags: ["Berufskolleg", "Spickzettel"] },
  ]},
  { id: "abi", title: "🎓 Abi-Training", intro: "Trainiere die Aufgaben, die im Abi drankommen – mit Tipps, Formulierungshilfen und KI-Rückmeldung.", items: [
    { icon: "📰", title: "Text Analysis Trainer", info: "These, Stilmittel, PEEL-Absätze und komplette Analysen üben – mit Rückmeldung.", href: "/academy/textanalyse/", lv: ["11", "13"], tags: ["Analysis", "mit KI-Feedback"], isNew: true },
    { icon: "🖼️", title: "Cartoon Analysis Trainer", info: "Describe – analyse – evaluate: 12 Übungs-Cartoons in 4 Themen Schritt für Schritt knacken.", href: "/academy/cartoon/", lv: ["11", "13"], tags: ["Cartoon", "mit KI-Feedback"], isNew: true },
    { icon: "🥋", title: "Operator Dojo", info: "Abi-Operatoren trainieren: Lernkarten, Anforderungsbereiche, Fehler finden.", href: "/operatoren-dojo/", lv: ["11", "13"], tags: ["Gürtel-System"] },
  ]},
  { id: "skills", title: "🎧 Hören & Wörter", intro: "Hörverstehen trainieren, Vokabeln allein üben und im Duell festigen.", items: [
    { icon: "🎧", title: "Listening Studio", info: "Erstelle dir deinen eigenen Hörtext – Thema und Niveau wählst du selbst. Mit Aufgaben und Lösung.", href: "/academy/listening/", lv: ["10", "11", "13", "all"], tags: ["A2–C1", "mit KI"], isNew: true },
    { icon: "🛰️", title: "Vocab Voyager", info: "Vokabeln allein trainieren wie in einer Sprach-App: kurze Lektionen, schlaue Wiederholung und ein Vokabeltest mit Note – auch mit eigenen Themen.", href: "/academy/vokabeln/", lv: ["10", "11", "13", "all"], tags: ["allein üben", "Vokabeltest", "eigene Themen"], isNew: true },
    { icon: "🥊", title: "Word Fighters", info: "Vokabel-Duell zu zweit an einem iPad – wer zuerst richtig tippt, trifft.", href: "/vokabel-duell/", lv: ["10", "11", "13", "all"], tags: ["zu zweit", "mit Sound"] },
  ]},
];
