# Vigilance Travel

**Der kostenlose Reiseplaner von [Schilling Vigilance](https://schilling-vigilance.com/de).**

Flüge, Hotels, Züge, Mietwagen und Stornofristen auf einem Blatt. Bestätigungsmail einfügen, prüfen, speichern.

![Übersicht mit Beispieldaten](screenshot.png)

## Welcher Weg passt zu dir?

| | Eigene Kopie bei Google (empfohlen) | In Claude | Nur im Browser |
|---|---|---|---|
| Konto nötig | Google | Claude | keins |
| Überall dieselben Daten | ja | ja | nein, Übertragung per Datei |
| Unbekannte E-Mails | KI-Text kopieren, Antwort einfügen | Claude liest sie auf Knopfdruck | KI-Text kopieren, Antwort einfügen |
| Deine Daten liegen | in deinem Google-Konto | in deinem Claude-Konto | auf diesem Gerät |

**Bei Google:** [INSTALLATION-GOOGLE.md](INSTALLATION-GOOGLE.md)

**In Claude:** [INSTALLATION-CLAUDE.md](INSTALLATION-CLAUDE.md)

**Im Browser:** Adresse der Browser-Version öffnen, dann

- **PC (Chrome, Edge):** Installieren-Symbol rechts in der Adresszeile anklicken
- **iPhone:** in Safari „Teilen“, dann „Zum Home-Bildschirm“
- **Android:** in Chrome Menü, dann „App installieren“

Bitte regelmäßig ein Backup herunterladen (Einstellungen). Wer den Browser leert, verliert sonst seine Buchungen.

## Was mit deinen Daten passiert

- Bei Google und Claude liegen die Buchungen im eigenen Konto der Nutzer. Die Anbieter von Vigilance Travel sehen sie nicht.
- Die Browser-Version schickt nichts an die Anbieter von Vigilance Travel. Buchungen bleiben auf dem Gerät.
- Nur wenn du selbst einen KI-Dienst, einen Flugdaten-Schlüssel oder einen eigenen Ordner einträgst, gehen die dafür nötigen Daten dorthin.
- Wenn du eine E-Mail von einer KI lesen lässt, sieht diese KI den eingefügten Text. Entferne vorher, was sie nicht braucht.
- Dienstliche Buchungen: vorher klären, ob dein Arbeitgeber das erlaubt.

Bitte alle übernommenen Angaben prüfen. Maßgeblich ist immer die Originalbestätigung.

## Automatisch erkannte Anbieter

Expedia, Hotels.com, CHECK24 (Hotel und Mietwagen), Radisson, Hilton, Lufthansa, Eurowings, KLM / Air France, American Express Travel. Ändert ein Anbieter seine Mails, hilft der KI-Weg.

## Dateien

`index.html` ist die ganze App für Claude und Browser, im Ordner `google` liegt die Fassung für Google. `manifest.webmanifest`, `sw.js` und die Icons braucht nur die Browser-Version, damit sie sich als App installieren lässt.

## Wer dahintersteht

Vigilance Travel wurde von [Schilling Vigilance](https://schilling-vigilance.com/de) entwickelt. Unser eigentliches Thema sind Arzneimittelsicherheit und der Einsatz von KI in regulierten Unternehmen:

- [Seminare](https://schilling-vigilance.com/de/seminare)
- [Vorträge](https://schilling-vigilance.com/de/referent)
- [Weitere freie Werkzeuge](https://schilling-vigilance.com/de/tools)

Fehler gefunden? [contact@schilling-vigilance.com](mailto:contact@schilling-vigilance.com). Das Projekt ist kostenlos und wird ohne Support angeboten.

## Lizenz

[MIT](LICENSE). Du darfst die App nutzen, ändern und weitergeben, wenn der Lizenzhinweis dabeibleibt.
