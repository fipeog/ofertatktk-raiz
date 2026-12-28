import { amount, payment, reply } from './_mangofy.mjs';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return reply(res, 405, { message: 'Método não permitido.' });
  }

  const id = req.query?.transactionId;
  if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{1,128}$/.test(id)) {
    return reply(res, 400, { message: 'Transação inválida.' });
  }

  try {
    const { httpStatus, data } = await payment('/' + encodeURIComponent(id));
    if (httpStatus === 404) return reply(res, 404, { message: 'Transação não encontrada.' });
    if (data?.payment_code !== id || data.payment_method !== 'pix' || data.payment_amount !== amount) {
      return reply(res, 502, { message: 'A Mangofy não confirmou os dados da transação.' });
    }
    return reply(res, 200, { status: data.payment_status === 'approved' ? 'COMPLETED' : 'PENDING' });
  } catch {
    return reply(res, 502, { message: 'Não foi possível consultar o Pix agora.' });
  }
}
