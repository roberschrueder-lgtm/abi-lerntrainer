# Abi 2027 Lerntrainer

Installierbare Web-App (PWA) mit Karteikarten fürs NRW-Abitur 2027. Fächer: Erdkunde LK, Englisch LK, Biologie GK (schriftlich), Mathe GK (mündlich).

## Aufbau
- `index.html` – Seitenstruktur
- `styles.css` – Design (Hell/Dunkel über `light-dark()`)
- `cards.js` – **alle Lerninhalte**: `T` (Themen + Karten pro Fach), `S` (Fächer, Farben, Prüfungsinfos)
- `exams.js` – Probeklausuren, mündliche Probeprüfungen, Klausurtraining (`EX`) und NRW-Notentabelle (`GRADE`). IDs nicht ändern (Notizen/Punkte hängen daran). Alle Texte selbst geschrieben, keine Original-Abiaufgaben.
- `app.js` – Logik: Ansichten Heute/Fächer/Prüfen/Suche/Statistik (Hash-Routing), Lernrunde (Leitner, Rückgängig, Markieren), Lernplan pro Prüfungstermin, Tagesziel/Serie, eigene Karten, Backup
- Zustand in localStorage `abi27`: `c` Kartenstand {b Box, d fällig JJJJMMTT, t Zeit}, `u` eigene Karten, `exams` Termine pro Fach, `goal`, `log` Wiederholungen pro Tag, `flag` markierte Karten, `best` beste Serie, `ex` Notizen/Punkte/offene Lösungen pro Klausur, `tm` laufender Timer
- `sw.js` – Service Worker für Offline-Betrieb
- `manifest.webmanifest`, `icons/` – Installation auf dem Homescreen

Kein Build-Schritt, keine Abhängigkeiten. Lokal testen: `python3 -m http.server` und `http://localhost:8000` öffnen.

## Regeln
- Karten-Format in `cards.js`: Block = erste Zeile Frage, folgende Zeilen Antwort, Leerzeile trennt Karten. Keine Backticks oder `${` im Text.
- Karten-ID = Fachkürzel + Hash der Frage. **Frage nicht umformulieren**, sonst geht der Lernfortschritt dieser Karte verloren. Antworten dürfen frei geändert werden.
- Speicherschlüssel `abi27` in localStorage nicht ändern (Fortschritt der Nutzer).
- Nach jeder Änderung an ausgelieferten Dateien `VERSION` in `sw.js` erhöhen.
- Inhalte richten sich nach den Vorgaben Abitur 2027 NRW: https://www.standardsicherung.schulministerium.nrw.de
- Bio-Themen mit der Gymnasial-Fassung (biologie_2027_gg.pdf) abgeglichen. Mathe-Themen stammen aus der WbK-Fassung; Mathe ist mündlich, daher weniger kritisch.

## Design
Ruhig und nativ: Systemschrift, neutrale Flächen, ein Blau-Akzent, Fachfarben nur als Punkt/Balken (`COL` in app.js). Keine Verläufe, keine Emojis.

## Ideen für später
- Karten aus Fotos von Unterlagen erzeugen (Claude API, Key nie im Frontend speichern)
- Weitere Probeklausuren (je Fach mehrere Inhaltsfelder abdecken)
