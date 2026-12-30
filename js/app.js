/* Wortrelais – App-Logik (Vanilla JS, ohne Build-Schritt) */
(function () {
  "use strict";
  var D = window.DATA;
  var KEY = "wortrelais.v1";
  var app = document.getElementById("app");

  /* ---------- Zustand ---------- */
  var defaults = { box: {}, pbox: {}, seen: {}, days: [], unlockAll: false, sound: true, voice: true };
  var S = load();
  function load() {
    try { return Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || "{}")); }
    catch (e) { return Object.assign({}, defaults); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* privat */ } }

  /* ---------- Daten aufbereiten ---------- */
  var W = [], P = [], VU = {}, PU = {};
  D.vocab.forEach(function (u) {
    VU[u.id] = u;
    u.list = u.words.map(function (r) {
      var w = { unit: u.id, art: r[0], de: r[1], pl: r[2], pt: r[3], note: r[4] || "", noun: r[0] !== "" };
      W.push(w); return w;
    });
  });
  D.phrases.forEach(function (u) {
    PU[u.id] = u;
    u.list = u.items.map(function (r) {
      var p = { unit: u.id, de: r[0], pt: r[1] };
      P.push(p); return p;
    });
  });

  /* ---------- Helfer ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pad(n, l) { return String(n).padStart(l, "0"); }
  function box(w) { return S.box[w.de] || 0; }
  function pbox(p) { return S.pbox[p.de] || 0; }
  function artHtml(w) { return w.art ? '<span class="art ' + w.art + '">' + w.art + "</span>" : ""; }
  function wordHtml(w) { return artHtml(w) + esc(w.de); }
  function norm(s) {
    return s.toLowerCase().replace(/^(der|die|das)\s+/, "").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z]/g, "");
  }
  function today() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1, 2) + "-" + pad(d.getDate(), 2); }
  function markDay() { var t = today(); if (S.days.indexOf(t) < 0) { S.days.push(t); } }
  function streak() {
    var n = 0, d = new Date();
    function key(x) { return x.getFullYear() + "-" + pad(x.getMonth() + 1, 2) + "-" + pad(x.getDate(), 2); }
    if (S.days.indexOf(key(d)) < 0) d.setDate(d.getDate() - 1);
    while (S.days.indexOf(key(d)) >= 0) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function unitMastery(u) { var l = u.list; return l.reduce(function (a, w) { return a + box(w); }, 0) / (l.length * 4); }
  function unitSolid(u) { return u.list.filter(function (w) { return box(w) >= 2; }).length / u.list.length; }
  function phraseMastery(u) { var l = u.list; return l.reduce(function (a, p) { return a + pbox(p); }, 0) / (l.length * 4); }
  function unlocked(pu) { return S.unlockAll || unitSolid(VU[pu.needs]) >= 0.6; }

  /* ---------- Ton & Sprache ---------- */
  var actx = null;
  function beep(ok) {
    if (!S.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
      o.type = ok ? "square" : "sawtooth";
      o.frequency.setValueAtTime(ok ? 880 : 140, t);
      if (ok) o.frequency.setValueAtTime(1320, t + 0.06);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + (ok ? 0.16 : 0.32));
      o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.34);
    } catch (e) { /* ignorieren */ }
  }
  function say(text) {
    if (!S.voice || !("speechSynthesis" in window)) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text); u.lang = "de-DE"; u.rate = 0.9;
      var v = speechSynthesis.getVoices().filter(function (x) { return /^de/i.test(x.lang); })[0];
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) { /* ignorieren */ }
  }
  function toast(msg) {
    var t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2200);
  }

  /* ---------- Router ---------- */
  var cur = null; // aktive Sitzung
  function route() {
    cur = null;
    var h = (location.hash || "#/").slice(1).split("/").filter(Boolean);
    var page = h[0] || "home", id = h[1];
    var nav = page === "settings" ? "settings" : page === "review" ? "review" : "home";
    document.querySelectorAll("[data-nav]").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-nav") === nav); });
    if (page === "unit" && (VU[id] || PU[id])) return VU[id] ? vocabUnit(VU[id]) : phraseUnit(PU[id]);
    if (page === "study" && VU[id]) return startStudy(VU[id]);
    if (page === "quiz" && VU[id]) return startQuiz(VU[id].list, VU[id].title, "#/unit/" + id);
    if (page === "review") return startReview();
    if (page === "build" && PU[id] && unlocked(PU[id])) return startPhrase(PU[id], "build");
    if (page === "cloze" && PU[id] && unlocked(PU[id])) return startPhrase(PU[id], "cloze");
    if (page === "settings") return settings();
    home();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);

  /* ---------- Startseite: Schaltwarte ---------- */
  function strip(list, getBox) { return '<div class="strip" aria-hidden="true">' + list.map(function (x) { return '<i class="l' + getBox(x) + '"></i>'; }).join("") + "</div>"; }
  function home() {
    var solidW = W.filter(function (w) { return box(w) >= 2; }).length;
    var solidP = P.filter(function (p) { return pbox(p) >= 2; }).length;
    var anyP = D.phrases.some(unlocked);
    var weak = W.filter(function (w) { return S.seen[w.de] && box(w) === 0; }).length;
    var st = streak();
    var vb = D.vocab.map(function (u) {
      var m = Math.round(unitMastery(u) * 100), started = u.list.some(function (w) { return S.seen[w.de]; });
      return '<a class="bay v' + (started ? " on" : "") + '" href="#/unit/' + u.id + '"><div class="code"><span>' + u.code + '</span><span>' + u.list.length + ' Wörter</span></div><h3>' + esc(u.title) + '</h3><div class="sub">' + esc(u.pt) + "</div>" + strip(u.list, box) + '<div class="meta"><span>Beherrschung</span><span>' + m + " %</span></div></a>";
    }).join("");
    var pb = D.phrases.map(function (u) {
      var open = unlocked(u), m = Math.round(phraseMastery(u) * 100), need = VU[u.needs];
      var started = u.list.some(function (p) { return S.seen[p.de]; });
      var inner = '<div class="code"><span>' + u.code + '</span><span>' + u.list.length + ' Sätze</span></div><h3>' + esc(u.title) + '</h3><div class="sub">' + esc(u.pt) + "</div>" + strip(u.list, pbox) +
        (open ? '<div class="meta"><span>Beherrschung</span><span>' + m + " %</span></div>" : '<div class="lockmsg">▮ gesperrt · ' + need.code + " zu 60 % sitzen lassen (" + Math.round(unitSolid(need) * 100) + " %)</div>");
      return open ? '<a class="bay p' + (started ? " on" : "") + '" href="#/unit/' + u.id + '">' + inner + "</a>" : '<div class="bay p locked" aria-disabled="true">' + inner + "</div>";
    }).join("");
    app.innerHTML =
      '<section class="hero"><div class="copy"><span class="eyebrow">Fachdeutsch · Energietechnik · Netzschutz</span>' +
      '<h1>Erst die <em>Wörter</em>,<br>dann die Sätze.</h1>' +
      "<p>Vocabulário e frases de alemão técnico para sistemas elétricos de potência, proteção e engenharia elétrica. Fase 1 fecha o vocabulário; a Fase 2 destrava as frases.</p>" +
      '<div class="cta-row"><a class="btn primary" href="#/unit/v1">Zur ersten Einheit →</a><a class="btn" href="#/review">Wiederholung starten</a></div></div>' +
      '<div class="panel face"><div class="face-head"><span class="model">WR-7SJ · ZEIT-SCHUTZ</span><span>Hilfsspannung 24–60 V DC</span></div>' +
      '<div class="readouts"><div class="seg"><div class="v">' + pad(solidW, 3) + '</div><div class="k">Wörter sitzen</div></div><div class="seg"><div class="v">' + pad(solidP, 3) + '</div><div class="k">Sätze sitzen</div></div><div class="seg"><div class="v">' + pad(st, 3) + '</div><div class="k">Betriebstage</div></div></div>' +
      '<div class="leds"><span class="led on"><i></i>BETRIEB</span><span class="led amb' + (anyP ? " on" : "") + '"><i></i>SÄTZE FREI</span><span class="led red' + (weak ? " on" : "") + '"><i></i>STÖRUNG ' + (weak ? "(" + weak + ")" : "") + "</span></div></div></section>" +
      '<section class="bus"><div class="bus-head"><h2>Sammelschiene A<small>PHASE 1 · VOKABELN</small></h2><span class="muted">' + W.length + " Wörter in " + D.vocab.length + " Schaltfeldern</span></div><div class=\"busbar\"></div><div class=\"bays\">" + vb + "</div></section>" +
      '<section class="bus"><div class="bus-head"><h2>Sammelschiene B<small>PHASE 2 · SÄTZE</small></h2><span class="muted">' + P.length + " Sätze · schaltet nach 60 % Vokabeln frei</span></div><div class=\"busbar b\"></div><div class=\"bays\">" + pb + "</div></section>";
  }

  /* ---------- Einheit: Vokabeln ---------- */
  function vocabUnit(u) {
    var rows = u.list.map(function (w, i) {
      var b = box(w);
      var mini = '<span class="mini" title="Stufe ' + b + ' von 4">' + [1, 2, 3, 4].map(function (k) { return '<i class="' + (b >= k ? "f" + (b === 4 ? " full" : "") : "") + '"></i>'; }).join("") + "</span>";
      return "<tr><td><div style=\"display:flex;gap:10px;align-items:center\"><button class=\"say\" data-act=\"say\" data-t=\"" + esc((w.art ? w.art + " " : "") + w.de) + "\" aria-label=\"Aussprache\">♪</button><div><span class=\"de\">" + wordHtml(w) + "</span>" + (w.note ? '<span class="note">' + esc(w.note) + "</span>" : "") + "</div></div></td><td class=\"pl\">" + (w.noun ? "Pl. " + esc(w.pl) : "Verb") + "</td><td>" + esc(w.pt) + "</td><td>" + mini + "</td></tr>";
    }).join("");
    app.innerHTML =
      '<div class="crumbs"><a href="#/">SCHALTWARTE</a> / ' + u.code + "</div>" +
      '<div class="unit-head"><div><div class="tag">' + u.code + " · VOKABELN</div><h1>" + esc(u.title) + '</h1><div class="muted">' + esc(u.pt) + '</div></div><div class="actions"><a class="btn" href="#/study/' + u.id + '">Karteikarten</a><a class="btn primary" href="#/quiz/' + u.id + '">Prüfung starten →</a></div></div>' +
      '<div class="panel"><table class="table"><thead><tr><th>Deutsch</th><th>Plural</th><th>Português</th><th>Stufe</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
    window.scrollTo(0, 0);
  }

  /* ---------- Einheit: Sätze ---------- */
  function phraseUnit(u) {
    var open = unlocked(u);
    var items = u.list.map(function (p, i) {
      return '<li><span class="n">' + pad(i + 1, 2) + '</span><button class="say" data-act="say" data-t="' + esc(p.de) + '" aria-label="Aussprache">♪</button><div><div class="de">' + esc(p.de) + '</div><div class="pt">' + esc(p.pt) + "</div></div></li>";
    }).join("");
    app.innerHTML =
      '<div class="crumbs"><a href="#/">SCHALTWARTE</a> / ' + u.code + "</div>" +
      '<div class="unit-head"><div><div class="tag">' + u.code + " · SÄTZE</div><h1>" + esc(u.title) + '</h1><div class="muted">' + esc(u.pt) + '</div></div><div class="actions"><a class="btn primary" href="#/build/' + u.id + '">Satzbau →</a><a class="btn" href="#/cloze/' + u.id + '">Lückentext</a></div></div>' +
      '<div class="panel"><ol class="sentences">' + items + "</ol></div>";
    window.scrollTo(0, 0);
  }

  /* ---------- Karteikarten ---------- */
  function startStudy(u) {
    var q = shuffle(u.list).sort(function (a, b) { return box(a) - box(b); });
    cur = { kind: "study", u: u, q: q, i: 0, flip: false, again: {} };
    renderStudy();
  }
  function renderStudy() {
    var c = cur, u = c.u;
    if (c.i >= c.q.length) {
      markDay(); save();
      app.innerHTML = '<div class="session"><div class="panel qcard" style="text-align:center"><div class="qlabel">Karteikarten · ' + u.code + '</div><h2 style="margin-bottom:10px">Durchgang abgeschlossen</h2><p class="muted">Jetzt prüfen, damit die Wörter wirklich sitzen.</p><div class="cta-row" style="justify-content:center"><a class="btn primary" href="#/quiz/' + u.id + '">Prüfung starten →</a><a class="btn" href="#/unit/' + u.id + '">Zur Liste</a></div></div></div>';
      return;
    }
    var w = c.q[c.i];
    var prog = c.q.map(function (_, k) { return '<i class="' + (k < c.i ? "ok" : k === c.i ? "cur" : "") + '"></i>'; }).join("");
    app.innerHTML =
      '<div class="session"><div class="sess-top"><a class="x" href="#/unit/' + u.id + '" aria-label="Beenden" style="display:grid;place-items:center">✕</a><div class="progress">' + prog + "</div></div>" +
      '<div class="flash"><div class="panel flipper' + (c.flip ? " flip" : "") + '" data-act="flip" role="button" tabindex="0" aria-label="Karte umdrehen">' +
      '<div class="face-s"><div class="qlabel">Deutsch · ' + u.code + '</div><div class="big">' + wordHtml(w) + '</div><button class="say" data-act="say" data-t="' + esc((w.art ? w.art + " " : "") + w.de) + '" aria-label="Aussprache">♪</button><div class="hint">TIPPEN ZUM UMDREHEN · LEERTASTE</div></div>' +
      '<div class="face-s back"><div class="qlabel">Português</div><div class="big">' + esc(w.pt) + '</div><div class="pl">' + (w.noun ? "Artikel: " + esc(w.art) + " · Plural: " + esc(w.pl) : "Verb") + "</div>" + (w.note ? '<span class="note">' + esc(w.note) + "</span>" : "") + "</div></div></div>" +
      '<div class="btn-row"><button class="btn again" data-act="again">Nochmal <kbd class="hint">1</kbd></button><button class="btn good" data-act="good">Sitzt <kbd class="hint">2</kbd></button></div></div>';
    if (!c.flip) say((w.art ? w.art + " " : "") + w.de);
  }

  /* ---------- Prüfung (Wörter) ---------- */
  function distract(w, field) {
    var pool = shuffle(VU[w.unit].list.filter(function (x) { return x !== w && x[field] !== w[field] && (x.noun === w.noun); }));
    if (pool.length < 3) pool = pool.concat(shuffle(W.filter(function (x) { return x !== w && x[field] !== w[field] && pool.indexOf(x) < 0; })));
    return pool.slice(0, 3);
  }
  function makeQuestion(w) {
    var b = box(w), types;
    if (b <= 1) types = w.noun ? ["de2pt", "de2pt", "artikel"] : ["de2pt"];
    else if (b === 2) types = w.noun ? ["pt2de", "de2pt", "artikel"] : ["pt2de", "de2pt"];
    else types = ["type", "pt2de", "type"];
    var type = types[Math.floor(Math.random() * types.length)];
    var q = { w: w, type: type };
    if (type === "de2pt") {
      q.prompt = '<span class="de">' + wordHtml(w) + "</span>"; q.label = "Was bedeutet …?";
      q.opts = shuffle([w].concat(distract(w, "pt"))).map(function (x) { return { html: esc(x.pt), ok: x === w }; });
      q.answer = esc(w.pt);
    } else if (type === "pt2de") {
      q.prompt = esc(w.pt); q.label = "Wie heißt das auf Deutsch?";
      q.opts = shuffle([w].concat(distract(w, "de"))).map(function (x) { return { html: wordHtml(x), ok: x === w }; });
      q.answer = wordHtml(w);
    } else if (type === "artikel") {
      q.prompt = esc(w.de); q.label = "Welcher Artikel?"; q.three = true;
      q.opts = ["der", "die", "das"].map(function (a) { return { html: a, ok: a === w.art }; });
      q.answer = wordHtml(w);
    } else {
      q.prompt = esc(w.pt); q.label = "Auf Deutsch tippen" + (w.noun ? " (mit oder ohne Artikel)" : ""); q.typed = true;
      q.answer = wordHtml(w);
    }
    return q;
  }
  function pickWeighted(list, n) {
    var pool = list.slice(), out = [];
    n = Math.min(n, pool.length);
    while (out.length < n) {
      var tot = pool.reduce(function (a, w) { return a + (5 - box(w)); }, 0), r = Math.random() * tot, k = 0;
      for (; k < pool.length - 1; k++) { r -= (5 - box(pool[k])); if (r <= 0) break; }
      out.push(pool.splice(k, 1)[0]);
    }
    return out;
  }
  function startQuiz(list, label, back) {
    var ws = pickWeighted(list, 10);
    cur = { kind: "quiz", label: label, back: back, qs: ws.map(makeQuestion), i: 0, res: [], fb: null };
    renderQuiz();
  }
  function startReview() {
    var pool = W.filter(function (w) { return S.seen[w.de] && box(w) < 4; });
    if (pool.length < 4) {
      app.innerHTML = '<div class="session"><div class="panel empty"><h2>Noch nichts zu wiederholen</h2><p>Schließe zuerst Karteikarten oder eine Prüfung ab. Danach sammelt die Wiederholung alle Wörter, die noch nicht fest sitzen.</p><a class="btn primary" href="#/">Zur Schaltwarte</a></div></div>';
      return;
    }
    startQuiz(pool, "Wiederholung", "#/");
  }
  function progressBar(c) {
    return '<div class="progress">' + c.qs.map(function (_, k) { var r = c.res[k]; return '<i class="' + (r ? (r.ok ? "ok" : "bad") : k === c.i ? "cur" : "") + '"></i>'; }).join("") + "</div>";
  }
  function renderQuiz() {
    var c = cur;
    if (c.i >= c.qs.length) return protocol(c);
    var q = c.qs[c.i], fb = c.fb, body;
    if (q.typed) {
      body = '<form class="typebox" data-form="type"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Deutsch …"' + (fb ? ' value="' + esc(fb.val) + '" disabled' : "") + '><button class="btn primary" type="submit"' + (fb ? " disabled" : "") + ">Prüfen</button></form>";
    } else {
      body = '<div class="opts' + (q.three ? " three" : "") + '">' + q.opts.map(function (o, k) {
        var cl = fb ? (o.ok ? " right" : fb.pick === k ? " wrong" : "") : "";
        return '<button class="opt' + cl + '" data-act="opt" data-i="' + k + '"' + (fb ? " disabled" : "") + ">" + (q.three ? "" : "<kbd>" + (k + 1) + "</kbd>") + "<span>" + o.html + "</span></button>";
      }).join("") + "</div>";
    }
    var fbh = fb ? '<div class="fb ' + (fb.ok ? "ok" : "no") + '"><div><div class="st">' + (fb.ok ? "RICHTIG · RELAIS ANGEREGT" : "FEHLER · AUSLÖSUNG") + '</div><div class="ans">' + (fb.ok ? "" : "Richtig: ") + q.answer + (q.type === "de2pt" || q.type === "artikel" ? "" : "") + '</div></div><button class="btn primary" data-act="next" id="next">Weiter ↵</button></div>' : "";
    app.innerHTML = '<div class="session"><div class="sess-top"><a class="x" href="' + c.back + '" aria-label="Beenden" style="display:grid;place-items:center">✕</a>' + progressBar(c) + '</div><div class="panel qcard"><div class="qlabel">' + esc(c.label) + " · Frage " + (c.i + 1) + "/" + c.qs.length + " · " + q.label + '</div><div class="qprompt' + (q.type === "pt2de" || q.type === "type" ? " sm" : "") + '">' + q.prompt + (q.type === "de2pt" || q.type === "artikel" ? '<button class="say" data-act="say" data-t="' + esc((q.w.art ? q.w.art + " " : "") + q.w.de) + '" aria-label="Aussprache">♪</button>' : "") + "</div>" + body + fbh + "</div></div>";
    if (fb) { var nx = document.getElementById("next"); if (nx) nx.focus(); }
    else if (q.typed) document.getElementById("ans").focus();
  }
  function record(w, ok) {
    S.seen[w.de] = 1;
    S.box[w.de] = ok ? Math.min(4, box(w) + 1) : Math.max(0, box(w) - 1);
  }
  function answerQuiz(ok, extra) {
    var c = cur, q = c.qs[c.i];
    if (c.fb) return;
    record(q.w, ok); save(); beep(ok);
    c.res[c.i] = { ok: ok, w: q.w };
    c.fb = Object.assign({ ok: ok }, extra);
    renderQuiz();
  }
  function nextQuestion() { var c = cur; c.i++; c.fb = null; if (c.kind === "quiz") renderQuiz(); else renderPhrase(); }

  /* ---------- Protokoll ---------- */
  function protocol(c) {
    markDay(); save();
    var okN = c.res.filter(function (r) { return r.ok; }).length, tot = c.qs.length, pass = okN / tot >= 0.7;
    var missed = c.res.filter(function (r) { return !r.ok; });
    var nr = "WR-" + today().replace(/-/g, "") + "-" + pad(Math.floor(Math.random() * 900) + 100, 3);
    var miss = missed.length ? '<h3 style="margin-top:20px;font-size:15px" class="eyebrow">Nachprüfen</h3><ul class="missed">' + missed.map(function (r) { return "<li><span>" + (r.w ? wordHtml(r.w) : esc(r.p.de)) + '</span><span class="muted">' + esc(r.w ? r.w.pt : r.p.pt) + "</span></li>"; }).join("") + "</ul>" : "";
    app.innerHTML = '<div class="protocol panel"><div class="eyebrow">Prüfprotokoll</div><h1 style="margin:6px 0 4px">' + esc(c.label) + '</h1><div class="title-block"><div><small>Protokoll-Nr.</small><b>' + nr + "</b></div><div><small>Datum</small><b>" + today() + "</b></div><div><small>Ergebnis</small><b>" + okN + " / " + tot + "</b></div><div><small>Betriebstage in Folge</small><b>" + streak() + "</b></div></div>" +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap"><span class="stamp ' + (pass ? "ok" : "no") + '">' + (pass ? "BESTANDEN" : "NACHPRÜFEN") + '</span><div class="actions"><a class="btn" href="' + c.back + '">Zur Liste</a><button class="btn primary" data-act="again-session">Nochmal →</button></div></div>' + miss + "</div>";
  }

  /* ---------- Sätze ---------- */
  function startPhrase(u, mode) {
    var items = shuffle(u.list);
    var qs = items.map(function (p) { return mode === "build" ? makeBuild(p) : makeCloze(p, u); });
    cur = { kind: mode, u: u, label: u.code + " · " + (mode === "build" ? "Satzbau" : "Lückentext"), back: "#/unit/" + u.id, qs: qs, i: 0, res: [], fb: null, mode: mode };
    renderPhrase();
  }
  function makeBuild(p) {
    var toks = p.de.split(" "), bank, tries = 0;
    do { bank = shuffle(toks.map(function (t, i) { return { t: t, id: i }; })); tries++; } while (bank.map(function (b) { return b.t; }).join(" ") === p.de && tries < 6);
    return { p: p, bank: bank, slot: [] };
  }
  var PUNCT = /^([„"“(]*)(.*?)([.,:;?!"“”)]*)$/;
  function makeCloze(p, u) {
    var toks = p.de.split(" "), known = {};
    W.forEach(function (w) { known[w.de.toLowerCase()] = w; });
    var cands = [];
    toks.forEach(function (t, i) { var m = t.match(PUNCT); if (m && known[m[2].toLowerCase()]) cands.push(i); });
    var idx;
    if (cands.length) idx = cands[Math.floor(Math.random() * cands.length)];
    else { idx = 0; toks.forEach(function (t, i) { if (t.length > toks[idx].length) idx = i; }); }
    var m = toks[idx].match(PUNCT), core = m[2], base = known[core.toLowerCase()];
    var cap = /^[A-ZÄÖÜ]/.test(core);
    function fmt(s) { return cap ? s.charAt(0).toUpperCase() + s.slice(1) : s.charAt(0).toLowerCase() + s.slice(1); }
    var pool = W.filter(function (w) { return w.de.toLowerCase() !== core.toLowerCase() && (base ? w.noun === base.noun : true); });
    var same = shuffle(pool.filter(function (w) { return w.unit === (base ? base.unit : u.needs); })), rest = shuffle(pool);
    var ds = same.concat(rest).filter(function (w, k, a) { return a.indexOf(w) === k; }).slice(0, 3).map(function (w) { return fmt(w.de); });
    var opts = shuffle([core].concat(ds)).map(function (o) { return { html: esc(o), ok: o === core }; });
    return { p: p, toks: toks, idx: idx, pre: m[1], post: m[3], core: core, opts: opts };
  }
  function renderPhrase() {
    var c = cur;
    if (c.i >= c.qs.length) { c.qs.forEach(function (q, k) { c.res[k] = Object.assign({ p: q.p }, c.res[k]); }); return protocol(c); }
    var q = c.qs[c.i], fb = c.fb, body, fbh = "";
    if (c.mode === "build") {
      var slot = q.slot.map(function (b, k) { return '<button class="chip" data-act="unchip" data-i="' + k + '"' + (fb ? " disabled" : "") + ">" + esc(b.t) + "</button>"; }).join("");
      var bank = q.bank.map(function (b) { var used = q.slot.indexOf(b) >= 0; return '<button class="chip' + (used ? " used" : "") + '" data-act="chip" data-id="' + b.id + '"' + (fb || used ? " disabled" : "") + ">" + esc(b.t) + "</button>"; }).join("");
      body = '<div class="qprompt sm">' + esc(q.p.pt) + '</div><div class="slot" aria-label="Dein Satz">' + (slot || '<span class="hint">Tippe die Wörter in der richtigen Reihenfolge …</span>') + '</div><div class="bank">' + bank + '</div>' +
        (fb ? "" : '<div class="btn-row" style="margin-top:0"><button class="btn" data-act="clear">Leeren</button><button class="btn primary" data-act="check"' + (q.slot.length === q.bank.length ? "" : " disabled") + ">Prüfen</button></div>");
      if (fb) fbh = '<div class="fb ' + (fb.ok ? "ok" : "no") + '"><div><div class="st">' + (fb.ok ? "RICHTIG · RELAIS ANGEREGT" : "FEHLER · AUSLÖSUNG") + '</div><div class="ans">' + (fb.ok ? "" : "Richtig: ") + esc(q.p.de) + '</div></div><button class="btn primary" data-act="next" id="next">Weiter ↵</button></div>';
    } else {
      var sent = q.toks.map(function (t, i) { if (i !== q.idx) return esc(t); return esc(q.pre) + '<span class="gap' + (fb ? (fb.ok ? " right" : " wrong") : "") + '">' + (fb ? esc(q.core) : "&nbsp;") + "</span>" + esc(q.post); }).join(" ");
      body = '<div class="cloze">' + sent + '</div><div class="pt muted" style="margin-bottom:18px">' + esc(q.p.pt) + '</div><div class="opts">' + q.opts.map(function (o, k) {
        var cl = fb ? (o.ok ? " right" : fb.pick === k ? " wrong" : "") : "";
        return '<button class="opt' + cl + '" data-act="opt" data-i="' + k + '"' + (fb ? " disabled" : "") + "><kbd>" + (k + 1) + "</kbd><span>" + o.html + "</span></button>";
      }).join("") + "</div>";
      if (fb) fbh = '<div class="fb ' + (fb.ok ? "ok" : "no") + '"><div><div class="st">' + (fb.ok ? "RICHTIG · RELAIS ANGEREGT" : "FEHLER · AUSLÖSUNG") + '</div><div class="ans">' + esc(q.p.de) + '</div></div><button class="btn primary" data-act="next" id="next">Weiter ↵</button></div>';
    }
    app.innerHTML = '<div class="session"><div class="sess-top"><a class="x" href="' + c.back + '" aria-label="Beenden" style="display:grid;place-items:center">✕</a>' + progressBar(c) + '</div><div class="panel qcard"><div class="qlabel">' + esc(c.label) + " · Satz " + (c.i + 1) + "/" + c.qs.length + (c.mode === "build" ? " · Übersetze ins Deutsche" : " · Welches Wort fehlt?") + "</div>" + body + fbh + "</div></div>";
    if (fb) { var nx = document.getElementById("next"); if (nx) nx.focus(); }
  }
  function answerPhrase(ok, extra) {
    var c = cur, q = c.qs[c.i];
    if (c.fb) return;
    S.seen[q.p.de] = 1; S.pbox[q.p.de] = ok ? Math.min(4, pbox(q.p) + 1) : Math.max(0, pbox(q.p) - 1); save(); beep(ok);
    c.res[c.i] = { ok: ok, p: q.p };
    c.fb = Object.assign({ ok: ok }, extra);
    renderPhrase();
  }

  /* ---------- Einstellungen ---------- */
  function settings() {
    app.innerHTML = '<div class="crumbs"><a href="#/">SCHALTWARTE</a> / EINSTELLUNGEN</div><div class="unit-head"><div><div class="tag">PARAMETRIERUNG</div><h1>Einstellungen</h1></div></div><div class="set-grid">' +
      '<div class="panel"><div class="row"><div><b>Relais-Klick</b><div class="muted">Kurze Töne bei richtig / falsch</div></div><input class="switch" type="checkbox" data-set="sound"' + (S.sound ? " checked" : "") + ' aria-label="Ton"></div>' +
      '<div class="row"><div><b>Aussprache</b><div class="muted">Deutsche Sprachausgabe deines Browsers</div></div><input class="switch" type="checkbox" data-set="voice"' + (S.voice ? " checked" : "") + ' aria-label="Aussprache"></div>' +
      '<div class="row"><div><b>Alle Sätze freischalten</b><div class="muted">Sammelschiene B ohne 60 %-Regel öffnen</div></div><input class="switch" type="checkbox" data-set="unlockAll"' + (S.unlockAll ? " checked" : "") + ' aria-label="Alle freischalten"></div></div>' +
      '<div class="panel"><div class="row"><div><b>Lernstand zurücksetzen</b><div class="muted">Löscht alle Fortschritte in diesem Browser</div></div><button class="btn danger" data-act="reset">Zurücksetzen</button></div></div></div>';
  }

  /* ---------- Ereignisse ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-act]");
    if (!t) return;
    var act = t.getAttribute("data-act"), c = cur;
    if (act === "say") { e.stopPropagation(); return say(t.getAttribute("data-t")); }
    if (act === "flip" && c && c.kind === "study") { c.flip = !c.flip; return renderStudy(); }
    if ((act === "good" || act === "again") && c && c.kind === "study") {
      var w = c.q[c.i];
      S.seen[w.de] = 1;
      if (act === "good") S.box[w.de] = Math.max(box(w), 1);
      else { S.box[w.de] = 0; if (!c.again[w.de]) { c.again[w.de] = 1; c.q.push(w); } }
      save(); c.i++; c.flip = false; return renderStudy();
    }
    if (act === "opt" && c) {
      var i = +t.getAttribute("data-i"), q = c.qs[c.i], ok = q.opts[i].ok;
      return c.kind === "quiz" ? answerQuiz(ok, { pick: i }) : answerPhrase(ok, { pick: i });
    }
    if (act === "next" && c) return nextQuestion();
    if (act === "again-session") return route();
    if (act === "chip" && c) { var q2 = c.qs[c.i], b = q2.bank.filter(function (x) { return x.id === +t.getAttribute("data-id"); })[0]; if (b && q2.slot.indexOf(b) < 0) { q2.slot.push(b); renderPhrase(); } return; }
    if (act === "unchip" && c) { c.qs[c.i].slot.splice(+t.getAttribute("data-i"), 1); return renderPhrase(); }
    if (act === "clear" && c) { c.qs[c.i].slot = []; return renderPhrase(); }
    if (act === "check" && c) { var q3 = c.qs[c.i], got = q3.slot.map(function (x) { return x.t; }).join(" "); return answerPhrase(got === q3.p.de, {}); }
    if (act === "reset") { if (confirm("Gesamten Lernstand wirklich löschen?")) { S = Object.assign({}, defaults, { box: {}, pbox: {}, seen: {}, days: [] }); save(); toast("Lernstand zurückgesetzt"); route(); } }
  });
  document.addEventListener("submit", function (e) {
    var f = e.target.closest("[data-form=type]");
    if (!f || !cur) return;
    e.preventDefault();
    var q = cur.qs[cur.i], val = f.querySelector("input").value;
    if (!val.trim()) return;
    answerQuiz(norm(val) === norm(q.w.de), { val: val });
  });
  document.addEventListener("change", function (e) {
    var k = e.target.getAttribute && e.target.getAttribute("data-set");
    if (!k) return;
    S[k] = e.target.checked; save();
    if (k === "unlockAll") toast(S.unlockAll ? "Sätze freigeschaltet" : "60 %-Regel aktiv");
  });
  document.addEventListener("keydown", function (e) {
    var c = cur; if (!c) return;
    var typing = e.target && e.target.tagName === "INPUT";
    if (c.kind === "study") {
      if (e.key === " " && !typing) { e.preventDefault(); c.flip = !c.flip; renderStudy(); }
      else if (e.key === "1") { var a = document.querySelector("[data-act=again]"); if (a) a.click(); }
      else if (e.key === "2") { var g = document.querySelector("[data-act=good]"); if (g) g.click(); }
      return;
    }
    if (typing) return;
    if (/^[1-4]$/.test(e.key)) { var o = document.querySelectorAll(".opt:not([disabled])")[+e.key - 1]; if (o) o.click(); }
    else if (e.key === "Enter" && c.fb && e.target.tagName !== "BUTTON") { e.preventDefault(); nextQuestion(); }
  });

  route();
})();
