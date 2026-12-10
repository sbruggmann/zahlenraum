# Zahlenraum — sehen statt zählen

Interaktive Lern-App, die Kindern hilft, Zahlen im Zahlenraum als **strukturierte Mengen** und über **Stellenwerte** zu begreifen — damit sie **rechnen statt zählen**. Ein zweites Kapitel führt in die **Uhrzeit** ein: lesen und stellen, ohne Minuten abzuzählen.

**▶ Live: https://zahlenraum.vercel.app/**

## Übungen

Beim Start wählt man **🔢 Zahlen** oder **🕐 Uhrzeit**. Zahlen beginnt direkt im 🏠 **Zahlenhaus**, Uhrzeit im 🥧 **Minuten-Kuchen**. Oben lässt sich jederzeit das Kapitel wechseln; ein Klick auf den Titel „Zahlenraum" führt zurück zur Auswahl.

### Kapitel Zahlen

| Modus | Ziel |
|---|---|
| ⚡ **Blitzblick** | Menge erscheint zu kurz zum Zählen → trainiert Simultanerfassung (Subitizing). |
| 🏠 **Zahlenhaus** | Bündelungs- und Stellenwertmodell: 10 Augen im Haus werden **ein** Auge im nächsten Haus (Einer → Zehner → Hunderter). Plus bündelt, Minus entbündelt — mit Animation. Modi „🔎 Entdecken" (freier Sandkasten) und „🎮 Spielen" (Bündel-Jagd, Zahl bauen, Rechnen mit Übertrag). |
| 📏 **Zahlenstrahl** | Zahlen räumlich verorten (mentaler Zahlenstrahl). |

### Kapitel Uhrzeit

| Modus | Ziel |
|---|---|
| 🥧 **Minuten-Kuchen** | Bündeln mit 60: ein voller Kuchen wird eine Stunde. Stundenzahl, Kuchen, Analoguhr, Digitalanzeige und gesprochener Satz laufen synchron. |
| 👀 **Uhr lesen** | Eine Uhrzeit in einer Darstellung (analog, digital, gesprochen), passende Darstellung wählen. ⭐ volle/halbe Stunde, ⭐⭐ Viertel/5 Minuten, ⭐⭐⭐ minutengenau. |
| ✋ **Uhr stellen** | Zeiger ziehen und Digitalzeit schreiben; Vorgabe kommt immer aus einer anderen Darstellung. Gleiche Sterne-Leiter. |

Stunden (pink) und Minuten (türkis) haben überall dieselbe Farbe.

Im Kapitel Zahlen ist das gemeinsame Bauteil das **Zwanzigerfeld mit Fünferstruktur** (rot = erste Fünf, blau = zweite Fünf, wie beim Rechenrahmen).

## Bedienung Zahlenhaus

- **Auge anklicken** setzt die Ziffer des Hauses (z. B. 8. Auge → 8), mit Hover-Vorschau.
- **10. Auge anklicken** füllt das Haus voll und bündelt ins nächste Haus.
- **+ / −** in jedem Haus rechnet ±1 / ±10 / ±100 (mit Bündeln bzw. Entbündeln).

## Starten

Kein Build, keine Abhängigkeiten — reines HTML/CSS/JS in einer Datei.

```
# Datei direkt im Browser öffnen
index.html
```

Oder einen lokalen Server nutzen, z. B. `python3 -m http.server`, und `http://localhost:8000` aufrufen.

## Tests

Die reine Zeit-Logik (Sprachformen, Tageszeit, Zeigerwinkel) ist getestet:

```
node --test tests/*.test.mjs
```

Optionaler UI-Smoke-Test über alle Tabs beider Kapitel (braucht Playwright, einmalig `npx -y -p playwright playwright install chromium`):

```
npx -y -p playwright node tests/ui-smoke.mjs
```

## Konzept & Didaktik

Der fachliche Hintergrund — psychologische und didaktische Grundlagen sowie die Anforderungen
an jede Übung — ist in [`DIDAKTIK.md`](DIDAKTIK.md) beschrieben. Das ist der verbindliche Brief,
um die App inhaltlich zu verstehen oder neu zu erzeugen (ohne Implementierungsdetails). Wer am
Inhalt oder an den Übungen etwas ändert, sollte ihn vorher lesen.

## Dateien

- `index.html` — die komplette App in einer einzigen Datei (HTML/CSS/JS). Mehr braucht es nicht.
- `DIDAKTIK.md` — fachlicher Brief (Konzept, Psychologie, Didaktik) zur (Neu-)Generierung.
- `CLAUDE.md` — Kurz-Hinweise und Guardrails für die Arbeit im Repo.

## Extras

- Deutsche Sprachausgabe (an/aus, standardmässig **aus**), Hell-/Dunkel-Modus, Umschalter „bis 10 / bis 20" (Zahlen) bzw. „12 h / 24 h" (Uhrzeit, Standard 12 h; bei 24 h steht die Tageszeit unter jeder Analoguhr).
- Barrierearm: Tastaturbedienung, sichtbarer Fokus, `prefers-reduced-motion` wird respektiert.
- Ein Abschnitt „Für Eltern & Lehrpersonen" erklärt den didaktischen Hintergrund.
