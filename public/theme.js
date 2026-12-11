// Set the saved theme before first paint, so the page does not flash light then dark.
// A file of its own, not inline, so the page's Content-Security-Policy can say script-src 'self'.
try {
  var t = localStorage.getItem("newshub-theme");
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
} catch (e) {}
