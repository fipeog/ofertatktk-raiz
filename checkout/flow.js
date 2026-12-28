(function () {
  "use strict";

  const aliases = Object.freeze({
    "back-iron": "back",
    "legacy-up2": "up2",
    "legacy-up3": "up3",
    "legacy-up4": "up4",
    "legacy-up5": "up5"
  });
  const nextLandingPaths = Object.freeze({
    paradise: "/apos-fronts/up2/",
    up1: "/apos-fronts/up2/",
    up2: "/apos-fronts/up3/",
    up3: "/apos-fronts/up4/",
    up4: "/apos-fronts/up8/",
    up5: "/apos-fronts/up8/",
    up6: "/apos-fronts/up8/",
    up8: "/apos-fronts/up9/",
    "front-premios": "/apos-fronts/up2/"
  });

  function canonicalSource(source) {
    return aliases[source] || source;
  }

  function nextLanding(source) {
    return nextLandingPaths[canonicalSource(source)] || null;
  }

  window.CheckoutFlow = Object.freeze({ aliases, nextLandingPaths, canonicalSource, nextLanding });
})();
