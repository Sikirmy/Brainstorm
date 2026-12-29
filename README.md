# Brainstorm

## Spur (Arbeitstitel)

Outdoor-App mit Video-Feed: Du siehst einen schönen Ort und hast mit einem Tipp die Route dazu. Dazu Navigation, Aufzeichnung und Community.

Der Weg zur echten App steht in [PLAN.md](PLAN.md).

`prototyp/` enthält einen klickbaren Prototyp ohne Build-Schritt. Lokal starten:

```bash
python3 -m http.server --directory prototyp 8000
```

| Datei | Inhalt |
|---|---|
| `app.js` | Ansichten, simuliertes GPS, Tourerkennung, Beiträge |
| `fx.js` | Glas mit Lichtbrechung, Federkurven, fließende Übergänge |
| `world.js` | Touren und interaktive Karte |
| `photos.js`, `fotos/` | freie Fotos und Videos mit Urheber, Lizenz und Quelle |
| `clips/` | kurze Videos im Hochformat, Nachweise in `photos.js` |
| `welt.js`, `welt/` | Strecken und Karten der Orte außerhalb der Region |
| `scenes.js` | gezeichnete Bilder für ältere Beiträge |
| `data.js`, `karte.webp`, `karte-nacht.webp` | Strecken, Gipfel, Tag- und Nachtkarte der Tegernseer Berge |

Echt sind Karte, Wege, Gipfel und Höhen. Personen, Beiträge, Zustände, Bewertungen und GPS sind Beispiele. Nicht zur Tourenplanung geeignet.

Fotos und Videos: Wikimedia Commons, zugeschnitten, gekürzt und farblich leicht angepasst. Nachweise stehen in `prototyp/photos.js`, Aufnahmen unter CC BY-SA bleiben unter ihrer Lizenz.

Kartendaten: © OpenStreetMap-Mitwirkende (ODbL) über Overture Maps (Release 2026-12-16). Höhen: Terrain Tiles auf AWS.
