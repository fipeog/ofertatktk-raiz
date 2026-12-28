(function () {
  "use strict";

  const standardPaymentNote = "Pagamento seguro via PIX com aprovação imediata.";
  const standardActivity = "40 pessoas sacando agora mesmo";
  const approvedCaption = "Conta aprovada — aguardando ativação";

  const variants = {
    paradise: {
      title: "Checkout — Paradise", item: "Taxa de Confirmação", cta: "PAGAR AGORA", amount: 20.91, balance: 868.75,
      balanceLabel: "Seu saldo disponível", balanceCaption: "Saldo selecionado para saque",
      releasePrefix: "Pague e libere seus", releaseSuffix: "imediatamente", paymentNote: standardPaymentNote
    },
    "front-premios": {
      title: "Taxa de Confirmação — TikTok", item: "Taxa de Confirmação de Identidade", cta: "PAGAR TAXA PARA LIBERAR SAQUE", amount: 19.90, balance: 4596.72,
      balanceLabel: "Seu saldo disponível", balanceCaption: "Saldo selecionado para saque",
      releasePrefix: "Pague a taxa e libere seus", releaseSuffix: "imediatamente", paymentNote: standardPaymentNote
    },
    back: {
      title: "Desconto Exclusivo — TikTok", item: "Taxa com Desconto Aplicado", cta: "RESGATAR MEU DESCONTO + BÔNUS", amount: 12.44, balance: 868.75,
      balanceLabel: "Seu saldo disponível", balanceCaption: approvedCaption,
      releasePrefix: "Ative e receba", releaseSuffix: "imediatamente via PIX", paymentNote: standardPaymentNote
    },
    up1: {
      title: "Pagamento IOF — TikTok Recompensas", item: "Taxa de IOF", cta: "PAGAR IOF E RECEBER SALDO", amount: 23.34, balance: 868.75,
      theme: "iof", themeColor: "#fe2c55", category: "IOF", secureText: "Regularização de IOF via PIX", secureIcon: "fa-file-invoice-dollar", summaryLabel: "Regularização de IOF:", paymentTitle: "Pagamento do IOF",
      balanceLabel: "Saldo aguardando liberação", balanceCaption: "Aprovado · Aguardando regularização IOF",
      releasePrefix: "Após o pagamento, seu saldo de", releaseSuffix: "será liberado imediatamente", paymentNote: "Pagamento 100% seguro via PIX · Liberação imediata", activity: "51 pessoas regularizando agora"
    },
    up2: {
      title: "Taxa de Ativação — TikTok", item: "Taxa Única de Ativação", cta: "LIBERAR MEU SAQUE", amount: 26.31, balance: 868.75,
      theme: "activation", themeColor: "#fe2c55", category: "ATIVAÇÃO", secureText: "Ativação Segura da Conta", secureIcon: "fa-key", summaryLabel: "Ativação permanente:", paymentTitle: "Ativação da conta",
      balanceLabel: "Seu saldo disponível", balanceCaption: approvedCaption,
      releasePrefix: "Ative e receba", releaseSuffix: "imediatamente via PIX", paymentNote: standardPaymentNote
    },
    up3: {
      title: "Taxa de Prioridade — TikTok", item: "Taxa de Prioridade", cta: "ANTECIPAR E RECEBER TUDO", amount: 24.35, balance: 868.75,
      theme: "priority", themeColor: "#161823", category: "PRIORIDADE", secureText: "Antecipação Prioritária via PIX", secureIcon: "fa-bolt", summaryLabel: "Antecipação prioritária:", paymentTitle: "Antecipação",
      balanceLabel: "Saldo em processamento", balanceCaption: "Inclui bônus de R$ 559,51 de antecipação", releaseOffset: 559.51,
      releasePrefix: "Antecipe e receba", releaseSuffix: "hoje via PIX", releaseIcon: "fa-bolt", paymentNote: "Antecipação segura via PIX com aprovação imediata."
    },
    up4: {
      title: "Ativação de Proteção PIX", item: "Taxa de Atualização de Vaga", cta: "CONCLUIR COM SEGURANÇA", amount: 21.42, balance: 868.75,
      theme: "pix-correction", themeColor: "#cc0000", category: "CORREÇÃO PIX", secureText: "Correção Segura de Chave PIX", secureIcon: "fa-exclamation-triangle", summaryLabel: "Atualização de titularidade:", paymentTitle: "Correção do PIX",
      balanceLabel: "Seu saldo disponível", balanceCaption: "Erro de titularidade identificado", balanceCaptionIcon: "fa-times", balanceCaptionColor: "#ff6f82", releaseOffset: 559.51,
      releasePrefix: "Corrija para receber", releaseSuffix: "via novo PIX", releaseIcon: "fa-exclamation-triangle", releaseTone: "warning", paymentNote: standardPaymentNote
    },
    up5: {
      title: "Comunicação Oficial — Receita Federal", item: "Guia de Recolhimento Única", cta: "PAGAR TAXA E LIBERAR VALOR", amount: 32.74, balance: 868.75,
      theme: "receita-guide", themeColor: "#004088", category: "RECEITA FEDERAL", secureText: "Regularização Fiscal Segura", secureIcon: "fa-file-alt", summaryLabel: "Guia de recolhimento:", paymentTitle: "Pagamento da guia",
      balanceLabel: "Saldo pendente vinculado ao CPF", balanceCaption: "Regularização obrigatória identificada", balanceCaptionIcon: "fa-exclamation-triangle", balanceCaptionColor: "#fc8181",
      releasePrefix: "Regularize para liberar", releaseSuffix: "imediatamente", releaseIcon: "fa-exclamation-triangle", releaseTone: "danger", brand: "receita", paymentNote: "Documento oficial · Receita Federal | Ministério da Fazenda"
    },
    up6: {
      title: "Aviso Receita Federal — Taxa de Liberação", item: "Taxa de Liberação de Saldo Retido", cta: "PAGAR TAXA E LIBERAR VALOR", amount: 38.93, balance: 868.75,
      theme: "tax-retention", themeColor: "#1351b4", category: "CRÉDITO RETIDO", secureText: "Liberação de Saldo Retido", secureIcon: "fa-university", summaryLabel: "Processamento tributário:", paymentTitle: "Taxa de liberação",
      balanceLabel: "Crédito tributário identificado", balanceCaption: "Regularização obrigatória — prazo imediato", balanceCaptionColor: "#90cdf4",
      releasePrefix: "Regularize e libere", releaseSuffix: "imediatamente", releaseIcon: "fa-exclamation-triangle", releaseTone: "warning", brand: "receita", paymentNote: "Autenticado via GOV.BR — Documento Oficial"
    },
    up8: {
      title: "Bônus Extra — TikTok Premium", item: "Taxa Única de Liberação", cta: "RESGATAR MEU BÔNUS", amount: 19.46, balance: 868.75,
      theme: "premium", themeColor: "#161823", category: "BÔNUS PREMIUM", secureText: "Resgate TikTok Premium", secureIcon: "fa-gift", summaryLabel: "Liberação do bônus:", paymentTitle: "Liberação do bônus",
      balanceLabel: "Seu saldo disponível", balanceCaption: approvedCaption,
      releasePrefix: "Ative e receba", releaseSuffix: "imediatamente via PIX", paymentNote: standardPaymentNote
    },
    up9: {
      title: "Antecipação de Saque — TikTok", item: "Taxa de Antecipação Prioritária", cta: "ANTECIPAR SAQUE AGORA", amount: 14.73, balance: 868.75,
      theme: "anticipation", themeColor: "#fe2c55", category: "ANTECIPAÇÃO", secureText: "Antecipação de Saque via PIX", secureIcon: "fa-bolt", summaryLabel: "Antecipação de saque:", paymentTitle: "Taxa de antecipação",
      balanceLabel: "Seu saldo disponível", balanceCaption: approvedCaption,
      releasePrefix: "Antecipe e receba", releaseSuffix: "imediatamente via PIX", releaseIcon: "fa-bolt", paymentNote: standardPaymentNote
    },
    up10: {
      title: "Guia de Regularização Fiscal — gov.br", item: "Guia de Regularização — IRRF 17%", cta: "EMITIR GUIA E LIBERAR SAQUE", amount: 46.31, balance: 868.75,
      theme: "irrf", themeColor: "#1351b4", category: "IRRF 17%", secureText: "Regularização Fiscal IRRF", secureIcon: "fa-file-invoice-dollar", summaryLabel: "Guia de regularização:", paymentTitle: "Pagamento da guia IRRF",
      balanceLabel: "Seu saldo disponível", balanceCaption: approvedCaption,
      releasePrefix: "Regularize e receba", releaseSuffix: "imediatamente via PIX", releaseIcon: "fa-file-alt", releaseTone: "info", brand: "receita", paymentNote: "Guia fiscal paga via PIX com confirmação imediata."
    }
  };

  const params = new URLSearchParams(window.location.search);
  const requestedSource = params.get("source") || "paradise";
  const source = window.CheckoutFlow ? window.CheckoutFlow.canonicalSource(requestedSource) : requestedSource;
  if (source !== requestedSource) {
    const canonicalUrl = new URL(window.location.href);
    canonicalUrl.searchParams.set("source", source);
    window.history.replaceState(null, "", canonicalUrl.toString());
  }
  const variant = variants[source] || variants.paradise;

  if (wasSourceCompleted(source)) {
    redirectAfterPayment(source);
    return;
  }

  function formatBRL(value) {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  }

  const amount = variant.amount;
  const balance = variant.balance;
  const releaseAmount = balance + (variant.releaseOffset || 0);

  document.title = variant.title;
  document.body.dataset.checkoutSource = source;
  document.body.dataset.checkoutTheme = variant.theme || "default";
  document.getElementById("theme-color").setAttribute("content", variant.themeColor || "#ef3653");
  document.getElementById("secure-bar-text").textContent = variant.secureText || "Pagamento Seguro e Rápido";
  document.getElementById("secure-bar-icon").className = "fas " + (variant.secureIcon || "fa-shield-alt");
  document.getElementById("summary-title").textContent = variant.summaryLabel || "Confirmação:";
  document.getElementById("payment-title").textContent = variant.paymentTitle || "Pagamento";
  const stageBadge = document.getElementById("stage-badge");
  stageBadge.textContent = variant.category || "";
  stageBadge.hidden = !variant.category;
  const balanceLabel = document.getElementById("balance-label");
  balanceLabel.textContent = variant.balanceLabel;
  balanceLabel.classList.toggle("eyebrow--compact", variant.balanceLabel.length > 26);
  document.getElementById("balance-caption").textContent = variant.balanceCaption;
  document.getElementById("balance-caption-icon").className = "fas " + (variant.balanceCaptionIcon || "fa-check");
  document.getElementById("balance-caption-row").style.color = variant.balanceCaptionColor || "";
  document.getElementById("item-name").textContent = variant.item;
  document.getElementById("item-price").textContent = formatBRL(amount);
  document.getElementById("total-price").textContent = formatBRL(amount);
  document.getElementById("balance-value").textContent = formatBRL(balance);
  document.getElementById("release-prefix").textContent = variant.releasePrefix;
  document.getElementById("release-balance").textContent = formatBRL(releaseAmount);
  document.getElementById("release-suffix").textContent = variant.releaseSuffix;
  document.getElementById("release-icon").className = "fas " + (variant.releaseIcon || "fa-check");
  document.getElementById("release-note").className = "review-note" + (variant.releaseTone ? " review-note--" + variant.releaseTone : "");
  document.querySelector("#pay-button span").textContent = variant.cta;
  document.getElementById("activity-copy").textContent = variant.activity || standardActivity;

  const brandIcon = document.getElementById("brand-icon");
  const brandImage = document.getElementById("brand-image");
  const isReceita = variant.brand === "receita";
  brandIcon.classList.toggle("brand-icon--receita", isReceita);
  brandImage.src = isReceita ? "../front-premios/images/receitafederal.png" : "tiktok.svg";

  const paymentNote = document.getElementById("payment-note");
  const noteParts = variant.paymentNote.split("PIX");
  paymentNote.textContent = "";
  paymentNote.append(document.createTextNode(noteParts[0]));
  if (noteParts.length > 1) {
    const pixStrong = document.createElement("strong");
    pixStrong.textContent = "PIX";
    paymentNote.append(pixStrong, document.createTextNode(noteParts.slice(1).join("PIX")));
  }

  const form = document.getElementById("checkout-form");
  const nameInput = document.getElementById("customer-name");
  const emailInput = document.getElementById("customer-email");
  const phoneInput = document.getElementById("customer-phone");
  const identityPanel = nameInput.closest(".identity-panel");
  const documentInput = document.getElementById("customer-document");
  const documentField = document.getElementById("customer-document-field");
  const emailField = document.getElementById("customer-email-field");
  const phoneField = document.getElementById("customer-phone-field");
  const payButton = document.getElementById("pay-button");
  const modal = document.getElementById("payment-modal");
  const closeModalButton = document.getElementById("close-modal");
  const paymentError = document.getElementById("payment-error");
  const pixView = document.getElementById("pix-payment-view");
  const pixQr = document.getElementById("pix-qr");
  const pixCode = document.getElementById("pix-code");
  const copyPixButton = document.getElementById("copy-pix-button");
  const pixStatus = document.getElementById("pix-status");
  const pixTimer = document.getElementById("pix-timer");
  const newPixButton = document.getElementById("new-pix-button");
  const paymentStorageKey = `checkout_pix_${source}`;
  let activePayment = null;
  let pollInterval = null;
  let expiryTimeout = null;
  let countdownInterval = null;
  let pollInFlight = false;
  let gatewayConfig = { gateway: "", requiresEmail: false, requiresPhone: false };

  const gatewayConfigPromise = fetch("/api/upsell-pix/config", { headers: { accept: "application/json" } })
    .then(function (response) {
      if (!response.ok) throw new Error("PIX_CONFIG_FAILED");
      return response.json();
    })
    .then(function (config) {
      gatewayConfig = {
        gateway: String(config.gateway || ""),
        requiresEmail: config.requiresEmail === true,
        requiresPhone: config.requiresPhone === true,
        requiresDocument: config.requiresDocument === true,
        reusesCustomer: config.reusesCustomer === true
      };
      emailField.hidden = !gatewayConfig.requiresEmail;
      phoneField.hidden = !gatewayConfig.requiresPhone;
      documentField.hidden = !gatewayConfig.requiresDocument;
      identityPanel.hidden = gatewayConfig.reusesCustomer;
      nameInput.disabled = gatewayConfig.reusesCustomer;
      emailInput.disabled = !gatewayConfig.requiresEmail;
      phoneInput.disabled = !gatewayConfig.requiresPhone;
      documentInput.disabled = !gatewayConfig.requiresDocument;
      try {
        const saved = JSON.parse(sessionStorage.getItem("checkout_customer_contact_v1") || "null");
        if (saved) {
          if (typeof saved.email === "string") emailInput.value = saved.email;
          if (typeof saved.phone === "string") phoneInput.value = saved.phone;
        }
      } catch {}
      return gatewayConfig;
    });

  gatewayConfigPromise.catch(function () {
    paymentError.textContent = "Não foi possível carregar a configuração do Pix agora.";
    paymentError.hidden = false;
  });

  function isCompleteName(value) {
    return value.trim().split(/\s+/).filter(Boolean).length >= 2;
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  }

  function normalizedPhone() {
    return phoneInput.value.replace(/\D/g, "").slice(0, 11);
  }

  function openModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    payButton.focus();
  }

  function setPaymentLoading(loading) {
    payButton.disabled = loading;
    payButton.classList.toggle("is-loading", loading);
  }

  function storePayment(payment) {
    sessionStorage.setItem(paymentStorageKey, JSON.stringify(payment));
  }

  function clearStoredPayment() {
    sessionStorage.removeItem(paymentStorageKey);
  }

  function restorePayment() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(paymentStorageKey) || "null");
      if (
        saved && saved.source === source && typeof saved.transactionId === "string" &&
        typeof saved.pixCode === "string" && Number(saved.expiresAt) > Date.now()
      ) {
        activePayment = saved;
        return true;
      }
    } catch {
      clearStoredPayment();
    }
    return false;
  }

  function renderQr(code) {
    pixQr.replaceChildren();
    if (typeof window.QRCode !== "function") {
      pixQr.textContent = "QR Code indisponível. Use o código copia e cola.";
      pixQr.classList.add("pix-qr--fallback");
      return;
    }
    pixQr.classList.remove("pix-qr--fallback");
    new window.QRCode(pixQr, {
      text: code,
      width: 176,
      height: 176,
      correctLevel: window.QRCode.CorrectLevel.M
    });
  }

  function renderPixPayment() {
    if (!activePayment) return;
    pixView.hidden = false;
    pixCode.value = activePayment.pixCode;
    pixStatus.className = "pix-status";
    pixStatus.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i><span>Aguardando pagamento</span>';
    newPixButton.hidden = true;
    renderQr(activePayment.pixCode);
    openModal();
    startPaymentMonitoring();
  }

  function stopPaymentMonitoring() {
    clearInterval(pollInterval);
    clearTimeout(expiryTimeout);
    clearInterval(countdownInterval);
    pollInterval = null;
    expiryTimeout = null;
    countdownInterval = null;
    pollInFlight = false;
  }

  function updateCountdown() {
    if (!activePayment) return;
    const seconds = Math.max(0, Math.ceil((activePayment.expiresAt - Date.now()) / 1000));
    const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
    const remainder = String(seconds % 60).padStart(2, "0");
    pixTimer.textContent = `${minutes}:${remainder}`;
  }

  function expirePayment() {
    stopPaymentMonitoring();
    clearStoredPayment();
    activePayment = null;
    pixStatus.className = "pix-status pix-status--expired";
    pixStatus.innerHTML = '<i class="fas fa-clock" aria-hidden="true"></i><span>Pagamento expirado</span>';
    pixTimer.textContent = "00:00";
    newPixButton.hidden = false;
  }

  function startPaymentMonitoring() {
    stopPaymentMonitoring();
    updateCountdown();
    const remaining = Math.max(0, activePayment.expiresAt - Date.now());
    if (!remaining) {
      expirePayment();
      return;
    }
    countdownInterval = setInterval(updateCountdown, 1000);
    pollInterval = setInterval(checkPaymentStatus, 5000);
    expiryTimeout = setTimeout(expirePayment, remaining);
  }

  async function checkPaymentStatus() {
    if (!activePayment || pollInFlight) return;
    pollInFlight = true;
    try {
      const result = await window.CheckoutPix.getStatus(activePayment.transactionId, source);
      if (result.status === "COMPLETED") completePayment(result.paidAt, result.trackingEventId);
    } catch {
      // A próxima consulta de 5 segundos tenta novamente, conforme o contrato da API.
    } finally {
      pollInFlight = false;
    }
  }

  function completePayment(paidAt, trackingEventId) {
    stopPaymentMonitoring();
    clearStoredPayment();
    if (window.FunnelTracking && trackingEventId) {
      window.FunnelTracking.mirrorTikTok("Purchase", trackingEventId, {
        content_type: "product",
        content_ids: [`ttkt-bonus:${source}`],
        contents: [{ content_id: `ttkt-bonus:${source}`, content_type: "product", quantity: 1, price: amount }],
        value: amount,
        currency: "BRL"
      });
    }
    window.dispatchEvent(new CustomEvent("checkout:payment-confirmed", { detail: { source } }));
    sessionStorage.setItem("checkout_pix_last_confirmation", JSON.stringify({
      source,
      amount: Math.round(amount * 100),
      itemTitle: variant.item,
      paidAt
    }));
    markSourceCompleted(source);
    pixStatus.className = "pix-status pix-status--completed";
    pixStatus.innerHTML = '<i class="fas fa-check-circle" aria-hidden="true"></i><span>Pagamento confirmado</span>';
    setTimeout(() => redirectAfterPayment(source), 700);
  }

  function completedSources() {
    try {
      const stored = JSON.parse(sessionStorage.getItem("checkout_pix_completed_sources_v1") || "[]");
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  }

  function wasSourceCompleted(stageSource) {
    return completedSources().includes(stageSource);
  }

  function markSourceCompleted(stageSource) {
    try {
      const updated = Array.from(new Set(completedSources().concat(stageSource)));
      sessionStorage.setItem("checkout_pix_completed_sources_v1", JSON.stringify(updated));
    } catch {}
  }

  function redirectAfterPayment(stageSource) {
    const nextPath = window.CheckoutFlow ? window.CheckoutFlow.nextLanding(stageSource) : null;
    const destination = new URL(nextPath || "/checkout/confirmado/", window.location.origin);
    new URLSearchParams(window.location.search).forEach(function (value, key) {
      if (key !== "source") destination.searchParams.set(key, value);
    });
    if (!nextPath) destination.searchParams.set("source", stageSource);
    window.location.replace(destination.toString());
  }

  async function createPayment() {
    paymentError.hidden = true;
    setPaymentLoading(true);
    try {
      window.dispatchEvent(new CustomEvent("checkout:pix-requested", {
        detail: { source, amount: Math.round(amount * 100), currency: "BRL" }
      }));
      const customer = gatewayConfig.reusesCustomer ? {} : { name: nameInput.value.trim() };
      if (gatewayConfig.requiresEmail) customer.email = emailInput.value.trim().toLowerCase();
      if (gatewayConfig.requiresPhone) customer.phone = normalizedPhone();
      if (gatewayConfig.requiresDocument) customer.document = documentDigits;
      const result = await window.CheckoutPix.createCharge({
        customer,
        source,
        utm: financialAttribution()
      });

      if (!result || result.amount !== Math.round(amount * 100)) {
        throw new Error("O valor confirmado pelo servidor não corresponde à etapa atual.");
      }

      activePayment = {
        source,
        transactionId: result.transactionId,
        pixCode: result.pixCode,
        trackingEventId: result.trackingEventId,
        expiresAt: Date.now() + Math.min(Number(result.expiresIn) || 900, 900) * 1000
      };
      if (window.FunnelTracking && result.trackingEventId) {
        window.FunnelTracking.mirrorTikTok("AddPaymentInfo", result.trackingEventId, {
          content_type: "product",
          content_ids: [`ttkt-bonus:${source}`],
          contents: [{ content_id: `ttkt-bonus:${source}`, content_type: "product", quantity: 1, price: amount }],
          value: amount,
          currency: "BRL"
        });
      }
      window.dispatchEvent(new CustomEvent("checkout:pix-created", { detail: { source } }));
      storePayment(activePayment);
      renderPixPayment();
    } catch (error) {
      paymentError.textContent = error && error.message ? error.message : "Não foi possível gerar o Pix agora.";
      paymentError.hidden = false;
    } finally {
      setPaymentLoading(false);
    }
  }

  function financialAttribution() {
    const merged = new URLSearchParams(
      window.FunnelTracking && typeof window.FunnelTracking.attributionRaw === "string"
        ? window.FunnelTracking.attributionRaw
        : ""
    );
    new URLSearchParams(window.location.search).forEach((value, key) => merged.set(key, value));
    return merged.toString().slice(0, 4096);
  }

  nameInput.addEventListener("input", function () {
    if (nameInput.getAttribute("aria-invalid") === "true") {
      nameInput.setAttribute("aria-invalid", String(!isCompleteName(nameInput.value)));
    }
  });

  emailInput.addEventListener("input", function () {
    if (emailInput.getAttribute("aria-invalid") === "true") {
      emailInput.setAttribute("aria-invalid", String(!validEmail(emailInput.value)));
    }
  });

  phoneInput.addEventListener("input", function () {
    if (phoneInput.getAttribute("aria-invalid") === "true") {
      phoneInput.setAttribute("aria-invalid", String(!/^\d{10,11}$/.test(normalizedPhone())));
    }
  });

  closeModalButton.addEventListener("click", closeModal);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  async function handleCheckoutSubmission(event) {
    event.preventDefault();

    try {
      await gatewayConfigPromise;
    } catch {
      paymentError.textContent = "Não foi possível carregar a configuração do Pix agora.";
      paymentError.hidden = false;
      return;
    }

    if (!gatewayConfig.reusesCustomer && !isCompleteName(nameInput.value)) {
      nameInput.setAttribute("aria-invalid", "true");
      nameInput.focus();
      return;
    }

    if (gatewayConfig.requiresEmail && !validEmail(emailInput.value)) {
      emailInput.setAttribute("aria-invalid", "true");
      emailInput.focus();
      return;
    }
    if (gatewayConfig.requiresPhone && !/^\d{10,11}$/.test(normalizedPhone())) {
      phoneInput.setAttribute("aria-invalid", "true");
      phoneInput.focus();
      return;
    }

    const documentDigits = documentInput.value.replace(/\D/g, "");
    if (gatewayConfig.requiresDocument && !/^(?:\d{11}|\d{14})$/.test(documentDigits)) {
      documentInput.setAttribute("aria-invalid", "true");
      documentInput.focus();
      return;
    }
    documentInput.setAttribute("aria-invalid", "false");
    nameInput.setAttribute("aria-invalid", "false");
    emailInput.setAttribute("aria-invalid", "false");
    phoneInput.setAttribute("aria-invalid", "false");
    if (gatewayConfig.requiresEmail || gatewayConfig.requiresPhone) {
      try {
        sessionStorage.setItem("checkout_customer_contact_v1", JSON.stringify({
          email: emailInput.value.trim().toLowerCase(),
          phone: normalizedPhone()
        }));
      } catch {}
    }
    if (activePayment || restorePayment()) renderPixPayment();
    else await createPayment();
  }

  form.addEventListener("submit", handleCheckoutSubmission);
  payButton.addEventListener("click", handleCheckoutSubmission);

  copyPixButton.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(pixCode.value);
    } catch {
      pixCode.focus();
      pixCode.select();
      document.execCommand("copy");
    }
    copyPixButton.querySelector("span").textContent = "CÓDIGO COPIADO";
    setTimeout(() => {
      copyPixButton.querySelector("span").textContent = "COPIAR CÓDIGO PIX";
    }, 2200);
  });

  newPixButton.addEventListener("click", function () {
    activePayment = null;
    clearStoredPayment();
    closeModal();
    createPayment();
  });

  window.addEventListener("beforeunload", stopPaymentMonitoring);
  restorePayment();
})();
