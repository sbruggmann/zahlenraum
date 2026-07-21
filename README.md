# Zahlenraum — sehen statt zählen

Interaktive Lern-App, die Kindern hilft, Zahlen im Zahlenraum als **strukturierte Mengen** und über **Stellenwerte** zu begreifen — damit sie **rechnen statt zählen**.

**▶ Live: https://zahlenraum.vercel.app/**

## Übungen

| Modus | Ziel |
|---|---|
| 🔎 **Entdecken** | Zeigt jede Zahl als Zehner/Einer und „Kraft der Fünf" (7 = 5 + 2). |
| ⚡ **Blitzblick** | Menge erscheint zu kurz zum Zählen → trainiert Simultanerfassung (Subitizing). |
| 🏠 **Zahlenhaus** | Bündelungs- und Stellenwertmodell: 10 Augen im Haus werden **ein** Auge im nächsten Haus (Einer → Zehner → Hunderter). Plus bündelt, Minus entbündelt — mit Animation. |
| 📏 **Zahlenstrahl** | Zahlen räumlich verorten (mentaler Zahlenstrahl). |

Gemeinsames Bauteil ist das **Zwanzigerfeld mit Fünferstruktur** (rot = erste Fünf, blau = zweite Fünf, wie beim Rechenrahmen).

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

- Deutsche Sprachausgabe (an/aus), Hell-/Dunkel-Modus, Umschalter „bis 10 / bis 20".
- Barrierearm: Tastaturbedienung, sichtbarer Fokus, `prefers-reduced-motion` wird respektiert.
- Ein Abschnitt „Für Eltern & Lehrpersonen" erklärt den didaktischen Hintergrund.
