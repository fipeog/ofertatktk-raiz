import { isIP } from 'node:net';
import { approvedCustomer, checkoutTransaction } from './_customer-session.mjs';
import { payment, reply } from '../front-pix/_mangofy.mjs';

export const origin = 'https://acessoprincipalbr.vercel.app';
export const idPattern = /^[a-zA-Z0-9_-]{1,128}$/;

export function methodAllowed(req, res, allowed) {
  if (req.method === allowed) return true;
  res.setHeader('Allow', allowed);
  reply(res, 405, { message: 'Método não permitido.' });
  return false;
}

export async function initialCustomer(req) {
  const transactionId = checkoutTransaction(req.headers.cookie, process.env.MANGOFY_API_KEY);
  return approvedCustomer(transactionId, async id => {
    const { data } = await payment('/' + encodeURIComponent(id));
    return data;
  });
}

export function validateCustomer(input, req) {
  const name = typeof input?.name === 'string' ? input.name.trim() : '';
  const email = typeof input?.email === 'string' ? input.email.trim() : '';
  const digits = value => typeof value === 'string' ? value.replace(/\D/g, '') : '';
  const document = digits(input?.document);
  const phoneInput = digits(input?.phone);
  const phone = /^\d{10,11}$/.test(phoneInput) ? `55${phoneInput}` : phoneInput;
  const ip = req.headers['x-vercel-forwarded-for']?.split(',')[0]?.trim();
  if (name.length > 120 || !/\S+\s+\S+/.test(name) || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^(\d{11}|\d{14})$/.test(document) ||
      !/^55[1-9]\d{9,10}$/.test(phone) || !isIP(ip ?? '')) {
    return null;
  }
  return { name, email, document, phone, ip };
}
