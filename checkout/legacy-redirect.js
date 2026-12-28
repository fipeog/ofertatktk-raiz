(function () {
  "use strict";

  const script = document.currentScript || Array.from(document.scripts).find(function (candidate) {
    return candidate.src && candidate.src.includes("/checkout/legacy-redirect.js");
  });
  const source = script && script.dataset ? script.dataset.source : "";
  if (!source) return;

  const destination = new URL("/checkout/", window.location.origin);
  new URLSearchParams(window.location.search).forEach(function (value, key) {
    if (key !== "source") destination.searchParams.set(key, value);
  });
  destination.searchParams.set("source", source);
  window.location.replace(destination.toString());
})();
