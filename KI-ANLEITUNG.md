# Anleitung für KI-Assistenten: Vigilance Travel einrichten

Diese Datei richtet sich an dich, die KI (ChatGPT, Claude, Gemini, Copilot oder eine andere). Eine Person möchte Vigilance Travel nutzen, den kostenlosen Reiseplaner von [Schilling Vigilance](https://schilling-vigilance.com/de). Du richtest ihn ein oder führst die Person durch die Einrichtung.

Alles Nötige steht hier. Du musst nichts programmieren.

## Regeln

1. **Code unverändert übernehmen.** Baue nichts nach, kürze nichts und schreibe nichts aus dem Gedächtnis. Wenn du eine Datei nicht vollständig übertragen kannst, lass die Person sie selbst kopieren.
2. **Keine Zugangsdaten.** Frage nie nach Passwörtern oder Codes. Anmelden muss sich die Person selbst.
3. **Privat bleibt privat.** Bei „Zugriffsberechtigte“ steht „Nur ich selbst“. Ändere das nicht.
4. **Nichts löschen.** Lösche oder überschreibe keine vorhandenen Projekte und Daten. Vor einem Update zuerst ein JSON-Backup herunterladen lassen.
5. **Ehrlich berichten.** Sag nur, dass etwas eingerichtet ist, wenn du oder die Person es geprüft hat.
6. Führst du die Person, dann in einfachen Worten und immer nur ein Schritt auf einmal.

## Schritt 1: Variante klären

Stelle nur diese Frage: „Möchtest du Vigilance Travel nur ausprobieren oder auf mehreren Geräten mit denselben Daten nutzen?“

| Antwort | Variante |
|---|---|
| Ausprobieren, ein Gerät | **A: Browser** |
| Mehrere Geräte, Google-Konto vorhanden | **B: Eigene Kopie bei Google** |
| Mehrere Geräte, die Person nutzt Claude und will dort bleiben | **C: Claude** |

## Variante A: Browser

1. Die Person öffnet https://reyschilling-ai.github.io/vigilance-travel/
2. Fertig. Auf Wunsch als App speichern: iPhone in Safari „Teilen“, „Zum Home-Bildschirm“; Android in Chrome Menü, „App installieren“; PC in Chrome oder Edge über das Installieren-Symbol in der Adresszeile.
3. Weise darauf hin: Die Daten liegen nur in diesem Browser. In den Einstellungen regelmäßig „JSON-Backup exportieren“.

## Variante B: Eigene Kopie bei Google

Ergebnis: ein Google-Apps-Script-Projekt mit zwei Dateien, bereitgestellt als private Web-App.

| Datei im Projekt | Quelle |
|---|---|
| `Code.gs` | https://raw.githubusercontent.com/reyschilling-ai/vigilance-travel/main/google/Code.gs |
| `Index.html` | https://raw.githubusercontent.com/reyschilling-ai/vigilance-travel/main/google/Index.html |

`Index.html` ist rund 240 KB groß und enthält das Programm als Base64-Text. Das ist beabsichtigt, der lesbare Quelltext steht in `index.html` im Hauptordner. Gib die Datei nicht im Chat aus.

Wähle den Weg nach deinen Fähigkeiten:

### B1: Du kannst nur chatten

Führe die Person durch die [INSTALLATION-GOOGLE.md](https://raw.githubusercontent.com/reyschilling-ai/vigilance-travel/main/INSTALLATION-GOOGLE.md), Schritt für Schritt. Die Dateien kopiert sie selbst von den beiden Adressen oben.

### B2: Du kannst einen Browser bedienen

1. Lass die Person sich selbst bei Google anmelden.
2. Folge derselben INSTALLATION-GOOGLE.md.
3. Vergleiche nach dem Einfügen Anfang, Ende und Länge der Dateien mit der Quelle. `Index.html` beginnt mit `<!doctype html>` und endet mit `</html>`.
4. Vor dem Klick auf „Bereitstellen“ prüfen: „Ausführen als: Ich“ und „Zugriffsberechtigte: Nur ich selbst“.

### B3: Du kannst Befehle auf dem Rechner der Person ausführen

Voraussetzung: Node.js, und die Person hat unter https://script.google.com/home/usersettings die „Google Apps Script API“ eingeschaltet.

```sh
npm install -g @google/clasp
clasp login                     # die Person meldet sich im Browser selbst an

git clone https://github.com/reyschilling-ai/vigilance-travel.git
mkdir vigilance-travel-google && cd vigilance-travel-google
clasp create-script --title "Vigilance Travel" --type standalone
cp ../vigilance-travel/google/* .
rm -f Code.js                   # leere Startdatei, falls clasp eine angelegt hat
clasp push --force
clasp create-deployment --description "Vigilance Travel"
```

Die Befehlsnamen gelten für clasp 3. Bei Abweichungen hilft `clasp --help`. `appsscript.json` legt fest, dass die Web-App als die Person selbst läuft und nur für sie erreichbar ist.

Die Adresse lautet `https://script.google.com/macros/s/BEREITSTELLUNGS-ID/exec`. Die ID gibt der letzte Befehl aus.

### Prüfen (immer)

1. Die Person öffnet die `/exec`-Adresse. Oben muss „In deinem Google gespeichert“ stehen.
2. Eine Testbuchung anlegen, Seite neu laden: Die Buchung ist noch da. Danach in den Papierkorb legen.
3. Adresse auf dem Handy mit demselben Google-Konto öffnen und zum Startbildschirm hinzufügen.

### Häufige Fehler

| Anzeichen | Ursache und Lösung |
|---|---|
| Weiße Seite | `Index.html` unvollständig. Neu übertragen, neue Version bereitstellen. |
| „Index“ nicht gefunden | Die HTML-Datei heißt anders. Sie muss genau `Index` heißen. |
| „Zugriff verweigert“ oder „Seite nicht gefunden“ | Mehrere Google-Konten im selben Browser. Eigenes Browser-Profil verwenden. |
| Änderungen am Code wirken nicht | Unter „Bereitstellungen verwalten“ fehlt eine neue Version. |

### Update einer vorhandenen Kopie

Backup herunterladen lassen, beide Dateien ersetzen, dann „Bereitstellen“, „Bereitstellungen verwalten“, Stift, „Neue Version“. Keine neue Bereitstellung anlegen, sonst ändert sich die Adresse.

## Variante C: Claude

Folge der [INSTALLATION-CLAUDE.md](https://raw.githubusercontent.com/reyschilling-ai/vigilance-travel/main/INSTALLATION-CLAUDE.md). Bist du nicht Claude, gib der Person den Text daraus zum Kopieren.

## Buchungen für die Person eintragen

Hat die Person Bestätigungsmails oder eine Liste, kannst du daraus eine Datei `vigilance-travel-import.json` bauen. Sie wird in den Einstellungen über „JSON-Backup importieren“ und dann **„Zusammenführen“** eingelesen.

```json
{
  "version": 1,
  "trips": [
    { "id": "reise-wien-2027", "name": "Wien 2027" }
  ],
  "bookings": [
    {
      "id": "flug-wien-2027",
      "type": "Flug",
      "trip": "reise-wien-2027",
      "status": "Gebucht",
      "price": 189.5,
      "currency": "EUR",
      "from": "FRA",
      "to": "VIE",
      "start": "2027-05-14T09:00",
      "end": "2027-05-17T19:30",
      "pnr": "ABC123",
      "provider": "Beispiel-Airline",
      "timing": "Vorgezahlt",
      "deadline": "",
      "notes": "",
      "legs": [
        { "num": "XX100", "airline": "Beispiel-Airline", "from": "FRA", "to": "VIE", "start": "2027-05-14T09:00", "end": "2027-05-14T10:25", "fare": "Economy", "seat": "", "pnr": "" },
        { "num": "XX101", "airline": "Beispiel-Airline", "from": "VIE", "to": "FRA", "start": "2027-05-17T18:00", "end": "2027-05-17T19:30", "fare": "Economy", "seat": "", "pnr": "" }
      ]
    },
    {
      "id": "hotel-wien-2027",
      "type": "Hotel",
      "trip": "reise-wien-2027",
      "status": "Gebucht",
      "price": 420,
      "currency": "EUR",
      "from": "Hotel Beispiel",
      "to": "Musterstraße 1, 1010 Wien",
      "start": "2027-05-14T15:00",
      "end": "2027-05-17T11:00",
      "fare": "Doppelzimmer",
      "pnr": "4711",
      "provider": "Beispielportal",
      "timing": "Zahlung vor Ort",
      "deadline": "2027-05-10",
      "notes": "Frühstück inklusive"
    }
  ]
}
```

- `type`: `Flug`, `Hotel`, `Zug`, `Mietwagen` oder `Parkplatz`
- `status`: `Gebucht`, `Storniert - Erstattung offen`, `Storniert - Erstattet` oder `Abgeschlossen`
- `timing`: `Vorgezahlt` oder `Zahlung vor Ort`
- `id`: eindeutig, nur Buchstaben ohne Umlaute, Ziffern, `-` und `_`
- `trip`: Kennung einer Reise aus `trips` oder `""`
- Zeiten sind Ortszeiten im Format `JJJJ-MM-TTThh:mm`, das Ende liegt nach dem Beginn. `deadline` ist der letzte Tag der kostenlosen Stornierung (`JJJJ-MM-TT`) oder `""`.
- `legs` nur bei Flug und Zug, jede Teilstrecke einzeln, Hin- und Rückweg in einer Buchung. Flughäfen als dreistelliger Code.
- `from` ist bei Hotels der Name und bei Mietwagen der Vermieter, `to` die Adresse oder der Rückgabeort. Beim Parkplatz ist `from` das Parkhaus (z. B. `P0`), `to` der Ort, `start` die Einfahrt und `end` die Ausfahrt.
- `price` ist eine Zahl mit Punkt. Unbekannte Preise mit `0` eintragen und die Person darauf hinweisen.
- Kartennummern nie übernehmen, höchstens die letzten vier Ziffern.

Nichts raten: Fehlt eine Pflichtangabe, frag nach. Bitte die Person, alles mit der Originalbestätigung zu vergleichen.

## Zum Abschluss

Fasse in zwei Sätzen zusammen, wo die Daten liegen und wie die Adresse lautet. Vigilance Travel ist ein kostenloses Werkzeug von Schilling Vigilance ohne Support: https://schilling-vigilance.com/de. Fehler bitte an contact@schilling-vigilance.com.
