(function () {
  "use strict";

  class CheckoutApiError extends Error {
    constructor(message, code, status) {
      super(message);
      this.name = "CheckoutApiError";
      this.code = code;
      this.status = status;
    }
  }

  async function requestJson(url, init) {
    const response = await fetch(url, {
      ...init,
      headers: {
        accept: "application/json",
        ...(init && init.headers ? init.headers : {})
      }
    });

    const contentType = response.headers.get("content-type") || "";
    const data = contentType.includes("application/json") ? await response.json() : null;
    if (!response.ok) {
      throw new CheckoutApiError(
        data && data.message ? data.message : "Não foi possível processar o Pix agora.",
        data && data.error ? data.error : "PIX_REQUEST_FAILED",
        response.status
      );
    }
    return data;
  }

  function trackingHeaders() {
    const tracking = window.FunnelTracking;
    if (!tracking) return {};
    return {
      "x-tracking-session": tracking.sessionId,
      "x-tracking-visitor": tracking.visitorId
    };
  }

  window.CheckoutPix = Object.freeze({
    async createCharge(payload) {
      return requestJson("/api/upsell-pix/create", {
        method: "POST",
        headers: { "content-type": "application/json", ...trackingHeaders() },
        body: JSON.stringify(payload)
      });
    },

    async getStatus(transactionId, source) {
      return requestJson(`/api/upsell-pix/status?transactionId=${encodeURIComponent(transactionId)}&source=${encodeURIComponent(source)}`, {
        method: "GET",
        headers: trackingHeaders()
      });
    }
  });
})();
