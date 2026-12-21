/* ======================================================================
   KLASSEN-ACADEMIES – welche Klasse welche Missionen sieht
   Link für die Klasse:  https://tsst-hagemann.github.io/academy/?k=CODE
   (QR-Codes und Links stehen in der Lehrkraft-Übersicht „Meine Academies“: /academy-klassen/)

   - Der CODE hat absichtlich einen schwer zu erratenden Zusatz (z. B. 11a-7k3m),
     damit Lernende nicht einfach die Academy einer anderen Klasse aufrufen.
   - Wer einmal über den Klassen-Link kam, landet auf diesem Gerät immer wieder in seiner Klassen-Academy
     (auch über die Zurück-Knöpfe der Escape Rooms).
   - Missionen werden über ihre Adresse (href aus missionen.js) freigegeben. Die Lehrkraft kann sie später
     in „Meine Academies“ per Auswahlmenü / ✕ ändern – das wird im Google-Script gespeichert.
   - Optional  bild: "GI-3"  (nur mit neuem Design): festes Kachelbild aus /galaxie-v2/assets/academy-….webp
   - Neue Klasse: einfach einen weiteren Eintrag anlegen. Code nachträglich ändern = alter Link geht nicht mehr.
   Nur Klassennamen eintragen, keine Namen von Lernenden.
   ====================================================================== */
window.ACA_KLASSEN = {
  "gi25-dhez": {
    name: "GI25", stufe: "Klasse 12 · Ingenieurtechnik",
    missionen: [ /* zunächst alle */
      "/advertising-manipulation/",
      "/cheat-sheet-advertising/",
      "/escape-room-advertising/",
      "/grand-theft-doener-3/",
      "/grand-theft-doener-4/",
      "/grand-theft-doener-5/",
      "/grand-theft-doener-6/",
      "/slay-the-dragon/",
      "/short-story-lab/",
      "/doom-loop/",
      "/whats-yours-is-mine/",
      "/circle-protocol/",
      "/lab-lockdown/",
      "/romeo-and-juliet/",
      "/grand-theft-doener-1/",
      "/grand-theft-doener-2/",
      "/christmas-carol/",
      "/simple-past-quest/",
      "/tense-quest/",
      "/engineering-lab/",
      "/academy/textanalyse/",
      "/academy/cartoon/",
      "/operatoren-dojo/",
      "/academy/listening/",
      "/academy/vokabeln/",
      "/vokabel-duell/",
    ],
  },
};
