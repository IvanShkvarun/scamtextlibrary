(function () {
  var q = document.getElementById("q"), out = document.getElementById("qres"), none = document.getElementById("qnone"), D = window.STL || [];
  if (!q || !out) return;
  var STOP = { the: 1, a: 1, an: 1, to: 1, of: 1, and: 1, or: 1, your: 1, you: 1, is: 1, in: 1, on: 1, at: 1, for: 1, this: 1, it: 1, be: 1, has: 1, been: 1, we: 1, our: 1, my: 1, me: 1, i: 1, with: 1, by: 1 };
  function toks(s) { return (s.toLowerCase().match(/[a-z0-9£$€]+/g) || []).filter(function (w) { return w.length > 1 && !STOP[w]; }); }
  D.forEach(function (d) { d.k = toks(d.t + " " + d.w); });
  function esc(t) { return String(t).replace(/[&<>"]/g, function (x) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[x]; }); }
  function run() {
    var w = toks(q.value);
    if (!w.length) { out.innerHTML = ""; none.hidden = true; return; }
    var res = D.map(function (d) {
      var s = 0; w.forEach(function (x) { if (d.k.some(function (k) { return k === x || (x.length > 3 && k.indexOf(x) === 0); })) s++; });
      return [s / w.length, d];
    }).filter(function (p) { return p[0] >= 0.5; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 6);
    none.hidden = res.length > 0;
    out.innerHTML = res.map(function (p) { var d = p[1]; return '<a class="qhit" href="/t/' + d.s + '/"><span class="tag tag-r">Scam</span> <span class="tag">' + esc(d.r) + '</span><p>' + esc(d.t) + '</p><small>' + esc(d.w) + ' →</small></a>'; }).join("");
  }
  q.addEventListener("input", run);
  var u = new URLSearchParams(location.search).get("q"); if (u) { q.value = u; run(); }
})();
