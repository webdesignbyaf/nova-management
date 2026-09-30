# NOVA Management

## Kurzprofil
- Marke: NOVA Management, familiengeführtes Creator Management von Maria.
- Ziel: Kompakte Agentur-Website für Creator:innen und Brands mit eigenständigen Talentprofilen.
- Sprache: Deutsch; kurze englische Marken-Headlines.
- Referenz: https://pinch-creative.com/ – übergroße Typografie, Creme/Rosa/Schwarz, klare Flächen.

## Gezielt bearbeiten
- Inhalte / Seiten generieren: `build.py` (Python 3, keine Abhängigkeiten).
- Gestaltung: `style.css`, lokale Schriften in `fonts.css`.
- Verhalten: `app.js` – mobiles Menü; native Details-Elemente für Services.
- Assets: `assets/` – Originalfotos von NOVA und lokale Google Fonts.
- Quellenstand: `referenzen/` – Abruf vom 30.09.2026; Details in `README.md`.
- Lokal starten: `python3 -m http.server 4187 --bind 127.0.0.1 --directory .`

## Aktueller Stand
- Stand: 30.09.2026.
- Umgesetzt: 18 statische Seiten; Start, 9 Creator-Profile, Übersicht, Cases, Services, Team, Kontakt und 3 Rechtstextseiten.
- Alle 18 Seiten mit HTTP 200, lokale Link-/Assetziele und JavaScript-Syntax geprüft. Startseite in Chrome geöffnet und visuell geprüft. Mobile Breakpoints implementiert; mobile Browserprüfung noch offen.
- Kontakt via E-Mail-Links; kein Versand-Backend. Keine extern geladenen Fonts, Tracker oder Social-Embeds.
- Offen: Vor Veröffentlichung Rechtstexte an tatsächliches Hosting und Kontaktverfahren anpassen; Bildnutzungsrechte und aktuelle Reichweiten bestätigen.
- Nächster Schritt: Alexanders Designfeedback umsetzen; Veröffentlichung separat beauftragen.
