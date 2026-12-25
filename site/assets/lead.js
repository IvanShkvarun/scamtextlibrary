/* "email me the T-Frame link" test form -> stl-submit worker /api/lead
   v2.8: anonymous step counter via /api/check (level = lp_view / lp_scroll / lp_focus / lp_submit / lp_ok / lp_err / lp_bad). No email in it. */
(function () {
  var f = document.getElementById("lform"); if (!f) return;
  var API = "https://stl-submit.ivan-ff9.workers.dev", m = document.getElementById("lmsg"), ua = navigator.userAgent, sent = {};
  function ping(level, extra) {
    if (sent[level] && level !== "lp_err") return; sent[level] = 1;
    var body = JSON.stringify({ page: location.pathname + (/BytedanceWebview|musical_ly|TikTok/i.test(ua) ? "#tt" : ""), utm: location.search.slice(1), level: level, flags: extra || 0 });
    try { if (navigator.sendBeacon && navigator.sendBeacon(API + "/api/check", new Blob([body], { type: "text/plain" }))) return; } catch (e) {}
    try { fetch(API + "/api/check", { method: "POST", body: body, keepalive: true, headers: { "Content-Type": "text/plain" } }); } catch (e) {}
  }
  ping("lp_view");
  window.addEventListener("scroll", function () { if (window.scrollY > 150) ping("lp_scroll"); }, { passive: true });
  f.email.addEventListener("focus", function () { ping("lp_focus"); });
  var mob = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  if (!mob && /Chrome|Edg\//.test(ua)) { var d = document.getElementById("ldesk"); if (d) d.style.display = "block"; }
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    ping("lp_submit");
    var em = f.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { ping("lp_bad"); m.textContent = f.dataset.bad; f.email.focus(); return; }
    var b = f.querySelector("button"); b.disabled = true;
    fetch(API + "/api/lead", { method: "POST", headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ email: em, alerts: f.alerts.checked, website: f.website.value, lang: f.dataset.lang, page: location.pathname, utm: location.search.slice(1) }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j.ok) { ping("lp_ok"); f.innerHTML = '<p class="lead" style="font-weight:600">' + f.dataset.ok + "</p>"; } else { ping("lp_err", 1); m.textContent = j.error === "bad_email" ? f.dataset.bad : f.dataset.err; b.disabled = false; } })
      .catch(function () { ping("lp_err", 2); m.textContent = f.dataset.err; b.disabled = false; });
  });
  window.addEventListener("error", function () { ping("lp_err", 3); });
})();
