import { randomUUID } from 'node:crypto';
import { isIP } from 'node:net';
import { amount, payment, reply, storeIsConfigured } from './_mangofy.mjs';

import { checkoutSessionCookie } from '../upsell-pix/_customer-session.mjs';

const checkoutOrigin = 'https://entradaverificada.vercel.app';

export default async function handler(req, res) {
  if (req.method === 'HEAD') {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(storeIsConfigured() ? 204 : 503).end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'HEAD, POST');
    return reply(res, 405, { message: 'Método não permitido.' });
  }

  if (req.headers.origin !== checkoutOrigin) {
    return reply(res, 403, { message: 'Origem não autorizada.' });
  }

  const customer = req.body?.customer;
  const name = typeof customer?.name === 'string' ? customer.name.trim() : '';
  const email = typeof customer?.email === 'string' ? customer.email.trim() : '';
  if (name.length > 120 || !/\S+\s+\S+/.test(name) || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply(res, 400, { message: 'Informe nome completo e e-mail válido.' });
  }

  const document = typeof customer?.document === 'string'
    ? customer.document.trim().replace(/[.\/\s-]/g, '')
    : '';
  if (!/^(?:\d{11}|\d{14})$/.test(document)) {
    return reply(res, 400, { message: 'Informe um CPF ou CNPJ válido.' });
  }

  const phoneInput = typeof customer?.phone === 'string'
    ? customer.phone.trim().replace(/[()\s-]/g, '')
    : '';
  const phone = /^\d{10,11}$/.test(phoneInput) ? `55${phoneInput}` : phoneInput.replace(/^\+/, '');
  if (!/^55[1-9]\d{9,10}$/.test(phone)) {
    return reply(res, 400, { message: 'Informe um telefone brasileiro com DDD.' });
  }

  const ip = req.headers['x-vercel-forwarded-for']?.split(',')[0]?.trim();
  if (!ip || !isIP(ip)) {
    return reply(res, 503, { message: 'Não foi possível identificar o IP desta conexão.' });
  }

  let stage = 'payment';
  try {
    const { httpStatus, data, invalidFields, reason } = await payment('', {
      external_code: randomUUID(),
      payment_method: 'pix',
      payment_format: 'regular',
      installments: 1,
      payment_amount: amount,
      shipping_amount: 0,
      postback_url: new URL('/api/front-pix/postback', checkoutOrigin).href,
      items: [{ code: 'checkout-principal', name: 'Checkout principal', price: amount, quantity: 1, digital_flag: true }],
      customer: { name, email, document, phone, ip },
      extra: { metadata: { pedido_origem: 'front-premios' } },
      pix: { expires_in_days: 1 },
    });

    stage = 'validation';
    if (data == null) {
      console.error('front-pix.create.failed', { stage, status: httpStatus, type: 'MissingResponse' });
      return reply(res, 502, { message: 'Resposta ausente ao gerar o Pix.' });
    }
    if (!data?.payment_code || !data?.pix?.pix_qrcode_text || data.payment_amount !== amount) {
      console.warn('Mangofy Pix create response:', httpStatus, invalidFields ?? [], reason ?? 'unexpected-response');
      if (reason === 'document' || invalidFields?.includes('customer.document')) {
        return reply(res, 422, { message: 'Confira o CPF ou CNPJ informado.' });
      }
      if (reason === 'phone' || invalidFields?.includes('customer.phone')) {
        return reply(res, 422, { message: 'Confira o telefone com DDD.' });
      }
      if (reason === 'email' || invalidFields?.includes('customer.email')) {
        return reply(res, 422, { message: 'Confira o e-mail informado.' });
      }
      return reply(res, 502, { message: 'A Mangofy recusou a geração do Pix.' });
    }

    stage = 'session';
    res.setHeader('Set-Cookie', checkoutSessionCookie(data.payment_code, process.env.MANGOFY_API_KEY));
    return reply(res, 200, {
      amount,
      transactionId: data.payment_code,
      pixCode: data.pix.pix_qrcode_text,
    });
  } catch (error) {
    if (stage === 'payment' && error instanceof SyntaxError) {
      console.error('front-pix.create.failed', { stage, type: 'InvalidJSON' });
      return reply(res, 502, { message: 'Resposta inválida ao gerar o Pix.' });
    }
    const allowedCodes = [
      'ECONNRESET', 'ECONNREFUSED', 'ENOTFOUND', 'EAI_AGAIN', 'ETIMEDOUT',
      'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_HEADERS_TIMEOUT', 'UND_ERR_BODY_TIMEOUT',
      'CERT_HAS_EXPIRED', 'ERR_INVALID_URL', 'ERR_BAD_RESPONSE', 'ERR_BAD_REQUEST',
    ];
    const code = [error?.cause?.code, error?.code].find(item => allowedCodes.includes(item));
    const status = [error?.status, error?.statusCode, error?.response?.status]
      .find(item => Number.isInteger(item) && item >= 400 && item <= 599);
    const location = typeof error?.stack === 'string'
      ? error.stack.split('\n').slice(1).join('\n').match(/\b(?:create|_mangofy)\.mjs:\d+:\d+/)?.[0]
      : undefined;
    console.error('front-pix.create.failed', {
      stage,
      type: ['TypeError', 'SyntaxError', 'ReferenceError', 'AbortError', 'TimeoutError', 'RangeError']
        .includes(error?.name) ? error.name : 'Error',
      code: code ?? null,
      status: status ?? null,
      location: location ?? null,
    });
    return reply(res, 502, { message: 'Não foi possível gerar o Pix agora.' });
  }
}
