(function loadAdditionalTikTokPixel(window, document, objectName, pixelId) {
  "use strict";

  if (!window || !document || !pixelId) return;

  var loadedPixels = window.__aposFrontsTikTokPixels = window.__aposFrontsTikTokPixels || {};
  if (loadedPixels[pixelId]) return;
  loadedPixels[pixelId] = true;

  window.TiktokAnalyticsObject = objectName;
  var queue = window[objectName] = window[objectName] || [];
  var methods = [
    "page", "track", "identify", "instances", "debug", "on", "off", "once", "ready",
    "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent",
  ];

  queue.methods = queue.methods || methods;
  queue.setAndDefer = queue.setAndDefer || function setAndDefer(target, method) {
    target[method] = function deferredMethod() {
      target.push([method].concat(Array.prototype.slice.call(arguments, 0)));
    };
  };

  for (var index = 0; index < methods.length; index += 1) {
    if (typeof queue[methods[index]] !== "function") queue.setAndDefer(queue, methods[index]);
  }

  queue.instance = queue.instance || function instance(id) {
    var target = queue._i[id] || [];
    for (var methodIndex = 0; methodIndex < methods.length; methodIndex += 1) {
      if (typeof target[methods[methodIndex]] !== "function") queue.setAndDefer(target, methods[methodIndex]);
    }
    return target;
  };

  queue.load = queue.load || function load(id, options) {
    var eventsUrl = "https://analytics.tiktok.com/i18n/pixel/events.js";
    queue._i = queue._i || {};
    queue._i[id] = queue._i[id] || [];
    queue._i[id]._u = eventsUrl;
    queue._t = queue._t || {};
    queue._t[id] = +new Date();
    queue._o = queue._o || {};
    queue._o[id] = options || {};

    var script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = eventsUrl + "?sdkid=" + encodeURIComponent(id) + "&lib=" + encodeURIComponent(objectName);
    var firstScript = document.getElementsByTagName("script")[0];
    firstScript.parentNode.insertBefore(script, firstScript);
  };

  // O PageView e os demais eventos continuam sob responsabilidade do loader
  // UTMify existente, que passa a despachá-los para as duas instâncias carregadas.
  queue.load(pixelId);
})(window, document, "ttq", "DBVRBJBC77U6E0FIKSEG");
