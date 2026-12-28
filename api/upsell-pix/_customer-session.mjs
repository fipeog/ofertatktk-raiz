import { createHmac, hkdfSync, timingSafeEqual } from 'node:crypto';

const cookieName = '__Host-upsell-order';
const lifetimeSeconds = 2 * 60 * 60;
const idPattern = /^[a-zA-Z0-9_-]{1,128}$/;

function sign(value, apiKey) {
  const key = Buffer.from(hkdfSync('sha256', apiKey, '', 'mangofy-upsell-order/v1', 32));
  return createHmac('sha256', key).update(value).digest();
}

export function checkoutSessionCookie(transactionId, apiKey, time = Date.now()) {
  if (!idPattern.test(transactionId) || !apiKey) throw new Error('Invalid checkout session');
  const expires = Math.floor(time / 1000) + lifetimeSeconds;
  const value = `${transactionId}.${expires}`;
  const signature = sign(value, apiKey).toString('base64url');
  return `${cookieName}=${value}.${signature}; Path=/; Max-Age=${lifetimeSeconds}; HttpOnly; Secure; SameSite=Lax`;
}

export function checkoutTransaction(cookieHeader, apiKey, time = Date.now()) {
  if (typeof cookieHeader !== 'string' || !apiKey) return null;
  const cookie = cookieHeader.split(';').map(value => value.trim())
    .find(value => value.startsWith(`${cookieName}=`));
  if (!cookie) return null;

  const parts = cookie.slice(cookieName.length + 1).split('.');
  const [transactionId, expires, signature] = parts;
  if (parts.length !== 3 || !idPattern.test(transactionId) || !/^\d{1,12}$/.test(expires) ||
      !/^[A-Za-z0-9_-]{43}$/.test(signature) || Number(expires) <= Math.floor(time / 1000)) {
    return null;
  }

  const expected = sign(`${transactionId}.${expires}`, apiKey);
  const actual = Buffer.from(signature, 'base64url');
  return actual.length === expected.length && timingSafeEqual(actual, expected) ? transactionId : null;
}

export async function approvedCustomer(transactionId, lookup) {
  if (!transactionId) return null;
  const payment = await lookup(transactionId);
  if (payment?.payment_code !== transactionId || payment.payment_method !== 'pix' ||
      payment.payment_status !== 'approved' || payment.payment_amount !== 2190) {
    return null;
  }
  const { name, email, document, phone } = payment.customer ?? {};
  if (![name, email, document, phone].every(field => typeof field === 'string' && field.trim())) {
    return null;
  }
  return { name, email, document, phone };
}
