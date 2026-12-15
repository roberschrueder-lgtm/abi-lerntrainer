# Abi 2027 Lerntrainer

Karteikarten-App fürs NRW-Abitur 2027 (Erdkunde LK, Englisch LK, Biologie, Mathe mündlich). 277 Karten nach den offiziellen Vorgaben, Probeklausuren mit Erwartungshorizont, mündliche Mathe-Probeprüfungen, Wiederholung nach dem Leitner-System, eigene Karten, funktioniert offline und lässt sich auf dem Handy wie eine App installieren.

## Auf dem Handy installieren
1. App-Link im Browser öffnen (siehe unten, GitHub Pages).
2. **iPhone (Safari):** Teilen → „Zum Home-Bildschirm“.
   **Android (Chrome):** Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.

## Veröffentlichen mit GitHub Pages
Repo → Settings → Pages → Source: „Deploy from a branch“, Branch `main`, Ordner `/ (root)` → Save.
Nach ca. 1 Minute läuft die App unter `https://<dein-name>.github.io/<repo-name>/`.
(Für Pages muss das Repo bei einem kostenlosen GitHub-Konto öffentlich sein. Es enthält keine persönlichen Daten: dein Lernfortschritt bleibt auf deinem Handy.)

## Wichtig: Backup
Der Fortschritt liegt nur auf dem Gerät. Unten in der App „Backup exportieren“ nutzen, besonders vor einem Handywechsel.

## Lokal starten
```
python3 -m http.server 8000
```
Dann http://localhost:8000 öffnen.

Quellen: Vorgaben Abitur 2027, Schulministerium NRW (standardsicherung.nrw.de).
