import { createHash } from 'node:crypto';

export const amount = 2190;

const documentedFields = new Set([
  'external_code', 'payment_method', 'payment_format', 'payment_amount', 'installments',
  'shipping_amount', 'postback_url', 'items', 'items.code', 'items.name', 'items.price',
  'items.quantity', 'customer', 'customer.name', 'customer.email', 'customer.document',
  'customer.phone', 'customer.ip', 'pix', 'pix.expires_in_days',
]);

export function reply(res, status, data) {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(status).json(data);
}

const productionStoreFingerprint = '49e197786e014babd77532afc1b6c48fa3840e597ed6901150e27a7e43f82273';

function configuration() {
  const { MANGOFY_API_URL, MANGOFY_API_KEY, MANGOFY_STORE_CODE } = process.env;
  const origin = URL.canParse(MANGOFY_API_URL) ? new URL(MANGOFY_API_URL) : null;
  const storeCode = MANGOFY_STORE_CODE?.trim();
  if (origin?.origin !== 'https://checkout.mangofy.com.br' || !MANGOFY_API_KEY || !storeCode) return null;
  if (createHash('sha256').update(storeCode).digest('hex') !== productionStoreFingerprint) return null;
  return { origin, apiKey: MANGOFY_API_KEY, storeCode };
}

export function storeIsConfigured() {
  return configuration() !== null;
}

function rejectionCategory(result) {
  const text = [result?.message, result?.error, result?.error?.message, result?.code, result?.error_code]
    .filter(value => typeof value === 'string')
    .join(' ')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
  if (/postback|webhook|callback/.test(text)) return 'postback';
  if (/store[-_ ]?code|\bloja\b|credencial|integracao|unauthoriz|nao autoriz/.test(text)) return 'store';
  if (/cpf|cnpj|document/.test(text)) return 'document';
  if (/telefone|phone|\bddd\b/.test(text)) return 'phone';
  if (/e[-_ ]?mail/.test(text)) return 'email';
  if (/payment_amount|valor|amount|price/.test(text)) return 'amount';
  if (/items?[. _]|produto/.test(text)) return 'item';
  if (/pix.{0,38}(?:disabled|indisponivel|habilitad)|gateway|adquirente/.test(text)) return 'provider';
  return 'unspecified';
}

export async function payment(path, body) {
  const settings = configuration();
  if (!settings) throw new Error('Invalid payment configuration');

  const response = await fetch(new URL('/api/v1/payment' + path, settings.origin), {
    method: body ? 'POST' : 'GET',
    headers: {
      'Authorization': settings.apiKey,
      'Store-Code': settings.storeCode,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
    redirect: 'error',
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    if (![400, 422].includes(response.status)) return { httpStatus: response.status };

    const result = await response.json().catch(() => null);
    const invalidFields = Object.keys(result?.errors ?? {})
      .map(field => field.replace(/\.\d+(?=\.|$)/g, ''))
      .filter(field => documentedFields.has(field));
    return { httpStatus: response.status, invalidFields: [...new Set(invalidFields)], reason: rejectionCategory(result) };
  }
  return { httpStatus: response.status, data: await response.json() };
}
