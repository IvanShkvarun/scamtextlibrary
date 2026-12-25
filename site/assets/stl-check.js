/* Scam Text Library — paste-to-check. Runs in the browser; the text is sent to the library only if the box is ticked. */
(function () {
  var f = document.getElementById("ckform"), ta = document.getElementById("ck"), out = document.getElementById("ckres"), D = window.STL || [];
  if (!f || !ta || !out) return;
  var STOP = { the: 1, a: 1, an: 1, to: 1, of: 1, and: 1, or: 1, your: 1, you: 1, is: 1, in: 1, on: 1, at: 1, for: 1, this: 1, it: 1, be: 1, has: 1, been: 1, we: 1, our: 1, my: 1, me: 1, i: 1, with: 1, by: 1, please: 1, will: 1, can: 1, are: 1, not: 1, if: 1, from: 1, here: 1 };
  function toks(s) { return (s.toLowerCase().match(/[a-z0-9£$€]+/g) || []).filter(function (w) { return w.length > 2 && !STOP[w]; }); }
  D.forEach(function (d) { d.k = toks(d.t); });
  function esc(t) { return String(t).replace(/[&<>"]/g, function (x) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[x]; }); }
  var FLAGS = [
    [/(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|info|xyz|top|cc|co|live|site|online|shop|app|link|io|me|us|uk|vip|icu|cfd|sbs)\b)/i, "It contains a link. Scam texts almost always push you to a link."],
    [/(urgent|immediately|within \d+|24 ?h|48 ?h|today|tonight|final (notice|warning)|last (chance|reminder)|expire|avoid (a |any )?(late )?(fee|fine|penalt)|as soon as possible|asap)/i, "It rushes you with a deadline. Urgency stops people from checking."],
    [/(locked|suspend|blocked|frozen|disabled|legal action|arrest|warrant|court|jury|penalt|debt|collections|tax)/i, "It threatens a problem or a penalty."],
    [/(\bpay\b|payment|fee|\bfine\b|toll|refund|invoice|transfer|top ?up|\$\s?\d|£\s?\d|€\s?\d|\d\s?(usd|eur|gbp)|gift ?card|crypto|bitcoin|usdt|wire)/i, "It asks for money, a fee or a payment."],
    [/(\bcode\b|\botp\b|password|\bpin\b|verify|confirm (your|the)|log ?in|update (your )?(details|information|payment|card)|card (details|number)|social security|ssn|account details)/i, "It asks you to verify, log in or share details or codes."],
    [/(usps|\bups\b|fedex|dhl|royal ?mail|evri|amazon|paypal|apple|netflix|\birs\b|hmrc|\bdmv\b|e-?z ?pass|sunpass|fastrak|\bbank\b|chase|wells fargo|barclays|hsbc|lloyds|natwest|santander|citi|capital one|amex|american express|post office|customs)/i, "It uses the name of a well-known company or agency."],
    [/(hi (mum|mom|dad)|new number|lost my phone|broke my phone|my phone (is|was) (broken|lost))/i, "“New number” story: a classic family-impersonation opener."],
    [/(you('ve| have)? won|winner|prize|reward|points (expire|redeem)|congratulations|claim your)/i, "A prize or reward you didn't expect."],
    [/(job|hiring|part[- ]?time|recruit|earn \$?\d+|daily (pay|income)|work from home)/i, "An unexpected job offer or easy money."],
    [/(reply (yes|y|stop|1)|text back|whatsapp me|add me on|wrong number|is this .* number)/i, "It tries to start a conversation. Any reply confirms your number is active."]
  ];
  function utm() {
    var p = new URLSearchParams(location.search), u = [];
    ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) { if (p.get(k)) u.push(k.slice(4) + "=" + p.get(k)); });
    try { if (u.length) sessionStorage.setItem("stl_utm", u.join("&")); return u.join("&") || sessionStorage.getItem("stl_utm") || ""; } catch (e) { return u.join("&"); }
  }
  var UTM = utm();
  function check(text) {
    var flags = FLAGS.filter(function (r) { return r[0].test(text); }).map(function (r) { return r[1]; });
    var w = toks(text), set = {}; w.forEach(function (x) { set[x] = 1; });
    var hits = D.map(function (d) {
      if (!d.k.length) return [0, d];
      var s = 0; d.k.forEach(function (k) { if (set[k]) s++; });
      return [s / d.k.length, d];
    }).filter(function (p) { return p[0] >= 0.25; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 3);
    return { flags: flags, hits: hits };
  }
  function render(r) {
    var best = r.hits.length ? r.hits[0][0] : 0, n = r.flags.length, cls, head, sub;
    if (best >= 0.45) { cls = "ck-red"; head = "Looks like a known scam"; sub = "It closely matches a scam text in our library: " + esc(r.hits[0][1].w) + "."; }
    else if (n >= 2) { cls = "ck-red"; head = "Warning: " + n + " red flags"; sub = "Real companies rarely combine these in one text."; }
    else if (n === 1) { cls = "ck-amb"; head = "Be careful: 1 red flag"; sub = "Check it another way before you act."; }
    else { cls = "ck-amb"; head = "No obvious red flags found"; sub = "That doesn't make it safe. New scams appear every day."; }
    var h = '<div class="ckv ' + cls + '"><p class="ckh">' + head + '</p><p>' + sub + '</p>';
    if (n) h += '<ul class="ckf">' + r.flags.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += '<p class="ckdo"><b>What to do:</b> don\'t tap the link and don\'t reply. Open the company\'s own app or type its website yourself, or call the number on your card or bill. <a href="/is-this-text-a-scam/">6 quick checks →</a></p></div>';
    if (r.hits.length) h += '<p class="ckm">Similar texts in the library:</p>' + r.hits.map(function (p) { var d = p[1]; return '<a class="qhit" href="/t/' + d.s + '/"><span class="tag tag-r">Scam</span> <span class="tag">' + esc(d.r) + '</span><p>' + esc(d.t) + '</p><small>' + esc(d.w) + ' →</small></a>'; }).join("");
    out.innerHTML = h + '<p class="cks" id="cks"></p>';
    out.hidden = false;
    try { out.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
  }
  function send(text) {
    var s = document.getElementById("cks"), sub = document.getElementById("ckadd");
    if (!sub || !sub.checked || !window.fetch || text.length < 8) return;
    var d = { text: text, website: (document.getElementById("ckw") || {}).value || "", page: location.pathname, utm: UTM };
    fetch(f.getAttribute("data-submit"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) })
      .then(function (r) { return r.json().catch(function () { return { ok: r.ok }; }); })
      .then(function (r) { if (s && r.ok) s.textContent = "Added to the library anonymously. Thank you — it helps the next person who gets it."; })
      .catch(function () {});
  }
  // v2.3: anonymous count of checks (no text, no cookies): level + page + ad source only
  function ping(level, n, matched) {
    try {
      var u = (f.getAttribute("data-submit") || "").replace(/\/api\/submit$/, "/api/check"), sub = document.getElementById("ckadd");
      if (!u || !navigator.sendBeacon) return;
      navigator.sendBeacon(u, new Blob([JSON.stringify({ page: location.pathname, utm: UTM, level: level, flags: n, matched: matched ? 1 : 0, added: sub && sub.checked ? 1 : 0 })], { type: "text/plain" }));
    } catch (e) {}
  }
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var t = ta.value.trim();
    if (t.length < 8) { out.hidden = false; out.innerHTML = '<p class="ckh">Paste the whole message you got.</p>'; ping("empty", 0, 0); return; }
    var r = check(t), best = r.hits.length ? r.hits[0][0] : 0;
    render(r); send(t);
    ping(best >= 0.45 ? "known" : r.flags.length >= 2 ? "red" : r.flags.length === 1 ? "amber" : "none", r.flags.length, best >= 0.45);
  });
  var q = new URLSearchParams(location.search).get("text"); if (q) { ta.value = q.slice(0, 2000); }
})();
