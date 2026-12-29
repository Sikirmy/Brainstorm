# Brainstorm

## Spur (Arbeitstitel)

Outdoor-App für Wandern und Radfahren, die Navigation, Aufzeichnung und Community verbindet.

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
| `photos.js`, `fotos/` | freie Fotos mit Fotograf, Lizenz und Quelle |
| `scenes.js` | gezeichnete Bilder für ältere Beiträge |
| `data.js`, `karte.webp`, `karte-nacht.webp` | Strecken, Gipfel, Tag- und Nachtkarte der Tegernseer Berge |

Echt sind Karte, Wege, Gipfel und Höhen. Personen, Beiträge, Zustände, Bewertungen und GPS sind Beispiele. Nicht zur Tourenplanung geeignet.

Fotos: Wikimedia Commons, zugeschnitten und farblich leicht angepasst. Nachweise stehen in `prototyp/photos.js`, Fotos unter CC BY-SA bleiben unter ihrer Lizenz.

Kartendaten: © OpenStreetMap-Mitwirkende (ODbL) über Overture Maps (Release 2026-12-16). Höhen: Terrain Tiles auf AWS.
