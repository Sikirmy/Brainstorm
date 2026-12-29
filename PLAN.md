# Spur: Plan für die echte App

Stand: 29. Dezember 2026. „Spur“ ist ein Arbeitstitel.

## Kurzfassung

- **Ziel:** Zum Start der Wandersaison im Mai 2027 eine App für iPhone und Android, zuerst nur für die Tegernseer Berge.
- **Reihenfolge:** Erst muss das GPS zuverlässig laufen, dann die Tour, dann die Community, dann der Store.
- **Größtes technisches Risiko:** Aufzeichnung bei gesperrtem Handy. Deshalb ist das der erste Schritt, nicht der letzte.
- **Größtes Geschäftsrisiko:** Ein leerer Feed. Deshalb eine Region und eine kleine feste Testgruppe, nicht ganz Deutschland.
- **Geld bis zum Start:** etwa 125 US-Dollar Fixkosten, danach rund 25 US-Dollar im Monat.

## Was die erste Version kann

Der Kern ist ein einziger Kreislauf: **Tour finden, gehen, aufzeichnen, teilen, und der Beitrag hilft dem Nächsten auf derselben Tour.** Alles, was diesen Kreislauf nicht braucht, kommt später.

| Drin | Bewusst später |
|---|---|
| Touren mit Karte, Höhenprofil und aktuellen Zuständen | Eigene Routen planen |
| Offline-Karte der Region | Sprachansagen |
| Navigation mit Warnung beim Abkommen | Uhr-Apps, Garmin und Wahoo |
| Aufzeichnung bei gesperrtem Handy | Live-Standort von Freunden |
| Automatische Tourerkennung | Videos |
| Beiträge mit mehreren Fotos und Zustand | Direktnachrichten, Gruppen |
| Folgen, Likes, Kommentare | Ranglisten |
| Verabredungen mit Zu- und Absage | |
| GPX-Datei importieren und exportieren | |

Zwei Dinge aus dem Prototyp fehlen damit am Anfang. **Live-Standort:** kostet Akku, braucht Empfang und ist datenschutzrechtlich heikel. **Videos:** teuer in Speicher und Übertragung.

## Etappen

Jede Etappe endet mit einer Prüfung draußen. Ist sie nicht bestanden, geht es nicht weiter.

### 1. GPS-Beweis (Januar)
Eine schlichte Test-App: Karte offline, Aufzeichnung starten, Handy sperren, losgehen.

**Bestanden, wenn** drei Touren von mindestens zwei Stunden
- keine Lücke über 60 Sekunden haben, ausgenommen Tunnel und Ähnliches,
- höchstens 8 % Akku pro Stunde verbrauchen,
- einen Neustart der App ohne Datenverlust überstehen.

### 2. Solo-App (Februar bis März)
Design aus dem Prototyp, die 7 Touren, Navigation, Tourerkennung und Fotos an der Strecke. Alles bleibt auf dem Handy, noch ohne Konto.

**Bestanden, wenn** du auf fünf Touren weder Komoot noch Strava öffnen musstest.

### 3. Community im kleinen Kreis (März bis April)
Konten, Feed, Beiträge, Zustände und Verabredungen. Dazu Melden, Blockieren und Kontolöschung. Rund 20 Leute, die ohnehin am Tegernsee unterwegs sind.

**Bestanden, wenn** nach vier Wochen
- mindestens 8 von 20 jede Woche etwas aufzeichnen,
- mindestens die Hälfte der Aufzeichnungen geteilt wird,
- mehrere Leute sagen, dass ein Zustand aus der App ihre Tour verändert hat.

Fällt das durch, ändern wir das Konzept, bevor Geld in Store und Werbung fließt.

### 4. Start in einer Region (Mai)
App Store und Google Play, etwa 30 Touren rund um den Tegernsee, Aushänge und Gespräche mit Hütten, Tourist-Info und Vereinen.

### 5. Danach
Zweite Region, Bezahlmodell, eigene Routenplanung, Uhren.

## Technik

| Baustein | Wahl | Warum |
|---|---|---|
| App | Expo mit React Native | Ein Code für iPhone und Android, kein eigener Mac nötig |
| Glas | `expo-glass-effect` | Echtes Liquid Glass ab iOS 26. Ältere iPhones und Android bekommen ruhige matte Flächen |
| Karte | MapLibre | Frei, eigener Kartenstil, offline möglich |
| Kartendaten | OpenStreetMap, eigene Datei pro Region | Keine Gebühr pro Aufruf, Nennung von OpenStreetMap ist Pflicht |
| GPS | `expo-location` | Läuft auf beiden Systemen, siehe Risiko 1 |
| Aufzeichnung | Datenbank auf dem Handy | Jeder Punkt wird sofort gespeichert, Upload erst mit Netz |
| Server | Supabase in Frankfurt | Konten, Datenbank, Fotos und Zugriffsrechte in einem |
| Tourerkennung | Verfahren aus dem Prototyp | Läuft auf dem Handy, muss mit ungenauem echtem GPS neu geprüft werden |

Vom Prototyp übernehmen wir Design, Abläufe, Kartenstil und die Logik für Strecken. Die Oberfläche selbst wird neu gebaut, weil sie als Webseite entstanden ist.

## Die größten Risiken

**1. Aufzeichnung bricht bei gesperrtem iPhone ab.**
Ein Entwickler berichtet im Apple-Forum von Aussetzern nach 2 bis 5 Minuten bei Autofahrten, mit genau dieser GPS-Bibliothek. Geholfen haben ihm eine neuere Apple-Funktion für Hintergrundaktivität und weniger Kartenarbeit bei ausgeschaltetem Bildschirm. Apple hat das nicht bestätigt. Die aktuelle Bibliothek (Version 58) enthält diese neuere Funktion in einer Beta-Schnittstelle. Etappe 1 vergleicht beide Wege. Falls keiner reicht, schreibe ich diesen Teil direkt für iOS.

**2. Strava fällt als Anbindung weg.**
Laut Suche untersagen Stravas Regeln vom 1. Juni 2026 Apps, die Strava nachbilden oder damit konkurrieren. Daten aus Strava dürfen auch nicht anderen Nutzern gezeigt werden. Spur wäre ein Konkurrent. Wer beides nutzen will, bekommt deshalb den GPX-Export. Den Vertragstext konnte ich nicht selbst öffnen, er muss vor einer Entscheidung noch gelesen werden.

**3. Offline-Karte.**
Der eingebaute Download von MapLibre funktioniert laut Doku nicht mit dem geplanten Kartenformat (PMTiles). Der Ausweg ist, die Regionsdatei komplett aufs Handy zu laden. Für Android ist das dokumentiert, für iPhone fand ich keinen Beleg. Das wird in Etappe 1 mitgetestet.

**4. Leerer Feed.**
Ohne aktuelle Beiträge ist die App nur eine weitere Wanderkarte. Dagegen helfen eine einzige Region, eine feste Testgruppe und ein Nutzen, der auch allein funktioniert.

**5. Falsche Angaben am Berg.**
Zustände zeigen immer ihr Alter und verblassen nach einigen Tagen. Touren kommen nur nach Prüfung in die App. Haftung und Nutzungsbedingungen gehören vor dem Start zu einem Anwalt.

## Datenschutz und Store-Regeln

- Neue Aufzeichnungen sind privat, bis man sie teilt.
- Start und Ziel werden beim Teilen automatisch um etwa 200 Meter gekürzt, damit niemand die Wohnung erkennt.
- Aufnahmeort in Fotodateien wird vor dem Upload entfernt.
- Apple verlangt bei Nutzerbeiträgen: anstößige Inhalte filtern, melden, Nutzer blockieren, Kontaktadresse. Wer Konten anbietet, muss auch das Löschen in der App anbieten.
- Google Play verlangt bei neuen privaten Entwicklerkonten einen geschlossenen Test mit mindestens 12 Leuten über 14 Tage am Stück. Das deckt Etappe 3 ab.
- Vor dem Start nötig: Impressum, Datenschutzerklärung, Nutzungsbedingungen, Namensprüfung. „Spur“ ist ein Alltagswort und vermutlich schwer zu schützen.

## Kosten

| Posten | Preis | Ab wann |
|---|---|---|
| Apple-Entwicklerkonto | 99 USD im Jahr | Etappe 1, falls iPhone |
| Google-Entwicklerkonto | 25 USD einmalig | Etappe 3 |
| Server (Supabase) | kostenlos, später 25 USD im Monat | Etappe 3, bezahlt ab Etappe 4 |
| App-Builds (Expo) | kostenlos bis 15 pro System und Monat, danach ab 19 USD im Monat | Etappe 1 |
| Kartendateien (Cloudflare R2) | kostenlos bis 10 GB | Etappe 1 |
| Anwalt, Markenprüfung | Angebot einholen | vor Etappe 4 |

Kostenlose Server pausieren nach einer Woche ohne Nutzung. Für die Testgruppe reicht das, für den Start nicht. Viele Fotos können die Serverkosten später erhöhen.

## Geld verdienen

Erst nach bestandener Etappe 3. Vorschlag zum Testen:

- **Kostenlos:** Aufzeichnen, Feed, Zustände, Navigation und die Heimatregion offline. Komoot verlangt für Premium rund 60 Euro im Jahr, Spur sollte beim Grundnutzen großzügiger sein.
- **Bezahlt, etwa 25 bis 30 Euro im Jahr:** alle Regionen offline, eigene Planung, Auswertungen.
- **Zweites Standbein:** Regionen und Hütten zahlen für gepflegte Touren und aktuelle Hinweise, klar gekennzeichnet.

Die Preise sind Annahmen, noch keine Marktforschung.

## Wer macht was

| Du | Claude |
|---|---|
| Design und Konzept entscheiden | App, Server und Karte programmieren |
| Mit der App rausgehen und testen | Aufzeichnungen auswerten, Fehler beheben |
| Entwicklerkonten auf deinen Namen anlegen | Store-Einreichung vorbereiten |
| Testgruppe und Hütten ansprechen | Texte und Material dafür entwerfen |
| Touren vor Ort prüfen | Tourdaten aufbereiten |

Das Programmieren selbst dauert pro Etappe eher Stunden als Wochen. Den Kalender bestimmen deine Testtouren, die Testgruppe und die Prüfungen der Stores.

## Quellen

**Selbst gelesen**
- [Apple-Forum: Aussetzer bei GPS im Hintergrund](https://developer.apple.com/forums/thread/844579)
- [Apple: Regeln für den App Store](https://developer.apple.com/app-store/review/guidelines/) (teils nur als Zusammenfassung)
- [Apple: Entwicklerprogramm](https://developer.apple.com/programs/whats-included/)
- Programmcode der Pakete `expo-location` 58.0.24 und `@maplibre/maplibre-react-native` 11.5.2

**Nur über Suchergebnisse, vor Vertrag oder Zahlung im Original prüfen**
- [Strava: API-Vertrag](https://www.strava.com/legal/api)
- [Strava: Anzeige von Daten in anderen Apps](https://support.strava.com/hc/en-us/articles/31798729397773)
- [Google Play: Test mit 12 Personen](https://support.google.com/googleplay/android-developer/answer/14151465)
- [Expo: Glaseffekt](https://docs.expo.dev/versions/latest/sdk/glass-effect/) und [Preise](https://expo.dev/pricing)
- [Supabase: Preise](https://supabase.com/pricing) und [Regionen](https://supabase.com/docs/guides/platform/regions)
- [Cloudflare R2: Preise](https://developers.cloudflare.com/r2/pricing/)
- [MapLibre: PMTiles auf Android](https://maplibre.org/maplibre-native/android/examples/data/PMTiles/) und [Grenzen beim Offline-Download](https://maplibre.org/flutter-maplibre-gl/advanced/pmtiles/)
- [Komoot: Kosten](https://gpsradler.de/ratgeber/komoot-kosten/)
