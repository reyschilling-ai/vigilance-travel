# Vigilance Travel auf allen Geräten: deine eigene Kopie bei Google

Du richtest Vigilance Travel einmal am PC ein. Danach hast du eine eigene Adresse, die auf Privatrechner, Handy und Dienstrechner dieselben Buchungen zeigt. Die Daten liegen in deinem Google-Konto.

Du brauchst nur ein kostenloses Google-Konto.

## Einmal einrichten (am PC)

1. Melde dich mit deinem privaten Google-Konto an und öffne **[LINK ZUR VORLAGE]**.
2. Klicke auf **Kopie erstellen**.
3. In der neuen Tabelle: Menü **Erweiterungen**, dann **Apps Script**.
4. Oben rechts: **Bereitstellen**, dann **Neue Bereitstellung**.
5. Klicke auf das Zahnrad neben „Typ auswählen“ und wähle **Web-App**.
6. Stelle ein:
   - Ausführen als: **Ich**
   - Zugriff: **Nur ich**
7. Klicke auf **Bereitstellen** und kopiere die Adresse der Web-App. Sie endet auf `/exec`.

Öffne die Adresse. Oben muss **„In deinem Google gespeichert“** stehen. Fertig.

## Auf den anderen Geräten

Schick dir die Adresse selbst, zum Beispiel per E-Mail. Auf jedem Gerät mit demselben Google-Konto anmelden, dann:

- **Privatrechner und Dienstrechner:** Adresse öffnen und als Lesezeichen speichern
- **iPhone:** in Safari öffnen, „Teilen“, „Zum Home-Bildschirm“
- **Android:** in Chrome öffnen, Menü, „Zum Startbildschirm hinzufügen“

Änderungen erscheinen auf den anderen Geräten, sobald du dorthin zurückkehrst, spätestens nach einer Minute.

**Dienstrechner:** Nutze ihn nur, wenn dein Arbeitgeber private Google-Konten erlaubt. Ist Google dort gesperrt, nimm das Handy.

## Neue Version einspielen

1. In Vigilance Travel unter Einstellungen ein JSON-Backup herunterladen.
2. In deiner Tabelle wieder **Erweiterungen**, **Apps Script** öffnen.
3. Den Inhalt von `Index.html` (und falls angegeben `Code.gs`) durch die neue Fassung ersetzen und speichern.
4. **Bereitstellen**, **Bereitstellungen verwalten**, Stift, Version: **Neue Version**, **Bereitstellen**.

Adresse und Buchungen bleiben gleich. Lege keine „Neue Bereitstellung“ an, sonst ändert sich die Adresse.

## Wenn etwas nicht klappt

| Problem | Lösung |
|---|---|
| Google zeigt „Seite nicht gefunden“ oder „Zugriff verweigert“ | Meist sind mehrere Google-Konten angemeldet. Eigenes Browser-Profil nur mit dem privaten Konto nutzen. |
| Oben steht „Nur auf diesem Gerät“ | Seite neu laden und Google-Anmeldung prüfen. |
| Tabelle gelöscht | Damit sind auch die Buchungen weg. Aus dem Google-Papierkorb zurückholen oder Backup einspielen. |

Der Speicher reicht für mehrere hundert Buchungen.
