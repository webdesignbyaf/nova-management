# NOVA – lokaler Website-Entwurf

## Start und Bearbeitung
Im Projektordner `python3 build.py` erzeugt sämtliche HTML-Seiten. Danach `python3 -m http.server 4187 --bind 127.0.0.1 --directory .` starten und http://localhost:4187 öffnen. Keine Installation und kein Build-Framework erforderlich. Server nur auf Loopback gebunden.

## Quellen und Entscheidungen
- Inhalt, Originalfotos, Team, Reichweiten und Kontakte: https://www.nova-management.de/ sowie `/creators`, neun verlinkte Profile, `/about`, `/services`, `/cases`, `/contact`, `/impressum`, `/datenschutz`, `/agb`; am 30.09.2026 abgerufen.
- Gestaltungsreferenz: https://pinch-creative.com/ (Creme #fdfaf1, Rosa #ff99ad, Schwarz #15171a; große groteske Typografie). Keine kopierten Pinch-Bilder oder proprietären Fonts.
- Schriften: Archivo Black und DM Sans, Google Fonts, lokal gespeichert (SIL Open Font License).
- Die aktuelle Creator-Liste enthält neun Profile. Lulunashka steht noch in alten Testimonials bzw. Suchindizes, hat aber keine aktive Profilseite (404); deshalb kein erfundenes Profil.
- Reichweiten sind Quellwerte, keine live aktualisierten Kennzahlen. Abrufdatum wird auf jedem Profil angezeigt.
- Wiederholungen und offensichtlich kopierte Morija-Absätze im Elena-Profil wurden redaktionell bereinigt. Zeitabhängige Altersangaben wurden ausgelassen.
- Cases verwenden Creator-Porträts zur Zuordnung; keine erfundenen Kampagnenscreenshots, Ergebnisse oder Kennzahlen.
- Kontakt erfolgt über das E-Mail-Programm. Es gibt kein vermeintlich funktionierendes Versandformular und keine Uploads.
- Rechtstexte wurden aus der Bestandsseite übernommen, nicht als neue Rechtsberatung erstellt. Angaben zu Squarespace, Formularen oder Cookies müssen vor einer Veröffentlichung an den finalen Betrieb angepasst werden.

## Prüfung
18 HTML-Seiten per HTTP erfolgreich ausgeliefert; alle internen Datei-/Linkziele geprüft; JavaScript-Syntaxprüfung bestanden; Bilder lokal vorhanden. Startseite in Chrome visuell geprüft. Mobile Breakpoints implementiert, noch nicht im mobilen Browser verifiziert.
