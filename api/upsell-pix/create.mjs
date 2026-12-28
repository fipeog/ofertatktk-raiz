import { createHash, randomUUID } from 'node:crypto';
import { payment, reply, storeIsConfigured } from '../front-pix/_mangofy.mjs';
import { initialCustomer, methodAllowed, origin, validateCustomer } from './_checkout.mjs';
import { getOffer } from './_offers.mjs';

export default async function handler(req, res) {
  if (!methodAllowed(req, res, 'POST')) return;
  if (req.headers.origin !== origin) return reply(res, 403, { message: 'Origem não autorizada.' });
  const offer = getOffer(req.body?.source);
  if (!offer) return reply(res, 400, { message: 'Etapa de pagamento inválida.' });
  if (!storeIsConfigured()) return reply(res, 503, { message: 'Checkout temporariamente indisponível.' });

  try {
    const saved = await initialCustomer(req).catch(() => null);
    const customer = validateCustomer(saved ?? req.body?.customer, req);
    if (!customer) {
      return reply(res, 400, { message: 'Confira nome, e-mail, CPF ou CNPJ e telefone com DDD.' });
    }

    const { data } = await payment('', {
      external_code: `${offer.source}-${randomUUID()}`,
      payment_method: 'pix',
      payment_format: 'regular',
      installments: 1,
      payment_amount: offer.amount,
      shipping_amount: 0,
      postback_url: new URL('/api/front-pix/postback', origin).href,
      items: [{ code: offer.source, price: offer.amount, quantity: 1, digital_flag: true }],
      customer,
      pix: { expires_in_days: 1 },
      extra: { metadata: { pedido_origem: offer.source } },
    });
    if (!data?.payment_code || !data?.pix?.pix_qrcode_text || data.payment_amount !== offer.amount) {
      return reply(res, 502, { message: 'A Mangofy não retornou uma cobrança Pix válida.' });
    }
    return reply(res, 200, {
      amount: offer.amount,
      transactionId: data.payment_code,
      pixCode: data.pix.pix_qrcode_text,
      trackingEventId: createHash('sha256').update('upsell-pix-create:' + data.payment_code).digest('hex'),
    });
  } catch {
    return reply(res, 502, { message: 'Não foi possível gerar o Pix agora.' });
  }
}
