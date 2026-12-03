# seven minutes

Countdown-Seite bis zum Release am 7. Juli 2027, 17:00 Uhr.

## TODO vor dem Release
- [ ] **Secret-Access-Link ersetzen**: Aktuell ist ein Platzhalter hinterlegt (`https://youtu.be/rwVDfogp5N8`). Durch den Album-Link ersetzen: `node tools/encrypt.js PASSWORT "NEUER-LINK"` (Passwort siehe Notiz „seven minutes Zugangsdaten“) und den ausgegebenen `SECRET`-Block in `public/index.html` eintragen.
- [ ] **`YT_URL`** in `public/index.html` auf den Album-Link setzen (erscheint am Release-Tag mit Thumbnail).
