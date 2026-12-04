# B5 Home Greenville – Website (Relaunch November 2026)

Statische Next.js-Website (Export nach `out/`) für die Vermietung des Hauses in Greenville, SC.
Buchung läuft über Airbnb und Vrbo; die Website übergibt die gewählten Daten an die Plattform.

## Lokal ansehen

```powershell
npm install
npm run build      # erzeugt out/ (ruft vorher die Kalender-Synchronisation auf)
npm run preview    # zeigt out/ unter http://localhost:3100 – genau wie später auf GitHub Pages
```

Für die Entwicklung: `npm run dev` (Port 3000). Hinweis: Im OneDrive-Ordner erkennt der Dev-Server
Änderungen nicht immer zuverlässig – im Zweifel neu starten bzw. `npm run build` + `npm run preview`.

## Seiten

| Pfad | Inhalt |
|---|---|
| `/` | Landingpage: Hero, Bewertungs-Laufband, Fakten, Bild-Karussell (7 Bilder), Story, Bewertungen (Airbnb + Vrbo), Bewertungswand mit Filtern, Video-Tour, Lage, Preise & Kalender, FAQ |
| `/the-house` | Alle 24 Fotos mit Raum-Filter und Vollbild, Video, Schlafzimmer, Ausstattung |
| `/neighborhood` | Woodruff Road: Korridor-Grafik, Supermärkte, Restaurants, Einkaufszentren, Freizeit (Google-Bewertungen) |
| `/greenville` | Greenville + Veranstaltungskalender 2027 (bestätigt / jährlich), „Check these dates“ springt in den Kalender |
| `/things-to-do` | Aktivitäten & Tagesausflüge mit Fahrzeiten |
| `/book` | Kalender, Preisbeispiele, Storno, Kaution, Hausregeln, FAQ |
| `/contact`, `/credits` | Kontakt, Bildnachweise |
| `/gallery`, `/booking`, `/about-greenville`, `/about` | Weiterleitungen der alten Adressen |

## Kalender-Synchronisation (einmalig einrichten)

1. iCal-Export-Links holen:
   - **Airbnb:** Inserat → Verfügbarkeit → „Kalender verbinden“ → „Kalender exportieren“ → Link kopieren
   - **Vrbo:** Kalender → „Importieren/Exportieren“ → „Kalender exportieren“ → Link kopieren
2. **Lokal:** Datei `calendar-sources.json` im Projektordner anlegen (wird nicht ins Git übernommen):
   ```json
   { "Airbnb": "https://www.airbnb.com/calendar/ical/....ics?s=...", "Vrbo": "https://www.vrbo.com/icalendar/....ics" }
   ```
   Dann `$env:NODE_OPTIONS="--use-system-ca"; npm run sync-calendar` (Firmen-Proxy) – schreibt `public/data/availability.json` (nur belegte Zeiträume, keine Links).
3. **Live (GitHub Pages):** Die Links als Repository-Secrets `AIRBNB_ICAL_URL` und `VRBO_ICAL_URL` hinterlegen;
   der Build ruft die Synchronisation automatisch auf. Für regelmäßige Aktualisierung den Workflow per Zeitplan
   (z. B. alle 6 Stunden) laufen lassen – wird beim Deploy eingerichtet.

Solange keine Links hinterlegt sind, zeigt der Kalender alle Tage wählbar und weist darauf hin, dass die
Plattform die Verfügbarkeit im nächsten Schritt bestätigt.

## Inhalte pflegen (eine Quelle der Wahrheit)

| Was | Datei |
|---|---|
| Bewertungen, Kennzahlen, Zitate, Preise, FAQ, Ausstattung | `src/data/property.ts` |
| Fotos (Reihenfolge, Bildunterschriften, Karussell-Auswahl) | `src/data/photos.ts` + `public/images/house/` |
| Woodruff Road, Events 2027, Aktivitäten | `src/data/area.ts` |
| Bildnachweise der Umgebungsfotos | `src/data/credits.json` (erzeugt von `scripts/fetch-area-images.mjs`) |

Stand aller Zahlen: 20.11.2026 (Airbnb 4,87 / 105 · Vrbo 9,8 / 121 · Google-Bewertungen · Vrbo-Preisbeispiele).

## Prüf-Werkzeuge

- `node scripts/snapshots.mjs http://localhost:3100 <ordner>` – Ganzseiten-Screenshots Desktop + Mobil (nutzt lokales Chrome)
- `node scripts/slice-snapshots.mjs <ordner>` – zerlegt sie in lesbare Abschnitte
