// Simple store page: one tap from a phone straight to the right store.
// ios: App Store id, and: Play package, web: browser version, p: support/privacy folder.
// Store status checked 2026-12-23 (iTunes lookup + Play pages). Every app gets the same card.
var APPS = [
  {k:"oyun", s:"gympossible", n:"Gymci Hoca", d:"Spor salonunu yönet, üyelerini mutlu et.", ios:"6844059884", and:"com.gymcihoca.app", p:"gymci-hoca"},
  {k:"oyun", s:"hoptop", n:"Hoptop", d:"Zıpla, tırman: şehirden yıldızlara.", ios:"6840745290", and:"com.futurastic.hoptop", p:"hoptop"},
  {k:"oyun", s:"auragoaler", n:"Aura Goaler", d:"Falsolu frikik çek, kaleciyi avla.", ios:"6835171684", and:"com.futurastic.auragoaler", p:"auragoaler"},
  {k:"oyun", s:"hooop", n:"Hooop!", d:"Zıpla, düşme: tek dokunuşla platform.", ios:"6827739095", and:"com.futurastic.hooop", p:"hooop"},
  {k:"oyun", s:"kixstix", n:"KixStix", d:"Tek parmak, 60 hareket: stickman dövüşü.", ios:"6825799555", and:"com.futurastic.kixstix", p:"kixstix"},
  {k:"oyun", s:"oyuncudukkani", n:"Oyuncu Dükkanı", d:"Al, sat, pazarlık et.", ios:"6778437262", and:"com.oyuncudukkani.app", web:"play/oyuncu-dukkani/", p:"oyuncu-dukkani"},
  {k:"oyun", s:"acemisef", n:"Acemi Şef", d:"Yemek yap, sat, mutfağını büyüt.", ios:"6810176972", and:"com.acemisef.acemisef", web:"play/acemi-sef/"},
  {k:"oyun", s:"yalanci", n:"Yalancı: Bilgi Yarışması", d:"Doğru mu yalan mı? Her soruya 10 saniye.", ios:"6448210215", and:"com.futurastic.magnusjet", p:"yalanci"},
  {k:"oyun", s:"gogola", n:"Go Go La", d:"Tek parmakla 3D zindan nişancısı.", ios:null, and:"com.gogola.gogola", web:"play/go-go-la/"},
  {k:"oyun", s:"gamesomnia", n:"Gamesomnia", d:"80+ internetsiz mini oyun.", ios:null, and:"com.beles.beles", p:"beles"},
  {k:"oyun", s:"matematikcik", n:"Matematikçik", d:"Hesap yaparken eğlen.", ios:"6779563082", and:"com.matematikcik.app", web:"play/matematikcik/", p:"matematikcik"},
  {k:"oyun", s:"snapiq", n:"SnapIQ", d:"Onlarca mini oyunla refleks testi.", ios:"6780837725", and:"com.snapiq.app", web:"play/snapiq/", p:"snapiq"},
  {k:"uygulama", s:"kumanda", n:"Ev Kumandası: TV ve Işık", d:"TV'ni, ışıklarını ve klimanı sesle yönet.", ios:"6846659758", and:"com.futurastic.tvkumanda", p:"kumanda"},
  {k:"uygulama", s:"leaderreader", n:"Leader Reader", d:"Kitaplarını sakin, reklamsız bir sayfada oku.", ios:"6841044739", and:"com.futurastic.palma_okuyucu", p:"leader-reader"},
  {k:"uygulama", s:"amin", n:"Amin", d:"Dualar, tesbihler ve zikirmatik.", ios:"6779628851", and:"com.amin.amin", p:"amin"},
  {k:"uygulama", s:"delil", n:"Delil", d:"Tefekküre davet eden kartlar.", ios:"6780416985", and:"com.delilapp.delil", p:"delil"},
  {k:"uygulama", s:"perfumella", n:"Perfumella", d:"Sevdiğin notalardan kokunu bul.", ios:"6783397859", and:"com.perfumator.app", p:"perfumator"},
  {k:"uygulama", s:"magnus", n:"Magnus", d:"Kahve falı, tarot ve astroloji.", ios:"1612979368", and:"com.futurastic.Magnus", p:"magnus", icon:"icons/magnus.jpg"}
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
  var APPLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 2.9-.4 7.3 1.2 9.7.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.5-1-2.5-3.8zM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>';
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2.6c-.3.2-.4.6-.4 1v16.8c0 .4.1.8.4 1L13.3 12 4 2.6zm10.4 10.5 2.6 2.6-11.1 6.4 8.5-9zm3.9-3.9 2.9 1.7c.8.5.8 1.7 0 2.2l-2.9 1.7-2.8-2.8 2.8-2.8zM5.9 1.9l11.1 6.4-2.6 2.6-8.5-9z"/></svg>';
  function sbtn(u, ic, label) { return '<a class="btn" href="' + u + '">' + ic + "<span>" + label + "</span></a>"; }
  function buttons(a) {
    var u = mine(a);
    if (u) return sbtn(u, isIOS ? APPLE : PLAY, isIOS ? "App Store" : "Google Play");
    if (isIOS || isAnd) return a.web ? "" : '<span class="btn off">' + (isIOS ? "Yalnız Android'de" : "Yalnız iPhone'da") + "</span>";
    return (a.ios ? sbtn(ios(a), APPLE, "App Store") : "") + (a.and ? sbtn(gp(a), PLAY, "Google Play") : "");
  }
  function web(a) { return a.web ? '<a class="btn ghost" data-play="' + esc(a.n) + '" href="' + BASE + a.web + '"><span>Tarayıcıda oyna</span></a>' : ""; }
  function card(a) {
    return '<div class="app" id="' + a.s + '"><div class="row"><img src="' + icon(a) + '" alt="" width="64" height="64" loading="lazy"><div class="t"><b>' +
      esc(a.n) + "</b><span>" + esc(a.d) + '</span></div></div><div class="acts">' + buttons(a) + web(a) + "</div></div>";
  }
  var h = "";
  [["oyun", "Oyunlar"], ["uygulama", "Uygulamalar"]].forEach(function (g) {
    var list = APPS.filter(function (a) { return a.k === g[0]; });
    // On a phone, apps that are not in this phone's store go to the end of their group.
    if (isIOS || isAnd) list = list.filter(function (a) { return mine(a) || a.web; }).concat(list.filter(function (a) { return !mine(a) && !a.web; }));
    h += '<h2>' + g[1] + ' <small>' + list.length + '</small></h2><div class="grid">' + list.map(card).join("") + "</div>";
  });
  var L = document.getElementById("list");
  if (L) L.innerHTML = h;
  // Web ads (Google AdSense, publisher in apps.js FT_ADS / here). An ad break runs before a web game
  // opens; if no ad starts within 3 s (site not approved yet, blocker, offline) the game opens anyway.
  var ADS = {client: "ca-pub-6470338276121414", frequency: "120s", test: false};
  // The AdSense tag sits in each page's <head> (site verification); add it only if a page lacks it.
  if (!document.querySelector('script[src*="adsbygoogle.js"]')) {
    var sc = document.createElement("script");
    sc.async = true;
    sc.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + ADS.client;
    sc.crossOrigin = "anonymous";
    sc.setAttribute("data-ad-frequency-hint", ADS.frequency);
    if (ADS.test) sc.setAttribute("data-adbreak-test", "on");
    document.head.appendChild(sc);
  }
  window.adsbygoogle = window.adsbygoogle || [];
  window.adBreak = window.adConfig = function (o) { window.adsbygoogle.push(o); };
  window.adConfig({preloadAdBreaks: "on", sound: "on"});
  function safeBreak(opts, done) {
    var finished = false, started = false;
    var finish = function (info) { if (finished) return; finished = true; done(info || {breakStatus: "timeout"}); };
    var timer = setTimeout(function () { if (!started) finish(); }, 3000);
    opts.beforeAd = function () { started = true; clearTimeout(timer); };
    opts.adBreakDone = function (info) { clearTimeout(timer); finish(info); };
    try { window.adBreak(opts); } catch (e) { clearTimeout(timer); finish(); }
  }
  // Same bridge as studio.html: the web builds call parent.ftAdBreak("interstitial" | "reward").
  window.ftAdBreak = function (kind, name) {
    return new Promise(function (resolve) {
      var label = (name || kind || "break").replace(/[^\w-]/g, "-").slice(0, 40), earned = false;
      if (kind === "reward") {
        safeBreak({type: "reward", name: label, beforeReward: function (show) { show(); },
          adViewed: function () { earned = true; }, adDismissed: function () { earned = false; }},
          function (info) { var none = info.breakStatus !== "viewed" && info.breakStatus !== "dismissed"; resolve({shown: !none, rewarded: earned || none}); });
      } else {
        safeBreak({type: "next", name: label}, function (info) { resolve({shown: info.breakStatus === "viewed", rewarded: false}); });
      }
    });
  };

  // On a computer, "Tarayıcıda oyna" opens the game inside a phone frame instead of a full browser window.
  var dlg = null;
  function closePhone() { if (!dlg) return; dlg.remove(); dlg = null; document.body.style.overflow = ""; }
  function openPhone(url, name) {
    closePhone();
    dlg = document.createElement("div");
    dlg.className = "phone-wrap";
    dlg.setAttribute("role", "dialog");
    dlg.setAttribute("aria-label", name);
    dlg.innerHTML = '<div class="phone-bar"><b>' + esc(name) + '</b><a href="' + url + '" target="_blank" rel="noopener">Yeni sekmede aç</a>' +
      '<button type="button" class="phone-x" aria-label="Kapat">Kapat</button></div>' +
      '<div class="phone"><div class="phone-notch"></div><p class="phone-wait">Oyun açılıyor…</p><iframe title="' + esc(name) + '" allow="autoplay; fullscreen; gamepad"></iframe></div>';
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest(".phone-x")) closePhone(); });
    document.body.appendChild(dlg);
    document.body.style.overflow = "hidden";
    var box = dlg;
    safeBreak({type: "start", name: "play-" + name.replace(/[^\w-]/g, "-").slice(0, 30)}, function () {
      if (dlg === box) dlg.querySelector("iframe").src = url;
    });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePhone(); });
  if (L) L.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-play]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (isIOS || isAnd || window.innerWidth < 720) {
      // Phone: the ad break first, then the game opens in this tab.
      var href = a.href;
      if (a.classList.contains("wait")) return;
      a.classList.add("wait");
      safeBreak({type: "start", name: "play-" + a.getAttribute("data-play").replace(/[^\w-]/g, "-").slice(0, 30)}, function () { location.href = href; });
      return;
    }
    openPhone(a.getAttribute("href"), a.getAttribute("data-play"));
  });
  // Back button on a phone restores the page from cache: let the buttons work again.
  addEventListener("pageshow", function () { Array.prototype.forEach.call(document.querySelectorAll(".btn.wait"), function (b) { b.classList.remove("wait"); }); });
  // Visit counter (abacus.jasoncameron.dev, free, no account, no cookies): counts each browser session once.
  var cnt = document.getElementById("ziyaret");
  if (cnt) {
    var key = window.FT_COUNTER || "futurastictech/site";
    var seen = false; try { seen = sessionStorage.getItem("ft_seen") === "1"; sessionStorage.setItem("ft_seen", "1"); } catch (e) {}
    fetch("https://abacus.jasoncameron.dev/" + (seen ? "get/" : "hit/") + key).then(function (r) { return r.json(); }).then(function (j) {
      if (typeof j.value === "number" && j.value >= 0) { cnt.textContent = j.value.toLocaleString("tr-TR") + " ziyaret"; cnt.hidden = false; }
    }).catch(function () {});
  }
  var sup = APPS.filter(function (a) { return a.p; }).map(function (a) {
    return '<li><img src="' + icon(a) + '" alt="" width="40" height="40" loading="lazy"><span>' + esc(a.n) + '</span><a href="' + BASE + a.p +
      '/support.html">Destek</a><a href="' + BASE + a.p + '/privacy-policy.html">Gizlilik</a></li>';
  }).join("");
  var s = document.getElementById("support"); if (s) s.innerHTML = sup;
  var t = location.hash.slice(1), el = t && document.getElementById(t);
  if (el) { el.classList.add("hl"); el.scrollIntoView({block: "center"}); }
})();
