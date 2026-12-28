(function () {
  "use strict";

  const scriptElement = document.currentScript || Array.from(document.scripts).reverse().find(function (candidate) {
    return candidate.src && candidate.src.includes("/tracking.js") && candidate.dataset && candidate.dataset.pixelCode;
  });
  const scriptConfig = scriptElement && scriptElement.dataset ? scriptElement.dataset : {};
  const pixelCode = typeof scriptConfig.pixelCode === "string" ? scriptConfig.pixelCode : "";
  const funnelId = typeof scriptConfig.funnelId === "string" ? scriptConfig.funnelId : "ttkt-bonus-br";
  if (!/^[A-Z0-9]{20}$/.test(pixelCode)) return;

  const attributionKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ttclid"];
  const firstTouchKey = "ttkt_tracking_first_touch_v1";
  const lastTouchKey = "ttkt_tracking_last_touch_v1";
  const visitorKey = "ttkt_tracking_visitor_v1";
  const sessionKey = "ttkt_tracking_session_v1";
  const mirroredKey = "ttkt_tracking_mirrored_v1";
  const sent = new Set();
  const sessionId = sessionIdentifier();
  const visitorId = visitorIdentifier();
  const source = new URLSearchParams(location.search).get("source") || "";
  const stepId = detectStepId();
  const attribution = captureAttribution();

  bootstrapPixel();
  propagateAttribution();
  exposeTrackingApi();

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onReady, { once: true });
  else onReady();

  function onReady() {
    trackTikTok("PageView");
    trackInternal("page_rendered");
    setTimeout(() => trackTikTok("ViewContent"), 800);
    if (isCheckoutPage()) setTimeout(() => trackTikTok("InitiateCheckout"), 1000);
    setTimeout(() => trackInternal("page_engaged_10s"), 10000);
    setTimeout(() => trackInternal("page_engaged_30s"), 30000);
    observeScroll();
    observeClicks();
    observeCheckout();
  }

  function bootstrapPixel() {
    !function (w, d, t) {
      w.TiktokAnalyticsObject = t;
      const ttq = w[t] = w[t] || [];
      ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"];
      ttq.setAndDefer = function (target, method) {
        target[method] = function () { target.push([method].concat(Array.prototype.slice.call(arguments, 0))); };
      };
      for (let index = 0; index < ttq.methods.length; index += 1) ttq.setAndDefer(ttq, ttq.methods[index]);
      ttq.instance = function (id) {
        const instance = ttq._i[id] || [];
        for (let index = 0; index < ttq.methods.length; index += 1) ttq.setAndDefer(instance, ttq.methods[index]);
        return instance;
      };
      ttq.load = function (id, options) {
        const src = "https://analytics.tiktok.com/i18n/pixel/events.js";
        ttq._i = ttq._i || {};
        if (ttq._i[id]) return;
        ttq._i[id] = [];
        ttq._i[id]._u = src;
        ttq._t = ttq._t || {};
        ttq._t[id] = +new Date();
        ttq._o = ttq._o || {};
        ttq._o[id] = options || {};
        const script = d.createElement("script");
        script.type = "text/javascript";
        script.async = true;
        script.src = `${src}?sdkid=${encodeURIComponent(id)}&lib=${encodeURIComponent(t)}`;
        const firstScript = d.getElementsByTagName("script")[0];
        firstScript.parentNode.insertBefore(script, firstScript);
      };
      ttq.load(pixelCode);
    }(window, document, "ttq");
  }

  function trackTikTok(eventName, options) {
    const eventId = options && options.eventId ? options.eventId : createEventId(eventName);
    if (sent.has(eventId)) return eventId;
    sent.add(eventId);
    const properties = options && options.properties ? options.properties : commerceProperties(eventName);
    try {
      window.ttq.track(eventName, properties, { event_id: eventId });
    } catch {
      // O envio server-side continua mesmo se o Pixel estiver bloqueado no navegador.
    }
    sendToBackend("TIKTOK", eventName, eventId);
    return eventId;
  }

  function trackInternal(eventName, extra) {
    const eventId = createEventId(eventName);
    sendToBackend("FIRST_PARTY", eventName, eventId, extra);
    return eventId;
  }

  function mirrorTikTok(eventName, eventId, properties) {
    if (!eventId || wasMirrored(eventId)) return;
    markMirrored(eventId);
    sent.add(eventId);
    try {
      window.ttq.track(eventName, properties || commerceProperties(eventName), { event_id: eventId });
    } catch {
      // O evento financeiro server-side já foi criado pelo backend.
    }
  }

  function sendToBackend(destination, eventName, eventId, extra) {
    fetch("/api/tracking/events", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        destination,
        event_name: eventName,
        event_id: eventId,
        session_id: sessionId,
        visitor_id: visitorId,
        funnel_id: funnelId,
        step_id: stepId,
        source,
        page_url: location.href,
        referrer: sameOriginReferrer(),
        ttclid: attribution.ttclid || "",
        utm: attribution.raw,
        meta: extra || null
      }),
      keepalive: true
    }).catch(function () {});
  }

  function commerceProperties(eventName) {
    if (!["ViewContent", "InitiateCheckout", "AddPaymentInfo", "Purchase"].includes(eventName)) return {};
    const amount = checkoutAmount();
    const contentId = `ttkt-bonus:${source || stepId}`;
    const properties = {
      content_type: "product",
      content_ids: [contentId],
      contents: [{ content_id: contentId, content_type: "product", quantity: 1 }]
    };
    if (amount !== null) {
      properties.value = amount;
      properties.currency = "BRL";
      properties.contents[0].price = amount;
    }
    return properties;
  }

  function checkoutAmount() {
    if (!isCheckoutPage()) return null;
    const text = document.querySelector("#total-price")?.textContent || "";
    const amount = Number(text.replace(/[^0-9,]/g, "").replace(",", "."));
    return Number.isFinite(amount) ? amount : null;
  }

  function captureAttribution() {
    const search = new URLSearchParams(location.search);
    const current = Object.fromEntries(attributionKeys.map((key) => [key, search.get(key) || ""]));
    current.raw = location.search.replace(/^\?/, "").slice(0, 4096);
    current.captured_at = new Date().toISOString();
    current.landing_page = location.href;
    if (attributionKeys.some((key) => current[key])) {
      if (!safeRead(firstTouchKey)) safeWrite(firstTouchKey, current);
      safeWrite(lastTouchKey, current);
      return current;
    }
    return safeRead(lastTouchKey) || current;
  }

  function propagateAttribution() {
    document.addEventListener("click", function (event) {
      const link = event.target.closest && event.target.closest("a[href]");
      if (!link) return;
      try {
        const url = new URL(link.href, location.href);
        if (url.origin !== location.origin) return;
        attributionKeys.forEach(function (key) {
          if (!url.searchParams.has(key) && attribution[key]) url.searchParams.set(key, attribution[key]);
        });
        link.href = url.toString();
      } catch {}
    }, true);
  }

  function observeScroll() {
    const milestones = [25, 50, 75, 90];
    const reached = new Set();
    window.addEventListener("scroll", function () {
      const total = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const depth = Math.round((scrollY / total) * 100);
      milestones.forEach(function (milestone) {
        if (depth >= milestone && !reached.has(milestone)) {
          reached.add(milestone);
          trackInternal(`scroll_${milestone}`);
        }
      });
    }, { passive: true });
  }

  function observeClicks() {
    document.addEventListener("click", function (event) {
      const target = event.target.closest && event.target.closest("a,button");
      if (!target) return;
      const logicalId = target.id || target.getAttribute("data-tracking-id") || target.tagName.toLowerCase();
      trackInternal("cta_clicked", { element_id: String(logicalId).slice(0, 80) });
    }, true);
  }

  function observeCheckout() {
    window.addEventListener("checkout:pix-requested", function () { trackInternal("pix_requested"); });
    window.addEventListener("checkout:pix-created", function () { trackInternal("pix_created"); });
    window.addEventListener("checkout:payment-confirmed", function () { trackInternal("payment_confirmed"); });
    addEventListener("pagehide", function () { trackInternal("page_hidden"); });
  }

  function exposeTrackingApi() {
    window.FunnelTracking = Object.freeze({
      mirrorTikTok,
      trackInternal,
      sessionId,
      visitorId,
      attributionRaw: attribution.raw || ""
    });
  }

  function detectStepId() {
    const path = location.pathname.replace(/^\/+|\/+$/g, "") || "root";
    if (path === "checkout") return source || "checkout";
    if (path.startsWith("checkout/confirm")) return `confirmation:${source || "checkout"}`;
    return path.replace(/[^A-Za-z0-9/_-]/g, "_").replace(/\//g, ":").slice(0, 100);
  }

  function isCheckoutPage() {
    return /^\/checkout\/?$/.test(location.pathname);
  }

  function sameOriginReferrer() {
    if (!document.referrer) return "";
    try {
      const url = new URL(document.referrer);
      return url.origin === location.origin ? url.toString() : "";
    } catch { return ""; }
  }

  function sessionIdentifier() {
    try {
      const stored = window.sessionStorage?.getItem(sessionKey);
      if (stored) return stored;
      const value = `ses_${randomUuid()}`;
      window.sessionStorage?.setItem(sessionKey, value);
      return value;
    } catch {
      return `ses_${randomUuid()}`;
    }
  }

  function visitorIdentifier() {
    const stored = safeRead(visitorKey);
    if (stored && stored.id && Number(stored.expires_at) > Date.now()) return stored.id;
    const value = { id: `vis_${randomUuid()}`, expires_at: Date.now() + 180 * 86400000 };
    safeWrite(visitorKey, value);
    return value.id;
  }

  function createEventId(eventName) {
    return `evt:${eventName}:${randomUuid()}`;
  }

  function wasMirrored(eventId) {
    return (safeRead(mirroredKey) || []).includes(eventId);
  }

  function markMirrored(eventId) {
    const current = safeRead(mirroredKey) || [];
    safeWrite(mirroredKey, current.concat(eventId).slice(-100));
  }

  function safeRead(key) {
    try { return JSON.parse(localStorage.getItem(key) || "null"); }
    catch { return null; }
  }

  function safeWrite(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch {}
  }

  function randomUuid() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    if (window.crypto && typeof window.crypto.getRandomValues === "function") {
      const bytes = new Uint8Array(16);
      window.crypto.getRandomValues(bytes);
      bytes[6] = (bytes[6] & 0x0f) | 0x40;
      bytes[8] = (bytes[8] & 0x3f) | 0x80;
      const hex = Array.from(bytes, (value) => value.toString(16).padStart(2, "0")).join("");
      return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    }
    return `fallback-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;
  }
})();
