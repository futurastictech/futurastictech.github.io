// Simple store page: one tap from a phone straight to the right store.
// ios: App Store id, and: Play package, web: browser version, p: support/privacy folder.
// Store status checked 2026-12-04.
var FEAT = ["oyuncudukkani", "auragoaler"]; // games in the current short videos
var FEAT_TXT = {
  oyuncudukkani: "Videodaki dükkân! Al, sat, pazarlık et, kazığı sen at.",
  auragoaler: "Videodaki frikikler. Sen de falsolu şutla gol at."
};
var APPS = [
  {k:"oyun", s:"oyuncudukkani", n:"Oyuncu Dükkanı", d:"Al, sat, pazarlık et.", ios:"6778437262", and:"com.oyuncudukkani.app", web:"play/oyuncu-dukkani/", p:"oyuncu-dukkani"},
  {k:"oyun", s:"auragoaler", n:"Aura Goaler", d:"Falsolu frikik çek, kaleciyi avla.", ios:"6835171684", and:"com.futurastic.auragoaler", p:"auragoaler"},
  {k:"oyun", s:"hoptop", n:"Hoptop", d:"Zıpla, tırman: şehirden uzaya.", ios:null, and:"com.futurastic.hoptop", p:"hoptop"},
  {k:"oyun", s:"yalanci", n:"Yalancı: Bilgi Yarışması", d:"Doğru mu yalan mı? Her soruya 10 saniye.", ios:"6448210215", and:"com.futurastic.magnusjet", p:"yalanci"},
  {k:"oyun", s:"acemisef", n:"Acemi Şef", d:"Yemek yap, sat, mutfağını büyüt.", ios:"6810176972", and:"com.acemisef.acemisef", web:"play/acemi-sef/"},
  {k:"oyun", s:"kixstix", n:"KixStix", d:"Tek parmak, 60 hareket: stickman dövüşü.", ios:"6825799555", and:"com.futurastic.kixstix", p:"kixstix"},
  {k:"oyun", s:"hooop", n:"Hooop!", d:"Zıpla, düşme: tek dokunuşla platform.", ios:"6827739095", and:"com.futurastic.hooop", p:"hooop"},
  {k:"oyun", s:"gogola", n:"Go Go La", d:"Tek parmakla 3D zindan nişancısı.", ios:null, and:"com.gogola.gogola", web:"play/go-go-la/"},
  {k:"oyun", s:"gamesomnia", n:"Gamesomnia", d:"80+ internetsiz mini oyun.", ios:null, and:"com.beles.beles", p:"beles"},
  {k:"oyun", s:"matematikcik", n:"Matematikçik", d:"Hesap yaparken eğlen.", ios:"6779563082", and:"com.matematikcik.app", web:"play/matematikcik/", p:"matematikcik"},
  {k:"oyun", s:"snapiq", n:"SnapIQ", d:"Onlarca mini oyunla refleks testi.", ios:"6780837725", and:"com.snapiq.app", web:"play/snapiq/", p:"snapiq"},
  {k:"uygulama", s:"magnus", n:"Magnus", d:"Kahve falı, tarot ve astroloji.", ios:"1612979368", and:"com.futurastic.Magnus", p:"magnus", icon:"icons/magnus.jpg"},
  {k:"uygulama", s:"amin", n:"Amin", d:"Dualar, tesbihler ve zikirmatik.", ios:"6779628851", and:"com.amin.amin", p:"amin"},
  {k:"uygulama", s:"delil", n:"Delil", d:"Tefekküre davet eden kartlar.", ios:"6780416985", and:"com.delilapp.delil", p:"delil"},
  {k:"uygulama", s:"perfumella", n:"Perfumella", d:"Sevdiğin notalardan kokunu bul.", ios:"6783397859", and:"com.perfumator.app", p:"perfumator"}
];
(function () {
  var BASE = window.STORE_BASE || "";
  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isAnd = /Android/i.test(ua);
  // Traffic source for Play Console attribution: ?s=yt / ig / tt, else guessed from the in-app browser
  var SRC = (location.search.match(/[?&]s=([a-z0-9_]+)/i) || [])[1] ||
    (/Instagram/.test(ua) ? "ig" : /FBAN|FBAV/.test(ua) ? "fb" : /musical_ly|BytedanceWebview|TikTok/i.test(ua) ? "tt" : "site");
  var SRCNAME = {ig:"instagram", fb:"facebook", tt:"tiktok", yt:"youtube", x:"x", site:"site"}[SRC] || SRC;
  function ios(a) { return "https://apps.apple.com/tr/app/id" + a.ios; }
  function gp(a) { return "https://play.google.com/store/apps/details?id=" + a.and +
    "&referrer=" + encodeURIComponent("utm_source=" + SRCNAME + "&utm_medium=social&utm_campaign=shorts_2026_12"); }
  function esc(t) { return t.replace(/[&<>"]/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }
  function icon(a) { return BASE + (a.icon || "app/i/" + a.s + ".jpg"); }
  function mine(a) { return isIOS ? (a.ios && ios(a)) : isAnd ? (a.and && gp(a)) : null; }
  function buttons(a, big) {
    var u = mine(a), cls = big ? "btn big" : "btn";
    if (u) return '<a class="' + cls + '" href="' + u + '">' + (big ? "Ücretsiz indir · " : "") + (isIOS ? "App Store" : "Google Play") + "</a>";
    if (isIOS || isAnd) return a.web ? "" : '<span class="btn off">' + (isIOS ? "Yalnız Android" : "Yalnız iOS") + "</span>";
    return (a.ios ? '<a class="' + cls + '" href="' + ios(a) + '">App Store</a>' : "") + (a.and ? '<a class="' + cls + '" href="' + gp(a) + '">Google Play</a>' : "");
  }
  function web(a) { return a.web ? '<a class="web" href="' + BASE + a.web + '">Tarayıcıda oyna</a>' : ""; }
  function card(a, feat) {
    return '<div class="app' + (feat ? " feat" : "") + '" id="' + a.s + '"><div class="row"><img src="' + icon(a) + '" alt="" width="' + (feat ? 72 : 56) +
      '" height="' + (feat ? 72 : 56) + '" loading="lazy"><div class="t"><b>' + esc(a.n) + "</b><span>" + esc(feat ? FEAT_TXT[a.s] : a.d) +
      '</span></div></div><div class="acts">' + buttons(a, feat) + web(a) + "</div></div>";
  }
  var by = {}; APPS.forEach(function (a) { by[a.s] = a; });
  var h = '<h2>Videodaki oyunlar</h2>' + FEAT.map(function (s) { return card(by[s], true); }).join("");
  var last = "";
  APPS.forEach(function (a) {
    if (FEAT.indexOf(a.s) >= 0) return;
    if (a.k !== last) { h += "<h2>" + (a.k === "oyun" ? "Diğer oyunlar" : "Uygulamalar") + "</h2>"; last = a.k; }
    h += card(a, false);
  });
  document.getElementById("list").innerHTML = h;
  var sup = APPS.filter(function (a) { return a.p; }).map(function (a) {
    return "<li><span>" + esc(a.n) + '</span><a href="' + BASE + a.p + '/support.html">Destek</a><a href="' + BASE + a.p + '/privacy-policy.html">Gizlilik</a></li>';
  }).join("");
  var s = document.getElementById("support"); if (s) s.innerHTML = sup;
  var t = location.hash.slice(1), el = t && document.getElementById(t);
  if (el) { el.classList.add("hl"); el.scrollIntoView({block: "center"}); }
})();
