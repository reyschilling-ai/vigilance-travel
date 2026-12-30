# Vigilance Travel

### Der kostenlose Reiseplaner von [Schilling Vigilance](https://schilling-vigilance.com/de)

Flüge, Hotels, Züge, Mietwagen, Parkplätze und Stornofristen auf einem Blatt. Bestätigungsmail einfügen, prüfen, speichern.

**[▶ Sofort im Browser benutzen](https://reyschilling-ai.github.io/vigilance-travel/)** (ohne Konto, ohne Installation)

[![Übersicht mit Beispieldaten](screenshot.png)](https://reyschilling-ai.github.io/vigilance-travel/)

## Welcher Weg passt zu dir?

| | Im Browser | Eigene Kopie bei Google | In Claude |
|---|---|---|---|
| Start | [Seite öffnen](https://reyschilling-ai.github.io/vigilance-travel/) | [Anleitung, etwa 10 Minuten](INSTALLATION-GOOGLE.md) | [Anleitung](INSTALLATION-CLAUDE.md) |
| Konto nötig | keins | Google | Claude |
| Handy und PC mit denselben Daten | nein, Übertragung per Datei | ja | ja |
| Deine Buchungen liegen | auf diesem Gerät | in deinem Google-Konto | in deinem Claude-Konto |

Zum Ausprobieren nimm den Browser. Wenn du dabei bleibst und mehrere Geräte nutzt, richte dir die Kopie bei Google ein. Vorhandene Buchungen nimmst du über „JSON-Backup exportieren“ und „importieren“ mit.

## Oder lass es eine KI einrichten

Das geht mit ChatGPT, Claude, Gemini, Copilot und jeder anderen KI. Kopiere diesen Text hinein:

```
Richte mir Vigilance Travel ein, den kostenlosen Reiseplaner von Schilling Vigilance.

Lies zuerst diese Anleitung vollständig und halte dich genau daran:
https://raw.githubusercontent.com/reyschilling-ai/vigilance-travel/main/KI-ANLEITUNG.md

Frag mich dann, welche Variante ich möchte. Was du selbst erledigen kannst, erledigst du.
Bei allem anderen führst du mich Schritt für Schritt, immer nur ein Schritt auf einmal.
Wenn du den Link nicht öffnen kannst, sag es mir, dann lade ich dir die Datei hoch.
```

Kann deine KI keine Links öffnen, lade die [KI-ANLEITUNG.md](KI-ANLEITUNG.md) herunter und hänge sie an.

## So benutzt du es

1. **Buchung aus einer Mail:** Auf „Aus E-Mail“ tippen, den Text der Bestätigung einfügen, Angaben prüfen, speichern.
2. **Unbekannter Anbieter:** Unter dem Mailfeld den KI-Prompt kopieren, in deine KI einfügen und deren Antwort zurückkopieren.
3. **Von Hand:** „Buchung hinzufügen“. Umstiege und Rückflug gehören in dieselbe Buchung.
4. **Stornofrist:** Im Feld „Stornierbar bis“ eintragen. Der Reiter „Noch stornierbar“ zeigt, was bald abläuft, und liefert eine Erinnerung für den Kalender.
5. **Reisen:** Mehrere Buchungen zu einer Reise zusammenfassen, als Kalenderdatei speichern oder drucken.
6. **Kosten:** Ausgaben pro Reise und Monat, auch als CSV für Excel.
7. **Sichern:** In den Einstellungen (Zahnrad) ab und zu „JSON-Backup exportieren“. Im Browser ist das besonders wichtig: Wer ihn leert, verliert sonst seine Buchungen.

Zum Üben gibt es in der Anleitung (Fragezeichen) und in den Einstellungen Beispieldaten.

**Als App aufs Handy:** Seite öffnen, dann auf dem iPhone in Safari „Teilen“ und „Zum Home-Bildschirm“, auf Android in Chrome im Menü „App installieren“.

**Automatisch erkannte Mails:** Expedia, Hotels.com, CHECK24 (Hotel und Mietwagen), Radisson, Hilton, Lufthansa, Eurowings, KLM / Air France, American Express Travel, Parkplatz am Flughafen Stuttgart. Ändert ein Anbieter seine Mails, hilft der Weg über die KI.

## Was mit deinen Daten passiert

- Schilling Vigilance sieht deine Buchungen nicht. Es gibt keinen Server von uns, keine Anmeldung, keine Cookies und keine Statistik.
- Nur wenn du selbst einen KI-Dienst, einen Schlüssel für Flugdaten oder einen eigenen Ordner einträgst, gehen die dafür nötigen Daten dorthin.
- Liest eine KI deine Mail, sieht sie den eingefügten Text. Entferne vorher, was sie nicht braucht.
- Dienstliche Buchungen: Kläre vorher, ob dein Arbeitgeber das erlaubt.

Prüfe alle übernommenen Angaben. Maßgeblich ist immer die Originalbestätigung.

## Von Schilling Vigilance

Vigilance Travel haben wir entwickelt. Unser eigentliches Thema sind Arzneimittelsicherheit und der Einsatz von KI in regulierten Unternehmen:

**[schilling-vigilance.com](https://schilling-vigilance.com/de)** · [Seminare](https://schilling-vigilance.com/de/seminare) · [Vorträge](https://schilling-vigilance.com/de/referent) · [Weitere freie Werkzeuge](https://schilling-vigilance.com/de/tools)

Fehler gefunden? [contact@schilling-vigilance.com](mailto:contact@schilling-vigilance.com). Das Projekt ist kostenlos und wird ohne Support angeboten.

## Für Entwickler

`index.html` ist die ganze App und die einzige Datei, in der entwickelt wird. `python3 werkzeug/bauen.py` erzeugt daraus `google/Index.html`.

## In English

Vigilance Travel is a free travel planner by [Schilling Vigilance](https://schilling-vigilance.com). It keeps flights, hotels, trains, rental cars and cancellation deadlines on one page and reads booking confirmations you paste in. The interface is in German. [Open it in your browser](https://reyschilling-ai.github.io/vigilance-travel/), no account needed.

## Rechtliches

[Impressum](https://reyschilling-ai.github.io/vigilance-travel/impressum.html) · [Datenschutz](https://reyschilling-ai.github.io/vigilance-travel/datenschutz.html) · [MIT-Lizenz](LICENSE): Du darfst die App nutzen, ändern und weitergeben, wenn der Lizenzhinweis dabeibleibt.
