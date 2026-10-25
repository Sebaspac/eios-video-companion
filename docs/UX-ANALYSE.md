# UX-Analyse und Copy-Review – EioS Video Companion

**Stand:** 25.10.2026 · **Von:** New Edge Brand · **Grundlage:** Design v2, lokal gebaut und live geprüft (https://eios-video-companion.netlify.app)

## Kurzfazit

Die Seite erklärt verständlich, was EioS ist und wer Michael Barten-Renon ist. Der Weg zum Video ist in drei Schritten klar geführt. Die größte Schwäche lag nicht im Layout, sondern in den Momenten, in denen etwas nicht klappt:

- Auf der Live-Seite sehen Leser derzeit bei jedem Code „Something went wrong on our side. Please try again in a moment.“ Der Text lädt zu einem schnellen erneuten Versuch ein, der aber immer scheitert, und er bietet keinen Ausweg.
- Mehrere Fehlermeldungen nennen keine Ursache oder keinen Weg zu einem Menschen.
- Einige Begriffe sind uneinheitlich, z. B. „code is unlocked“ statt „video is unlocked“ oder „Visit EioS“ statt „Official website“.

Diese Punkte sind umgesetzt. Drei Punkte brauchen eine Entscheidung oder eine Information von EioS (siehe [Offene Punkte](#offene-punkte-für-eios)).

## Vorgehen

- **Weg:** QR-Code im Buch → Seite auf dem Handy → verstehen → Code eingeben → Sprache wählen → Video → offizielle Website.
- **Geprüfte Zustände:**
  - gesperrt
  - Formatfehler
  - Code unbekannt (401)
  - zu viele Versuche (429)
  - Zugang abgeschaltet (503)
  - Netzwerkfehler
  - freigeschaltet
  - Sprache gewählt / Video in Vorbereitung
  - Rückkehr mit gespeichertem Zugang
  - Zugang abgelaufen
- **Geräte:** 320, 360, 390, 1024, 1280 und 1440 px.
- **Maßstab:**
  - die fünf UX-Copy-Prinzipien (klar, knapp, einheitlich, nützlich, menschlich);
  - Fehlermeldungen nach dem Muster „Was ist passiert · Warum · Was tun“;
  - Nielsens Heuristiken, vor allem „Hilfe bei Fehlern“ und „Konsistenz“;
  - die Ausgangslage der Zielgruppe: Viele Leser sind belastet, ängstlich und unterwegs am Handy. Jede Sackgasse wiegt deshalb doppelt.

## Befunde nach Priorität

| # | Befund | Wirkung für Leser | Priorität | Status |
|---|---|---|---|---|
| 1 | Live ist `ACCESS_CODES` nicht gesetzt, daher scheitert jede Freischaltung | Niemand kommt zum Video | **P0 · Betrieb** | Offen: Codes in Netlify eintragen ([Anleitung](LIVEGANG-ANLEITUNG.md)) |
| 2 | Abgeschalteter Zugang (503) zeigt „try again in a moment“ | Wiederholte Fehlversuche, Frust, kein Ausweg | **P1** | Umgesetzt: eigene Meldung + Kontaktlink |
| 3 | Server-, Netzwerk- und „Zu viele Versuche“-Fehler ohne Hilfe-Link | Sackgasse bei Problemen, die man selbst nicht lösen kann | **P1** | Umgesetzt: „Need help? Contact the EioS team“ |
| 4 | „Too many attempts… a few minutes“ ist vage | Unsicherheit, zu frühe neue Versuche | P2 | Umgesetzt: „about 10 minutes“ (entspricht der Sperrzeit) |
| 5 | Abgelaufener Zugang: „Please enter the code… again.“ ohne Grund | Wirkt wie ein Fehler der Leserin | P2 | Umgesetzt: Grund ergänzt |
| 6 | Gesperrte Sprachauswahl: „once your code is unlocked“ | Falscher Begriff: freigeschaltet wird das Video, nicht der Code | P2 | Umgesetzt |
| 7 | Video in Vorbereitung: nur „Please check back soon.“ | Sorge, beim nächsten Mal wieder den Code zu brauchen | P2 | Umgesetzt: „Your access stays saved in this browser.“ |
| 8 | Hinweis unter dem Player mit Klammer, kein Wort zu anderen Geräten | Leser wechseln oft das Gerät und wundern sich | P2 | Umgesetzt: kürzer, mit Hinweis auf andere Geräte; FAQ ergänzt |
| 9 | Header „Visit EioS“, Footer „Official website“ | Gleiches Ziel, zwei Namen; „Visit EioS“ ist mehrdeutig (Methode oder Website?) | P3 | Umgesetzt: überall „Official website“ |
| 10 | Hero-Lead mit 4 Sätzen, wiederholt die Buchsektion | Auf dem Handy 6 Zeilen vor dem Button | P3 | Umgesetzt: 2 Sätze, Kernbegriffe bleiben |
| 11 | Intro „Ready to watch? Three short steps…“ | Füllfrage vor der eigentlichen Anleitung | P3 | Umgesetzt: direkt mit den Schritten |
| 12 | Explore-Text sagt zweimal „official website“ | Redundant | P3 | Umgesetzt |
| 13 | Wo genau steht der Code im Buch? | Häufigste Frage am Feld, bisher nur „contains the code“ | P1 | **Offen: Fakt von EioS nötig** |
| 14 | Krisenhinweis nur in der letzten, zugeklappten FAQ | Belastete Leser finden ihn im Ernstfall nicht | P1 | **Offen: gesundheitsbezogen, Freigabe nötig** |
| 15 | Ziel des QR-Codes im Buch | Wer direkt auf `#access` landet, spart vier Abschnitte Scrollen | P3 | **Offen: Entscheidung EioS** (nur für künftige Auflagen) |

Was gut funktioniert und bleibt:

- die Drei-Schritte-Führung mit Stepper;
- die Vorauswahl der Sprache nach Browser, mit Hinweis für Screenreader;
- automatische Bindestriche im Codefeld;
- „Code accepted · Saved in this browser“;
- die „O und 0 / I und 1“-Hilfe beim unbekannten Code;
- der Fokus springt nach dem Freischalten zur Sprachauswahl;
- kein Konto und kein Upsell.

## UX Copy: Freischalten und Fehlerzustände

### Recommended Copy

| Element | Vorher | Neu |
|---|---|---|
| Zugang abgeschaltet (503) | Something went wrong on our side. Please try again in a moment. | **Video access is not available right now. Please try again later.** + „Need help? Contact the EioS team ↗“ |
| Serverfehler / Netzwerk | Something went wrong on our side. Please try again in a moment. | unverändert + **„Need help? Contact the EioS team ↗“** |
| Zu viele Versuche (429) | Too many attempts. Please wait a few minutes and try again. | **Too many attempts. Please wait about 10 minutes, then try again.** + Hilfe-Link |
| Zugang abgelaufen | Please enter the code from your book again. | **Your saved access has ended. Please enter the code from your book again.** |
| Sprachauswahl gesperrt | Available once your code is unlocked. | **Available once your video is unlocked.** |
| Video in Vorbereitung | Please check back soon. | **Please check back soon. Your access stays saved in this browser.** |
| Hinweis unter dem Player | Once unlocked, your access is saved in this browser (unless you clear its data), so you can come back to the video later. | **Once unlocked, this browser remembers your access, so you can return without the code. On another device, simply enter it again.** |

### Alternatives (503-Meldung)

| Option | Copy | Ton | Geeignet für |
|---|---|---|---|
| A (gewählt) | Video access is not available right now. Please try again later. | ruhig, neutral | Dauerzustand ohne Codes und Wartung; verspricht keine Zeit |
| B | Video access is paused for maintenance. Please try again later. | erklärend | Nur wenn es wirklich eine Wartung ist; sonst nicht zutreffend |
| C | We can’t unlock videos at the moment. Your code is still valid. | entlastend | Wenn sicher ist, dass der Code gültig bleibt (bei 503 nicht prüfbar) |

### Rationale

- **Zuerst das Was, dann das Was-tun, dann ein Mensch.** Jede Meldung, die der Leser nicht durch erneutes Tippen lösen kann, endet mit dem Kontaktlink. Bei Formatfehlern bleibt der Link weg, weil der Leser das selbst behebt.
- **Ehrliche Zeitangaben.** „In a moment“ war bei einem 503 falsch. „About 10 minutes“ entspricht der tatsächlichen Sperrzeit.
- **Schuldfrei formulieren.** „Your saved access has ended“ nennt den Grund und macht klar, dass niemand etwas falsch gemacht hat. Das ist für ängstliche Leser wichtig.
- **Ein Begriff pro Sache.** Freigeschaltet wird das *Video*, eingegeben wird der *Code*, verlinkt wird die *Official website*.
- **Sorge vorwegnehmen.** Beim Platzhalter und unter dem Player steht jetzt, dass der Zugang gespeichert bleibt und wie es auf einem anderen Gerät geht.

### Localization Notes

- Die Oberfläche bleibt Englisch; nur das Video wechselt die Sprache. Die Texte sind kurz und ohne Redewendungen, damit Leser mit Englisch als Zweitsprache sie verstehen.
- Die Zeitangabe „about 10 minutes“ hängt an der Sperrzeit in `lib/rate-limit.ts`. Ändert sich die, bitte den Text mitändern.
- Der Kontaktlink geht auf https://eiostherapie.de/kontakt/ (deutschsprachig). Das ist für nicht deutschsprachige Leser eine Hürde (siehe [Offene Punkte](#offene-punkte-für-eios)).

## UX Copy: Seite und Navigation

| Element | Vorher | Neu | Grund |
|---|---|---|---|
| Header-Button | Visit EioS | **Official website** | Gleicher Name wie im Footer und im Explore-Bereich |
| Hero-Lead | Understand the EioS method … Learn at your own pace and revisit the guidance whenever you need it. | **Understand the EioS method from the person who developed it. Michael Barten-Renon guides you step by step, in your language and at your own pace.** | 25 statt 38 Wörter; „revisit“ steht schon in der Buchsektion |
| Intro Zugang | Ready to watch? Three short steps: … | **Three short steps: enter the code from your book, choose your language, press play.** | Direkt zur Anleitung |
| Explore-Text | Find out more about the EioS approach, its background and the resources available on the official website. | **Read more about the EioS approach and its background, and find further resources.** | Keine doppelte Nennung der Website (steht schon in der Überschrift) |
| FAQ „watch again later?“ | … whenever you need to. | … **On another device or browser, simply enter the code from your book again.** | Beantwortet die naheliegende Folgefrage; wird automatisch in die strukturierten Daten übernommen |

Keine der Änderungen betrifft gesundheitsbezogene Aussagen. Unverändert bleiben Definition, Methode, Disclaimer, Krisenhinweis und Eckdaten.

## Offene Punkte für EioS

1. **Codes eintragen (P0).** Ohne `ACCESS_CODES` in Netlify kann niemand freischalten. Seit heute sehen Leser dann wenigstens eine ehrliche Meldung mit Kontaktlink. Schritte: [LIVEGANG-ANLEITUNG.md](LIVEGANG-ANLEITUNG.md).
2. **Fundort des Codes (P1).** Wo genau steht der Code im Buch (z. B. Umschlaginnenseite, letzte Seite)? Mit dieser Angabe wird der Hilfetext am Feld konkret, z. B. „You’ll find the 12-character code on the inside front cover.“. Ohne bestätigte Angabe schreiben wir keinen Ort hin.
3. **Krisenhinweis sichtbarer machen (P1, Freigabe nötig).** Vorschlag:
   - Der bestehende Satz aus der FAQ („If you feel unsafe or are in acute distress, contact a doctor or your local emergency number straight away.“) erscheint zusätzlich als ruhige Zeile direkt unter dem Disclaimer in der Buchsektion.
   - Der Wortlaut bleibt gleich, nur die Platzierung ändert sich.
   - Weil das eine gesundheitsbezogene Aussage ist, setzen wir es erst nach fachlicher Freigabe um.
4. **Englischsprachiger Kontaktweg (P2).** Die Kontaktseite ist deutsch. Gibt es eine E-Mail-Adresse für internationale Leser? Dann verlinken wir sie in den Fehlermeldungen.
5. **QR-Ziel (P3, künftige Auflagen).** Der QR-Code kann direkt auf `https://<domain>/#access` zeigen. Dann landen Leser sofort beim Codefeld, und die Erklärungen bleiben einen Bildschirm entfernt.

## Prüfung nach der Umsetzung

- **Alle Zugangszustände aufgenommen (Desktop und Handy):**
  - 503: Meldung + Kontaktlink;
  - 401: O/0-Hilfe + Kontaktlink;
  - 429: „about 10 minutes“ + Kontaktlink;
  - freigeschaltet;
  - Video in Vorbereitung.
- **Kein Layoutsprung:** CLS 0,00 beim ersten Laden und bei der Rückkehr. Die Hilfezeile passt in den reservierten Platz unter dem Feld.
- **Kein seitliches Scrollen** bei 320, 1024 und 1280 px. Der Header-Button „Official website“ passt bei 1024 px.
- **SEO-Prüfung** 46/46 (Vorschau-Modus). Die FAQ-Daten entsprechen weiter 1:1 der sichtbaren FAQ.
- **Aktualitätsdatum** auf den 25.10.2026 gesetzt (`content.meta.updated`).
