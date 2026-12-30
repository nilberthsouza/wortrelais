/* Wortrelais – App-Logik (Vanilla JS, ohne Build-Schritt) · mehrsprachig: Deutsch / 日本語 */
(function () {
  "use strict";
  var app = document.getElementById("app");

  /* ---------- Sprachen ---------- */
  var LANGS = {
    de: { name: "Deutsch", short: "DE", data: window.DATA_DE, speech: "de-DE", key: "wortrelais.v1" },
    ja: { name: "日本語", short: "JA", data: window.DATA_JA, speech: "ja-JP", key: "wortrelais.v1.ja" }
  };
  var LANG_KEY = "wortrelais.lang";
  function pickLang() {
    var q = (location.search.match(/[?&]lang=(\w+)/) || [])[1];
    var s = null; try { s = localStorage.getItem(LANG_KEY); } catch (e) { /* privat */ }
    var l = q || s || "de";
    return LANGS[l] ? l : "de";
  }
  var lang = pickLang();
  var isJa = function () { return lang === "ja"; };

  /* ---------- Oberflächentexte ---------- */
  var L = {
    de: {
      nav_home: "Schaltwarte", nav_review: "Wiederholung", nav_settings: "Einstellungen",
      foot: "Wortrelais · Fachdeutsch für Netzschutz & Energietechnik · Lernstand bleibt lokal im Browser",
      eyebrow: "Fachdeutsch · Energietechnik · Netzschutz",
      h1: "Erst die <em>Wörter</em>,<br>dann die Sätze.",
      intro: "Vocabulário e frases de alemão técnico para sistemas elétricos de potência, proteção e engenharia elétrica. A Fase 1 fecha o vocabulário; a Fase 2 destrava as frases.",
      cta_first: "Zur ersten Einheit →", cta_review: "Wiederholung starten",
      face_aux: "Hilfsspannung 24–60 V DC", k_words: "Wörter sitzen", k_sents: "Sätze sitzen", k_days: "Betriebstage",
      led_run: "BETRIEB", led_free: "SÄTZE FREI", led_fault: "STÖRUNG",
      busA: "Sammelschiene A", busB: "Sammelschiene B", tagA: "PHASE 1 · VOKABELN", tagB: "PHASE 2 · SÄTZE",
      busA_n: function (n, u) { return n + " Wörter in " + u + " Schaltfeldern"; },
      busB_n: function (n) { return n + " Sätze · schaltet nach 60 % Vokabeln frei"; },
      words_n: function (n) { return n + " Wörter"; }, sents_n: function (n) { return n + " Sätze"; },
      mastery: "Beherrschung",
      locked: function (c, p) { return "▮ gesperrt · " + c + " zu 60 % sitzen lassen (" + p + " %)"; },
      crumb_home: "SCHALTWARTE", crumb_set: "EINSTELLUNGEN", tag_vocab: "VOKABELN", tag_phr: "SÄTZE",
      btn_cards: "Karteikarten", btn_exam: "Prüfung starten →", btn_build: "Satzbau →", btn_cloze: "Lückentext",
      th_word: "Deutsch", th_x: "Plural", th_pt: "Português", th_lvl: "Stufe", verb: "Verb", plp: "Pl. ",
      lvl: function (b) { return "Stufe " + b + " von 4"; },
      study: "Karteikarten", study_done: "Durchgang abgeschlossen", study_done_p: "Jetzt prüfen, damit die Wörter wirklich sitzen.",
      to_list: "Zur Liste", front: "Deutsch", flip_hint: "TIPPEN ZUM UMDREHEN · LEERTASTE", again: "Nochmal", good: "Sitzt",
      aria_flip: "Karte umdrehen", aria_say: "Aussprache", aria_end: "Beenden",
      back_info: function (w) { return w.noun ? "Artikel: " + w.art + " · Plural: " + w.pl : "Verb"; },
      q_mean: "Was bedeutet …?", q_to: "Wie heißt das auf Deutsch?", q_read: "Welcher Artikel?",
      q_type: function (w) { return "Auf Deutsch tippen" + (w.noun ? " (mit oder ohne Artikel)" : ""); },
      ph_type: "Deutsch …", check: "Prüfen", q_n: "Frage",
      ok_st: "RICHTIG · RELAIS ANGEREGT", no_st: "FEHLER · AUSLÖSUNG", right: "Richtig: ", next: "Weiter ↵",
      rev_label: "Wiederholung", rev_h: "Noch nichts zu wiederholen",
      rev_p: "Schließe zuerst Karteikarten oder eine Prüfung ab. Danach sammelt die Wiederholung alle Wörter, die noch nicht fest sitzen.",
      to_home: "Zur Schaltwarte",
      proto: "Prüfprotokoll", p_nr: "Protokoll-Nr.", p_date: "Datum", p_res: "Ergebnis", p_days: "Betriebstage in Folge",
      pass: "BESTANDEN", fail: "NACHPRÜFEN", recheck: "Nachprüfen", again_btn: "Nochmal →",
      mode_build: "Satzbau", mode_cloze: "Lückentext", sent: "Satz", to_lang: "Übersetze ins Deutsche", which: "Welches Wort fehlt?",
      your: "Dein Satz", slot_hint: "Tippe die Wörter in der richtigen Reihenfolge …", clear: "Leeren",
      set_tag: "PARAMETRIERUNG", set_h: "Einstellungen",
      s_sound: "Relais-Klick", s_sound_d: "Kurze Töne bei richtig / falsch",
      s_voice: "Aussprache", s_voice_d: "Deutsche Sprachausgabe deines Browsers",
      s_unlock: "Alle Sätze freischalten", s_unlock_d: "Sammelschiene B ohne 60 %-Regel öffnen",
      s_reset: "Lernstand zurücksetzen", s_reset_d: "Löscht alle Fortschritte dieser Sprache in diesem Browser", s_reset_b: "Zurücksetzen",
      confirm: "Gesamten Lernstand dieser Sprache wirklich löschen?", t_reset: "Lernstand zurückgesetzt",
      t_un_on: "Sätze freigeschaltet", t_un_off: "60 %-Regel aktiv",
      menu_title: "Sprache"
    },
    ja: {
      nav_home: "制御室", nav_review: "復習", nav_settings: "設定",
      foot: "Wortrelais · 電力保護・エネルギー技術の専門日本語 · 学習記録はこのブラウザ内だけに保存されます",
      eyebrow: "専門日本語 · 電力技術 · 系統保護",
      h1: "まず<em>単語</em>、<br>それから<em>文</em>。",
      intro: "Vocabulário e frases de japonês técnico para sistemas elétricos de potência, proteção e engenharia elétrica. A Fase 1 fecha o vocabulário; a Fase 2 destrava as frases. Cada palavra vem com kanji, leitura em kana e romaji.",
      cta_first: "最初のユニットへ →", cta_review: "復習を始める",
      face_aux: "補助電源 24–60 V DC", k_words: "定着した単語", k_sents: "定着した文", k_days: "連続稼働日",
      led_run: "稼働", led_free: "文 解放", led_fault: "異常",
      busA: "母線 A", busB: "母線 B", tagA: "フェーズ1 · 単語", tagB: "フェーズ2 · 文",
      busA_n: function (n, u) { return u + "盤・" + n + "語"; },
      busB_n: function (n) { return n + "文 · 単語60%で解放"; },
      words_n: function (n) { return n + "語"; }, sents_n: function (n) { return n + "文"; },
      mastery: "習熟度",
      locked: function (c, p) { return "▮ ロック中 · " + c + " を60%定着させる (" + p + "%)"; },
      crumb_home: "制御室", crumb_set: "設定", tag_vocab: "単語", tag_phr: "文",
      btn_cards: "フラッシュカード", btn_exam: "試験を始める →", btn_build: "文づくり →", btn_cloze: "穴埋め",
      th_word: "日本語", th_x: "ローマ字", th_pt: "Português", th_lvl: "レベル", verb: "", plp: "",
      lvl: function (b) { return "レベル " + b + " / 4"; },
      study: "フラッシュカード", study_done: "一巡しました", study_done_p: "試験で定着を確かめましょう。",
      to_list: "一覧へ", front: "日本語", flip_hint: "タップで裏返す · スペースキー", again: "もう一度", good: "覚えた",
      aria_flip: "カードを裏返す", aria_say: "発音", aria_end: "終了",
      back_info: function (w) { return "読み: " + w.rd + " · " + w.rom; },
      q_mean: "意味は？", q_to: "日本語では？", q_read: "正しい読みは？",
      q_type: function () { return "日本語で入力（漢字・かな・ローマ字）"; },
      ph_type: "日本語 …", check: "確認", q_n: "問",
      ok_st: "正解 · リレー動作", no_st: "誤り · トリップ", right: "正解: ", next: "次へ ↵",
      rev_label: "復習", rev_h: "まだ復習する単語がありません",
      rev_p: "先にフラッシュカードか試験を終えてください。定着していない単語が復習にたまります。",
      to_home: "制御室へ",
      proto: "試験成績書", p_nr: "成績書番号", p_date: "日付", p_res: "結果", p_days: "連続稼働日数",
      pass: "合格", fail: "要再試験", recheck: "要復習", again_btn: "もう一度 →",
      mode_build: "文づくり", mode_cloze: "穴埋め", sent: "文", to_lang: "日本語に訳そう", which: "入る語は？",
      your: "あなたの文", slot_hint: "正しい順にタップしてください …", clear: "クリア",
      set_tag: "パラメータ設定", set_h: "設定",
      s_sound: "リレー音", s_sound_d: "正解・不正解で短い音を鳴らす",
      s_voice: "発音", s_voice_d: "ブラウザの日本語音声を使う",
      s_unlock: "すべての文を解放", s_unlock_d: "60%ルールなしで母線Bを開く",
      s_reset: "学習記録をリセット", s_reset_d: "この言語の記録をこのブラウザから削除します", s_reset_b: "リセット",
      confirm: "この言語の学習記録を本当に削除しますか？", t_reset: "学習記録をリセットしました",
      t_un_on: "文を解放しました", t_un_off: "60%ルールを有効にしました",
      menu_title: "言語"
    }
  };
  function t(k) {
    var v = L[lang][k]; if (v === undefined) v = L.de[k];
    return typeof v === "function" ? v.apply(null, Array.prototype.slice.call(arguments, 1)) : v;
  }

  /* ---------- Zustand ---------- */
  var defaults = { box: {}, pbox: {}, seen: {}, days: [], unlockAll: false, sound: true, voice: true };
  var S, D, W, P, VU, PU, SEP;
  function load() {
    try { return Object.assign({}, defaults, JSON.parse(localStorage.getItem(LANGS[lang].key) || "{}")); }
    catch (e) { return Object.assign({}, defaults); }
  }
  function save() { try { localStorage.setItem(LANGS[lang].key, JSON.stringify(S)); } catch (e) { /* privat */ } }

  /* ---------- Romaji (aus Kana berechnet) ---------- */
  var KANA = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ";
  var ROM = "a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wo n ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po".split(" ");
  var KMAP = {}; for (var ki = 0; ki < KANA.length; ki++) KMAP[KANA[ki]] = ROM[ki];
  var YSTEM = { "き": "ky", "し": "sh", "ち": "ch", "に": "ny", "ひ": "hy", "み": "my", "り": "ry", "ぎ": "gy", "じ": "j", "ぢ": "j", "び": "by", "ぴ": "py" };
  var SMALL = { "ゃ": "a", "ゅ": "u", "ょ": "o" };
  function toHira(s) { return s.replace(/[\u30A1-\u30F6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); }); }
  function toRomaji(kana) {
    var s = toHira(kana), out = "", i = 0, dbl = false;
    while (i < s.length) {
      var c = s[i], n = s[i + 1], r;
      if (c === "っ") { dbl = true; i++; continue; }
      if (c === "ー") { out += out.slice(-1); i++; continue; }
      if (YSTEM[c] && SMALL[n]) { r = YSTEM[c] + (/^(sh|ch|j)$/.test(YSTEM[c]) ? "" : "") + SMALL[n]; i += 2; }
      else { r = KMAP[c] !== undefined ? KMAP[c] : c; i++; }
      if (dbl) { r = (r.indexOf("ch") === 0 ? "t" : r[0]) + r; dbl = false; }
      out += r;
    }
    return out;
  }
  function romNorm(s) {
    return s.toLowerCase().replace(/[^a-z]/g, "").replace(/tch/g, "cch")
      .replace(/shi/g, "si").replace(/chi/g, "ti").replace(/tsu/g, "tu").replace(/sha/g, "sya").replace(/shu/g, "syu").replace(/sho/g, "syo")
      .replace(/cha/g, "tya").replace(/chu/g, "tyu").replace(/cho/g, "tyo").replace(/ja/g, "zya").replace(/ju/g, "zyu").replace(/jo/g, "zyo")
      .replace(/ji/g, "zi").replace(/fu/g, "hu").replace(/cc/g, "tt");
  }
  function kanaNorm(s) { return toHira(s).replace(/[\s・]/g, ""); }

  /* ---------- Daten aufbereiten ---------- */
  function setup(l) {
    lang = l; D = LANGS[l].data; S = load(); W = []; P = []; VU = {}; PU = {};
    SEP = l === "ja" ? "" : " ";
    D.vocab.forEach(function (u) {
      VU[u.id] = u;
      u.list = u.words.map(function (r) {
        var w = l === "ja"
          ? { unit: u.id, fw: r[0], art: "", pl: "", rd: r[1], pt: r[2], note: r[3] || "", noun: false, rom: toRomaji(r[1]) }
          : { unit: u.id, fw: r[1], art: r[0], pl: r[2], rd: "", pt: r[3], note: r[4] || "", noun: r[0] !== "", rom: "" };
        W.push(w); return w;
      });
    });
    D.phrases.forEach(function (u) {
      PU[u.id] = u;
      u.list = u.items.map(function (r) {
        var toks = r[0].split(" ");
        var p = { unit: u.id, toks: toks, fw: toks.join(SEP), pt: r[1] };
        P.push(p); return p;
      });
    });
  }

  /* ---------- Helfer ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function pad(n, l) { return String(n).padStart(l, "0"); }
  function box(w) { return S.box[w.fw] || 0; }
  function pbox(p) { return S.pbox[p.fw] || 0; }
  function artHtml(w) { return w.art ? '<span class="art ' + w.art + '">' + w.art + "</span>" : ""; }
  function wordHtml(w) {
    if (isJa()) return w.rd !== w.fw ? "<ruby>" + esc(w.fw) + "<rt>" + esc(w.rd) + "</rt></ruby>" : esc(w.fw);
    return artHtml(w) + esc(w.fw);
  }
  function speakText(w) { return isJa() ? w.rd : (w.art ? w.art + " " : "") + w.fw; }
  function deNorm(s) {
    return s.toLowerCase().replace(/^(der|die|das)\s+/, "").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z]/g, "");
  }
  function typedOk(val, w) {
    if (!isJa()) return deNorm(val) === deNorm(w.fw);
    return val.trim() === w.fw || kanaNorm(val) === kanaNorm(w.rd) || romNorm(val) === romNorm(w.rom);
  }
  function today() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1, 2) + "-" + pad(d.getDate(), 2); }
  function markDay() { var k = today(); if (S.days.indexOf(k) < 0) S.days.push(k); }
  function streak() {
    var n = 0, d = new Date();
    function key(x) { return x.getFullYear() + "-" + pad(x.getMonth() + 1, 2) + "-" + pad(x.getDate(), 2); }
    if (S.days.indexOf(key(d)) < 0) d.setDate(d.getDate() - 1);
    while (S.days.indexOf(key(d)) >= 0) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function unitMastery(u) { return u.list.reduce(function (a, w) { return a + box(w); }, 0) / (u.list.length * 4); }
  function unitSolid(u) { return u.list.filter(function (w) { return box(w) >= 2; }).length / u.list.length; }
  function phraseMastery(u) { return u.list.reduce(function (a, p) { return a + pbox(p); }, 0) / (u.list.length * 4); }
  function unlocked(pu) { return S.unlockAll || unitSolid(VU[pu.needs]) >= 0.6; }

  /* ---------- Ton & Sprache ---------- */
  var actx = null;
  function beep(ok) {
    if (!S.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain(), tt = actx.currentTime;
      o.type = ok ? "square" : "sawtooth";
      o.frequency.setValueAtTime(ok ? 880 : 140, tt);
      if (ok) o.frequency.setValueAtTime(1320, tt + 0.06);
      g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(0.06, tt + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, tt + (ok ? 0.16 : 0.32));
      o.connect(g); g.connect(actx.destination); o.start(tt); o.stop(tt + 0.34);
    } catch (e) { /* ignorieren */ }
  }
  function say(text) {
    if (!S.voice || !("speechSynthesis" in window)) return;
    try {
      speechSynthesis.cancel();
      var code = LANGS[lang].speech, u = new SpeechSynthesisUtterance(text); u.lang = code; u.rate = 0.9;
      var v = speechSynthesis.getVoices().filter(function (x) { return x.lang && x.lang.toLowerCase().indexOf(code.slice(0, 2)) === 0; })[0];
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) { /* ignorieren */ }
  }
  function toast(msg) {
    var el = document.createElement("div"); el.className = "toast"; el.textContent = msg; document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2200);
  }
  function sayBtn(txt) { return '<button class="say" data-act="say" data-t="' + esc(txt) + '" aria-label="' + t("aria_say") + '">♪</button>'; }

  /* ---------- Kopfzeile & Sprachmenü ---------- */
  function chrome() {
    document.documentElement.setAttribute("data-lang", lang);
    document.querySelector("[data-nav=home]").textContent = t("nav_home");
    document.querySelector("[data-nav=review]").textContent = t("nav_review");
    document.querySelector("[data-nav=settings]").textContent = t("nav_settings");
    document.getElementById("foot").textContent = t("foot");
    document.getElementById("langcur").textContent = LANGS[lang].name;
    document.getElementById("langlist").innerHTML = Object.keys(LANGS).map(function (k) {
      return '<li><button type="button" data-lang="' + k + '"' + (k === lang ? ' class="on" aria-current="true"' : "") + '><b>' + LANGS[k].short + "</b><span>" + LANGS[k].name + "</span></button></li>";
    }).join("");
    document.getElementById("langmenu").removeAttribute("open");
  }
  function switchLang(l) {
    if (!LANGS[l] || l === lang) { document.getElementById("langmenu").removeAttribute("open"); return; }
    try { localStorage.setItem(LANG_KEY, l); } catch (e) { /* privat */ }
    setup(l); chrome();
    if (location.hash && location.hash !== "#/") location.hash = "#/"; else route();
  }

  /* ---------- Router ---------- */
  var cur = null;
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

  /* ---------- Startseite ---------- */
  function strip(list, getBox) { return '<div class="strip" aria-hidden="true">' + list.map(function (x) { return '<i class="l' + getBox(x) + '"></i>'; }).join("") + "</div>"; }
  function home() {
    var solidW = W.filter(function (w) { return box(w) >= 2; }).length;
    var solidP = P.filter(function (p) { return pbox(p) >= 2; }).length;
    var anyP = D.phrases.some(unlocked);
    var weak = W.filter(function (w) { return S.seen[w.fw] && box(w) === 0; }).length;
    var vb = D.vocab.map(function (u) {
      var m = Math.round(unitMastery(u) * 100), started = u.list.some(function (w) { return S.seen[w.fw]; });
      return '<a class="bay v' + (started ? " on" : "") + '" href="#/unit/' + u.id + '"><div class="code"><span>' + u.code + "</span><span>" + t("words_n", u.list.length) + "</span></div><h3>" + esc(u.title) + '</h3><div class="sub">' + esc(u.pt) + "</div>" + strip(u.list, box) + '<div class="meta"><span>' + t("mastery") + "</span><span>" + m + " %</span></div></a>";
    }).join("");
    var pb = D.phrases.map(function (u) {
      var open = unlocked(u), m = Math.round(phraseMastery(u) * 100), need = VU[u.needs];
      var started = u.list.some(function (p) { return S.seen[p.fw]; });
      var inner = '<div class="code"><span>' + u.code + "</span><span>" + t("sents_n", u.list.length) + "</span></div><h3>" + esc(u.title) + '</h3><div class="sub">' + esc(u.pt) + "</div>" + strip(u.list, pbox) +
        (open ? '<div class="meta"><span>' + t("mastery") + "</span><span>" + m + " %</span></div>" : '<div class="lockmsg">' + t("locked", need.code, Math.round(unitSolid(need) * 100)) + "</div>");
      return open ? '<a class="bay p' + (started ? " on" : "") + '" href="#/unit/' + u.id + '">' + inner + "</a>" : '<div class="bay p locked" aria-disabled="true">' + inner + "</div>";
    }).join("");
    app.innerHTML =
      '<section class="hero"><div class="copy"><span class="eyebrow">' + t("eyebrow") + "</span><h1>" + t("h1") + "</h1><p>" + t("intro") + "</p>" +
      '<div class="cta-row"><a class="btn primary" href="#/unit/v1">' + t("cta_first") + '</a><a class="btn" href="#/review">' + t("cta_review") + "</a></div></div>" +
      '<div class="panel face"><div class="face-head"><span class="model">WR-7SJ · ' + (isJa() ? "保護リレー" : "ZEIT-SCHUTZ") + "</span><span>" + t("face_aux") + "</span></div>" +
      '<div class="readouts"><div class="seg"><div class="v">' + pad(solidW, 3) + '</div><div class="k">' + t("k_words") + '</div></div><div class="seg"><div class="v">' + pad(solidP, 3) + '</div><div class="k">' + t("k_sents") + '</div></div><div class="seg"><div class="v">' + pad(streak(), 3) + '</div><div class="k">' + t("k_days") + "</div></div></div>" +
      '<div class="leds"><span class="led on"><i></i>' + t("led_run") + '</span><span class="led amb' + (anyP ? " on" : "") + '"><i></i>' + t("led_free") + '</span><span class="led red' + (weak ? " on" : "") + '"><i></i>' + t("led_fault") + (weak ? " (" + weak + ")" : "") + "</span></div></div></section>" +
      '<section class="bus"><div class="bus-head"><h2>' + t("busA") + "<small>" + t("tagA") + '</small></h2><span class="muted">' + t("busA_n", W.length, D.vocab.length) + '</span></div><div class="busbar"></div><div class="bays">' + vb + "</div></section>" +
      '<section class="bus"><div class="bus-head"><h2>' + t("busB") + "<small>" + t("tagB") + '</small></h2><span class="muted">' + t("busB_n", P.length) + '</span></div><div class="busbar b"></div><div class="bays">' + pb + "</div></section>";
  }

  /* ---------- Einheit: Vokabeln ---------- */
  function vocabUnit(u) {
    var rows = u.list.map(function (w) {
      var b = box(w);
      var mini = '<span class="mini" title="' + t("lvl", b) + '">' + [1, 2, 3, 4].map(function (k) { return '<i class="' + (b >= k ? "f" + (b === 4 ? " full" : "") : "") + '"></i>'; }).join("") + "</span>";
      var x = isJa() ? '<span class="pl">' + esc(w.rom) + "</span>" : '<span class="pl">' + (w.noun ? t("plp") + esc(w.pl) : t("verb")) + "</span>";
      return '<tr><td><div style="display:flex;gap:10px;align-items:center">' + sayBtn(speakText(w)) + '<div><span class="de">' + wordHtml(w) + "</span>" + (w.note ? '<span class="note">' + esc(w.note) + "</span>" : "") + "</div></div></td><td>" + x + "</td><td>" + esc(w.pt) + "</td><td>" + mini + "</td></tr>";
    }).join("");
    app.innerHTML =
      '<div class="crumbs"><a href="#/">' + t("crumb_home") + "</a> / " + u.code + "</div>" +
      '<div class="unit-head"><div><div class="tag">' + u.code + " · " + t("tag_vocab") + "</div><h1>" + esc(u.title) + '</h1><div class="muted">' + esc(u.pt) + '</div></div><div class="actions"><a class="btn" href="#/study/' + u.id + '">' + t("btn_cards") + '</a><a class="btn primary" href="#/quiz/' + u.id + '">' + t("btn_exam") + "</a></div></div>" +
      '<div class="panel"><table class="table"><thead><tr><th>' + t("th_word") + "</th><th>" + t("th_x") + "</th><th>" + t("th_pt") + "</th><th>" + t("th_lvl") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
    window.scrollTo(0, 0);
  }

  /* ---------- Einheit: Sätze ---------- */
  function phraseUnit(u) {
    var items = u.list.map(function (p, i) {
      return '<li><span class="n">' + pad(i + 1, 2) + "</span>" + sayBtn(p.fw) + '<div><div class="de">' + esc(p.fw) + '</div><div class="pt">' + esc(p.pt) + "</div></div></li>";
    }).join("");
    app.innerHTML =
      '<div class="crumbs"><a href="#/">' + t("crumb_home") + "</a> / " + u.code + "</div>" +
      '<div class="unit-head"><div><div class="tag">' + u.code + " · " + t("tag_phr") + "</div><h1>" + esc(u.title) + '</h1><div class="muted">' + esc(u.pt) + '</div></div><div class="actions"><a class="btn primary" href="#/build/' + u.id + '">' + t("btn_build") + '</a><a class="btn" href="#/cloze/' + u.id + '">' + t("btn_cloze") + "</a></div></div>" +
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
      app.innerHTML = '<div class="session"><div class="panel qcard" style="text-align:center"><div class="qlabel">' + t("study") + " · " + u.code + '</div><h2 style="margin-bottom:10px">' + t("study_done") + '</h2><p class="muted">' + t("study_done_p") + '</p><div class="cta-row" style="justify-content:center"><a class="btn primary" href="#/quiz/' + u.id + '">' + t("btn_exam") + '</a><a class="btn" href="#/unit/' + u.id + '">' + t("to_list") + "</a></div></div></div>";
      return;
    }
    var w = c.q[c.i];
    var prog = c.q.map(function (_, k) { return '<i class="' + (k < c.i ? "ok" : k === c.i ? "cur" : "") + '"></i>'; }).join("");
    app.innerHTML =
      '<div class="session"><div class="sess-top"><a class="x" href="#/unit/' + u.id + '" aria-label="' + t("aria_end") + '" style="display:grid;place-items:center">✕</a><div class="progress">' + prog + "</div></div>" +
      '<div class="flash"><div class="panel flipper' + (c.flip ? " flip" : "") + '" data-act="flip" role="button" tabindex="0" aria-label="' + t("aria_flip") + '">' +
      '<div class="face-s"><div class="qlabel">' + t("front") + " · " + u.code + '</div><div class="big">' + wordHtml(w) + "</div>" + sayBtn(speakText(w)) + '<div class="hint">' + t("flip_hint") + "</div></div>" +
      '<div class="face-s back"><div class="qlabel">Português</div><div class="big">' + esc(w.pt) + '</div><div class="pl">' + esc(t("back_info", w)) + "</div>" + (w.note ? '<span class="note">' + esc(w.note) + "</span>" : "") + "</div></div></div>" +
      '<div class="btn-row"><button class="btn again" data-act="again">' + t("again") + ' <kbd class="hint">1</kbd></button><button class="btn good" data-act="good">' + t("good") + ' <kbd class="hint">2</kbd></button></div></div>';
    if (!c.flip) say(speakText(w));
  }

  /* ---------- Prüfung (Wörter) ---------- */
  function distract(w, field) {
    var pool = shuffle(VU[w.unit].list.filter(function (x) { return x !== w && x[field] !== w[field] && x.noun === w.noun; }));
    if (pool.length < 3) pool = pool.concat(shuffle(W.filter(function (x) { return x !== w && x[field] !== w[field] && pool.indexOf(x) < 0; })));
    return pool.slice(0, 3);
  }
  function makeQuestion(w) {
    var b = box(w), types, canRead = isJa() ? w.rd !== w.fw : w.noun;
    if (b <= 1) types = canRead ? ["fw2pt", "fw2pt", "read"] : ["fw2pt"];
    else if (b === 2) types = canRead ? ["pt2fw", "fw2pt", "read"] : ["pt2fw", "fw2pt"];
    else types = ["type", "pt2fw", "type"];
    var type = types[Math.floor(Math.random() * types.length)];
    var q = { w: w, type: type };
    if (type === "fw2pt") {
      q.prompt = '<span class="de">' + wordHtml(w) + "</span>"; q.label = t("q_mean");
      q.opts = shuffle([w].concat(distract(w, "pt"))).map(function (x) { return { html: esc(x.pt), ok: x === w }; });
      q.answer = esc(w.pt);
    } else if (type === "pt2fw") {
      q.prompt = esc(w.pt); q.label = t("q_to");
      q.opts = shuffle([w].concat(distract(w, "fw"))).map(function (x) { return { html: wordHtml(x), ok: x === w }; });
      q.answer = wordHtml(w);
    } else if (type === "read") {
      q.prompt = esc(w.fw); q.label = t("q_read");
      if (isJa()) {
        q.opts = shuffle([w].concat(distract(w, "rd"))).map(function (x) { return { html: esc(x.rd), ok: x === w }; });
      } else {
        q.three = true; q.opts = ["der", "die", "das"].map(function (a) { return { html: a, ok: a === w.art }; });
      }
      q.answer = wordHtml(w);
    } else {
      q.prompt = esc(w.pt); q.label = t("q_type", w); q.typed = true;
      q.answer = wordHtml(w) + (isJa() ? ' <span class="pl">· ' + esc(w.rom) + "</span>" : "");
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
    cur = { kind: "quiz", label: label, back: back, qs: pickWeighted(list, 10).map(makeQuestion), i: 0, res: [], fb: null };
    renderQuiz();
  }
  function startReview() {
    var pool = W.filter(function (w) { return S.seen[w.fw] && box(w) < 4; });
    if (pool.length < 4) {
      app.innerHTML = '<div class="session"><div class="panel empty"><h2>' + t("rev_h") + "</h2><p>" + t("rev_p") + '</p><a class="btn primary" href="#/">' + t("to_home") + "</a></div></div>";
      return;
    }
    startQuiz(pool, t("rev_label"), "#/");
  }
  function progressBar(c) {
    return '<div class="progress">' + c.qs.map(function (_, k) { var r = c.res[k]; return '<i class="' + (r ? (r.ok ? "ok" : "bad") : k === c.i ? "cur" : "") + '"></i>'; }).join("") + "</div>";
  }
  function fbHtml(fb, answerHtml) {
    return '<div class="fb ' + (fb.ok ? "ok" : "no") + '"><div><div class="st">' + t(fb.ok ? "ok_st" : "no_st") + '</div><div class="ans">' + (fb.ok ? "" : t("right")) + answerHtml + '</div></div><button class="btn primary" data-act="next" id="next">' + t("next") + "</button></div>";
  }
  function optsHtml(q, fb, kbd) {
    return '<div class="opts' + (q.three ? " three" : "") + '">' + q.opts.map(function (o, k) {
      var cl = fb ? (o.ok ? " right" : fb.pick === k ? " wrong" : "") : "";
      return '<button class="opt' + cl + '" data-act="opt" data-i="' + k + '"' + (fb ? " disabled" : "") + ">" + (kbd ? "<kbd>" + (k + 1) + "</kbd>" : "") + "<span>" + o.html + "</span></button>";
    }).join("") + "</div>";
  }
  function renderQuiz() {
    var c = cur;
    if (c.i >= c.qs.length) return protocol(c);
    var q = c.qs[c.i], fb = c.fb, body;
    if (q.typed) {
      body = '<form class="typebox" data-form="type"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + t("ph_type") + '"' + (fb ? ' value="' + esc(fb.val) + '" disabled' : "") + '><button class="btn primary" type="submit"' + (fb ? " disabled" : "") + ">" + t("check") + "</button></form>";
    } else body = optsHtml(q, fb, !q.three);
    var small = q.type === "pt2fw" || q.type === "type";
    var withSay = q.type === "fw2pt" || q.type === "read";
    app.innerHTML = '<div class="session"><div class="sess-top"><a class="x" href="' + c.back + '" aria-label="' + t("aria_end") + '" style="display:grid;place-items:center">✕</a>' + progressBar(c) + '</div><div class="panel qcard"><div class="qlabel">' + esc(c.label) + " · " + t("q_n") + " " + (c.i + 1) + "/" + c.qs.length + " · " + q.label + '</div><div class="qprompt' + (small ? " sm" : "") + '">' + q.prompt + (withSay ? sayBtn(speakText(q.w)) : "") + "</div>" + body + (fb ? fbHtml(fb, q.answer) : "") + "</div></div>";
    if (fb) { var nx = document.getElementById("next"); if (nx) nx.focus(); }
    else if (q.typed) document.getElementById("ans").focus();
  }
  function record(w, ok) { S.seen[w.fw] = 1; S.box[w.fw] = ok ? Math.min(4, box(w) + 1) : Math.max(0, box(w) - 1); }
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
    var nr = "WR-" + (isJa() ? "J-" : "") + today().replace(/-/g, "") + "-" + pad(Math.floor(Math.random() * 900) + 100, 3);
    var miss = missed.length ? '<h3 style="margin-top:20px;font-size:15px" class="eyebrow">' + t("recheck") + '</h3><ul class="missed">' + missed.map(function (r) { return "<li><span>" + (r.w ? wordHtml(r.w) : esc(r.p.fw)) + '</span><span class="muted">' + esc(r.w ? r.w.pt : r.p.pt) + "</span></li>"; }).join("") + "</ul>" : "";
    app.innerHTML = '<div class="protocol panel"><div class="eyebrow">' + t("proto") + '</div><h1 style="margin:6px 0 4px">' + esc(c.label) + '</h1><div class="title-block"><div><small>' + t("p_nr") + "</small><b>" + nr + "</b></div><div><small>" + t("p_date") + "</small><b>" + today() + "</b></div><div><small>" + t("p_res") + "</small><b>" + okN + " / " + tot + "</b></div><div><small>" + t("p_days") + "</small><b>" + streak() + "</b></div></div>" +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap"><span class="stamp ' + (pass ? "ok" : "no") + '">' + t(pass ? "pass" : "fail") + '</span><div class="actions"><a class="btn" href="' + c.back + '">' + t("to_list") + '</a><button class="btn primary" data-act="again-session">' + t("again_btn") + "</button></div></div>" + miss + "</div>";
  }

  /* ---------- Sätze ---------- */
  function startPhrase(u, mode) {
    var qs = shuffle(u.list).map(function (p) { return mode === "build" ? makeBuild(p) : makeCloze(p, u); });
    cur = { kind: mode, u: u, label: u.code + " · " + t(mode === "build" ? "mode_build" : "mode_cloze"), back: "#/unit/" + u.id, qs: qs, i: 0, res: [], fb: null, mode: mode };
    renderPhrase();
  }
  function makeBuild(p) {
    var bank, tries = 0;
    do { bank = shuffle(p.toks.map(function (tk, i) { return { t: tk, id: i }; })); tries++; } while (bank.map(function (b) { return b.t; }).join(SEP) === p.fw && tries < 6);
    return { p: p, bank: bank, slot: [] };
  }
  var PUNCT = /^([„"“(]*)(.*?)([.,:;?!"“”)]*)$/;
  function makeCloze(p, u) {
    var idx, pre = "", post = "", core, base = null;
    if (isJa()) {
      var cands = [];
      p.toks.forEach(function (tk, i) {
        var best = null;
        W.forEach(function (w) { if (tk.indexOf(w.fw) === 0 && (!best || w.fw.length > best.fw.length)) best = w; });
        if (best) cands.push({ i: i, w: best });
      });
      if (cands.length) { var pk = cands[Math.floor(Math.random() * cands.length)]; idx = pk.i; base = pk.w; core = base.fw; post = p.toks[idx].slice(core.length); }
      else { idx = 0; core = p.toks[0]; }
      var same = shuffle(W.filter(function (w) { return w.fw !== core && w.unit === (base ? base.unit : u.needs); })), rest = shuffle(W.filter(function (w) { return w.fw !== core; }));
      var ds = same.concat(rest).filter(function (w, k, a) { return a.indexOf(w) === k; }).slice(0, 3).map(function (w) { return w.fw; });
      return { p: p, idx: idx, pre: pre, post: post, core: core, opts: shuffle([core].concat(ds)).map(function (o) { return { html: esc(o), ok: o === core }; }) };
    }
    var known = {};
    W.forEach(function (w) { known[w.fw.toLowerCase()] = w; });
    var cs = [];
    p.toks.forEach(function (tk, i) { var m = tk.match(PUNCT); if (m && known[m[2].toLowerCase()]) cs.push(i); });
    if (cs.length) idx = cs[Math.floor(Math.random() * cs.length)];
    else { idx = 0; p.toks.forEach(function (tk, i) { if (tk.length > p.toks[idx].length) idx = i; }); }
    var mm = p.toks[idx].match(PUNCT); core = mm[2]; pre = mm[1]; post = mm[3]; base = known[core.toLowerCase()];
    var cap = /^[A-ZÄÖÜ]/.test(core);
    function fmt(s) { return cap ? s.charAt(0).toUpperCase() + s.slice(1) : s.charAt(0).toLowerCase() + s.slice(1); }
    var pool = W.filter(function (w) { return w.fw.toLowerCase() !== core.toLowerCase() && (base ? w.noun === base.noun : true); });
    var same2 = shuffle(pool.filter(function (w) { return w.unit === (base ? base.unit : u.needs); })), rest2 = shuffle(pool);
    var ds2 = same2.concat(rest2).filter(function (w, k, a) { return a.indexOf(w) === k; }).slice(0, 3).map(function (w) { return fmt(w.fw); });
    return { p: p, idx: idx, pre: pre, post: post, core: core, opts: shuffle([core].concat(ds2)).map(function (o) { return { html: esc(o), ok: o === core }; }) };
  }
  function renderPhrase() {
    var c = cur;
    if (c.i >= c.qs.length) { c.qs.forEach(function (q, k) { c.res[k] = Object.assign({ p: q.p }, c.res[k]); }); return protocol(c); }
    var q = c.qs[c.i], fb = c.fb, body, fbh = "";
    if (c.mode === "build") {
      var slot = q.slot.map(function (b, k) { return '<button class="chip" data-act="unchip" data-i="' + k + '"' + (fb ? " disabled" : "") + ">" + esc(b.t) + "</button>"; }).join("");
      var bank = q.bank.map(function (b) { var used = q.slot.indexOf(b) >= 0; return '<button class="chip' + (used ? " used" : "") + '" data-act="chip" data-id="' + b.id + '"' + (fb || used ? " disabled" : "") + ">" + esc(b.t) + "</button>"; }).join("");
      body = '<div class="qprompt sm">' + esc(q.p.pt) + '</div><div class="slot" aria-label="' + t("your") + '">' + (slot || '<span class="hint">' + t("slot_hint") + "</span>") + '</div><div class="bank">' + bank + "</div>" +
        (fb ? "" : '<div class="btn-row" style="margin-top:0"><button class="btn" data-act="clear">' + t("clear") + '</button><button class="btn primary" data-act="check"' + (q.slot.length === q.bank.length ? "" : " disabled") + ">" + t("check") + "</button></div>");
      if (fb) fbh = fbHtml(fb, esc(q.p.fw));
    } else {
      var sent = q.p.toks.map(function (tk, i) { if (i !== q.idx) return esc(tk); return esc(q.pre) + '<span class="gap' + (fb ? (fb.ok ? " right" : " wrong") : "") + '">' + (fb ? esc(q.core) : "&nbsp;") + "</span>" + esc(q.post); }).join(SEP);
      body = '<div class="cloze">' + sent + '</div><div class="pt muted" style="margin-bottom:18px">' + esc(q.p.pt) + "</div>" + optsHtml(q, fb, true);
      if (fb) fbh = fbHtml(fb, esc(q.p.fw));
    }
    app.innerHTML = '<div class="session"><div class="sess-top"><a class="x" href="' + c.back + '" aria-label="' + t("aria_end") + '" style="display:grid;place-items:center">✕</a>' + progressBar(c) + '</div><div class="panel qcard"><div class="qlabel">' + esc(c.label) + " · " + t("sent") + " " + (c.i + 1) + "/" + c.qs.length + " · " + t(c.mode === "build" ? "to_lang" : "which") + "</div>" + body + fbh + "</div></div>";
    if (fb) { var nx = document.getElementById("next"); if (nx) nx.focus(); }
  }
  function answerPhrase(ok, extra) {
    var c = cur, q = c.qs[c.i];
    if (c.fb) return;
    S.seen[q.p.fw] = 1; S.pbox[q.p.fw] = ok ? Math.min(4, pbox(q.p) + 1) : Math.max(0, pbox(q.p) - 1); save(); beep(ok);
    c.res[c.i] = { ok: ok, p: q.p };
    c.fb = Object.assign({ ok: ok }, extra);
    renderPhrase();
  }

  /* ---------- Einstellungen ---------- */
  function settings() {
    function row(key, d, flag) { return '<div class="row"><div><b>' + t(key) + '</b><div class="muted">' + t(d) + '</div></div><input class="switch" type="checkbox" data-set="' + flag + '"' + (S[flag] ? " checked" : "") + ' aria-label="' + esc(t(key)) + '"></div>'; }
    app.innerHTML = '<div class="crumbs"><a href="#/">' + t("crumb_home") + "</a> / " + t("crumb_set") + '</div><div class="unit-head"><div><div class="tag">' + t("set_tag") + "</div><h1>" + t("set_h") + '</h1></div></div><div class="set-grid">' +
      '<div class="panel">' + row("s_sound", "s_sound_d", "sound") + row("s_voice", "s_voice_d", "voice") + row("s_unlock", "s_unlock_d", "unlockAll") + "</div>" +
      '<div class="panel"><div class="row"><div><b>' + t("s_reset") + '</b><div class="muted">' + t("s_reset_d") + '</div></div><button class="btn danger" data-act="reset">' + t("s_reset_b") + "</button></div></div></div>";
  }

  /* ---------- Ereignisse ---------- */
  document.addEventListener("click", function (e) {
    var lb = e.target.closest("#langlist [data-lang]");
    if (lb) return switchLang(lb.getAttribute("data-lang"));
    var menu = document.getElementById("langmenu");
    if (menu && menu.hasAttribute("open") && !e.target.closest("#langmenu")) menu.removeAttribute("open");
    var el = e.target.closest("[data-act]");
    if (!el) return;
    var act = el.getAttribute("data-act"), c = cur;
    if (act === "say") { e.stopPropagation(); return say(el.getAttribute("data-t")); }
    if (act === "flip" && c && c.kind === "study") { c.flip = !c.flip; return renderStudy(); }
    if ((act === "good" || act === "again") && c && c.kind === "study") {
      var w = c.q[c.i];
      S.seen[w.fw] = 1;
      if (act === "good") S.box[w.fw] = Math.max(box(w), 1);
      else { S.box[w.fw] = 0; if (!c.again[w.fw]) { c.again[w.fw] = 1; c.q.push(w); } }
      save(); c.i++; c.flip = false; return renderStudy();
    }
    if (act === "opt" && c) {
      var i = +el.getAttribute("data-i"), q = c.qs[c.i], ok = q.opts[i].ok;
      return c.kind === "quiz" ? answerQuiz(ok, { pick: i }) : answerPhrase(ok, { pick: i });
    }
    if (act === "next" && c) return nextQuestion();
    if (act === "again-session") return route();
    if (act === "chip" && c) { var q2 = c.qs[c.i], b = q2.bank.filter(function (x) { return x.id === +el.getAttribute("data-id"); })[0]; if (b && q2.slot.indexOf(b) < 0) { q2.slot.push(b); renderPhrase(); } return; }
    if (act === "unchip" && c) { c.qs[c.i].slot.splice(+el.getAttribute("data-i"), 1); return renderPhrase(); }
    if (act === "clear" && c) { c.qs[c.i].slot = []; return renderPhrase(); }
    if (act === "check" && c) { var q3 = c.qs[c.i], got = q3.slot.map(function (x) { return x.t; }).join(SEP); return answerPhrase(got === q3.p.fw, {}); }
    if (act === "reset") { if (confirm(t("confirm"))) { S = Object.assign({}, defaults, { box: {}, pbox: {}, seen: {}, days: [] }); save(); toast(t("t_reset")); route(); } }
  });
  document.addEventListener("submit", function (e) {
    var f = e.target.closest("[data-form=type]");
    if (!f || !cur) return;
    e.preventDefault();
    var q = cur.qs[cur.i], val = f.querySelector("input").value;
    if (!val.trim()) return;
    answerQuiz(typedOk(val, q.w), { val: val });
  });
  document.addEventListener("change", function (e) {
    var k = e.target.getAttribute && e.target.getAttribute("data-set");
    if (!k) return;
    S[k] = e.target.checked; save();
    if (k === "unlockAll") toast(t(S.unlockAll ? "t_un_on" : "t_un_off"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { var m = document.getElementById("langmenu"); if (m) m.removeAttribute("open"); }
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

  window.__wr = { toRomaji: toRomaji, romNorm: romNorm, typedOk: typedOk, setup: setup, LANGS: LANGS }; // für Tests
  setup(lang);
  chrome();
  route();
})();
