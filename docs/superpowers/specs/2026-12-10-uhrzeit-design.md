# Kapitel „Uhrzeit" — Design

Stand: 2026-12-10 · Status: Entwurf zur Freigabe

*Markierung: „(Builder-Entscheid)" = vom Planer festgelegt, nicht ausdrücklich vom Auftraggeber.*

## 1. Intent & Warum

Die App „Zahlenraum" fokussiert heute auf das dezimale Stellenwertsystem (Einer, Zehner,
Hunderter). Sie bekommt ein zweites Kapitel **„Uhrzeit"**, in dem Kinder spielerisch lernen,
die Uhrzeit **zu lesen und zu schreiben** — und zwischen drei Darstellungen zu wechseln:

- **gesprochen:** „Es ist zwanzig nach drei am Nachmittag."
- **digital:** „15:20 Uhr"
- **analog:** Stunden- und Minutenzeiger

Das didaktische Herzstück ist der **Minuten-Kuchen** — das Gegenstück zum Zahlenhaus: Minuten
füllen einen Kuchen, bei 60 wird **gebündelt** (voller Kuchen → eine Stunde, Stundenzahl +1,
Kuchen leer). So wird sichtbar, dass die Uhr ein Bündelungssystem ist — nur mit 60 statt 10.

Es gelten dieselben Grundhaltungen wie im Rest der App (`DIDAKTIK.md`): strukturiert statt
zählen, Darstellungswechsel (E-I-S), bedeutungstragende Farbe, kein Zeitdruck, ermutigender Ton.

## 2. Zielgruppe & Ausgangslage

- Dieselben Kinder (ca. 6–8 Jahre), mit Eltern/Lehrperson als Begleitung.
- **Ausgangslage:** Das Kind kann **volle Stunden bereits lesen.** Das Kapitel beginnt bei der
  Frage „Wo steht der Minutenzeiger?" und steigert sich: volle/halbe Stunde → Viertel →
  5-Minuten-Schritte → minutengenau.

## 3. Ziele, Nicht-Ziele, Anti-Ziele

**Ziele**
- Das Kind liest eine Uhrzeit in jeder der drei Darstellungen und übersetzt sie in die anderen.
- Das Kind stellt/schreibt eine genannte Uhrzeit (Zeiger stellen, Digitalzeit eingeben).
- Das Kind versteht „60 Minuten = 1 Stunde" als Bündelung (Minuten-Kuchen).
- Stunden und Minuten sind **jederzeit klar unterscheidbar** (Farbe, s. §5).

**Nicht-Ziele**
- Zeitspannen/Dauern berechnen („Wie lange bis …?"), Sekunden, Zeitzonen.
- Schweizerdeutsche Formen („Viertel ab drei") — es gilt **Hochdeutsch** (Entscheid).

**Anti-Ziele (wäre ein Fehlschlag, auch wenn es technisch funktioniert)**
- Minuten werden **einzeln abgezählt** (Striche zählen). Verortung läuft über Anker
  (Viertel, halb, 5er-Marken), analog zum Zahlenstrahl.
- Stunden- und Minutenanteil sind in irgendeiner Darstellung nicht farblich zuzuordnen.
- Zeitdruck, Verlieren, hartes „Falsch".
- Das bestehende Zahlen-Kapitel verliert Funktion (ausser dem bewusst entfernten „Entdecken").

## 4. Gewählter Ansatz (Approaches)

Betrachtet wurden:

- **A) Alles in `index.html` mit Kapitel-Schalter** — eine Datei, kein Build; Sprachausgabe,
  Theme und Animations-Helfer (Zahlenhaus: `pvFly`, `pvReduced` …) werden geteilt. Nachteil: Datei
  wächst auf grob 2'500 Zeilen.
- **B) Separate `uhrzeit.html`** — kleinere Dateien, aber Duplikation von CSS, Sprachausgabe,
  Theme; zwei Header, die auseinanderdriften.
- **C) Aufsplitten in mehrere Dateien (shared.css/js + Kapitel)** — sauberste Modularität, ändert
  aber die Projektphilosophie „eine Datei öffnen".

**Entscheid: A** (vom Auftraggeber gewählt). Passt zur Projektregel „eine Datei, kein Build" und
nutzt die vorhandenen Bausteine.

## 5. Entschiedenes

### 5.1 Navigation & Kopf

```
Zahlenraum                 [🔢 Zahlen | 🕐 Uhrzeit]   [bis 10|bis 20]  🔊 ◐   (Kapitel Zahlen)
Zahlenraum                 [🔢 Zahlen | 🕐 Uhrzeit]   [12 h | 24 h]    🔊 ◐   (Kapitel Uhrzeit)
Zahlen:  [👋 Übersicht] [⚡ Blitzblick] [🏠 Zahlenhaus] [📏 Zahlenstrahl]
Uhrzeit: [👋 Übersicht] [🥧 Minuten-Kuchen] [👀 Uhr lesen] [✋ Uhr stellen]
```

- Titel nur noch **„Zahlenraum"** (die „20" entfällt).
- Oben ein **Kapitel-Schalter** Zahlen / Uhrzeit; darunter die Reiter des aktiven Kapitels.
- **„bis 10 / bis 20"** bleibt für die Zahlen-Reiter; im Kapitel Uhrzeit wird er **ausgeblendet**.
- Im Kapitel Uhrzeit steht an derselben Stelle ein eigener Schalter **„12 h / 24 h"** (Entscheid),
  in derselben Logik wie „bis 10 / bis 20": erst 12 h sichern, dann 24 h. Er gilt für alle
  Uhrzeit-Reiter (s. §5.4). Standard: 12 h (Builder-Entscheid).
- 🔊 Sprachausgabe und ◐ Theme gelten für beide Kapitel.

### 5.2 „Entdecken" wird ersetzt

Der Reiter „Entdecken" im Zahlen-Kapitel entfällt. Jedes Kapitel bekommt stattdessen eine
**Übersicht** als ersten Reiter: 1–2 kindgerechte Sätze, worum es geht, und grosse Kacheln zu den
Reitern des Kapitels (je mit Stern-Schwierigkeit wie bei den Zahlenhaus-Spielen). Die Übersicht ist
die Startseite der App.

### 5.3 Farbe: Stunden vs. Minuten (bedeutungstragend)

- **Eine feste Stundenfarbe und eine feste Minutenfarbe**, überall gleich: Stundenzeiger,
  Stundenzahl der Digitalanzeige („**15**:20"), Stundenwort im gesprochenen Satz und die Stundenzahl
  neben dem Kuchen tragen die Stundenfarbe; Minutenzeiger, Kuchen, Minutenzahl („15:**20**") und
  Minutenteil im Satz tragen die Minutenfarbe.
- Werden Darstellungen gleichzeitig gezeigt, verbindet die Farbe sie.
- Neue Tokens `--hour` und `--minute` (hell/dunkel), bewusst **verschieden** von den bereits belegten
  Bedeutungen Rot/Blau (Fünferstruktur), Grün (richtig) und Holz (Zahlenhaus).

### 5.4 Sprache (Hochdeutsch)

- Der Schalter **12 h / 24 h** (§5.1) bestimmt Digitalformat und Tageszeit (Entscheid: Schalter;
  Ausgestaltung Builder-Entscheid):
  - **12 h:** digital 1–12 („3:20 Uhr"), gesprochen **ohne** Tageszeit („zwanzig nach drei"),
    kein Tageszeit-Symbol. Stunden laufen 12 → 1.
  - **24 h:** digital 0–23 („15:20 Uhr"), gesprochen **mit** Tageszeit („zwanzig nach drei am
    Nachmittag"), Tageszeit-Symbol (☀️/🌙 o. ä.) neben der Analoguhr. In den Spielen werden
    gezielt Vormittags-/Nachmittags-Paare geübt (3:20 ↔ 15:20 als Ablenker zulässig, weil die
    Tageszeit in der Aufgabe immer angegeben ist).
- **Tageszeit-Grenzen** (Builder-Entscheid), massgebend ist die **tatsächliche** Uhrzeit, nicht die
  im Satz genannte Stunde („Viertel vor zwölf **am Vormittag**"):
  0–4 Uhr in der Nacht · 5–8 am Morgen · 9–11 am Vormittag · 12 am Mittag · 13–17 am Nachmittag ·
  18–21 am Abend · 22–23 in der Nacht. 0:00 = „zwölf Uhr in der Nacht".
- Formen:

  | Minuten | gesprochen (Stunde h, nächste h+1) |
  |---|---|
  | :00 | „drei Uhr" |
  | :05 / :10 / :20 | „fünf / zehn / zwanzig nach drei" |
  | :15 | „Viertel nach drei" |
  | :25 | „fünf vor halb vier" |
  | :30 | „halb vier" |
  | :35 | „fünf nach halb vier" |
  | :40 / :50 / :55 | „zwanzig / zehn / fünf vor vier" |
  | :45 | „Viertel vor vier" |
  | andere :01–:29 | „17 Minuten nach drei" (Builder-Entscheid) |
| andere :31–:59 | „8 Minuten vor vier" (Builder-Entscheid) |

- Pro Uhrzeit gibt es **genau eine** richtige gesprochene Form (obige Tabelle). Antwort-Chips
  enthalten nie eine alternative, ebenfalls korrekte Formulierung als Ablenker.
- Stolperstein „halb vier = 3:30" wird in Rückmeldungen gezielt aufgegriffen („halb vier heisst:
  die halbe Stunde *auf dem Weg zu* vier").

### 5.5 Reiter „🥧 Minuten-Kuchen" (freier Sandkasten)

- Zeigt **gleichzeitig und synchron**: Stundenzahl (gross, Stundenfarbe) + Minuten-Kuchen
  (Minutenfarbe), eine kleine Analoguhr, die Digitalanzeige und den gesprochenen Satz.
- Der Kuchen ist in **12 Stücke à 5 Minuten** geteilt (wie die Abschnitte des Zifferblatts);
  **Viertel sind sichtbar abgesetzt** (stärkere Trennlinien bei 15/30/45). Innerhalb eines
  5er-Stücks füllen sich einzelne Minuten anteilig.
- Bedienung: **+5 / +15** und **−5 / −15** (geändert 2026-12-10: keine ±1 — strukturiert statt
  zählen); Stundenzahl und Kuchen bilden gemeinsam eine beschriftete Karte, getrennt von Uhr,
  Digital und Gesprochen; Antippen eines Stücks setzt die Minuten auf
  dessen Ende (analog „Auge antippen" im Zahlenhaus).
- **Bündeln bei 60:** der volle Kuchen hebt sich ab, wird zu einem „Stunden-Punkt", fliegt zur
  Stundenzahl, diese springt +1 (mit Pop), der Kuchen ist leer.
- **Entbündeln unter 0:** die Stundenzahl gibt eine Stunde ab, sie fliegt als voller Kuchen
  zurück, dann werden die Minuten abgezogen.
- **Tageswechsel** (24 h: 23 → 0; 12 h: 12 → 1) wird wie der Tausender im Zahlenhaus nur **angedeutet** (kurzer
  Hinweis „Ein neuer Tag beginnt 🌙→☀️").
- `prefers-reduced-motion`: Animation durch sofortigen Zustandswechsel ersetzen.

### 5.6 Reiter „👀 Uhr lesen" (Spiel)

- Eine Uhrzeit erscheint in **einer** Darstellung; das Kind wählt die passende in einer **anderen**
  aus 3–4 Antwort-Chips (analog → gesprochen, digital → analog, gesprochen → digital …).
- **Schwierigkeits-Leiter** (wählbar, Sterne wie beim Zahlenhaus):
  ⭐ volle & halbe Stunde · ⭐⭐ Viertel & 5-Minuten-Schritte · ⭐⭐⭐ minutengenau.
- Ablenker sind fachlich gezielt (z. B. halb vier ↔ halb drei, Stunden-/Minutenzeiger vertauscht).
- Rückmeldung benennt die Struktur: „Der Minutenzeiger zeigt nach unten — das ist halb."

### 5.7 Reiter „✋ Uhr stellen" (Spiel)

- **Beide Zeiger sind ziehbar** (Entscheid): der Stundenzeiger rastet auf volle Stunden ein; der
  Minutenzeiger nimmt den Stundenzeiger realistisch mit (bei halb vier steht er zwischen 3 und 4,
  über die 12 hinaus wechselt die Stunde). So muss nie im Kreis „abgezählt" werden.
- Die Vorgabe kommt **immer aus einer anderen Darstellung** als die Antwort (Entscheid) — nie
  bloss abschreiben. Aufgabentypen, die sich abwechseln:
  - gesprochen → **Analoguhr stellen**
  - gesprochen → **Digitalzeit schreiben** (Stunden und Minuten über grosse Tasten)
  - Analoguhr → **Digitalzeit schreiben**
- Im 24-h-Modus wird beim Schreiben die 24-h-Stunde verlangt (15, nicht 3); die Tageszeit steht in
  der Vorgabe. Antwortet das Kind „3", benennt die Rückmeldung den Unterschied freundlich
  („Am Nachmittag schreibt man 15") (Builder-Entscheid).
- Gleiche Schwierigkeits-Leiter wie 5.6; auf ⭐/⭐⭐ rastet der Minutenzeiger in 5er-Schritten ein,
  auf ⭐⭐⭐ in Minuten.
- Bedienbar per Tastatur (Pfeiltasten verstellen den Zeiger).
- Kein Verlieren: bei Abweichung zeigt die App den Unterschied farbig und lädt zum Korrigieren ein.

### 5.8 Dokumentation

- `DIDAKTIK.md` wird um das Kapitel Uhrzeit erweitert (Zweck, Prinzipien, Übungen, Nicht-Ziele);
  „Entdecken" wird dort entfernt bzw. durch „Übersicht" ersetzt.
- `README.md`: Übungstabelle und Kopf anpassen.
- „Für Eltern & Lehrpersonen" bekommt einen Abschnitt zur Uhrzeit (warum Minuten-Kuchen, warum
  Farben, Tipp: „Frag: Woran hast du *gesehen*, dass es halb ist?").

## 6. Rahmenbedingungen

- Eine Datei `index.html`, reines HTML/CSS/JS, keine Abhängigkeiten, kein Build.
- Hell-/Dunkelmodus, Tastaturbedienung, sichtbarer Fokus, `prefers-reduced-motion`.
- Bestehende Zahlen-Reiter (Blitzblick, Zahlenhaus inkl. Spiele, Zahlenstrahl) bleiben
  funktional unverändert.

## 7. Dem Builder überlassen

- Exakte Farbwerte für `--hour` / `--minute` (Kontrast in beiden Themes prüfen).
- Rendering (SVG empfohlen für Kuchen und Zifferblatt), Animations-Timing und -Choreografie im Detail.
- Layout der Synchronansicht auf schmalen Bildschirmen.
- Texte der Übersichtsseiten und Rückmeldungen (im Ton von `DIDAKTIK.md` §7).
- Anzahl Aufgaben pro Runde und Fortschrittsanzeige in den Spielen.
