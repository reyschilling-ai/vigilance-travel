/* Vigilance Travel – kostenloser Reiseplaner von Schilling Vigilance (https://schilling-vigilance.com)
   Speicher im eigenen Google-Konto. Nutzt nur den internen Speicher dieses Skripts:
   kein Zugriff auf Gmail, Drive oder Kalender. Lizenz: MIT */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Vigilance Travel')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* Kennung dieser Kopie */
function rpHello() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('rpId');
  if (!id) { id = Utilities.getUuid(); props.setProperty('rpId', id); }
  return { id: id };
}

/* Alle Einträge lesen. Lange Einträge liegen in mehreren Teilen (Google-Grenze: 9 KB je Wert). */
function rpLoad() {
  return JSON.stringify(rpRead_(PropertiesService.getScriptProperties().getProperties()));
}

/* jobs: [[id, {k, u, j}], …] – eine ältere Fassung überschreibt nie eine neuere. */
function rpSave(json) {
  var jobs = JSON.parse(json);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var props = PropertiesService.getScriptProperties();
    var all = props.getProperties(), old = rpRead_(all), put = {}, drop = [];
    jobs.forEach(function (job) {
      var id = job[0], doc = job[1];
      if (!/^[a-z0-9_-]{1,100}$/i.test(id)) throw new Error('Ungültige Kennung');
      if (old[id] && old[id].u > doc.u) return;
      var text = JSON.stringify(doc), n = 0;
      for (var i = 0; i < text.length; i += 2500) put['r:' + id + ':' + n++] = text.slice(i, i + 2500);
      while (all['r:' + id + ':' + n] !== undefined) drop.push('r:' + id + ':' + n++);
    });
    props.setProperties(put);
    drop.forEach(function (key) { props.deleteProperty(key); });
  } finally {
    lock.releaseLock();
  }
  return true;
}

function rpRead_(all) {
  var parts = {}, out = {};
  Object.keys(all).forEach(function (key) {
    var m = key.match(/^r:(.+):(\d+)$/);
    if (m) (parts[m[1]] = parts[m[1]] || [])[+m[2]] = all[key];
  });
  Object.keys(parts).forEach(function (id) {
    try { out[id] = JSON.parse(parts[id].join('')); } catch (e) {}
  });
  return out;
}
