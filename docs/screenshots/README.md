# Screenshots für Referenzen und Case Studies

Einheitliche Aufnahmen: Desktop 1600 × 1000, Mobil 390 × 844 (doppelte Auflösung), helles Design.

## Ablauf

1. Einmalig: `npm i -D playwright && npx playwright install chromium`
2. Die Projekte lokal mit **Demo-Daten** starten (Ports siehe `shots.json`).
3. Für Bereiche mit Anmeldung einmal anmelden, z. B.:
   `node scripts/screenshots.mjs --login=coaching-admin --url=http://localhost:3000/admin`
   Im geöffneten Fenster mit dem Demo-Konto anmelden und das Fenster schließen.
   Die Sitzung liegt danach unter `.auth/` (nicht im Repo).
4. Aufnehmen: `node scripts/screenshots.mjs` oder nur ein Projekt mit `--only=kinderschutz`.
5. Bilder prüfen, dann im Studio als Titelbild bzw. Galerie der Referenz einfügen,
   mit Alt-Text auf Deutsch und Englisch.

## Wichtig

- Keine echten Personen-, Kunden- oder Gesundheitsdaten.
- Kinderschutz-Portal: Veröffentlichung erst nach Freigabe durch das Landratsamt.
- Coaching-App: Name und Screenshots nur mit Einverständnis von Karsten Gerth.
