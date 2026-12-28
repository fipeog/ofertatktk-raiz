(function () {
  "use strict";

  document.querySelectorAll("[data-checkout-link]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const destination = new URL(link.href, window.location.href);
      const checkoutSource = destination.searchParams.get("source");
      new URLSearchParams(window.location.search).forEach(function (value, key) {
        if (key !== "source") destination.searchParams.set(key, value);
      });
      if (checkoutSource) destination.searchParams.set("source", checkoutSource);
      window.location.href = destination.toString();
    });
  });
})();
