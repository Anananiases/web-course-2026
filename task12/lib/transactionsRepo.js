// lib/transactionsRepo.js
import { getDb } from './db';

export function listTransactions(filters = {}) {
  const where = [];
  const params = {};

  if (filters.categoryId) {
    where.push('t.category_id = @categoryId');
    params.categoryId = Number(filters.categoryId);
  }
  if (filters.type === 'income' || filters.type === 'expense') {
    where.push('c.type = @type');
    params.type = filters.type;
  }
  if (filters.from) {
    where.push('t.date >= @from');
    params.from = filters.from;
  }
  if (filters.to) {
    where.push('t.date <= @to');
    params.to = filters.to;
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  return getDb()
    .prepare(`
      SELECT
        t.id, t.amount, t.category_id, t.date, t.comment,
        c.name AS category_name, c.type AS category_type
      FROM transactions t
      JOIN categories c ON c.id = t.category_id
      ${whereSql}
      ORDER BY t.date DESC, t.id DESC
    `)
    .all(params);
}

export function findTransactionById(id) {
  return getDb()
    .prepare(`
      SELECT
        t.id, t.amount, t.category_id, t.date, t.comment,
        c.name AS category_name, c.type AS category_type
      FROM transactions t
      JOIN categories c ON c.id = t.category_id
      WHERE t.id = ?
    `)
    .get(id);
}

export function createTransaction({ amount, category_id, date, comment }) {
  const info = getDb()
    .prepare(
      'INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)'
    )
    .run(amount, category_id, date, comment);
  return findTransactionById(info.lastInsertRowid);
}

export function updateTransaction(id, { amount, category_id, date, comment }) {
  const info = getDb()
    .prepare(
      `UPDATE transactions
       SET amount = ?, category_id = ?, date = ?, comment = ?
       WHERE id = ?`
    )
    .run(amount, category_id, date, comment, id);
  return info.changes > 0 ? findTransactionById(id) : null;
}

export function deleteTransaction(id) {
  const info = getDb()
    .prepare('DELETE FROM transactions WHERE id = ?')
    .run(id);
  return info.changes > 0;
}