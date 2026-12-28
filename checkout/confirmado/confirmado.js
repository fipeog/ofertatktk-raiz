(function () {
  "use strict";

  try {
    const confirmation = JSON.parse(sessionStorage.getItem("checkout_pix_last_confirmation") || "null");
    if (!confirmation || !Number.isInteger(confirmation.amount)) return;

    document.getElementById("confirmation-item-label").textContent = confirmation.itemTitle || "Pagamento Pix";
    document.getElementById("confirmation-amount").textContent = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(confirmation.amount / 100);
    document.getElementById("confirmation-summary").hidden = false;
  } catch {
    // A tela continua válida sem dados da sessão.
  }
})();
