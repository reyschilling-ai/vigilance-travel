"""Erzeugt google/Index.html aus index.html.
Aufruf im Hauptordner:  python3 werkzeug/bauen.py
Geändert wird immer nur index.html, danach dieses Skript starten.
Der Programmteil wird als Base64 verpackt, weil Apps Script "//" in
JavaScript-Textvorlagen als Kommentar abschneidet und die Seite sonst nicht startet."""
import base64, re
from pathlib import Path

ORT = Path(__file__).resolve().parent.parent
s = (ORT / "index.html").read_text(encoding="utf-8")
i, j = s.rindex("<script>"), s.rindex("</script>")
b64 = base64.urlsafe_b64encode(s[i + 8:j].encode()).decode()
zeilen = "\n".join(b64[k:k + 1000] for k in range(0, len(b64), 1000))
kopf = re.sub(r'<link rel="(manifest|icon|apple-touch-icon|canonical)"[^>]*>\n', "", s[:i])
kopf = re.sub(r'<meta (name="claude:search"|name="twitter:|property="og:)[^>]*>\n', "", kopf)
seite = kopf + "<!-- Programm in verpackter Form; lesbar steht es in index.html im selben Projekt -->\n" + '<script type="text/plain" id="app">\n' + zeilen + '''
</script>
<script>
(function () {
  var b = atob(document.getElementById("app").textContent.replace(/\\s/g, "").replace(/-/g, "+").replace(/_/g, "/"));
  var s = document.createElement("script");
  s.textContent = new TextDecoder().decode(Uint8Array.from(b, function (c) { return c.charCodeAt(0); }));
  document.body.appendChild(s);
})();
</script>
</body>
</html>
'''
(ORT / "google/Index.html").write_text(seite, encoding="utf-8")
print("Fertig: google/Index.html")
