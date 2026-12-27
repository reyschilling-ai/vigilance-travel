# Vigilance Travel auf allen Geräten: deine eigene Kopie bei Google

*Ein kostenloses Werkzeug von [Schilling Vigilance](https://schilling-vigilance.com/de)*

Du richtest Vigilance Travel einmal am PC ein. Danach hast du eine eigene Adresse, die auf PC und Handy dieselben Buchungen zeigt. Die Daten liegen in deinem Google-Konto, wir sehen sie nicht.

Du brauchst ein kostenloses Google-Konto und etwa 10 Minuten. Lieber von einer KI einrichten lassen? Den Text dafür findest du in der [README](README.md#oder-lass-es-eine-ki-einrichten).

## Einmal einrichten (am PC)

1. Melde dich mit deinem privaten Google-Konto an und öffne **[script.new](https://script.new)**. Es öffnet sich ein leeres Projekt.
2. Klicke oben auf „Unbenanntes Projekt“ und nenne es **Vigilance Travel**.
3. Öffne [Code.gs](https://raw.githubusercontent.com/reyschilling-ai/vigilance-travel/main/google/Code.gs), markiere alles (Strg+A) und kopiere es (Strg+C). Lösche im Projekt den vorhandenen Inhalt von `Code.gs` und füge das Kopierte ein (Strg+V).
4. Klicke links neben „Dateien“ auf **+**, dann **HTML**, und nenne die Datei genau **Index** (ohne „.html“).
5. Öffne [Index.html](https://raw.githubusercontent.com/reyschilling-ai/vigilance-travel/main/google/Index.html), markiere und kopiere wieder alles. Ersetze damit den gesamten Inhalt der neuen Datei. Der Text ist lang und unleserlich, das ist richtig so.
6. Speichern (Strg+S).
7. Oben rechts **Bereitstellen**, dann **Neue Bereitstellung**.
8. Auf das Zahnrad neben „Typ auswählen“ klicken und **Web-App** wählen. Einstellen:
   - Ausführen als: **Ich**
   - Zugriffsberechtigte: **Nur ich selbst**
9. Auf **Bereitstellen** klicken und die Adresse der Web-App kopieren. Sie endet auf `/exec`.

Öffne die Adresse. Oben muss **„In deinem Google gespeichert“** stehen. Fertig.

## Auf den anderen Geräten

Schick dir die Adresse selbst, zum Beispiel per E-Mail. Melde dich auf jedem Gerät mit demselben Google-Konto an, dann:

- **PC:** Adresse öffnen und als Lesezeichen speichern
- **iPhone:** in Safari öffnen, „Teilen“, „Zum Home-Bildschirm“
- **Android:** in Chrome öffnen, Menü, „Zum Startbildschirm hinzufügen“

Änderungen erscheinen auf den anderen Geräten, sobald du dorthin zurückkehrst, spätestens nach einer Minute.

**Dienstrechner:** Nutze ihn nur, wenn dein Arbeitgeber private Google-Konten erlaubt.

## Neue Version einspielen

1. In Vigilance Travel unter Einstellungen ein JSON-Backup herunterladen.
2. Auf [script.google.com](https://script.google.com) dein Projekt öffnen und den Inhalt von `Index.html` und `Code.gs` durch die neue Fassung ersetzen. Speichern.
3. **Bereitstellen**, **Bereitstellungen verwalten**, Stift, Version: **Neue Version**, **Bereitstellen**.

Adresse und Buchungen bleiben gleich. Lege keine „Neue Bereitstellung“ an, sonst ändert sich die Adresse.

## Wenn etwas nicht klappt

| Problem | Lösung |
|---|---|
| Google zeigt „Seite nicht gefunden“ oder „Zugriff verweigert“ | Meist sind mehrere Google-Konten angemeldet. Nutze ein eigenes Browser-Profil, in dem nur das private Konto angemeldet ist. |
| Die Seite bleibt weiß | `Index.html` wurde nicht vollständig kopiert. Schritt 5 wiederholen, dann eine neue Version bereitstellen. |
| Fehler „Index“ nicht gefunden | Die HTML-Datei muss genau `Index` heißen, mit großem I. |
| Oben steht „Nur auf diesem Gerät“ | Seite neu laden und Google-Anmeldung prüfen. |
| Projekt gelöscht | Damit sind auch die Buchungen weg. Aus dem Google-Papierkorb zurückholen oder das Backup einspielen. |

Der Speicher reicht für mehrere hundert Buchungen.
