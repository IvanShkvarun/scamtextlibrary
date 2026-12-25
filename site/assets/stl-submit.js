(function () {
  var f = document.getElementById("sform"), m = document.getElementById("smsg"); if (!f || !window.fetch) return;
  var q = new URLSearchParams(location.search); if (q.get("text")) f.text.value = q.get("text").slice(0, 2000);
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var b = f.querySelector("button"); b.disabled = true; m.textContent = "Sending…";
    var d = { text: f.text.value, sender: f.sender.value, country: f.country.value, website: f.website.value, page: location.pathname, utm: (function () { try { return sessionStorage.getItem("stl_utm") || ""; } catch (e) { return ""; } })() };
    fetch(f.action, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) })
      .then(function (r) { return r.json().catch(function () { return { ok: r.ok }; }); })
      .then(function (r) {
        if (r.ok) { f.reset(); m.textContent = "Thank you — got it. We check every text and add new versions to the library."; }
        else { m.textContent = r.error === "too_short" ? "Please paste the whole message." : "Something went wrong. Please try again."; }
        b.disabled = false;
      }).catch(function () { m.textContent = "Couldn't send right now. Please try again later."; b.disabled = false; });
  });
})();
