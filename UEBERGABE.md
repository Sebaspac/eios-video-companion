# Übergabe – EioS Video Companion (Entwurf 2)

**Für:** EioS Therapiezentren GmbH · **Von:** New Edge Brand · **Stand:** 24.10.2026
**Grundlage:** Landingpage-Briefing V4 (13.10.2026) und EioS Brand Book

## Was dieser Entwurf zeigt

Eine vollständige, funktionsfähige Landingpage für Leserinnen und Leser von „Angst? Und weg!“. Der Seitenaufbau folgt dem Briefing. Neu dazugekommen ist ein FAQ-Block (Begründung unten):

Header → Hero → What is EioS? → Who is Michael Barten-Renon? → Buch & Video → Video-Zugang mit Sprachauswahl → **FAQ** → Offizielle Website → Footer

- **Gestaltung:**
  - Markenwelt nach Brand Book: Weiß, Schwarz #0A0A0A, Rot #FE0101 nur als Akzent; Archivo, Inter und IBM Plex Mono; eckige Formen.
  - Das Gestaltungsprinzip stammt aus dem Logo: ein schwarzer Rahmen, unterbrochen von einer roten Marke.
- **Video-Zugang:**
  - voll bedienbar: Code eingeben (wird automatisch formatiert), freischalten, Sprache wählen, abspielen
  - Die Browsersprache ist vorausgewählt.
  - Der Zugang wird gespeichert, damit man später zurückkehren kann.
- **Qualität:** Desktop und Mobil sind gestaltet und geprüft; Barrierefreiheit nach WCAG 2.2 AA.

## Neu in Entwurf 2: Texte, SEO und KI-Suche

- **Alle Texte neu geschrieben**, mit dem Ziel, dass möglichst viele Leser das Video tatsächlich starten. Ethische Leitplanken: kein Zeitdruck, keine Verknappung, keine Heilversprechen. Begründung je Textstelle: [docs/COPY-STRATEGIE.md](docs/COPY-STRATEGIE.md). Alle Texte liegen zentral in `lib/content.ts`.
- **FAQ mit 8 Fragen:**
  - beantwortet die typischen Hürden: Code, Kosten, Sprachen, wiederholtes Ansehen, Hilfe bei Problemen, Abgrenzung zur Therapie
  - dient zugleich als Antwortquelle für Google und KI-Assistenten
- **Technisches SEO:**
  - Titel, Beschreibung, Canonical und Vorschaubild für WhatsApp und Google (mit Cover und Headline)
  - `robots.txt` und Sitemap
  - strukturierte Daten zu Organisation, Person, Buch (mit ISBN), Methode und FAQ
  - eigene 404-Seite und Favicon
- **KI-Suche:**
  - eine maschinenlesbare Zusammenfassung unter `/llms.txt`
  - eine klare Erstdefinition der Methode (bisher findet man die Langform „Emotion isolierende operative Suggestionstherapie“ nur auf einer kritischen Drittseite)
  - Aktualitätsdatum auf der Seite
- **KI-Crawler-Regel:**
  - Such- und Antwort-Assistenten dürfen die Seite lesen und zitieren.
  - Reine Trainings-Crawler sind gesperrt. Das entspricht der heutigen Einstellung auf eiostherapie.de und lässt sich mit einer Zeile ändern.
- **Geprüft:** automatischer SEO-Check mit rund 48 Prüfpunkten, bestanden im Vorschau- und im Live-Modus.
- **Design-Doublecheck vor der Übergabe:** Alle Elemente wurden einzeln in 2x/3x-Auflösung und in allen Zuständen (Hover, Fokus, offen, Prüfen, Fehler, Erfolg) geprüft, unabhängig von einem Art Director gegengelesen und verfeinert. Die wichtigsten Verfeinerungen:
  - Der rote Signal-Balken steht exakt über dem ersten Buchstaben, wie der i-Punkt im Logo.
  - Das Buch ist ein echtes 3D-Buch, angelehnt an die „Book“-Komponente aus dem 21st.dev-Katalog.
  - Satzspiegel ohne Hurenkinder und Doppel-Satzzeichen; Eigennamen werden nicht getrennt.
  - Einheitliche Icon-Strichstärken.
  - Rot nur noch als Akzent, auch im Fokus.

## So testen Sie den Video-Zugang (Demo)

| Eingabe | Ergebnis |
|---|---|
| ein beliebiger 12-stelliger Code, z. B. `ABCD-EFGH-1234` | wird angenommen, danach Sprachauswahl |
| `0000-0000-0000` | Fehlermeldung mit Hinweis und Kontaktlink (Demo) |
| weniger als 12 Zeichen | Hinweis auf das Format |

Die echte Code-Prüfung ist laut Briefing ein eigener Schritt. Die Schnittstelle ist vorbereitet: Der Zugang wird serverseitig über ein geschütztes Cookie entschieden, und die Video-Adressen gelangen erst nach der Freischaltung in den Browser. Für den Livegang fehlen noch die echte Code-Datenbank, ein signiertes Token und eine Begrenzung der Versuche (Details im README).

## Was wir von EioS noch brauchen

| # | Benötigt | Wofür | Heute im Entwurf |
|---|---|---|---|
| 1 | **Logo als Vektordatei** (SVG/EPS/AI) | Header, Footer, Player | Exakte Vektor-Rekonstruktion aus dem Brand Book (Abweichung ≈ 0,2 %), von der Agentur bis zur Lieferung des Originals freigegeben |
| 2 | **Buchcover in Druckqualität** (PDF oder PNG ≥ 1400 px Höhe) | Hero, „Buch & Video“, Vorschaubild | Original aus dem Brand Book (178 px), wirkt leicht weich |
| 3 | **Freigegebenes Portrait** von Michael Barten-Renon in hoher Auflösung | „Who is Michael Barten-Renon?“ | Auswahlreferenz aus dem Brand Book, im Vorschau-Modus als „Reference image“ gekennzeichnet |
| 4 | **Videodateien** in 13 Sprachen (MP4, optional mit Untertiteln) | Video-Player | Gekennzeichneter Platzhalter. Sprachen ohne Datei vor dem Livegang aus der Liste nehmen |
| 5 | **Bestätigung der URLs** | alle externen Links | Per Recherche ermittelt und eingetragen: eiostherapie.de, /impressum/, /datenschutzerklaerung/, /kontakt/, /was-ist-eios/ (alle erreichbar) |
| 6 | **Fachliche Freigabe der Texte** (laut Briefing Pflicht), besonders die gesundheitsnahen Formulierungen und der Krisenhinweis in der FAQ | gesamte Copy | Liste in [docs/COPY-STRATEGIE.md](docs/COPY-STRATEGIE.md) |
| 7 | **Freigabe der Eckdaten**: 2009, 2013, 2017 und „150+ trained practitioners · book published in 15 languages“ | „Who is Michael …?“ | eingebaut, zur Freigabe |
| 8 | **Fundort des Codes im Buch** (z. B. Innenseite des Umschlags) und ob ein Code **auf mehreren Geräten** funktioniert | Hilfetext, FAQ | allgemein formuliert, ohne Mehrgeräte-Zusage |
| 9 | **Datenschutzerklärung ergänzen**: Diese Seite setzt ein technisch notwendiges Zugangs-Cookie (`eios_access`), ein Layout-Cookie (`eios_access_hint`) und speichert die Sprachwahl im Browser | Rechtliches | Link zeigt auf die bestehende Datenschutzerklärung von eiostherapie.de |
| 10 | Optional: ein echtes Foto aus den EioS-Räumen | „What is EioS?“ | neutrales 14-Schritte-Schema (nur Struktur, keine erfundenen Schrittnamen) |
| 11 | Benennung der Varianten für Chinesisch und Portugiesisch | Sprachauswahl | „Chinese“ / „Portuguese“ |

## Bei der Recherche aufgefallen (bitte prüfen)

- **Buchdaten:**
  - Die aktuelle deutsche Ausgabe ist bei BoD am 19.04.2024 erschienen (ISBN 9783758329777).
  - Der englische Titel im Handel lautet „Anxiety? Away with it!“ (ISBN 9783759761040).
  - Eine Ausgabe von 2017, wie im Brand Book genannt, war nicht auffindbar. Gab es eine frühere Ausgabe? Sonst die Eckdaten anpassen.
- **Name:** Auf eiostherapie.de heißt es „Michael Barten“, in den Büchern „Michael Barten-Renon“. Die Seite verwendet „Barten-Renon“.
- **App-Name:** Der App-Store-Eintrag heißt derzeit „FWEC – fearless world eiosciation“. Die App wird auf dieser Seite bewusst nicht erwähnt.
- **Unautorisierte Kopien:** Auf gmbinder.com sind Inhalte des englischen Buchs öffentlich lesbar. Der Verlag sollte das prüfen und gegebenenfalls entfernen lassen.

## Empfehlungen für mehr Sichtbarkeit (nach dem Livegang)

1. **Von eiostherapie.de und aus den YouTube-Beschreibungen auf diese Seite verlinken.** Das ist der schnellste Hebel für Google und KI-Assistenten.
2. **Monatlicher Sichtbarkeits-Check:** 10 Suchanfragen (z. B. „EioS“, „Was ist EioS“, „Angst und weg Video“, „Michael Barten-Renon“) in Google, ChatGPT und Perplexity prüfen und protokollieren.
3. **„Über 80.000 dokumentierte Anwendungen“** (Brand Book) erst nach fachlicher und rechtlicher Freigabe verwenden.

## Sprache

Die Seite bleibt bewusst **nur auf Englisch** (Entscheidung der Agentur vom 24.10.2026). Nur die Videodatei wechselt mit der gewählten Sprache. Deutsche Suchanfragen erreicht die Seite trotzdem über die Eigennamen: Der deutsche Buchtitel „Angst? Und weg!“ und der deutsche Methodenname stehen in Titel, H1, Text und strukturierten Daten.

## Bewusst nicht enthalten (laut Briefing)

Keine Verkaufsseite, kein zweiter Checkout, kein Upsell im Videobereich. Keine Stock- oder KI-Bilder, keine erfundenen Erfahrungsberichte, keine Wirksamkeitsversprechen, keine Social Icons.

## Vorschau-Link

**https://eios-video-companion.netlify.app**

- Die Seite ist passwortgeschützt; das Passwort erhalten Sie von New Edge Brand.
- Sie läuft im Vorschau-Modus und wird nicht von Suchmaschinen indexiert.
- Den Video-Zugang testen Sie mit den Demo-Codes oben.

## Technischer Hinweis

Die Seite läuft aktuell im Vorschau-Modus und wird nicht von Suchmaschinen indexiert. Für den Livegang wird mit `SITE_PREVIEW=false` und der finalen Domain in `SITE_URL` gebaut (siehe README.md). Domain, Hosting und die echte Code-Prüfung folgen getrennt.
