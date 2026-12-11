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
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Highlight the download card that matches the visitor's device.
  var ua = navigator.userAgent || "";
  var platform = "web", label = null;
  if (/android/i.test(ua)) { platform = "android"; label = "Android"; }
  else if (/iphone|ipad|ipod/i.test(ua)) { label = "iPhone / iPad"; }
  else if (/windows/i.test(ua)) { platform = "windows"; label = "Windows"; }

  var card = document.querySelector('.dl[data-platform="' + platform + '"]');
  if (card) card.classList.add("recommended");
  var msg = document.getElementById("detected");
  if (msg && label) {
    msg.textContent = "Looks like you're on " + label + " ✨ we've picked the best one for you.";
    msg.hidden = false;
  }
})();
