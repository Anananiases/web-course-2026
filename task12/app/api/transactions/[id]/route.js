import { NextResponse } from 'next/server';
import {
  findTransactionById,
  updateTransaction,
  deleteTransaction,
} from '@/lib/transactionsRepo';
import { findCategoryById } from '@/lib/categoriesRepo';
import { validateTransactionPayload } from '@/lib/validators';

export async function GET(_request, { params }) {
  try {
    const id = Number(params.id);
    const tx = findTransactionById(id);
    if (!tx) {
      return NextResponse.json({ error: 'Операция не найдена' }, { status: 404 });
    }
    return NextResponse.json(tx);
  } catch (err) {
    console.error('[GET /api/transactions/:id]', err);
    return NextResponse.json({ error: 'Внутренняя ошибка сервера' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const id = Number(params.id);
    if (!findTransactionById(id)) {
      return NextResponse.json({ error: 'Операция не найдена' }, { status: 404 });
    }
    const body = await request.json();
    const check = validateTransactionPayload(body);
    if (!check.ok) {
      return NextResponse.json({ error: check.error }, { status: 400 });
    }
    if (!findCategoryById(check.data.category_id)) {
      return NextResponse.json({ error: 'Категория не найдена' }, { status: 400 });
    }
    return NextResponse.json(updateTransaction(id, check.data));
  } catch (err) {
    console.error('[PUT /api/transactions/:id]', err);
    return NextResponse.json({ error: 'Внутренняя ошибка сервера' }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  try {
    const id = Number(params.id);
    const removed = deleteTransaction(id);
    if (!removed) {
      return NextResponse.json({ error: 'Операция не найдена' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[DELETE /api/transactions/:id]', err);
    return NextResponse.json({ error: 'Внутренняя ошибка сервера' }, { status: 500 });
  }
}