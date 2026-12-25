(function () { var ua = navigator.userAgent; if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua))) document.documentElement.classList.add("tf-is-mob"); })();
/* T-Frame CTA: on phones, copy the link instead of a dead install button */
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-tfcopy]"); if (!b) return;
  var u = b.dataset.tfcopy, t = document.getElementById("toast");
  function ok() { b.textContent = "Link copied ✓"; if (t) { t.textContent = "Open it on your computer in Chrome"; t.classList.add("show"); setTimeout(function () { t.classList.remove("show"); }, 2600); } }
  if (navigator.share) { navigator.share({ title: "T-Frame for Chrome", url: u }).catch(function () {}); return; }
  (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(ok, function () { prompt("Copy this link:", u); });
});

/* T-Frame CTA v2: non-Chrome desktop hint + email-me link */
(function () {
  var ua = navigator.userAgent, d = document.documentElement;
  var mob = d.classList.contains("tf-is-mob");
  var chromium = /Chrome|Chromium|CriOS|Edg\//.test(ua) && !/Firefox|FxiOS|OPR\//.test(ua);
  if (!mob && !chromium) d.classList.add("tf-not-chrome");
  var s = document.createElement("style");
  s.textContent = ".tf-alt{display:none;margin:8px 0 0;font-size:14px;line-height:1.4;opacity:.75}.tf-not-chrome .tf-alt{display:block}.tf-is-mob .tf-alt{display:none}.tf-mail{display:inline-block;margin:10px 0 0 14px;font-weight:500;font-size:15px;color:inherit;text-decoration:underline}";
  document.head.appendChild(s);
})();

/* webinar banner: show until 12 Jan 16:00 UTC; T-Frame bar hidden until 10 Dec */
(function(){var w=document.getElementById("wbbar"),t=document.querySelector(".tfbar");var n=Date.now();if(n>Date.UTC(2027,0,12,16,0)){if(w)w.remove()}if(n<Date.UTC(2026,11,10)&&w&&t){t.style.display="none"}})();
