(function () {
  var root = document.documentElement;

  // Theme toggle (same storage key as the app).
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    root.className = t;
    try { localStorage.setItem("ns-theme", t); } catch (e) {}
    var fav = document.getElementById("favicon");
    if (fav) fav.href = "assets/favicon-" + t + ".png";
  }
  var fav = document.getElementById("favicon");
  if (fav) fav.href = "assets/favicon-" + root.getAttribute("data-theme") + ".png";
  document.getElementById("themeBtn").addEventListener("click", function () {
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Highlight the card that matches the visitor's device.
  var ua = navigator.userAgent || "";
  var platform = null, label = null;
  if (/android/i.test(ua)) { platform = "android"; label = "Android"; }
  else if (/iphone|ipad|ipod/i.test(ua)) { platform = "web"; label = "iPhone / iPad"; }
  else if (/windows/i.test(ua)) { platform = "windows"; label = "Windows"; }
  else { platform = "web"; }

  var card = document.querySelector('.card[data-platform="' + platform + '"]');
  if (card) card.classList.add("recommended");
  var msg = document.getElementById("detected");
  if (msg && label) {
    msg.textContent = "Looks like you're on " + label + ". We've highlighted the best option for you.";
    msg.hidden = false;
  }
})();
