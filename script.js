(function () {
  var root = document.documentElement;
  var fav = document.getElementById("favicon");

  function syncFavicon() {
    if (fav) fav.href = "assets/favicon-" + root.getAttribute("data-theme") + ".png";
  }
  syncFavicon();

  // Theme toggle (same storage key as the app).
  document.getElementById("themeBtn").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    root.className = next + " js";
    try { localStorage.setItem("ns-theme", next); } catch (e) {}
    syncFavicon();
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Scroll reveal.
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Cursor glow on feature tiles.
  document.querySelectorAll(".tile").forEach(function (t) {
    t.addEventListener("pointermove", function (e) {
      var r = t.getBoundingClientRect();
      t.style.setProperty("--mx", e.clientX - r.left + "px");
      t.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  // Highlight the card that matches the visitor's device.
  var ua = navigator.userAgent || "";
  var platform = "web", label = null;
  if (/android/i.test(ua)) { platform = "android"; label = "Android"; }
  else if (/iphone|ipad|ipod/i.test(ua)) { platform = "web"; label = "iPhone / iPad"; }
  else if (/windows/i.test(ua)) { platform = "windows"; label = "Windows"; }

  var card = document.querySelector('.card[data-platform="' + platform + '"]');
  if (card) card.classList.add("recommended");
  var msg = document.getElementById("detected");
  if (msg && label) {
    msg.textContent = "Looks like you're on " + label + ". We've highlighted the best option for you.";
    msg.hidden = false;
  }

  // Install-steps tabs; default to the visitor's platform.
  var tabs = document.querySelectorAll(".seg button");
  var panels = document.querySelectorAll(".isteps");
  function showTab(name) {
    tabs.forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.tab === name)); });
    panels.forEach(function (p) { p.hidden = p.dataset.panel !== name; });
  }
  tabs.forEach(function (b) { b.addEventListener("click", function () { showTab(b.dataset.tab); }); });
  showTab(label === "iPhone / iPad" ? "iphone" : platform === "web" ? "android" : platform);
})();
