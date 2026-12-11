(function () {
  var root = document.documentElement;
  var fav = document.getElementById("favicon");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  // Hero motion: crystals react to the cursor and scroll; logo tilts; a soft light follows the pointer.
  var hero = document.getElementById("hero");
  if (hero && !reduce) {
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      var nx = (e.clientX - r.left) / r.width;
      var ny = (e.clientY - r.top) / r.height;
      hero.style.setProperty("--px", (nx - 0.5) * 2);
      hero.style.setProperty("--py", (ny - 0.5) * 2);
      hero.style.setProperty("--tx", (nx - 0.5) * 2);
      hero.style.setProperty("--ty", (ny - 0.5) * 2);
      hero.style.setProperty("--mx", e.clientX - r.left + "px");
      hero.style.setProperty("--my", e.clientY - r.top + "px");
    });
    hero.addEventListener("pointerleave", function () {
      ["--px", "--py", "--tx", "--ty"].forEach(function (p) { hero.style.setProperty(p, 0); });
    });

    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        hero.style.setProperty("--sy", Math.min(window.scrollY, 900));
        ticking = false;
      });
    }, { passive: true });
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
    msg.textContent = "Looks like you're on " + label + ". We've picked the best one for you.";
    msg.hidden = false;
  }
})();
