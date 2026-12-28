import { reply, storeIsConfigured } from '../front-pix/_mangofy.mjs';
import { initialCustomer, methodAllowed } from './_checkout.mjs';

export default async function handler(req, res) {
  if (!methodAllowed(req, res, 'GET')) return;
  if (!storeIsConfigured()) return reply(res, 503, { message: 'Checkout temporariamente indisponível.' });
  const customer = await initialCustomer(req).catch(() => null);
  return reply(res, 200, {
    gateway: 'MANGOFY',
    reusesCustomer: Boolean(customer),
    requiresEmail: !customer,
    requiresPhone: !customer,
    requiresDocument: !customer,
  });
}
