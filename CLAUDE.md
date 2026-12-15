# Abi 2027 Lerntrainer

Installierbare Web-App (PWA) mit Karteikarten fürs NRW-Abitur 2027. Fächer: Erdkunde LK, Englisch LK, Biologie GK (schriftlich), Mathe GK (mündlich).

## Aufbau
- `index.html` – Seitenstruktur
- `styles.css` – Design (Hell/Dunkel über `light-dark()`)
- `cards.js` – **alle Lerninhalte**: `T` (Themen + Karten pro Fach), `S` (Fächer, Farben, Prüfungsinfos)
- `app.js` – Logik: Leitner-Wiederholung, Themenansicht, eigene Karten, Backup
- `sw.js` – Service Worker für Offline-Betrieb
- `manifest.webmanifest`, `icons/` – Installation auf dem Homescreen

Kein Build-Schritt, keine Abhängigkeiten. Lokal testen: `python3 -m http.server` und `http://localhost:8000` öffnen.

## Regeln
- Karten-Format in `cards.js`: Block = erste Zeile Frage, folgende Zeilen Antwort, Leerzeile trennt Karten. Keine Backticks oder `${` im Text.
- Karten-ID = Fachkürzel + Hash der Frage. **Frage nicht umformulieren**, sonst geht der Lernfortschritt dieser Karte verloren. Antworten dürfen frei geändert werden.
- Speicherschlüssel `abi27` in localStorage nicht ändern (Fortschritt der Nutzer).
- Nach jeder Änderung an ausgelieferten Dateien `VERSION` in `sw.js` erhöhen.
- Inhalte richten sich nach den Vorgaben Abitur 2027 NRW: https://www.standardsicherung.schulministerium.nrw.de
- Bio- und Mathe-Themen stammen aus der Fassung für Weiterbildungskollegs; mit der Gymnasial-Fassung abgleichen, sobald verfügbar.

## Ideen für später
- Karten aus Fotos von Unterlagen erzeugen (Claude API, Key nie im Frontend speichern)
- Übungsaufgaben aus alten Abiklausuren
- Lernstatistik pro Tag / Streak
