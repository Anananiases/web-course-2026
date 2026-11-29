export function validateCategoryPayload(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Тело запроса обязательно' };
  }
  const errors = [];
  if (!body.name || typeof body.name !== 'string' || body.name.trim() === '') {
    errors.push('name обязателен и должен быть непустой строкой');
  }
  if (body.type !== 'income' && body.type !== 'expense') {
    errors.push("type должен быть 'income' или 'expense'");
  }
  return errors.length ? { ok: false, error: errors.join('; ') } : { ok: true };
}

export function validateTransactionPayload(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Тело запроса обязательно' };
  }
  const errors = [];
  const amount = Number(body.amount);
  if (!Number.isFinite(amount) || amount <= 0) {
    errors.push('amount должен быть числом больше 0');
  }
  if (!Number.isInteger(Number(body.category_id))) {
    errors.push('category_id должен быть целым числом');
  }
  if (!body.date || typeof body.date !== 'string') {
    errors.push('date обязателен (строка YYYY-MM-DD)');
  }
  if (body.comment !== undefined && body.comment !== null &&
      typeof body.comment !== 'string') {
    errors.push('comment должен быть строкой');
  }
  return errors.length
    ? { ok: false, error: errors.join('; ') }
    : {
        ok: true,
        data: {
          amount,
          category_id: Number(body.category_id),
          date: body.date,
          comment: body.comment ?? null,
        },
      };
}