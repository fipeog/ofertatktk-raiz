import { createHash } from 'node:crypto';
import { payment, reply } from '../front-pix/_mangofy.mjs';
import { idPattern, methodAllowed } from './_checkout.mjs';
import { getOffer } from './_offers.mjs';

export default async function handler(req, res) {
  if (!methodAllowed(req, res, 'GET')) return;
  const id = req.query?.transactionId;
  const offer = getOffer(req.query?.source);
  if (typeof id !== 'string' || !idPattern.test(id) || !offer) {
    return reply(res, 400, { message: 'Transação inválida.' });
  }
  try {
    const { httpStatus, data } = await payment('/' + encodeURIComponent(id));
    if (httpStatus === 404) return reply(res, 404, { message: 'Transação não encontrada.' });
    if (data?.payment_code !== id || data.payment_method !== 'pix' ||
        data.payment_amount !== offer.amount || !data.external_code?.startsWith(offer.source + '-')) {
      return reply(res, 502, { message: 'A Mangofy não confirmou os dados da transação.' });
    }
    if (data.payment_status !== 'approved') return reply(res, 200, { status: 'PENDING' });
    return reply(res, 200, {
      status: 'COMPLETED',
      paidAt: data.approved_at || undefined,
      trackingEventId: createHash('sha256').update('upsell-pix-paid:' + id).digest('hex'),
    });
  } catch {
    return reply(res, 502, { message: 'Não foi possível consultar o Pix agora.' });
  }
}
