# Rapport – Clinicum Alpinum

Faire Reihenfolge für den Morgenrapport: Jede Person stellt einmal pro Woche vor, an wechselnden Tagen. Wer fehlt, behält seinen Platz und ist beim nächsten möglichen Rapport dran.

**App öffnen:** https://energieaicad.github.io/rapport-clinicum-alpinum/

## Auf dem iPhone installieren
1. Adresse oben in **Safari** öffnen
2. Unten auf **Teilen** tippen (Quadrat mit Pfeil)
3. **Zum Home-Bildschirm** wählen

## Daten und Synchronisation
- **Mit Team-Verbindung** (Menü → Team-Verbindung): Die Daten liegen in einer Firebase-Datenbank und sind auf allen verbundenen Geräten gleich. Wer den Einladungslink oder QR-Code hat, sieht und ändert dieselbe Liste. Ändern zwei Geräte fast gleichzeitig etwas, werden die Änderungen zusammengeführt statt überschrieben.
- **Ohne Team-Verbindung:** Die Daten bleiben nur im Browser des jeweiligen Geräts.
- **Sicherung:** Menü → Sicherung (Datei herunterladen, laden oder frühere Stände wiederherstellen).

## Widget (iPhone)
Menü → Team-Verbindung → «Widget für den Startbildschirm». Das Widget läuft über die Gratis-App Scriptable und liest eine kurze Vorschau, die die App bei jeder Änderung in die Team-Datenbank schreibt.

## Dateien
- `index.html` – die ganze App
- `img/` – Logo, Favicon und Hintergrundbilder (ein Bild pro Tag)
- `sw.js` – Offline-Betrieb
- `database.rules.json` – Sicherheitsregeln für die Firebase-Datenbank (in der Firebase-Konsole unter Realtime Database → Regeln einfügen)
