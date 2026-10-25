# Übergabe – EioS Video Companion (live)

**Für:** EioS Therapiezentren GmbH · **Von:** New Edge Brand · **Stand:** 24.10.2026
**Status:** von EioS 1:1 abgenommen und live

## Adresse

**https://eios-video-companion.netlify.app**

Die Seite ist öffentlich erreichbar und für Suchmaschinen und KI-Suche freigegeben.

## Was die Seite leistet

Leserinnen und Leser von „Angst? Und weg!“ kommen über den QR-Code im Buch auf die Seite. Dort erfahren sie, was EioS ist und wer Michael Barten-Renon ist. Mit dem Code aus dem Buch schalten sie das Begleitvideo frei, wählen eine von 13 Sprachen und gelangen weiter zur offiziellen Website eiostherapie.de.

Aufbau: Header → Hero → What is EioS? → Who is Michael Barten-Renon? → Buch & Video → Video-Zugang → FAQ → Offizielle Website → Footer

## Für den laufenden Betrieb

### 1. Buch-Codes eintragen (erforderlich)

Freigeschaltet wird nur mit einem gültigen Code aus dem Buch. Die Codes stehen nicht im Quellcode, sondern in einer geschützten Umgebungsvariable bei Netlify:

1. Öffnen Sie https://app.netlify.com/projects/eios-video-companion. Wählen Sie **Project configuration → Environment variables → Add a variable**.
2. Als Key tragen Sie `ACCESS_CODES` ein. Als Value folgen die Codes, getrennt durch Komma oder Zeilenumbruch, z. B. `ABCD-EFGH-1234, WXYZ-5678-QRST`. Lassen Sie den Wert „secret“ und den Scope „Functions“ bzw. „All“ aktiv.
3. Wählen Sie **Deploys → Trigger deploy → Deploy project**. Neue Werte greifen erst nach einem Deploy.

Solange keine Codes hinterlegt sind, kann niemand freischalten. Die Seite zeigt dann „Video access is not available right now. Please try again later.“ mit einem Link zum EioS-Kontakt. Wenn Sie die Codes ändern, werden bestehende Freischaltungen ungültig, und die Leser geben ihren Code einfach erneut ein.

### 2. Videodateien nachliefern

Bis die Dateien da sind, zeigt der Player je Sprache: „The {Sprache} video is being prepared. Please check back soon.“

So tragen Sie ein Video ein:
- In `lib/video-sources.ts` je Sprache die MP4-Adresse eintragen, optional mit Vorschaubild und Untertiteln.
- Danach neu deployen.
- Die Adressen gelangen nur nach einer gültigen Freischaltung in den Browser.

### 3. Texte und Einstellungen ändern

- Alle Texte stehen in `lib/content.ts`. Die Begründungen dazu finden Sie in [docs/COPY-STRATEGIE.md](docs/COPY-STRATEGIE.md).
- Links, Firmenname und Sprachen stehen in `lib/site.ts`.
- Bei jeder Textänderung bitte `content.meta.updated` auf das aktuelle Datum setzen. Daraus entstehen „Last updated“ und das Aktualitätssignal für Suchmaschinen.
- Gesundheitsbezogene Änderungen bitte wieder fachlich freigeben.

## Datenschutz

Die Seite setzt ein technisch notwendiges Zugangs-Cookie (`eios_access`, signiert, 180 Tage). Dazu kommen ein reines Layout-Cookie (`eios_access_hint`) und die Speicherung der Sprachwahl im Browser. Bitte nehmen Sie diese Punkte in die Datenschutzerklärung auf eiostherapie.de auf, auf die die Seite verlinkt.

## Empfehlungen für mehr Sichtbarkeit

1. **Verlinken:** Von eiostherapie.de und aus den YouTube-Beschreibungen auf die Seite verlinken. Das ist der schnellste Hebel für Google und KI-Assistenten.
2. **Monatlich prüfen:** 10 Suchanfragen in Google, ChatGPT und Perplexity testen und protokollieren, z. B. „EioS“, „Was ist EioS“, „Angst und weg Video“, „Michael Barten-Renon“.
3. **Search Console:** Die Seite in der Google Search Console anmelden und die Sitemap `https://eios-video-companion.netlify.app/sitemap.xml` einreichen.

## Technik

Next.js 16 auf Netlify, mit dem Next.js-Adapter von Netlify. Details zu Konfiguration, Code-Prüfung, SEO und Designsystem stehen in [README.md](README.md) und [DESIGN.md](DESIGN.md).
