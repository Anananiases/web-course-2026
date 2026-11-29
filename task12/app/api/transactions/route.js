import { NextResponse } from 'next/server';
import { listTransactions, createTransaction } from '@/lib/transactionsRepo';
import { findCategoryById } from '@/lib/categoriesRepo';
import { validateTransactionPayload } from '@/lib/validators';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const filters = {
      categoryId: searchParams.get('category_id') || undefined,
      type: searchParams.get('type') || undefined,
      from: searchParams.get('from') || undefined,
      to: searchParams.get('to') || undefined,
    };
    return NextResponse.json(listTransactions(filters));
  } catch (err) {
    console.error('[GET /api/transactions]', err);
    return NextResponse.json({ error: 'Внутренняя ошибка сервера' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const check = validateTransactionPayload(body);
    if (!check.ok) {
      return NextResponse.json({ error: check.error }, { status: 400 });
    }
    if (!findCategoryById(check.data.category_id)) {
      return NextResponse.json({ error: 'Категория не найдена' }, { status: 400 });
    }
    const created = createTransaction(check.data);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error('[POST /api/transactions]', err);
    return NextResponse.json({ error: 'Внутренняя ошибка сервера' }, { status: 500 });
  }
}